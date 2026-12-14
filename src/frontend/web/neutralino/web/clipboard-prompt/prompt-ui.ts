/*
 * Filename: prompt-ui.ts
 * FullPath: apps/CWSP-transfer/src/frontend/web/neutralino/web/clipboard-prompt/prompt-ui.ts
 * Change date and time: 14.40.00_14.12.2026
 * Reason for changes: Replace the Win32 WinForms toast (prompt-toast.ps1) with a
 *   Document Picture-in-Picture surface. The UI must render into an ARBITRARY
 *   Document — the PiP window's or the main window's — so it builds every node
 *   through `doc.createElement` and injects its own stylesheet.
 * FIND:cwsp-clipboard-prompt-pip
 * TAG:cwsp,clipboard,prompt,pip,neutralino
 *
 * INVARIANT: no `document.*` global here — a PiP window has its own document and
 *   an empty <head>, so nothing may be assumed about the host document.
 * INVARIANT: the stylesheet is injected as text, never linked — the PiP document
 *   does not inherit the main bundle's CSS.
 */

export type PromptKind = "inbound" | "outbound";
export type PromptMode = "ask" | "auto" | "notify";

/**
 * Wire shape of `GET /service/clipboard-prompt`.
 * WHY: `domain` is absent on a plain clipboard prompt and set to `"files"` /
 * `"files-ready"` / `"files-send"` when the files-hub owns the hold (see
 * windows/index.ts `resolvePromptState`). It is optional here because the
 * control RPC may omit it.
 */
export type PromptState = {
    id?: string;
    kind: PromptKind;
    mode: PromptMode;
    textPreview?: string;
    text?: string;
    textLength?: number;
    hasImage?: boolean;
    imageThumbDataUrl?: string;
    showErase?: boolean;
    showUndo?: boolean;
    dismissMs?: number;
    expiresAt?: number;
    domain?: string;
    copied?: boolean;
    transferId?: string;
};

export type PromptAction =
    | "accept"
    | "share"
    | "undo"
    | "erase"
    | "dismiss"
    | "open-file"
    | "open-folder";

export type PromptHandlers = {
    onAction(action: PromptAction): void;
    onOpenUrl(url: string): void;
    /** Overlay only — the click that is allowed to call `requestWindow()`. */
    onRequestPip(): void;
    /** Pointer entered/left the prompt — the countdown pauses while inside. */
    onHoverChange(inside: boolean): void;
    /** Any deliberate interaction — restarts the auto-dismiss window. */
    onInteract(): void;
};

export type PromptSurface = {
    readonly kind: "pip" | "overlay";
    readonly doc: Document;
    /** `null` renders the empty state. */
    render(state: PromptState | null): void;
    tick(remainingMs: number, totalMs: number, paused: boolean): void;
    error(message: string | null): void;
    dispose(): void;
};

const STYLE_ID = "cwsp-prompt-style";

/**
 * Self-contained on purpose: the PiP document starts blank, and the main shell's
 * bundle CSS is not reachable from it. Every value is a `--cwsp-prompt-*` custom
 * property so the surface never depends on the host's design tokens.
 */
