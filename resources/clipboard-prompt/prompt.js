/*
 * Filename: prompt.js
 * FullPath: apps/CWSP-transfer/resources/clipboard-prompt/prompt.js
 * FIND:cwsp-clipboard-prompt-window
 * TAG:cwsp,clipboard,prompt,neutralino,window
 *
 * WHY: this page runs in its OWN Neutralino process (borderless / transparent /
 * always-on-top / skipTaskbar), spawned by the Node backend. Being a separate process
 * is the whole point — a Document PiP window and the in-page overlay both disappear
 * when the main window is minimized.
 *
 * INVARIANT: the window hides itself when there is no prompt. The process stays alive
 * so the next prompt appears instantly.
 * INVARIANT: never call Neutralino.window.focus() — the old WinForms toast proved that
 * stealing focus makes it vanish on the desk.
 * 2026-12-15: `domain: "files-send"` — outbound files are staged, not sent; this
 * prompt is the send gate (Send? / Dismiss). See windows/index.ts resolvePromptState.
 * SECURITY: only http(s) URLs may reach Neutralino.os.open.
 */
(function () {
  "use strict";

  var POLL_MS = 800;
  var TICK_MS = 120;
  var DEFAULT_DISMISS_MS = 10000;
  var DEFAULT_PORT = 29110;
  var DEFAULT_KEY = "cwsp-neutralino-local";
  var POSITION_MARGIN = 12;
  /** WHY: the WinForms toast kept these open so Copy / Dismiss stay usable. */
  var KEEP_OPEN = { "open-file": 1, "open-folder": 1 };

  var els = {
    prompt: document.getElementById("prompt"),
    kind: document.getElementById("promptKind"),
    mode: document.getElementById("promptMode"),
    countdown: document.getElementById("promptCountdown"),
    textWrap: document.getElementById("promptText"),
    spoiler: document.getElementById("promptSpoiler"),
    preview: document.getElementById("promptPreview"),
    imageWrap: document.getElementById("promptImage"),
    thumb: document.getElementById("promptThumb"),
    actions: document.getElementById("promptActions"),
    errorBox: document.getElementById("promptError")
  };

  var auth = { port: DEFAULT_PORT, key: DEFAULT_KEY };
  var pollTimer = null;
  var tickTimer = null;
  var countdownTotal = DEFAULT_DISMISS_MS;
  var remainingMs = 0;
  var deadline = 0;
  var paused = false;
  var lastFingerprint = "";
  var dismissedFingerprint = "";
  var openUrl = null;
  var buttonsSignature = "";
  var renderedFingerprint = "";
  var renderedThumb = "";
  var positioned = false;
  var windowShown = false;

  function log(msg, err) {
    try { console.error("[clipboard-prompt]", msg, err || ""); } catch (_) {}
    if (els.errorBox && err) {
      els.errorBox.hidden = false;
      els.errorBox.textContent = String(msg) + ": " + String((err && err.message) || err);
    }
  }

  function neu() {
    try { return globalThis.Neutralino || null; } catch (_) { return null; }
  }

  // ---------------------------------------------------------------- auth

  function authFromEnv() {
    var n = neu();
    var getEnv = n && n.os && n.os.getEnv;
    if (!getEnv) return Promise.resolve(null);
    return Promise.all([getEnv("CWSP_CONTROL_PORT"), getEnv("CWSP_CONTROL_KEY")])
      .then(function (pair) {
        var port = Number(pair[0]);
        var key = String(pair[1] || "").trim();
        return port > 1024 && key ? { port: port, key: key } : null;
      })
      .catch(function () { return null; });
  }

  function authFromFile() {
    var n = neu();
    var readFile = n && n.filesystem && n.filesystem.readFile;
    var root = "";
    try { root = String(globalThis.NL_PATH || ""); } catch (_) {}
    if (!readFile || !root) return Promise.resolve(null);
    return readFile(root + "/.tmp/cwsp-control-auth.json")
      .then(function (raw) {
        var parsed = JSON.parse(raw);
        return parsed && Number(parsed.port) > 1024 && parsed.key
          ? { port: Number(parsed.port), key: String(parsed.key) }
          : null;
      })
      .catch(function () { return null; });
  }

  function resolveAuth() {
    return authFromEnv()
      .then(function (fromEnv) { return fromEnv || authFromFile(); })
      .then(function (resolved) { if (resolved) auth = resolved; });
  }

  function request(init) {
    return fetch("http://127.0.0.1:" + auth.port + "/service/clipboard-prompt", {
      cache: "no-store",
      headers: Object.assign({ "X-API-Key": auth.key }, (init && init.headers) || {}),
      method: (init && init.method) || "GET",
      body: init && init.body
    }).then(function (res) {
      if (res.ok) return res;
      // WHY: control answers a failed action with { error } — "HTTP 500" alone tells
      // the user nothing (e.g. no DST configured for a files send).
      return res.text().then(function (raw) {
        var message = "HTTP " + res.status;
        try {
          var parsed = JSON.parse(raw);
          if (parsed && parsed.error) message = String(parsed.error);
        } catch (_) {}
        throw new Error(message);
      });
    });
  }

  function fetchState() {
    return request({ method: "GET" }).then(function (res) { return res.json(); });
  }

  function postAction(action) {
    return request({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: action })
    }).then(function () { return true; });
  }

  // ---------------------------------------------------------------- window

  function showWindow() {
    var n = neu();
    var w = n && n.window;
    if (!w || !w.show) return;
    if (!positioned) {
      positioned = true;
      try {
        var sw = window.screen.availWidth || 1280;
        var sh = window.screen.availHeight || 720;
        var box = els.prompt ? els.prompt.getBoundingClientRect() : null;
        var width = (box && box.width) || 360;
        var height = (box && box.height) || 220;
        var x = Math.max(POSITION_MARGIN, sw - width - POSITION_MARGIN);
        var y = Math.max(POSITION_MARGIN, sh - height - POSITION_MARGIN);
        if (w.move) w.move(x, y).catch(function () {});
      } catch (_) {}
    }
    if (windowShown) return;
    windowShown = true;
    w.show().catch(function () { windowShown = false; });
  }

  function hideWindow() {
    var n = neu();
    var w = n && n.window;
    if (!w || !w.hide) return;
    if (!windowShown) return;
    windowShown = false;
    w.hide().catch(function () {});
  }

  // ---------------------------------------------------------------- render

  /** Explicit single URL only — not a paragraph that merely contains a link. */
  function extractExplicitUrl(raw) {
    var lines = String(raw || "").trim().split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    if (lines.length !== 1) return null;
    var candidate = lines[0];
    if (/^https?:\/\/[^\s<>"'`\\]+$/i.test(candidate)) return candidate;
    if (/^www\.[^\s<>"'`\\]+$/i.test(candidate)) return "https://" + candidate;
    return null;
  }

  function fingerprint(state) {
    return [
      state.kind, state.mode, state.hasImage ? "1" : "0",
      state.textLength || 0, state.showErase ? "1" : "0", state.showUndo ? "1" : "0",
      state.dismissMs || 0, state.domain || "",
      state.imageThumbDataUrl ? state.imageThumbDataUrl.length : 0,
      // WHY: two different transfers can stage the same count/size — without the
      // transferId a dismissed prompt would suppress the next one (and vice versa).
      state.transferId || ""
    ].join("|");
  }

  function buttonsFor(state) {
    var out = [];
    if (state.domain === "files-ready") {
      out.push({ action: "open-file", label: "Open File", variant: "primary" });
      out.push({ action: "open-folder", label: "Open in Folder", variant: "primary" });
      if (state.mode === "ask" && !state.copied) out.push({ action: "accept", label: "Copy", variant: "primary" });
      out.push({ action: "dismiss", label: "Dismiss", variant: "ghost" });
      return out;
    }
    // WHY: outbound files are staged, not sent — the prompt is the only send gate.
    if (state.domain === "files-send") {
      out.push({ action: "share", label: "Send?", variant: "primary" });
      out.push({ action: "dismiss", label: "Dismiss", variant: "ghost" });
      return out;
    }
    if (state.kind === "inbound" && state.mode === "ask") out.push({ action: "accept", label: "Accept", variant: "primary" });
    else if (state.kind === "outbound" && state.mode === "ask") out.push({ action: "share", label: "Share", variant: "primary" });
    else if (state.kind === "inbound" && state.showUndo) out.push({ action: "undo", label: "Undo", variant: "ghost" });
    else if (state.kind === "outbound" && state.showErase) out.push({ action: "erase", label: "Erase", variant: "danger" });
    out.push({ action: "dismiss", label: "Dismiss", variant: "ghost" });
    return out;
  }

  /**
   * Rebuild the button row only when its contents change.
   * WHY: the poll re-renders every 800 ms; recreating the nodes each time destroys the
   * element between pointerdown and click and swallows the click.
   */
  function rebuildButtons(state) {
    var specs = state ? buttonsFor(state) : [];
    var signature = state
      ? specs.map(function (s) { return s.action + ":" + s.label + ":" + s.variant; }).join("|") + "|url:" + (openUrl || "")
      : "";
    if (signature === buttonsSignature) return;
    buttonsSignature = signature;

    els.actions.replaceChildren();
    if (!state) return;

    specs.forEach(function (spec) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "prompt__btn prompt__btn--" + spec.variant;
      button.textContent = spec.label;
      button.addEventListener("click", function () { sendAction(spec.action); });
      els.actions.appendChild(button);
    });

    if (openUrl) {
      var url = openUrl;
      var open = document.createElement("button");
      open.type = "button";
      open.className = "prompt__btn prompt__btn--primary";
      open.textContent = "Open";
      open.addEventListener("click", function () { openExternal(url); });
      els.actions.appendChild(open);
    }
  }

  function render(state) {
    if (!state || state.kind == null) {
      els.prompt.hidden = true;
      els.errorBox.hidden = true;
      openUrl = null;
      renderedFingerprint = "";
      renderedThumb = "";
      rebuildButtons(null);
      document.body.dataset.state = "empty";
      return;
    }

    els.prompt.hidden = false;
    els.errorBox.hidden = true;
    document.body.dataset.state = state.kind + "-" + state.mode;
    els.kind.textContent = state.kind;
    els.mode.textContent = state.mode;

    var hasText = (state.textLength || 0) > 0 || (!state.hasImage && Boolean(state.textPreview));
    els.textWrap.hidden = !hasText;
    if (hasText) els.preview.textContent = state.textPreview || "";

    // WHY: a poll re-renders every 800 ms — resetting these each time would collapse
    // the spoiler the user just opened and restart the image decode.
    var nextFingerprint = fingerprint(state);
    if (nextFingerprint !== renderedFingerprint) {
      renderedFingerprint = nextFingerprint;
      els.spoiler.setAttribute("aria-expanded", "false");
    }

    els.imageWrap.hidden = !state.hasImage;
    var thumbSrc = state.hasImage ? (state.imageThumbDataUrl || "") : "";
    if (thumbSrc !== renderedThumb) {
      renderedThumb = thumbSrc;
      if (thumbSrc) els.thumb.setAttribute("src", thumbSrc);
      else els.thumb.removeAttribute("src");
    }

    // WHY: prefer the full loopback `text` over the truncated preview.
    openUrl = state.kind === "inbound" && state.mode === "ask" && !state.hasImage
      ? extractExplicitUrl(state.text || state.textPreview)
      : null;

    rebuildButtons(state);
  }

  // ---------------------------------------------------------------- countdown

  function stopTick() {
    if (tickTimer) { clearInterval(tickTimer); tickTimer = null; }
  }

  function paintTick() {
    if (!paused) remainingMs = Math.max(0, deadline - Date.now());
    var pct = countdownTotal > 0 ? Math.max(0, Math.min(100, (remainingMs / countdownTotal) * 100)) : 0;
    els.prompt.style.setProperty("--prompt-countdown-pct", pct.toFixed(1) + "%");
    els.prompt.dataset.paused = paused ? "true" : "false";
    els.countdown.textContent = (Math.max(0, remainingMs) / 1000).toFixed(1) + "s";
  }

  function startTick() {
    stopTick();
    tickTimer = setInterval(function () {
      paintTick();
      if (!paused && remainingMs <= 0) expire();
    }, TICK_MS);
  }

  function pause() {
    if (paused) return;
    paused = true;
    remainingMs = Math.max(0, deadline - Date.now());
  }

  function resume() {
    if (!paused) return;
    paused = false;
    deadline = Date.now() + remainingMs;
  }

  function resetCountdown() {
    remainingMs = countdownTotal;
    deadline = Date.now() + countdownTotal;
    paused = false;
  }

  function clear() {
    lastFingerprint = "";
    remainingMs = 0;
    paused = false;
    stopTick();
    render(null);
    hideWindow();
  }

  function expire() {
    // WHY: timeout === dismiss — an outbound ask stays un-shared, an inbound one un-applied.
    dismissedFingerprint = lastFingerprint;
    stopTick();
    postAction("dismiss").catch(function () {}).then(clear);
  }

  // ---------------------------------------------------------------- actions

  function sendAction(action) {
    pause();
    postAction(action)
      .then(function () {
        if (KEEP_OPEN[action]) { resume(); return; }
        dismissedFingerprint = lastFingerprint;
        clear();
      })
      .catch(function (error) { log("action " + action, error); resume(); });
  }

  function openExternal(url) {
    pause();
    var n = neu();
    var open = n && n.os && n.os.open;
    if (!open) { log("open url", new Error("Neutralino.os.open unavailable")); resume(); return; }
    // WHY: Open is browse-only — it must not Accept/paste into the OS clipboard.
    open(url)
      .then(function () { return postAction("dismiss"); })
      .then(function () { dismissedFingerprint = lastFingerprint; clear(); })
      .catch(function (error) { log("open url", error); resume(); });
  }

  // ---------------------------------------------------------------- poll

  function poll() {
    return fetchState()
      .then(function (data) {
        var state = (data && (data.state || data.prompt)) || (data && data.kind ? data : null);
        if (!state || state.kind == null) { if (lastFingerprint) clear(); return; }
        // WHY: the hub may re-publish the same ask after a dismiss — do not resurrect it.
        if (dismissedFingerprint && fingerprint(state) === dismissedFingerprint) {
          if (lastFingerprint) clear();
          return;
        }
        var next = fingerprint(state);
        if (next !== lastFingerprint) {
          lastFingerprint = next;
          countdownTotal = state.dismissMs || DEFAULT_DISMISS_MS;
          resetCountdown();
          startTick();
        }
        render(state);
        paintTick();
        showWindow();
      })
      .catch(function () {
        // Control host not ready — stay hidden and keep polling.
        if (lastFingerprint) clear();
      });
  }

  function wire() {
    els.spoiler.addEventListener("click", function () {
      var expanded = els.spoiler.getAttribute("aria-expanded") === "true";
      els.spoiler.setAttribute("aria-expanded", expanded ? "false" : "true");
      resetCountdown();
    });
    // WHY: hover/pointer interaction pauses the countdown so the user can read.
    els.prompt.addEventListener("pointerenter", pause);
    els.prompt.addEventListener("pointerleave", resume);
    els.prompt.addEventListener("pointerdown", resetCountdown);
  }

  function init() {
    wire();
    try { if (neu() && neu().init) neu().init(); } catch (_) {}
    resolveAuth().then(function () {
      poll();
      pollTimer = setInterval(poll, POLL_MS);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
