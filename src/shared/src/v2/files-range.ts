/*
 * Filename: files-range.ts
 * FullPath: modules/projects/cwsp-shared/src/v2/files-range.ts
 * Reason for changes: one HTTP Range parser for every files-blob GET server
 * (desk Control, Cap Control, gateway `/files/blob`) so resume and partial
 * refetch behave identically on all three. Pure: no I/O, no platform APIs.
 */

/** Inclusive byte range inside a blob. */
export interface FilesByteRange {
    start: number;
    end: number;
}

export type FilesRangeResult =
    /** No (or ignorable) Range header — serve the whole blob with 200. */
    | { kind: "full" }
    /** Serve 206 with exactly this slice. */
    | { kind: "range"; start: number; end: number }
    /** Valid Range syntax that cannot be satisfied — 416. */
    | { kind: "unsatisfiable" };

const RANGE_PREFIX = /^bytes=/i;
const RANGE_SPEC = /^(\d*)-(\d*)$/;

/**
 * Parse a single-range `Range: bytes=…` header against a known blob size.
 *
 * COMPAT: anything a server may ignore per RFC 9110 (no header, other units,
 * multi-range, malformed spec) resolves to `full` — a receiver that asked for a
 * slice then simply gets the whole blob and still verifies it. Only a
 * well-formed range that falls outside the blob is `unsatisfiable`.
 */
export function parseFilesByteRange(
    header: string | undefined | null,
    size: number,
): FilesRangeResult {
    const raw = String(header ?? "").trim();
    if (!raw || !RANGE_PREFIX.test(raw)) return { kind: "full" };
    const spec = raw.slice(raw.indexOf("=") + 1).trim();
    if (spec.includes(",")) return { kind: "full" };
    const match = RANGE_SPEC.exec(spec);
    if (!match) return { kind: "full" };
    const [, first, last] = match;
    if (first === "" && last === "") return { kind: "full" };

    const total = Number.isSafeInteger(size) && size > 0 ? size : 0;
    if (total === 0) return { kind: "unsatisfiable" };

    if (first === "") {
        // Suffix form `bytes=-N`: the last N bytes.
        const suffix = Number(last);
        if (!Number.isSafeInteger(suffix) || suffix <= 0) return { kind: "unsatisfiable" };
        return { kind: "range", start: Math.max(0, total - suffix), end: total - 1 };
    }

    const start = Number(first);
    if (!Number.isSafeInteger(start) || start < 0) return { kind: "full" };
    if (start >= total) return { kind: "unsatisfiable" };
    if (last === "") return { kind: "range", start, end: total - 1 };
    const end = Number(last);
    if (!Number.isSafeInteger(end) || end < start) return { kind: "full" };
    return { kind: "range", start, end: Math.min(end, total - 1) };
}

/** `Content-Range` value for a 206 response. */
export function formatFilesContentRange(range: FilesByteRange, size: number): string {
    return `bytes ${range.start}-${range.end}/${size}`;
}

/** `Content-Range` value for a 416 response. */
export function formatFilesUnsatisfiedRange(size: number): string {
    return `bytes */${Math.max(0, size)}`;
}