const CSS = `
:root {
  --cwsp-prompt-bg: rgba(24, 26, 32, 0.96);
  --cwsp-prompt-fg: #e8eaed;
  --cwsp-prompt-muted: #9aa0a6;
  --cwsp-prompt-accent: #4a90d9;
  --cwsp-prompt-danger: #d94a4a;
  --cwsp-prompt-border: rgba(255, 255, 255, 0.08);
  --cwsp-prompt-radius: 10px;
  --cwsp-prompt-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
  color-scheme: dark;
}
html, body { margin: 0; padding: 0; height: 100%; }
body[data-cwsp-prompt-surface] {
  background: transparent;
  font: 13px/1.45 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  color: var(--cwsp-prompt-fg);
  overflow: hidden;
  user-select: none;
}
.cwsp-prompt {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px 12px;
  background: var(--cwsp-prompt-bg);
  border: 1px solid var(--cwsp-prompt-border);
  border-radius: var(--cwsp-prompt-radius);
  box-shadow: var(--cwsp-prompt-shadow);
  box-sizing: border-box;
  position: relative;
  overflow: hidden;
}
.cwsp-prompt[hidden] { display: none; }
.cwsp-prompt[data-surface="pip"] { height: 100%; border-radius: 0; border: 0; box-shadow: none; }
.cwsp-prompt[data-surface="overlay"] {
  position: fixed;
  right: 12px;
  bottom: 12px;
  width: 360px;
  max-width: calc(100vw - 24px);
  height: 220px;
  z-index: 2147483000;
}
.cwsp-prompt__head { display: flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 600; }
.cwsp-prompt__kind { text-transform: capitalize; color: var(--cwsp-prompt-accent); }
.cwsp-prompt__mode {
  color: var(--cwsp-prompt-muted);
  font-weight: 400;
  text-transform: uppercase;
  font-size: 10px;
  letter-spacing: 0.06em;
}
.cwsp-prompt__countdown {
  margin-left: auto;
  color: var(--cwsp-prompt-muted);
  font-variant-numeric: tabular-nums;
  font-size: 11px;
}
.cwsp-prompt__body {
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.cwsp-prompt__text { position: relative; min-height: 0; flex: 1 1 auto; overflow: hidden; }
.cwsp-prompt__spoiler {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.04);
  border: 1px dashed var(--cwsp-prompt-border);
  border-radius: 6px;
  color: var(--cwsp-prompt-muted);
  font-size: 11px;
  cursor: pointer;
  z-index: 2;
}
.cwsp-prompt__spoiler[aria-expanded="true"] { display: none; }
.cwsp-prompt__preview {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
  font: inherit;
  color: var(--cwsp-prompt-fg);
  max-height: 100%;
  overflow: auto;
  padding: 4px 6px;
  box-sizing: border-box;
}
.cwsp-prompt__image {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.cwsp-prompt__image img { max-width: 100%; max-height: 100%; border-radius: 4px; object-fit: contain; }
.cwsp-prompt__image img[hidden], .cwsp-prompt__nothumb[hidden] { display: none; }
.cwsp-prompt__nothumb {
  margin: 0;
  padding: 8px 10px;
  border: 1px dashed var(--cwsp-prompt-border);
  border-radius: 6px;
  color: var(--cwsp-prompt-muted);
  font-size: 11px;
  text-align: center;
}
.cwsp-prompt__actions { display: flex; gap: 6px; justify-content: flex-end; flex-wrap: wrap; }
.cwsp-prompt__btn {
  appearance: none;
  border: 1px solid var(--cwsp-prompt-border);
  background: rgba(255, 255, 255, 0.06);
  color: var(--cwsp-prompt-fg);
  padding: 4px 10px;
  border-radius: 6px;
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.cwsp-prompt__btn:hover { background: rgba(255, 255, 255, 0.12); }
.cwsp-prompt__btn[hidden] { display: none; }
.cwsp-prompt__btn--primary { background: var(--cwsp-prompt-accent); border-color: transparent; color: #fff; }
.cwsp-prompt__btn--primary:hover { filter: brightness(1.1); }
.cwsp-prompt__btn--danger { background: transparent; color: var(--cwsp-prompt-danger); border-color: var(--cwsp-prompt-danger); }
.cwsp-prompt__btn--ghost { background: transparent; }
.cwsp-prompt__error {
  padding: 10px;
  font-size: 11px;
  color: var(--cwsp-prompt-danger);
  background: var(--cwsp-prompt-bg);
  border-radius: var(--cwsp-prompt-radius);
}
.cwsp-prompt__error[hidden] { display: none; }
.cwsp-prompt::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  height: 2px;
  width: var(--cwsp-countdown-pct, 100%);
  background: var(--cwsp-prompt-accent);
  opacity: 0.7;
}
.cwsp-prompt[data-paused="true"]::after { opacity: 0.2; }
`;

