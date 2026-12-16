/*
 * Filename: prompt-transport.ts
 * FullPath: apps/CWSP-transfer/src/frontend/web/webnative/web/clipboard-prompt/prompt-transport.ts
 * FIND:cwsp-pwa-prompt-pip
 * TAG:cwsp,pwa,clipboard,prompt,pip,event-source
 *
 * WHY: the PWA page talks to the Node control RPC on its OWN origin — the backend
 * serves it, so there is no cross-origin hop and no CORS.
 * WHY an EventSource: a clipboard prompt is raised asynchronously by the Node hub and
 * Document Picture-in-Picture `requestWindow()` needs transient activation. Polling
 * every 800 ms meant the page learned about a prompt long after the auto-dismiss
 * window had started. The push bus lets the page arm the PiP surface in time.
 * INVARIANT: EventSource cannot set X-API-Key, so it authenticates with `?key=` —
 * the same precedent the control server already uses for history previews.
 */

import type { PromptAction, PromptState } from "./prompt-ui";

/**
 * Best-effort second apply path: write the accepted text through the browser
 * Clipboard API. WHY: the Node backend cannot write the desktop clipboard when it
 * runs outside the interactive session; the page (focused, user gesture) can.
 */
async function applyTextWithClipboardApi(response: Response): Promise<void> {
    try {
        const data = (await response.clone().json()) as { text?: unknown };
        const text = typeof data?.text === "string" ? data.text : "";
        if (!text) return;
        await globalThis.navigator?.clipboard?.writeText?.(text);
    } catch {
        /* best-effort: the backend apply is the primary path */
    }
}

export type ControlAuth = { port: number; key: string };

export type PromptSnapshot = {
    state: PromptState | null;
    /**
     * True when a standalone prompt window owns the prompt.
     * The Neutralino host is being removed, so this is false in the PWA path — it is
     * kept so the overlay/PiP fallback logic stays identical.
     */
    hostRunning: boolean;
};

export type PromptEventName = "prompt" | "prompt-cleared";

export type PromptTransport = {
    /** `null` state = no prompt held. Throws when the control host is unreachable. */
    fetchState(): Promise<PromptSnapshot>;
    postAction(action: PromptAction): Promise<void>;
    openExternal(url: string): Promise<void>;
    /**
     * Subscribe to the push bus. Returns the unsubscribe function.
     * The caller must still poll as a safety net — a dropped SSE stream must never
     * mean "no prompts".
     */
    subscribe(onEvent: (event: PromptEventName, payload: unknown) => void): () => void;
};

/** The control server injects this into the served index.html. */
function injectedAuth(): ControlAuth | null {
    const g = globalThis as unknown as {
        __CWSP_CONTROL_AUTH__?: { port?: number; key?: string };
        __NEUTRALINO_AUTH__?: { port?: number; key?: string };
        __WEBNATIVE_AUTH__?: { port?: number; key?: string };
    };
    for (const candidate of [g.__CWSP_CONTROL_AUTH__, g.__NEUTRALINO_AUTH__, g.__WEBNATIVE_AUTH__]) {
        if (candidate && typeof candidate.port === "number" && candidate.key) {
            return { port: candidate.port, key: String(candidate.key) };
        }
    }
    return null;
}

/**
 * Same-origin base when the page was served by the control server, absolute otherwise.
 * WHY: `location.origin` is the control server in the PWA path; the absolute form only
 * matters for the dev server, where the page is not served by the backend.
 */
function controlBase(auth: ControlAuth): string {
    try {
        if (globalThis.location?.origin && globalThis.location.origin !== "null") {
            return globalThis.location.origin;
        }
    } catch {
        /* no location */
    }
    return `http://127.0.0.1:${auth.port}`;
}

/** Prefer the control RPC's `{ error }` over a bare status code. */
async function readErrorMessage(response: Response): Promise<string> {
    const fallback = `HTTP ${response.status}`;
    try {
        const body = (await response.json()) as { error?: unknown } | null;
        const message = String(body?.error ?? "").trim();
        return message || fallback;
    } catch {
        return fallback;
    }
}

