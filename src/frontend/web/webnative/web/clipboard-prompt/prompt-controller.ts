/*
 * Filename: prompt-controller.ts
 * FullPath: apps/CWSP-transfer/src/frontend/web/webnative/web/clipboard-prompt/prompt-controller.ts
 * FIND:cwsp-pwa-prompt-pip
 * TAG:cwsp,pwa,clipboard,prompt,pip
 *
 * WHY: drives ONE surface at a time — the Document Picture-in-Picture window when it is
 * open, otherwise an overlay in the page.
 *
 * WHY the gesture problem is unchanged in the PWA path: per the WICG spec,
 * `requestWindow()` throws NotAllowedError "If this's relevant global object does not
 * have transient activation", and a clipboard prompt is raised asynchronously by the
 * Node hub with no gesture. So the PiP window can still only be opened from a click.
 * What changed is TIMING: the SSE bus tells the page about a prompt the instant the
 * hub raises one, so the click can come while the prompt is still answerable instead
 * of after the auto-dismiss window has already run.
 *
 * INVARIANT: exactly one surface is alive — opening PiP disposes the overlay, and
 * `pagehide` on the PiP window restores it.
 * INVARIANT: a prompt the user already acted on is never resurrected.
 * INVARIANT: no window is ever force-opened without a gesture — `openPip()` is only
 * reachable from a click handler.
 */

import {
    createPromptSurface,
    fingerprint,
    type PromptAction,
    type PromptHandlers,
    type PromptState,
    type PromptSurface
} from "./prompt-ui";
import { createPromptTransport, type PromptTransport } from "./prompt-transport";

const POLL_MS = 800;
const TICK_MS = 120;
const DEFAULT_DISMISS_MS = 10_000;
const PIP_WIDTH = 360;
const PIP_HEIGHT = 240;

/** WHY: the WinForms toast kept these open so Copy / Dismiss stay usable. */
const KEEP_OPEN: ReadonlySet<PromptAction> = new Set<PromptAction>(["open-file", "open-folder"]);

type DocumentPictureInPictureApi = {
    window?: Window | null;
    requestWindow(options?: {
        width?: number;
        height?: number;
        disallowReturnToOpener?: boolean;
        preferInitialWindowPlacement?: boolean;
    }): Promise<Window>;
    addEventListener?: (type: string, listener: (event: Event) => void) => void;
};

function pipApi(): DocumentPictureInPictureApi | null {
    const api = (globalThis as unknown as { documentPictureInPicture?: DocumentPictureInPictureApi })
        .documentPictureInPicture;
    return typeof api?.requestWindow === "function" ? api : null;
}

/** True when this browser can host the Document PiP surface. */
export function isDocumentPipSupported(): boolean {
    return pipApi() !== null;
}

export type ClipboardPromptController = {
    start(): void;
    stop(): void;
    /**
     * Open the Picture-in-Picture window.
     * INVARIANT: must be called from a user gesture — `requestWindow()` throws
     * `NotAllowedError` without transient activation.
     */
    openPip(): Promise<boolean>;
    readonly pipOpen: boolean;
};

