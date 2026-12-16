/*
 * Filename: prompt-transport.ts
 * FullPath: apps/CWSP-transfer/src/frontend/web/neutralino/web/clipboard-prompt/prompt-transport.ts
 * Change date and time: 14.40.00_14.12.2026
 * Reason for changes: Loopback control RPC client for the Document PiP prompt.
 *   Ported from resources/clipboard-prompt/popup.js, which was staged but never
 *   spawned once the Win32 toast became the live path.
 * FIND:cwsp-clipboard-prompt-pip
 * TAG:cwsp,clipboard,prompt,pip,neutralino
 *
 * INVARIANT: auth is re-resolved after a failure — the control port is written
 *   to .tmp/cwsp-control-auth.json AFTER boot, so an early prompt would
 *   otherwise cache a dead port for the whole session.
 * SECURITY: every request carries `X-API-Key`; the key never leaves loopback.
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

/** WHY: Cursor.exe steals :19875/:19876 on the desk → ERR_EMPTY_RESPONSE. */
const DEFAULT_PORT = 29110;
const DEFAULT_KEY = "cwsp-neutralino-local";
/** Neutralino's own server port — never a control port. */
const NEUTRALINO_PORT = 8434;

type NeutralinoGlobal = {
    os?: { getEnv?: (key: string) => Promise<string>; open?: (url: string) => Promise<void> };
    filesystem?: { readFile?: (path: string) => Promise<string> };
};

function neu(): NeutralinoGlobal | null {
    const g = globalThis as unknown as { Neutralino?: NeutralinoGlobal };
    return g.Neutralino ?? null;
}

function isLikelyControlPort(port: unknown): port is number {
    return typeof port === "number" && Number.isFinite(port) && port > 1024 && port !== NEUTRALINO_PORT;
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

function authFromGlobals(): ControlAuth | null {
    const g = globalThis as unknown as {
        __NEUTRALINO_AUTH__?: { port?: number; key?: string };
        __WEBNATIVE_AUTH__?: { port?: number; key?: string };
    };
    for (const candidate of [g.__NEUTRALINO_AUTH__, g.__WEBNATIVE_AUTH__]) {
        if (candidate && isLikelyControlPort(candidate.port) && candidate.key) {
            return { port: candidate.port, key: String(candidate.key) };
        }
    }
    return null;
}

async function authFromEnv(): Promise<ControlAuth | null> {
    const getEnv = neu()?.os?.getEnv;
    if (!getEnv) return null;
    try {
        const [port, key] = await Promise.all([
            getEnv("CWSP_CONTROL_PORT"),
            getEnv("CWSP_CONTROL_KEY")
        ]);
        const numeric = Number(port);
        if (isLikelyControlPort(numeric) && key) return { port: numeric, key: String(key).trim() };
    } catch {
        /* env unavailable */
    }
    return null;
}

async function authFromFile(): Promise<ControlAuth | null> {
    const g = globalThis as unknown as { NL_PATH?: string };
    const readFile = neu()?.filesystem?.readFile;
    if (!g.NL_PATH || !readFile) return null;
    try {
        const parsed = JSON.parse(await readFile(`${g.NL_PATH}/.tmp/cwsp-control-auth.json`)) as {
            port?: number;
            key?: string;
        };
        if (isLikelyControlPort(parsed.port) && parsed.key) {
            return { port: parsed.port, key: String(parsed.key) };
        }
    } catch {
        /* auth file not written yet */
    }
    return null;
}

export type PromptSnapshot = {
    state: PromptState | null;
    /**
     * True when the standalone prompt window process is up.
     * WHY: that window already renders the prompt, so the in-page overlay must stand
     * down — otherwise the same prompt shows twice.
     */
    hostRunning: boolean;
};

export type PromptTransport = {
    /** `null` state = no prompt held. Throws when the control host is unreachable. */
    fetchState(): Promise<PromptSnapshot>;
    postAction(action: PromptAction): Promise<void>;
    openExternal(url: string): Promise<void>;
};

export function createPromptTransport(): PromptTransport {
    let cached: ControlAuth | null = null;

    const resolveAuth = async (): Promise<ControlAuth> => {
        const resolved =
            authFromGlobals() ?? (await authFromEnv()) ?? (await authFromFile()) ?? null;
        cached = resolved ?? { port: DEFAULT_PORT, key: DEFAULT_KEY };
        return cached;
    };

    const auth = async (): Promise<ControlAuth> => cached ?? (await resolveAuth());

    const request = async (init: RequestInit): Promise<Response> => {
        const current = await auth();
        const response = await fetch(`http://127.0.0.1:${current.port}/service/clipboard-prompt`, {
            ...init,
            cache: "no-store",
            headers: { ...(init.headers ?? {}), "X-API-Key": current.key }
        });
        if (response.status === 401 || response.status === 403) {
            // The port/key changed under us (control fallback) — re-resolve next time.
            cached = null;
        }
        if (response.ok) return response;
        // WHY: control answers a failed action with `{ error }` — "HTTP 500" alone
        // tells the user nothing (e.g. no DST configured for a files send).
        throw new Error(await readErrorMessage(response));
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
            const current = await auth();
            // WHY: the hub inlines a preview only when it is small (~90 KiB); screenshots
            // are larger, so hasImage=true arrived with an empty imageThumbDataUrl and the
            // UI said "Image preview unavailable". Fall back to the control route that
            // serves the materialized preview file for the CURRENT prompt (key in query:
            // <img> cannot send X-API-Key). Nothing is appended when inline is present.
            let enriched = state && state.kind != null ? state : null;
            if (enriched && enriched.hasImage && !String(enriched.imageThumbDataUrl ?? "").trim()) {
                const id = String(enriched.id ?? "").trim();
                if (id) {
                    enriched = {
                        ...enriched,
                        imageThumbDataUrl: `http://127.0.0.1:${current.port}/service/clipboard-prompt/image?id=${encodeURIComponent(id)}&key=${encodeURIComponent(current.key)}`
                    };
                }
            }
            return {
                state: enriched,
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
            const open = neu()?.os?.open;
            if (!open) throw new Error("Neutralino.os.open unavailable");
            await open(url);
        }
    };
}
