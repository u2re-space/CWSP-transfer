/*
 * Filename: files-manifest.ts
 * FullPath: modules/projects/cwsp-shared/src/v2/files-manifest.ts
 * Reason for changes: optional per-batch integrity manifest — fixed-size chunks
 * with the sender's sha256 for each — so receivers can verify chunk by chunk
 * and refetch only what is missing or corrupt. Pure: no I/O, no platform APIs.
 */

import {
    CHUNK_MANIFEST_MAX_CHUNKS,
    CHUNK_MANIFEST_MAX_SIZE,
    CHUNK_MANIFEST_MIN_SIZE,
} from "./files-constants.ts";

const SHA256_HEX_RE = /^[0-9a-f]{64}$/i;

/** Only full sha256 hex is a verifiable digest. */
export function isSha256Hex(value: unknown): value is string {
    return typeof value === "string" && SHA256_HEX_RE.test(value);
}

/**
 * Pick the manifest chunk size for a batch, or `null` when a manifest would
 * not pay for itself (a whole-blob sha256 already covers a small batch) or
 * cannot fit the chunk cap.
 * INVARIANT: a batch never gets more than {@link CHUNK_MANIFEST_MAX_CHUNKS}
 * chunks, so the offer stays small (≈ 17 KB of hashes at the cap).
 */
export function planChunkManifestSize(batchSize: number): number | null {
    if (!Number.isSafeInteger(batchSize) || batchSize <= CHUNK_MANIFEST_MIN_SIZE) {
        return null;
    }
    const perChunk = Math.ceil(batchSize / CHUNK_MANIFEST_MAX_CHUNKS);
    const rounded = Math.ceil(perChunk / CHUNK_MANIFEST_MIN_SIZE) * CHUNK_MANIFEST_MIN_SIZE;
    return rounded > CHUNK_MANIFEST_MAX_SIZE ? null : rounded;
}

/** Number of chunks a batch of `batchSize` bytes splits into. */
export function chunkManifestCount(batchSize: number, chunkSize: number): number {
    if (batchSize <= 0 || chunkSize <= 0) return 0;
    return Math.ceil(batchSize / chunkSize);
}

/** Inclusive byte bounds of one chunk, or `null` when the index is out of range. */
export function chunkManifestRange(
    batchSize: number,
    chunkSize: number,
    index: number,
): { start: number; end: number } | null {
    if (batchSize <= 0 || chunkSize <= 0) return null;
    if (!Number.isSafeInteger(index) || index < 0) return null;
    const start = index * chunkSize;
    if (start >= batchSize) return null;
    return { start, end: Math.min(start + chunkSize, batchSize) - 1 };
}

/**
 * Validate an untrusted manifest against the declared batch size.
 * Returns the canonical manifest, or `undefined` when it cannot be trusted —
 * a malformed manifest is dropped, never a reason to fail the offer.
 */
export function normalizeChunkManifest(
    chunkSize: unknown,
    chunkHashes: unknown,
    batchSize: number,
): { chunkSize: number; chunkHashes: string[] } | undefined {
    if (!Number.isSafeInteger(chunkSize) || (chunkSize as number) <= 0) return undefined;
    if (!Array.isArray(chunkHashes) || chunkHashes.length === 0) return undefined;
    if (!chunkHashes.every(isSha256Hex)) return undefined;
    if (chunkHashes.length !== chunkManifestCount(batchSize, chunkSize as number)) {
        return undefined;
    }
    return {
        chunkSize: chunkSize as number,
        chunkHashes: (chunkHashes as string[]).map((hash) => hash.toLowerCase()),
    };
}