export function createClipboardPromptController(
    transport: PromptTransport = createPromptTransport()
): ClipboardPromptController {
    let pipSurface: PromptSurface | null = null;
    let overlaySurface: PromptSurface | null = null;
    let pollTimer: ReturnType<typeof setInterval> | null = null;
    let tickTimer: ReturnType<typeof setInterval> | null = null;
    let unsubscribeEvents: (() => void) | null = null;

    let state: PromptState | null = null;
    let lastFingerprint = "";
    let dismissedFingerprint = "";
    let countdownTotal = DEFAULT_DISMISS_MS;
    let remainingMs = 0;
    let deadline = 0;
    let paused = false;

    const handlers: PromptHandlers = {
        onAction: (action) => void sendAction(action),
        onOpenUrl: (url) => void openUrl(url),
        onRequestPip: () => void openPip(),
        onHoverChange: (inside) => (inside ? pause() : resume()),
        onInteract: () => resetCountdown()
    };

    const activeSurface = (): PromptSurface => {
        if (pipSurface) return pipSurface;
        overlaySurface ??= createPromptSurface(document, "overlay", handlers);
        return overlaySurface;
    };

    const render = (): void => {
        const surface = activeSurface();
        surface.render(state);
        surface.tick(remainingMs, countdownTotal, paused);
    };

    const stopTick = (): void => {
        if (tickTimer) {
            clearInterval(tickTimer);
            tickTimer = null;
        }
    };

    const startTick = (): void => {
        stopTick();
        tickTimer = setInterval(() => {
            if (!paused) remainingMs = Math.max(0, deadline - Date.now());
            activeSurface().tick(remainingMs, countdownTotal, paused);
            if (!paused && remainingMs <= 0) expire();
        }, TICK_MS);
    };

    function pause(): void {
        if (paused || !state) return;
        paused = true;
        remainingMs = Math.max(0, deadline - Date.now());
    }

    function resume(): void {
        if (!paused) return;
        paused = false;
        deadline = Date.now() + remainingMs;
    }

    function resetCountdown(): void {
        if (!state) return;
        remainingMs = countdownTotal;
        deadline = Date.now() + countdownTotal;
        paused = false;
    }

    function clear(): void {
        state = null;
        lastFingerprint = "";
        remainingMs = 0;
        paused = false;
        stopTick();
        render();
    }

    function expire(): void {
        // WHY: timeout ≡ dismiss — an outbound ask stays un-shared, an inbound one un-applied.
        dismissedFingerprint = lastFingerprint;
        stopTick();
        void transport
            .postAction("dismiss")
            .catch(() => undefined)
            .finally(clear);
    }

    async function sendAction(action: PromptAction): Promise<void> {
        pause();
        try {
            await transport.postAction(action);
            if (KEEP_OPEN.has(action)) {
                resume();
                return;
            }
            dismissedFingerprint = lastFingerprint;
            clear();
        } catch (error) {
            activeSurface().error(`action ${action}: ${(error as Error).message}`);
            resume();
        }
    }

    async function openUrl(url: string): Promise<void> {
        pause();
        try {
            // WHY: Open is browse-only — it must not Accept/paste into the OS clipboard.
            await transport.openExternal(url);
            await transport.postAction("dismiss");
            dismissedFingerprint = lastFingerprint;
            clear();
        } catch (error) {
            activeSurface().error(`open url: ${(error as Error).message}`);
            resume();
        }
    }

    /** Apply a prompt state that arrived over the push bus. */
    function applyState(next: PromptState | null): void {
        if (!next || next.kind == null) {
            if (state) clear();
            return;
        }
        // WHY: the hub may re-publish the same ask after a dismiss — do not resurrect it.
        if (dismissedFingerprint && fingerprint(next) === dismissedFingerprint) {
            if (state) clear();
            return;
        }

        const nextFingerprint = fingerprint(next);
        const isNew = nextFingerprint !== lastFingerprint;
        state = next;

        if (isNew) {
            lastFingerprint = nextFingerprint;
            countdownTotal = next.dismissMs || DEFAULT_DISMISS_MS;
            resetCountdown();
            startTick();
        }
        render();
    }

    async function poll(): Promise<void> {
        let snapshot: { state: PromptState | null; hostRunning: boolean };
        try {
            snapshot = await transport.fetchState();
        } catch {
            // Control host not ready yet — stay quiet and keep polling.
            return;
        }
        applyState(snapshot.state);
    }

    async function openPip(): Promise<boolean> {
        if (pipSurface) return true;
        const api = pipApi();
        if (!api) return false;

        let pipWindow: Window;
        try {
            pipWindow = await api.requestWindow({
                width: PIP_WIDTH,
                height: PIP_HEIGHT,
                disallowReturnToOpener: true,
                preferInitialWindowPlacement: true
            });
        } catch (error) {
            // NotAllowedError without a gesture, NotSupportedError when disabled.
            console.warn("[CWSP clipboard-prompt] requestWindow rejected", error);
            return false;
        }

        // INVARIANT: one surface at a time — the overlay must go before PiP takes over.
        overlaySurface?.dispose();
        overlaySurface = null;
        pipSurface = createPromptSurface(pipWindow.document, "pip", handlers);

        // WHY: the spec closes the PiP window when the opener is closed or navigated, so
        // `pagehide` is the single reliable "it is gone" signal.
        pipWindow.addEventListener(
            "pagehide",
            () => {
                pipSurface?.dispose();
                pipSurface = null;
                render();
            },
            { once: true }
        );

        render();
        return true;
    }

    return {
        start() {
            if (pollTimer) return;
            void poll();
            pollTimer = setInterval(() => void poll(), POLL_MS);
            // WHY both: the bus is the fast path; polling is the safety net, because a
            // dropped SSE stream must never mean "no prompts".
            unsubscribeEvents = transport.subscribe((event, payload) => {
                applyState(event === "prompt-cleared" ? null : ((payload as PromptState | null) ?? null));
            });
        },
        stop() {
            if (pollTimer) {
                clearInterval(pollTimer);
                pollTimer = null;
            }
            stopTick();
            unsubscribeEvents?.();
            unsubscribeEvents = null;
            pipSurface?.dispose();
            pipSurface = null;
            overlaySurface?.dispose();
            overlaySurface = null;
            state = null;
        },
        openPip,
        get pipOpen() {
            return pipSurface !== null;
        }
    };
}
