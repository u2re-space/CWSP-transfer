/*
 * Filename: prompt-controller.ts
 * FullPath: apps/CWSP-transfer/src/frontend/web/neutralino/web/clipboard-prompt/prompt-controller.ts
 * Change date and time: 14.40.00_14.12.2026
 * Reason for changes: Poll the clipboard-prompt control RPC and drive ONE surface
 *   at a time — the Document Picture-in-Picture window when it is open, otherwise
 *   an overlay in the main Neutralino window.
 * FIND:cwsp-clipboard-prompt-pip
 * TAG:cwsp,clipboard,prompt,pip,neutralino
 *
 * WHY two surfaces: `documentPictureInPicture.requestWindow()` requires transient
 *   user activation, and a clipboard prompt arrives asynchronously with no gesture.
 *   So the PiP window can only be opened by an explicit click; until then the
 *   prompt renders in the main window instead of being dropped.
 * INVARIANT: exactly one surface is alive — opening PiP disposes the overlay and
 *   `pagehide` on the PiP window restores it.
 * INVARIANT: a prompt the user already acted on is never resurrected — the
 *   fingerprint is latched until the hub publishes a different one.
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

/** WHY: the WinForms toast kept these open so Copy / Dismiss stay usable. */
const KEEP_OPEN: ReadonlySet<PromptAction> = new Set<PromptAction>(["open-file", "open-folder"]);

/**
 * Minimal local shape — `documentPictureInPicture` is Chromium-only and not in
 * every lib.dom, so it is read off `globalThis` instead of the `Window` type.
 */
type DocumentPictureInPictureApi = {
    window?: Window | null;
    requestWindow(options?: {
        width?: number;
        height?: number;
        disallowReturnToOpener?: boolean;
        preferInitialWindowPlacement?: boolean;
    }): Promise<Window>;
};

function pipApi(): DocumentPictureInPictureApi | null {
    const api = (globalThis as unknown as { documentPictureInPicture?: DocumentPictureInPictureApi })
        .documentPictureInPicture;
    return typeof api?.requestWindow === "function" ? api : null;
}

/** True when this platform can host the PiP surface at all. */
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

    /**
     * The overlay lives in the main window, so a prompt is invisible while the
     * window is hidden to tray. Show it — without stealing focus.
     */
    async function ensureMainWindowVisible(): Promise<void> {
        const win = (globalThis as unknown as {
            Neutralino?: {
                window?: {
                    isVisible?: () => Promise<boolean>;
                    isMinimized?: () => Promise<boolean>;
                    unminimize?: () => Promise<void>;
                    show?: () => Promise<void>;
                };
            };
        }).Neutralino?.window;
        if (!win?.show) return;
        try {
            // WHY: a MINIMIZED window still reports isVisible() === true, so the old
            // check returned early and the overlay stayed invisible — the prompt looked
            // like it vanished the moment the main window was minimized. Unminimize first.
            if (win.isMinimized && (await win.isMinimized())) {
                await win.unminimize?.();
            }
            if (win.isVisible && (await win.isVisible())) return;
            await win.show();
        } catch {
            /* window API optional */
        }
    }

    async function poll(): Promise<void> {
        let snapshot: { state: PromptState | null; hostRunning: boolean };
        try {
            snapshot = await transport.fetchState();
        } catch {
            // Control host not ready yet — stay quiet and keep polling.
            return;
        }

        // WHY: the standalone prompt window is a separate process and already renders
        // the prompt — standing down here avoids two UIs for one prompt. The overlay is
        // only the fallback for when that window could not be spawned.
        if (snapshot.hostRunning) {
            if (state) clear();
            return;
        }

        const next = snapshot.state;
        if (!next) {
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
            if (!pipSurface) void ensureMainWindowVisible();
        }
        render();
    }

    async function openPip(): Promise<boolean> {
        if (pipSurface) return true;
        const api = pipApi();
        if (!api) return false;

        let pipWindow: Window;
        try {
            pipWindow = await api.requestWindow({
                width: 360,
                height: 240,
                disallowReturnToOpener: true,
                preferInitialWindowPlacement: true
            });
        } catch (error) {
            console.warn("[CWSP clipboard-prompt] requestWindow rejected", error);
            return false;
        }

        // INVARIANT: one surface at a time — the overlay must go before PiP takes over.
        overlaySurface?.dispose();
        overlaySurface = null;
        pipSurface = createPromptSurface(pipWindow.document, "pip", handlers);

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
        },
        stop() {
            if (pollTimer) {
                clearInterval(pollTimer);
                pollTimer = null;
            }
            stopTick();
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
