/*
 * Filename: files-prompt-control.ts
 * FullPath: apps/CWSP-transfer/src/backend/node/shared/neutralino/files-prompt-control.ts
 * Change date and time: 01.10.00_15.12.2026
 * Reason for changes: map the SEPARATE files-hub prompt state onto the control
 *   prompt wire shape (`GET /service/clipboard-prompt`) so the popup / Document PiP
 *   surfaces render files prompts next to clipboard ones. Extracted from
 *   windows/index.ts so the mapping is testable without booting the desktop backend.
 * FIND:cwsp-files-prompt-control
 * TAG:cwsp,files,prompt,popup,pip
 *
 * INVARIANT: only user-actionable kinds map. `open-for-share` / `progress` return
 *   `null` — a staged or already-offering transfer must never look like an
 *   unanswered prompt (the popup would resurrect it after every dismiss).
 * INVARIANT: `domain` is what the prompt UIs branch on — `files-send` (outbound
 *   Send? gate), `files` (inbound Accept), `files-ready` (landed).
 */

import path from "node:path";

import type { FilesPromptState } from "./files-hub.ts";

/** Human size for prompt previews (matches the toast wording). */
export function formatFilesBytes(n: number): string {
    if (!Number.isFinite(n) || n <= 0) return "0 B";
    const units = ["B", "KB", "MB", "GB"];
    let v = n;
    let i = 0;
    while (v >= 1024 && i < units.length - 1) {
        v /= 1024;
        i++;
    }
    return `${v < 10 && i > 0 ? v.toFixed(1) : Math.round(v)} ${units[i]}`;
}

/**
 * Build the control prompt state for a files prompt.
 *
 * @param fp        Current files-hub prompt state.
 * @param expiresAt Stable deadline shared by every poll of the same prompt.
 * @returns         Wire state for the popup, or `null` when the kind must not surface.
 */
export function buildFilesPromptControlState(
    fp: FilesPromptState,
    expiresAt: number
): Record<string, unknown> | null {
    if (fp.kind === "need-destinations") {
        const destinations = (Array.isArray(fp.destinations) ? fp.destinations : [])
            .map((d) => String(d || "").trim())
            .filter(Boolean);
        const size = formatFilesBytes(fp.totalBytes);
        const preview = destinations.length
            ? `Send ${fp.fileCount} file(s) (${size}) to ${destinations.join(", ")}?`
            : `Send ${fp.fileCount} file(s) (${size})? No destinations (DST) configured in Settings.`;
        return {
            id: `send:${fp.transferId}`,
            kind: "outbound",
            mode: "ask",
            textPreview: preview,
            text: preview,
            textLength: preview.length,
            hasImage: false,
            assetHash: "",
            assetMimeType: "",
            assetSize: 0,
            showErase: false,
            showUndo: false,
            expiresAt,
            dismissMs: 120_000,
            imageThumbDataUrl: "",
            imageThumbPath: "",
            sender: "",
            targets: [],
            domain: "files-send",
            transferId: fp.transferId,
            destinations
        };
    }

    if (fp.kind === "accept") {
        const preview =
            `${fp.fileCount} file(s) from ${fp.sender || "peer"}` +
            ` (${formatFilesBytes(fp.totalBytes)}) — Accept to download`;
        return {
            id: fp.transferId,
            kind: "inbound",
            mode: "ask",
            textPreview: preview,
            text: preview,
            textLength: preview.length,
            hasImage: false,
            assetHash: "",
            assetMimeType: "",
            assetSize: 0,
            showErase: false,
            showUndo: false,
            expiresAt,
            dismissMs: 120_000,
            imageThumbDataUrl: "",
            imageThumbPath: "",
            sender: String(fp.sender || ""),
            targets: [],
            domain: "files",
            transferId: fp.transferId
        };
    }

    if (fp.kind === "ready") {
        const names = (fp.paths || [])
            .map((p) => {
                try {
                    return path.basename(p);
                } catch {
                    return "";
                }
            })
            .filter(Boolean)
            .slice(0, 3);
        const nameHint = names.length
            ? names.join(", ") + (fp.fileCount > names.length ? "…" : "")
            : `${fp.fileCount} file(s)`;
        const preview = fp.copied
            ? `Ready: ${nameHint} — Open File / Open in Folder`
            : `Ready: ${nameHint} — Open / Copy / Folder`;
        return {
            id: `ready:${fp.transferId}`,
            kind: "inbound",
            // WHY: mode=ask + domain=files-ready → toast shows Copy;
            // mode=notify → already auto-copied (Copy hidden).
            mode: fp.copied ? "notify" : "ask",
            textPreview: preview,
            text: preview,
            textLength: preview.length,
            hasImage: false,
            assetHash: "",
            assetMimeType: "",
            assetSize: 0,
            showErase: false,
            showUndo: false,
            expiresAt,
            dismissMs: 90_000,
            imageThumbDataUrl: "",
            imageThumbPath: "",
            sender: String(fp.sender || ""),
            targets: [],
            domain: "files-ready",
            transferId: fp.transferId,
            copied: Boolean(fp.copied),
            landingDir: String(fp.landingDir || ""),
            paths: Array.isArray(fp.paths) ? fp.paths.slice(0, 16) : []
        };
    }

    return null;
}
