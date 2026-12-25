/*
 * Filename: files-open.ts
 * FullPath: apps/CWSP-transfer/src/backend/node/shared/neutralino/files-open.ts
 * Change date and time: 15.20.00_25.12.2026
 * Reason for changes: "Open in Folder" on the Windows desk always opened Documents.
 *   `execFile("explorer.exe", ["/select," + abs])` makes Node quote the WHOLE
 *   argument when the path has a space (`"/select,C:\My Dir\f.bin"`), and Explorer
 *   does not parse a quoted switch — it falls back to its default folder (Documents).
 *   The documented form quotes only the path: `/select,"C:\My Dir\f.bin"`.
 * FIND:cwsp-files-open
 * TAG:cwsp,files,explorer,open-folder,desktop
 *
 * INVARIANT: returns argv for `explorer.exe` with `windowsVerbatimArguments: true` —
 *   Node must not add its own quoting on top of ours.
 * INVARIANT: a comma-bearing path is never passed to `/select,` (Explorer splits the
 *   switch on the comma) — the parent directory is opened instead.
 */

import path from "node:path";

export type WindowsOpenInvocation = {
    command: string;
    args: string[];
    /** Node/child_process option — argv is already quoted exactly as Explorer expects. */
    windowsVerbatimArguments: boolean;
};

/**
 * Build the Explorer invocation for an absolute path.
 *
 * @param absPath Absolute Windows path (already resolved by the caller).
 * @param reveal  When true and the path has no comma, select the item inside its
 *                parent folder (`/select,"…"`); otherwise open the folder itself.
 */
export function buildWindowsOpenInvocation(
    absPath: string,
    reveal: boolean
): WindowsOpenInvocation {
    const clean = String(absPath || "").trim().replace(/"/g, "");
    if (!clean) {
        throw new Error("CWSP_FILES_OPEN_NO_PATH");
    }
    if (reveal && !clean.includes(",")) {
        return {
            command: "explorer.exe",
            args: [`/select,"${clean}"`],
            windowsVerbatimArguments: true
        };
    }
    const target = reveal ? path.win32.dirname(clean) : clean;
    return {
        command: "explorer.exe",
        args: [`"${target}"`],
        windowsVerbatimArguments: true
    };
}
