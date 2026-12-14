/*
 * Filename: clipboard-prompt-host.ts
 * FullPath: apps/CWSP-transfer/src/backend/node/shared/neutralino/clipboard-prompt-host.ts
 * Change date and time: 15.10.00_14.12.2026
 * Reason for changes: Spawn the standalone clipboard-prompt Neutralino window
 *   (borderless / transparent / always-on-top / skipTaskbar) instead of the removed
 *   Win32 WinForms toast. A separate process survives minimizing the main window,
 *   which neither the in-page overlay nor a Document PiP window does.
 * FIND:cwsp-clipboard-prompt-window
 * TAG:cwsp,clipboard,prompt,neutralino,window
 *
 * INVARIANT: one long-lived process. The window hides itself when there is no prompt,
 * so nothing is spawned or killed per prompt — that is what made the old toast
 * crash-loop.
 * INVARIANT: never pass the control key on argv (it shows in the process list) — use
 * the environment, which the page reads through Neutralino.os.getEnv.
 */

import { spawn, type ChildProcess } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

export type ClipboardPromptHostAuth = {
    port: number;
    key: string;
};

export type ClipboardPromptHostOptions = {
    packageRoot: string;
    getAuth: () => ClipboardPromptHostAuth;
    /** Called when the window process dies unexpectedly, so the hub can stop wanting it. */
    onExit?: () => void;
};

export type ClipboardPromptHost = {
    /** Spawn the window if it is not running. Safe to call on every prompt update. */
    ensureRunning: () => void;
    /** Hard stop — shutdown / dispose only. */
    stop: () => void;
    dispose: () => void;
    readonly running: boolean;
};

const PROMPT_URL = "/clipboard-prompt/prompt.html";
/** WHY: Cursor.exe steals :19875/:19876 on the desk, so the process uses --port=0. */
const RESPAWN_DELAY_MS = 1_000;

function binaryName(): string {
    if (process.platform === "win32") return "cwsp-neutralino-win_x64.exe";
    if (process.platform === "darwin") {
        return process.arch === "arm64" ? "cwsp-neutralino-mac_arm64" : "cwsp-neutralino-mac_x64";
    }
    return process.arch === "arm64" ? "cwsp-neutralino-linux_arm64" : "cwsp-neutralino-linux_x64";
}

/**
 * The portable package unpacks resources/ under TEMP while packageRoot stays the
 * durable exe dir, so both are probed — same shape as the removed toast resolver.
 */
function resolveCandidates(packageRoot: string, file: string): string[] {
    const runtimeRoot = String(
        process.env.CWSP_NL_RUNTIME_ROOT || process.env.CWSP_BACKEND_ROOT || ""
    ).trim();

    return [
        path.join(packageRoot, file),
        runtimeRoot ? path.join(runtimeRoot, file) : "",
        path.join(packageRoot, "..", file)
    ].filter(Boolean);
}

function resolveExisting(packageRoot: string, file: string): string | null {
    return resolveCandidates(packageRoot, file).find((candidate) => fs.existsSync(candidate)) ?? null;
}

function isRunning(child: ChildProcess | null): child is ChildProcess {
    return child !== null && child.exitCode === null && child.signalCode === null;
}

function terminate(child: ChildProcess | null): void {
    if (!child?.pid) return;
    try {
        if (process.platform === "win32") {
            spawn("taskkill.exe", ["/pid", String(child.pid), "/t", "/f"], {
                stdio: "ignore",
                windowsHide: true
            });
            return;
        }
        child.kill("SIGTERM");
    } catch {
        // A child may have already exited between the state check and termination.
    }
}

