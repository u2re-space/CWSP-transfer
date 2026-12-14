/*
 * Filename: files-roots.ts
 * FullPath: apps/CWSP-transfer/src/backend/node/shared/neutralino/files-roots.ts
 * Change date and time: 00.30.00_15.12.2026
 * Reason for changes: Desktop has no SAF folder picker — the Temp (staging) and
 *   Dest (landing) directories come from Settings as plain text, so they must be
 *   validated before the files-hub uses them. A RAMDisk path (`R:\cwsp`) is a
 *   legitimate target; a relative path or an unwritable directory must NOT break
 *   every transfer.
 * FIND:cwsp-files-roots
 * TAG:cwsp,files,desktop,settings,ramdisk
 *
 * INVARIANT: returns `null` whenever the configured value cannot be used — the
 *   caller then keeps the hub default (`os.tmpdir()/cwsp-files[-in]`).
 * INVARIANT: a relative path is rejected instead of being resolved against cwd —
 *   the backend may run from an unpacked TEMP directory, so cwd is never a
 *   meaningful anchor for user data.
 */

import fs from "node:fs";
import path from "node:path";

export type FilesRootKind = "temp" | "dest";

export type ResolveFilesRootOptions = {
    /** Optional structured logger; defaults to a JSON console line. */
    log?: (entry: Record<string, unknown>) => void;
};

const defaultLog = (entry: Record<string, unknown>): void => {
    console.warn(JSON.stringify({ channel: "cwsp-files-roots", ...entry }));
};

/**
 * Resolve a Settings-provided files root into a usable absolute directory.
 *
 * @param raw   `shell.filesTempDir` / `shell.filesDestDir` as persisted.
 * @param kind  Which root is being resolved (diagnostics only).
 * @returns     Absolute directory (created when missing), or `null` when unset
 *              or unusable — the caller then falls back to its own default.
 */
export function resolveFilesRoot(
    raw: unknown,
    kind: FilesRootKind,
    options: ResolveFilesRootOptions = {}
): string | null {
    const log = options.log ?? defaultLog;
    const value = String(raw ?? "").trim();
    if (!value) return null;

    if (value.includes("\0")) {
        log({ event: "rejected", kind, reason: "nul-byte" });
        return null;
    }
    if (!path.isAbsolute(value)) {
        log({ event: "rejected", kind, reason: "not-absolute", value });
        return null;
    }

    const abs = path.resolve(value);
    try {
        fs.mkdirSync(abs, { recursive: true });
        if (!fs.statSync(abs).isDirectory()) {
            log({ event: "rejected", kind, reason: "not-a-directory", value: abs });
            return null;
        }
        // WHY: a read-only / disconnected RAMDisk must not swallow every transfer —
        // fall back to the default root instead of failing at stage time.
        fs.accessSync(abs, fs.constants.W_OK);
        return abs;
    } catch (error) {
        log({
            event: "rejected",
            kind,
            reason: "unusable",
            value: abs,
            error: error instanceof Error ? error.message : String(error)
        });
        return null;
    }
}
