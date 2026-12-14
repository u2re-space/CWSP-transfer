import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");

const ui = read("src/frontend/web/neutralino/web/clipboard-prompt/prompt-ui.ts");
const controller = read("src/frontend/web/neutralino/web/clipboard-prompt/prompt-controller.ts");
const transport = read("src/frontend/web/neutralino/web/clipboard-prompt/prompt-transport.ts");

const windows = read("src/backend/node/windows/index.ts");
const linux = read("src/backend/node/linux/index.ts");

test("prompt UI builds into an arbitrary document, never the global one", () => {
    // INVARIANT: a Document PiP window has its own document and an empty <head>.
    assert.doesNotMatch(ui, /\bdocument\.createElement\b/);
    assert.doesNotMatch(ui, /\bdocument\.body\b/);
    assert.match(ui, /doc\.createElement/);
    assert.match(ui, /doc\.body\.append/);
    // INVARIANT: the stylesheet is injected, not linked — PiP does not inherit bundle CSS.
    assert.match(ui, /injectStyle\(doc\)/);
    assert.match(ui, /doc\.head\.appendChild/);
});

test("prompt never steals focus", () => {
    // HARD RULE: the old toast vanished on desk when it activated; the overlay must
    // not yank focus either — show the window, never focus it.
    assert.doesNotMatch(controller, /Neutralino[\s\S]{0,80}\.focus\s*\(/);
    assert.doesNotMatch(ui, /\.focus\s*\(/);
    assert.match(controller, /win\.show\(\)/);
});

test("Document PiP is only opened from a user gesture", () => {
    // INVARIANT: requestWindow() throws NotAllowedError without transient activation,
    // so it must be reachable only through the overlay's click handler.
    const openPip = controller.slice(
        controller.indexOf("async function openPip"),
        controller.indexOf("return {\n        start()")
    );
    assert.match(openPip, /requestWindow\(/);
    assert.match(ui, /onRequestPip\(\)/);
    // The only caller of openPip() from the UI is the click handler.
    assert.match(controller, /onRequestPip: \(\) => void openPip\(\)/);
    // A rejected requestWindow must not take the overlay down.
    assert.match(openPip, /requestWindow rejected/);
    assert.match(openPip, /return false;/);
});

test("the prompt keeps one surface at a time and falls back to the overlay", () => {
    assert.match(controller, /overlaySurface\?\.dispose\(\)/);
    assert.match(controller, /pipSurface\?\.dispose\(\);\s*pipSurface = null;/);
    assert.match(controller, /pagehide/);
    // INVARIANT: the overlay is created lazily, so a PiP-only session never builds one.
    assert.match(controller, /overlaySurface \?\?= createPromptSurface\(document, "overlay"/);
});

test("an acted-on prompt is never resurrected", () => {
    assert.match(controller, /dismissedFingerprint/);
    assert.match(controller, /fingerprint\(next\) === dismissedFingerprint/);
    // WHY: open-file / open-folder keep the prompt usable for Copy / Dismiss.
    assert.match(controller, /KEEP_OPEN/);
    assert.match(controller, /"open-file",\s*"open-folder"/);
});

test("transport authenticates and never caches a dead control port", () => {
    assert.match(transport, /"X-API-Key": current\.key/);
    assert.match(transport, /127\.0\.0\.1/);
    assert.match(transport, /cached = null/);
    // SECURITY: only http(s) may reach os.open.
    assert.ok(ui.includes("^https?:\\/\\/"), "extractExplicitUrl must anchor on http(s)");
});

test("Silent Mode is enforced server-side, because the client polls", () => {
    // WHY: a spawned toast was suppressed by not spawning it; a polling WebView
    // would still surface the prompt unless the RPC withholds the state.
    assert.match(windows, /if \(readSilentMode\(packageRoot\)\) return null;/);
    assert.match(linux, /if \(readSilentMode\(packageRoot\)\) return null;/);
});

test("tray SHOW remains the only generated explicit main-window focus", () => {
    // WHY: the tray chrome is a generated resource, not the build script — assert
    // against the file that actually owns it.
    const chrome = read("resources/js/cwsp-window-chrome.js");
    assert.match(chrome, /trayMenuItemClicked/);
    assert.match(chrome, /id === ['"]SHOW['"]/);
    assert.match(chrome, /ensureMainWindowVisible\(\{\s*focus:\s*true/);
    assert.match(chrome, /Neutralino\.window\.unminimize/);
    assert.match(chrome, /Neutralino\.window\.focus\(\)/);
});

test("main Neutralino config disables useSavedState (avoid iconic off-screen)", () => {
    // INVARIANT: build materializes root config FROM app/windows (canonical).
    const cfg = JSON.parse(read("app/windows/neutralino.config.json"));
    assert.equal(cfg.modes.window.useSavedState, false);
    assert.equal(cfg.modes.chrome.useSavedState, false);
});