export function createPromptTransport(): PromptTransport {
    let cached: ControlAuth | null = injectedAuth();

    const auth = (): ControlAuth => {
        cached ??= injectedAuth() ?? { port: 29110, key: "cwsp-neutralino-local" };
        return cached;
    };

    const request = async (init: RequestInit): Promise<Response> => {
        const current = auth();
        const response = await fetch(`${controlBase(current)}/service/clipboard-prompt`, {
            ...init,
            cache: "no-store",
            headers: { ...(init.headers ?? {}), "X-API-Key": current.key }
        });
        if (response.status === 401 || response.status === 403) {
            // The control port/key moved — re-read the injected globals next time.
            cached = null;
        }
        if (response.ok) return response;
        // WHY: control answers a failed action with `{ error }` — "HTTP 500" alone
        // tells the user nothing (e.g. no DST configured for a files send).
        throw new Error(await readErrorMessage(response));
    };
    const auth2 = () => auth();
    /**
     * WHY: the hub inlines a preview only when it is small (~90 KiB); screenshots are
     * larger, so hasImage=true arrived with an empty imageThumbDataUrl and the UI said
     * "Image preview unavailable". Fall back to the control route that serves the
     * materialized preview file for the CURRENT prompt (key in query: <img> cannot
     * send X-API-Key). Nothing is appended when the inline data URL is present.
     */
    const withPreviewUrl = (state: PromptState | null): PromptState | null => {
        if (!state || !state.hasImage) return state;
        if (String(state.imageThumbDataUrl ?? "").trim()) return state;
        const id = String(state.id ?? "").trim();
        if (!id) return state;
        const current = auth2();
        const base = controlBase(current);
        return {
            ...state,
            imageThumbDataUrl: `${base}/service/clipboard-prompt/image?id=${encodeURIComponent(id)}&key=${encodeURIComponent(current.key)}`
        };
    };

    return {
        async fetchState() {
            const data = (await (await request({ method: "GET" })).json()) as
                | {
                      state?: PromptState;
                      prompt?: PromptState;
                      kind?: string;
                      hostRunning?: boolean;
                  }
                | null;
            // COMPAT: control RPC returns `prompt` (canonical) and `state` (legacy);
            // older flat shapes put `kind` at the top level.
            const state = data?.state ?? data?.prompt ?? (data?.kind ? (data as PromptState) : null);
            return {
                state: state && state.kind != null ? withPreviewUrl(state) : null,
                hostRunning: data?.hostRunning === true
            };
        },
        async postAction(action) {
            const response = await request({
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action })
            });
            // WHY: apply the text through the Clipboard API as well. The backend cannot
            // write the desktop clipboard when it runs outside the interactive session;
            // the Accept click's transient activation still covers this loopback fetch.
            if (action === "accept") {
                await applyTextWithClipboardApi(response);
            }
        },
        async openExternal(url) {
            // WHY: the Neutralino native API is gone in the PWA path; a plain window.open
            // is the browser equivalent and needs no bridge.
            const opened = globalThis.open?.(url, "_blank", "noopener,noreferrer");
            if (!opened && typeof globalThis.open !== "function") {
                throw new Error("window.open unavailable");
            }
        },
        subscribe(onEvent) {
            const current = auth();
            let source: EventSource | null = null;
            try {
                source = new EventSource(
                    `${controlBase(current)}/service/clipboard-prompt/events?key=${encodeURIComponent(current.key)}`
                );
            } catch {
                return () => undefined;
            }
            const bind = (name: PromptEventName): void => {
                source?.addEventListener(name, (event) => {
                    try {
                        const payload = JSON.parse((event as MessageEvent).data);
                        onEvent(name, name === "prompt" ? withPreviewUrl(payload as PromptState) : payload);
                    } catch {
                        /* malformed frame must not kill the stream */
                    }
                });
            };
            bind("prompt");
            bind("prompt-cleared");
            return () => {
                try {
                    source?.close();
                } catch {
                    /* already closed */
                }
                source = null;
            };
        }
    };
}