/**
 * Explicit single URL only — not a paragraph that merely contains a link.
 * SECURITY: http(s) only, so `file:` / `javascript:` can never reach `os.open`.
 */
export function extractExplicitUrl(raw: string | undefined): string | null {
    const lines = String(raw ?? "")
        .trim()
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
    if (lines.length !== 1) return null;
    const candidate = lines[0];
    if (/^https?:\/\/[^\s<>"'`\\]+$/i.test(candidate)) return candidate;
    if (/^www\.[^\s<>"'`\\]+$/i.test(candidate)) return `https://${candidate}`;
    return null;
}

/** Stable key for "is this the same prompt as last poll". */
export function fingerprint(state: PromptState): string {
    return [
        state.kind,
        state.mode,
        state.hasImage ? "1" : "0",
        state.textLength ?? 0,
        state.showErase ? "1" : "0",
        state.showUndo ? "1" : "0",
        state.dismissMs ?? 0,
        state.domain ?? "",
        state.imageThumbDataUrl ? state.imageThumbDataUrl.length : 0,
        // WHY: two different transfers can stage the same count/size — without the
        // transferId a dismissed prompt would suppress the next one (and vice versa).
        state.transferId ?? ""
    ].join("|");
}

function injectStyle(doc: Document): void {
    if (doc.getElementById(STYLE_ID)) return;
    const style = doc.createElement("style");
    style.id = STYLE_ID;
    style.textContent = CSS;
    doc.head.appendChild(style);
}

type ButtonSpec = { action: PromptAction; label: string; variant: string };

/**
 * Which buttons this state offers.
 * WHY: mirrors the WinForms `Set-PrimaryAction` — the files-ready domain gets
 * Open File / Open in Folder on top of Copy, and everything else is decided by
 * kind/mode/showUndo/showErase.
 */
function buttonsFor(state: PromptState): ButtonSpec[] {
    const out: ButtonSpec[] = [];

    if (state.domain === "files-ready") {
        out.push({ action: "open-file", label: "Open File", variant: "primary" });
        out.push({ action: "open-folder", label: "Open in Folder", variant: "primary" });
        // WHY: mode=notify means the hub already auto-copied — no Copy button.
        if (state.mode === "ask" && !state.copied) {
            out.push({ action: "accept", label: "Copy", variant: "primary" });
        }
        out.push({ action: "dismiss", label: "Dismiss", variant: "ghost" });
        return out;
    }

    // WHY: outbound files are staged, not sent — this prompt is the only send gate.
    if (state.domain === "files-send") {
        out.push({ action: "share", label: "Send?", variant: "primary" });
        out.push({ action: "dismiss", label: "Dismiss", variant: "ghost" });
        return out;
    }

    if (state.kind === "inbound" && state.mode === "ask") {
        out.push({ action: "accept", label: "Accept", variant: "primary" });
    } else if (state.kind === "outbound" && state.mode === "ask") {
        out.push({ action: "share", label: "Share", variant: "primary" });
    } else if (state.kind === "inbound" && state.showUndo) {
        out.push({ action: "undo", label: "Undo", variant: "ghost" });
    } else if (state.kind === "outbound" && state.showErase) {
        out.push({ action: "erase", label: "Erase", variant: "danger" });
    }

    out.push({ action: "dismiss", label: "Dismiss", variant: "ghost" });
    return out;
}

/** Build the prompt UI inside `doc` and return its surface. */
export function createPromptSurface(
    doc: Document,
    kind: "pip" | "overlay",
    handlers: PromptHandlers
): PromptSurface {
    injectStyle(doc);
    doc.body.setAttribute("data-cwsp-prompt-surface", kind);

    const root = doc.createElement("div");
    root.className = "cwsp-prompt";
    root.dataset.surface = kind;
    root.hidden = true;

    const head = doc.createElement("header");
    head.className = "cwsp-prompt__head";
    const kindEl = doc.createElement("span");
    kindEl.className = "cwsp-prompt__kind";
    const modeEl = doc.createElement("span");
    modeEl.className = "cwsp-prompt__mode";
    const countdownEl = doc.createElement("span");
    countdownEl.className = "cwsp-prompt__countdown";
    head.append(kindEl, modeEl, countdownEl);

    const body = doc.createElement("div");
    body.className = "cwsp-prompt__body";

    const textWrap = doc.createElement("div");
    textWrap.className = "cwsp-prompt__text";
    textWrap.hidden = true;
    const spoiler = doc.createElement("button");
    spoiler.className = "cwsp-prompt__spoiler";
    spoiler.type = "button";
    spoiler.setAttribute("aria-expanded", "false");
    spoiler.textContent = "show";
    const preview = doc.createElement("pre");
    preview.className = "cwsp-prompt__preview";
    textWrap.append(spoiler, preview);

    const imageWrap = doc.createElement("div");
    imageWrap.className = "cwsp-prompt__image";
    imageWrap.hidden = true;
    const thumb = doc.createElement("img");
    thumb.alt = "clipboard image";
    // WHY: an <img> without src renders a broken-image glyph. When the hub cannot
    // inline the preview (asset too large) show an explicit placeholder instead.
    const noThumb = doc.createElement("p");
    noThumb.className = "cwsp-prompt__nothumb";
    noThumb.textContent = "Image preview unavailable";
    noThumb.hidden = true;
    imageWrap.append(thumb, noThumb);

    body.append(textWrap, imageWrap);

    const actions = doc.createElement("footer");
    actions.className = "cwsp-prompt__actions";

    const errorBox = doc.createElement("div");
    errorBox.className = "cwsp-prompt__error";
    errorBox.hidden = true;

    root.append(head, body, actions);
    doc.body.append(root, errorBox);

    let openUrl: string | null = null;
    /** Signature of the last rendered button row — see `rebuildButtons`. */
    let buttonsSignature = "";
    /** Fingerprint of the last rendered state — see `render`. */
    let renderedFingerprint = "";
    let renderedThumb = "";
    const listeners: Array<() => void> = [];
    const on = <K extends keyof DocumentEventMap>(
        target: EventTarget,
        type: K | string,
        fn: (event: Event) => void
    ): void => {
        target.addEventListener(type, fn as EventListener);
        listeners.push(() => target.removeEventListener(type, fn as EventListener));
    };

    /**
     * Rebuild the button row only when its contents change.
     * WHY: the controller polls every 800 ms and re-renders. Recreating the
     * buttons each poll destroys the node between `pointerdown` and `click`, so
     * a click could be swallowed — the WinForms toast never had that race.
     */
    const rebuildButtons = (state: PromptState | null): void => {
        const specs = state ? buttonsFor(state) : [];
        const signature = state
            ? [...specs.map((spec) => `${spec.action}:${spec.label}:${spec.variant}`), `url:${openUrl ?? ""}`, `pip:${kind === "overlay"}`].join("|")
            : "";
        if (signature === buttonsSignature) return;
        buttonsSignature = signature;

        actions.replaceChildren();
        if (!state) return;

        for (const spec of specs) {
            const button = doc.createElement("button");
            button.type = "button";
            button.className = `cwsp-prompt__btn cwsp-prompt__btn--${spec.variant}`;
            button.textContent = spec.label;
            on(button, "click", () => handlers.onAction(spec.action));
            actions.append(button);
        }

        // WHY: Open is browse-only — it must not Accept/paste into the OS clipboard.
        if (openUrl) {
            const button = doc.createElement("button");
            button.type = "button";
            button.className = "cwsp-prompt__btn cwsp-prompt__btn--primary";
            button.textContent = "Open";
            const url = openUrl;
            on(button, "click", () => handlers.onOpenUrl(url));
            actions.append(button);
        }

        if (kind === "overlay") {
            const button = doc.createElement("button");
            button.type = "button";
            button.className = "cwsp-prompt__btn cwsp-prompt__btn--ghost";
            button.textContent = "Pop out";
            button.title = "Open the prompt in a Picture-in-Picture window";
            on(button, "click", () => handlers.onRequestPip());
            actions.append(button);
        }
    };

    on(spoiler, "click", () => {
        const expanded = spoiler.getAttribute("aria-expanded") === "true";
        spoiler.setAttribute("aria-expanded", expanded ? "false" : "true");
        handlers.onInteract();
    });
    on(root, "pointerenter", () => handlers.onHoverChange(true));
    on(root, "pointerleave", () => handlers.onHoverChange(false));
    on(root, "pointerdown", () => handlers.onInteract());

    return {
        kind,
        doc,
        render(state) {
            if (!state || state.kind == null) {
                root.hidden = true;
                errorBox.hidden = true;
                openUrl = null;
                renderedFingerprint = "";
                renderedThumb = "";
                rebuildButtons(null);
                return;
            }

            root.hidden = false;
            errorBox.hidden = true;
            kindEl.textContent = state.kind;
            modeEl.textContent = state.mode;

            const hasText = (state.textLength ?? 0) > 0 || (!state.hasImage && Boolean(state.textPreview));
            textWrap.hidden = !hasText;
            if (hasText) preview.textContent = state.textPreview ?? "";

            // WHY: a poll re-renders every 800 ms — resetting these on each poll
            // would collapse the spoiler the user just opened and restart the
            // image decode. Only a genuinely NEW prompt resets them.
            const nextFingerprint = fingerprint(state);
            const isNew = nextFingerprint !== renderedFingerprint;
            renderedFingerprint = nextFingerprint;
            if (isNew) spoiler.setAttribute("aria-expanded", "false");

            // WHY: hasImage alone is not enough — the hub may hold an asset it cannot
            // inline. Show the frame only when there is a real preview, otherwise the
            // placeholder; never an <img> with no src.
            const thumbSrc = state.hasImage ? String(state.imageThumbDataUrl ?? "").trim() : "";
            imageWrap.hidden = !state.hasImage;
            if (thumbSrc !== renderedThumb) {
                renderedThumb = thumbSrc;
                if (thumbSrc) {
                    thumb.setAttribute("src", thumbSrc);
                } else {
                    thumb.removeAttribute("src");
                }
            }
            noThumb.hidden = !state.hasImage || Boolean(thumbSrc);
            thumb.hidden = !thumbSrc;

            // WHY: prefer the full loopback `text` over the truncated preview.
            openUrl =
                state.kind === "inbound" && state.mode === "ask" && !state.hasImage
                    ? extractExplicitUrl(state.text || state.textPreview)
                    : null;

            rebuildButtons(state);
        },
        tick(remainingMs, totalMs, paused) {
            const pct = totalMs > 0 ? Math.max(0, Math.min(100, (remainingMs / totalMs) * 100)) : 0;
            root.style.setProperty("--cwsp-countdown-pct", `${pct.toFixed(1)}%`);
            root.dataset.paused = paused ? "true" : "false";
            countdownEl.textContent = `${(Math.max(0, remainingMs) / 1000).toFixed(1)}s`;
        },
        error(message) {
            errorBox.hidden = !message;
            errorBox.textContent = message ?? "";
        },
        dispose() {
            for (const off of listeners.splice(0)) off();
            root.remove();
            errorBox.remove();
            if (doc.body.getAttribute("data-cwsp-prompt-surface") === kind) {
                doc.body.removeAttribute("data-cwsp-prompt-surface");
            }
        }
    };
}