export function createClipboardPromptHost(
    options: ClipboardPromptHostOptions
): ClipboardPromptHost {
    let child: ChildProcess | null = null;
    let respawnTimer: ReturnType<typeof setTimeout> | null = null;
    /** WHY: a stop() must not trigger the respawn path. */
    let wantRunning = false;

    const clearRespawnTimer = (): void => {
        if (respawnTimer) {
            clearTimeout(respawnTimer);
            respawnTimer = null;
        }
    };

    const spawnWindow = (): void => {
        if (!wantRunning || isRunning(child)) return;

        const exe = resolveExisting(options.packageRoot, binaryName());
        if (!exe) {
            console.warn(
                JSON.stringify({
                    channel: "cwsp-clipboard-prompt-host",
                    event: "spawn-skip",
                    reason: "binary-missing",
                    packageRoot: options.packageRoot
                })
            );
            return;
        }

        const auth = options.getAuth();
        try {
            const spawned = spawn(
                exe,
                // WHY no --config-file: settings.cpp loads it via resources::getFile(),
                // i.e. FROM resources.neu — a filesystem path never resolves there, the
                // load fails with NE_CF_UNBLDCF and the process silently falls back to
                // framework defaults (title "Neutralinojs", native frame, 800x600).
                // Every window flag below is an applyConfigOverride() JSON patch instead,
                // applied on top of whatever config the bundle does contain.
                [
                    "--mode=window",
                    `--url=${PROMPT_URL}`,
                    // WHY: the main app holds :19874 — 0 makes the framework pick a free port.
                    "--port=0",
                    // WHY: a second extNode would spawn a second Node backend.
                    "--enable-extensions=false",
                    // WHY: both processes share NL_PATH/.tmp — the prompt must not clobber
                    // the main app's auth_info.json or neutralinojs.log.
                    "--export-auth-info=false",
                    "--logging-write-to-log-file=false",
                    "--window-title=CWSP Clipboard",
                    "--window-width=360",
                    "--window-height=220",
                    "--window-min-width=320",
                    "--window-min-height=180",
                    "--window-max-width=480",
                    "--window-max-height=320",
                    "--window-center=false",
                    "--window-borderless=true",
                    "--window-transparent=true",
                    "--window-always-on-top=true",
                    "--window-skip-taskbar=true",
                    "--window-resizable=false",
                    "--window-maximizable=false",
                    "--window-maximize=false",
                    "--window-full-screen=false",
                    "--window-enable-inspector=false",
                    "--window-use-saved-state=false",
                    "--window-exit-process-on-close=true"
                ],
                {
                    cwd: options.packageRoot,
                    detached: false,
                    stdio: ["ignore", "ignore", "pipe"],
                    // WHY: the binary is a GUI-subsystem app, so CREATE_NO_WINDOW is safe
                    // here — the old WinForms toast could not use it.
                    windowsHide: true,
                    env: {
                        ...process.env,
                        CWSP_CONTROL_PORT: String(auth.port),
                        CWSP_CONTROL_KEY: auth.key
                    }
                }
            );

            child = spawned;

            let stderr = "";
            spawned.stderr?.on("data", (chunk: Buffer | string) => {
                stderr += String(chunk);
                if (stderr.length > 4_000) stderr = stderr.slice(-4_000);
            });

            spawned.once("exit", (code, signal) => {
                if (child === spawned) child = null;
                const tail = stderr.trim().slice(-600);
                console.log(
                    JSON.stringify({
                        channel: "cwsp-clipboard-prompt-host",
                        event: "window-exit",
                        code,
                        signal,
                        wantRunning,
                        ...(tail ? { stderr: tail } : {})
                    })
                );
                if (wantRunning) {
                    clearRespawnTimer();
                    respawnTimer = setTimeout(() => {
                        respawnTimer = null;
                        spawnWindow();
                    }, RESPAWN_DELAY_MS);
                }
                try {
                    options.onExit?.();
                } catch {
                    /* hub clear must not throw host */
                }
            });

            spawned.once("error", (error) => {
                if (child === spawned) child = null;
                console.warn(
                    JSON.stringify({
                        channel: "cwsp-clipboard-prompt-host",
                        event: "spawn-error",
                        error: error.message
                    })
                );
            });

            console.log(
                JSON.stringify({
                    channel: "cwsp-clipboard-prompt-host",
                    event: "spawned-window",
                    pid: spawned.pid,
                    exe,
                    controlPort: auth.port,
                    note: "window flags come from CLI overrides, not a config file"
                })
            );
        } catch (error) {
            child = null;
            console.warn(
                JSON.stringify({
                    channel: "cwsp-clipboard-prompt-host",
                    event: "spawn-error",
                    error: error instanceof Error ? error.message : String(error)
                })
            );
        }
    };

    const stop = (): void => {
        wantRunning = false;
        clearRespawnTimer();
        const previous = child;
        child = null;
        terminate(previous);
    };

    return {
        ensureRunning() {
            wantRunning = true;
            if (isRunning(child)) return;
            clearRespawnTimer();
            spawnWindow();
        },
        stop,
        dispose: stop,
        get running() {
            return isRunning(child);
        }
    };
}
