/*
 * Filename: window-frame.ts
 * FullPath: apps/CWSP-transfer/src/frontend/web/neutralino/web/window-frame.ts
 * Change date and time: 16.05.00_14.12.2026
 * Reason for changes: modes.window is now fullScreen + borderless, so the OS draws no
 *   frame at all. This renders an artificial one — titlebar with drag region and
 *   min / max-restore / close, plus a border around the content box — and returns the
 *   element the shell must mount into so the content starts below the titlebar.
 * FIND:neutralino-titlebar
 * TAG:cwsp,neutralino,window,titlebar,frame
 *
 * INVARIANT: Close is hide-to-tray, never app.exit — modes.window.exitProcessOnClose
 *   is false and cwsp-window-chrome.js owns the tray; killing the app here would take
 *   the Node backend (and the clipboard prompt window) down with it.
 * INVARIANT: the frame never covers the content — it returns the mount element, so the
 *   shell is laid out inside the frame instead of being overlaid by it.
 */

const TITLEBAR_HEIGHT = 32;

type NeutralinoWindow = {
    minimize?: () => Promise<void>;
    setFullScreen?: () => Promise<void>;
    exitFullScreen?: () => Promise<void>;
    isFullScreen?: () => Promise<boolean>;
    hide?: () => Promise<void>;
    getTitle?: () => Promise<string>;
    beginDrag?: (screenX?: number, screenY?: number) => Promise<void>;
    setDraggableRegion?: (
        element: string | HTMLElement,
        options?: { exclude?: Array<string | HTMLElement> }
    ) => Promise<unknown>;
};

function neuWindow(): NeutralinoWindow | null {
    try {
        return (globalThis as unknown as { Neutralino?: { window?: NeutralinoWindow } })
            .Neutralino?.window ?? null;
    } catch {
        return null;
    }
}

function button(
    doc: Document,
    label: string,
    glyph: string,
    className: string,
    onClick: () => void
): HTMLButtonElement {
    const el = doc.createElement("button");
    el.type = "button";
    el.className = `cwsp-frame__btn ${className}`;
    el.title = label;
    el.setAttribute("aria-label", label);
    el.textContent = glyph;
    el.addEventListener("click", (event) => {
        event.stopPropagation();
        onClick();
    });
    // WHY: a drag region must never start a drag from a control.
    el.addEventListener("pointerdown", (event) => event.stopPropagation());
    return el;
}

/**
 * Build the artificial window frame and return the element the shell must mount into.
 * Idempotent — a second call returns the existing mount.
 */
export function ensureWindowFrame(): HTMLElement {
    const doc = document;
    const existing = doc.getElementById("cwsp-frame-content");
    if (existing) return existing;

    const style = doc.createElement("style");
    style.textContent = `
:root { --cwsp-frame-titlebar: ${TITLEBAR_HEIGHT}px; }
html, body { background: #0b0d12; }
#cwsp-frame-content {
  position: fixed;
  top: var(--cwsp-frame-titlebar);
  left: 0;
  right: 0;
  bottom: 0;
  box-sizing: border-box;
  border-left: 1px solid rgba(255, 255, 255, 0.10);
  border-right: 1px solid rgba(255, 255, 255, 0.10);
  border-bottom: 1px solid rgba(255, 255, 255, 0.10);
  background: var(--cwsp-frame-bg, #12141a);
  overflow: hidden;
}
.cwsp-frame__titlebar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--cwsp-frame-titlebar);
  z-index: 2147483000;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 4px 0 10px;
  box-sizing: border-box;
  background: #161922;
  border-bottom: 1px solid rgba(255, 255, 255, 0.10);
  color: #e8eaed;
  font: 600 12px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  user-select: none;
  cursor: default;
}
.cwsp-frame__icon { width: 16px; height: 16px; border-radius: 3px; object-fit: contain; pointer-events: none; }
.cwsp-frame__title { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; pointer-events: none; }
.cwsp-frame__actions { display: flex; align-items: stretch; height: 100%; }
.cwsp-frame__btn {
  appearance: none;
  border: 0;
  background: transparent;
  color: inherit;
  width: 42px;
  height: 100%;
  font: 13px/1 "Segoe UI Symbol", "Segoe UI", sans-serif;
  cursor: pointer;
}
.cwsp-frame__btn:hover { background: rgba(255, 255, 255, 0.10); }
.cwsp-frame__btn--close:hover { background: #d94a4a; color: #fff; }
`;
    doc.head.appendChild(style);

    const titlebar = doc.createElement("header");
    titlebar.className = "cwsp-frame__titlebar";

    const icon = doc.createElement("img");
    icon.className = "cwsp-frame__icon";
    icon.alt = "";
    icon.src = "/resources/icons/appIcon.png";
    icon.addEventListener("error", () => icon.remove());

    const title = doc.createElement("span");
    title.className = "cwsp-frame__title";
    title.textContent = "CWSP Neutralino";

    const actions = doc.createElement("div");
    actions.className = "cwsp-frame__actions";

    const win = neuWindow();
    const toggleFullScreen = (): void => {
        const w = neuWindow();
        if (!w?.isFullScreen) return;
        void w
            .isFullScreen()
            .then((full) => (full ? w.exitFullScreen?.() : w.setFullScreen?.()))
            .catch(() => undefined);
    };

    actions.append(
        button(doc, "Minimize", "\u2500", "cwsp-frame__btn--min", () => {
            void neuWindow()?.minimize?.().catch(() => undefined);
        }),
        button(doc, "Maximize / restore", "\u25A1", "cwsp-frame__btn--max", toggleFullScreen),
        // INVARIANT: hide-to-tray, never app.exit — the backend and the prompt window
        // must survive closing the main window.
        button(doc, "Close to tray", "\u2715", "cwsp-frame__btn--close", () => {
            void neuWindow()?.hide?.().catch(() => undefined);
        })
    );

    titlebar.append(icon, title, actions);
    // WHY: standard titlebar affordance — double click toggles maximize.
    titlebar.addEventListener("dblclick", toggleFullScreen);

    const content = doc.createElement("div");
    content.id = "cwsp-frame-content";

    doc.body.append(titlebar, content);

    // Drag region: prefer the official API (it handles the native drag correctly and
    // supports exclusions); fall back to a direct beginDrag when it is unavailable.
    if (win?.setDraggableRegion) {
        void win.setDraggableRegion(titlebar, { exclude: [actions] }).catch(() => {
            titlebar.addEventListener("pointerdown", (event) => {
                if (event.button !== 0) return;
                if ((event.target as HTMLElement | null)?.closest?.(".cwsp-frame__actions")) return;
                void neuWindow()?.beginDrag?.(event.screenX, event.screenY).catch(() => undefined);
            });
        });
    } else {
        titlebar.addEventListener("pointerdown", (event) => {
            if (event.button !== 0) return;
            if ((event.target as HTMLElement | null)?.closest?.(".cwsp-frame__actions")) return;
            void neuWindow()?.beginDrag?.(event.screenX, event.screenY).catch(() => undefined);
        });
    }

    // WHY: the native title is authoritative — mirror it instead of hardcoding.
    void win?.getTitle?.()
        .then((native) => {
            if (native) title.textContent = native;
        })
        .catch(() => undefined);

    return content;
}
