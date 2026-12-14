/*
 * Filename: pwa-install.ts
 * FullPath: apps/CWSP-transfer/src/frontend/web/webnative/web/pwa-install.ts
 * FIND:cwsp-pwa
 * TAG:cwsp,pwa,install,beforeinstallprompt
 *
 * WHY: the browser's own install affordance is hard to find in a loopback-served page.
 * This gives an explicit, in-page button — but ONLY once a real installation mechanism
 * exists, so a dead button can never be shown.
 *
 * INVARIANT: installation is always completed through browser consent UI. Nothing here
 * may imitate or overlay the browser-controlled control.
 * INVARIANT: `navigator.install()` must be called directly from the click handler —
 * a delayed call loses the transient user activation and rejects with NotAllowedError.
 * INVARIANT: use `aria-disabled`, never `disabled` — disabling the focused button drops
 * focus to the start of the document (WCAG 2.4.3 Focus Order).
 */

type InstallOutcome = "success" | "aborted";

type BeforeInstallPromptEvent = Event & {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform?: string }>;
};

type NavigatorWithInstall = Navigator & {
    install?: (options?: { manifest?: string; manifestId?: string }) => Promise<void>;
};

const STYLE_ID = "cwsp-pwa-install-style";
const CSS = `
.cwsp-pwa-install {
  position: fixed;
  right: 12px;
  bottom: 12px;
  z-index: 2147483000;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(22, 25, 34, 0.96);
  color: #e8eaed;
  font: 12px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
.cwsp-pwa-install[hidden] { display: none; }
.cwsp-pwa-install__btn {
  appearance: none;
  border: 1px solid transparent;
  background: #4a90d9;
  color: #fff;
  padding: 5px 10px;
  border-radius: 6px;
  font: inherit;
  cursor: pointer;
}
.cwsp-pwa-install__btn[aria-disabled="true"] { opacity: 0.55; cursor: progress; }
.cwsp-pwa-install__status { margin: 0; opacity: 0.8; }
`;

function supportsWebInstall(): boolean {
    try {
        return typeof (Navigator.prototype as NavigatorWithInstall).install === "function";
    } catch {
        return false;
    }
}

/**
 * Mount the install affordance. Returns nothing — the caller does not need to manage it.
 * Nothing is rendered until a real installation mechanism is available.
 */
export function setupPwaInstall(): void {
    if (typeof document === "undefined") return;

    if (!document.getElementById(STYLE_ID)) {
        const style = document.createElement("style");
        style.id = STYLE_ID;
        style.textContent = CSS;
        document.head.appendChild(style);
    }

    const root = document.createElement("div");
    root.className = "cwsp-pwa-install";
    root.hidden = true;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "cwsp-pwa-install__btn";
    button.textContent = "Install app";

    const status = document.createElement("p");
    status.className = "cwsp-pwa-install__status";
    status.setAttribute("role", "status");
    status.tabIndex = -1;

    root.append(button, status);
    document.body.appendChild(root);

    const webInstall = supportsWebInstall();
    let deferredPrompt: BeforeInstallPromptEvent | undefined;

    if (webInstall) root.hidden = false;

    window.addEventListener("beforeinstallprompt", (event) => {
        event.preventDefault();
        deferredPrompt = event as BeforeInstallPromptEvent;
        // WHY: navigator.install() wins when both exist; the event cannot install another app.
        if (!webInstall) root.hidden = false;
    });

    // WHY: once installed there is nothing left to offer.
    window.addEventListener("appinstalled", () => {
        root.hidden = true;
        deferredPrompt = undefined;
    });

    const setStatus = (text: string): void => {
        status.textContent = text;
    };

    const report = (outcome: InstallOutcome): void => {
        setStatus(outcome === "success" ? "The app was installed or opened." : "Installation was canceled or could not complete.");
    };

    button.addEventListener("click", async () => {
        if (button.getAttribute("aria-disabled") === "true") return;
        // WHY: aria-disabled keeps the button focusable so activating it does not drop focus.
        button.setAttribute("aria-disabled", "true");

        try {
            if (webInstall) {
                // INVARIANT: direct call inside the handler — delayed calls lose activation.
                await (navigator as NavigatorWithInstall).install?.();
                report("success");
                // Move focus off the button before hiding it, otherwise focus is lost.
                status.focus();
                root.hidden = true;
            } else if (deferredPrompt) {
                // WHY: the event is single-use — save and clear before awaiting the choice.
                const promptEvent = deferredPrompt;
                deferredPrompt = undefined;
                await promptEvent.prompt();
                const { outcome } = await promptEvent.userChoice;
                setStatus(outcome === "accepted" ? "The app was installed." : "Installation canceled.");
                if (!deferredPrompt) {
                    status.focus();
                    root.hidden = true;
                }
            }
        } catch (error) {
            const name = (error as { name?: string } | null)?.name;
            if (name === "AbortError") {
                // Cancellation is an expected user choice — keep the button available.
                report("aborted");
            } else {
                setStatus("Installation could not start.");
                console.error(error);
            }
        } finally {
            button.removeAttribute("aria-disabled");
        }
    });
}
