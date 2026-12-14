/*
 * Optional per-batch integrity manifest: planning, validation, and the
 * offer round trip. WHY: receivers verify chunk by chunk and refetch only what
 * is missing/corrupt; a malformed manifest must never fail an offer.
 */

import assert from "node:assert/strict";
import test from "node:test";
import { createHash } from "node:crypto";

import {
    CHUNK_MANIFEST_MAX_CHUNKS,
    CHUNK_MANIFEST_MAX_SIZE,
    CHUNK_MANIFEST_MIN_SIZE,
} from "../src/v2/files-constants.ts";
import {
    chunkManifestCount,
    chunkManifestRange,
    isSha256Hex,
    normalizeChunkManifest,
    planChunkManifestSize,
} from "../src/v2/files-manifest.ts";
import { buildFilesOfferPacket, parseFilesOfferPayload } from "../src/v2/files.ts";

const MiB = 1024 * 1024;
const GiB = 1024 * MiB;
const sha = (bytes: Buffer): string => createHash("sha256").update(bytes).digest("hex");

test("planChunkManifestSize skips small batches and caps the chunk count", () => {
    assert.equal(planChunkManifestSize(0), null);
    assert.equal(planChunkManifestSize(CHUNK_MANIFEST_MIN_SIZE), null);
    assert.equal(planChunkManifestSize(20 * MiB), MiB);
    assert.equal(planChunkManifestSize(1 * GiB), 4 * MiB);
    assert.equal(planChunkManifestSize(8 * GiB), 32 * MiB);
    // Beyond the chunk-size cap a manifest would exceed the chunk-count cap.
    assert.equal(planChunkManifestSize(64 * GiB), null);
    for (const size of [20 * MiB, 1 * GiB, 8 * GiB]) {
        const chunkSize = planChunkManifestSize(size)!;
        assert.ok(chunkSize >= CHUNK_MANIFEST_MIN_SIZE && chunkSize <= CHUNK_MANIFEST_MAX_SIZE);
        assert.ok(chunkManifestCount(size, chunkSize) <= CHUNK_MANIFEST_MAX_CHUNKS);
    }
});

test("chunkManifestRange returns inclusive bounds and rejects out-of-range indexes", () => {
    assert.deepEqual(chunkManifestRange(10, 4, 0), { start: 0, end: 3 });
    assert.deepEqual(chunkManifestRange(10, 4, 1), { start: 4, end: 7 });
    assert.deepEqual(chunkManifestRange(10, 4, 2), { start: 8, end: 9 });
    assert.equal(chunkManifestRange(10, 4, 3), null);
    assert.equal(chunkManifestRange(10, 4, -1), null);
    assert.equal(chunkManifestRange(0, 4, 0), null);
    assert.equal(chunkManifestCount(10, 4), 3);
});

test("normalizeChunkManifest accepts only a consistent sha256 manifest", () => {
    const hashes = [sha(Buffer.from("a")), sha(Buffer.from("b")), sha(Buffer.from("c"))];
    assert.deepEqual(
        normalizeChunkManifest(4, hashes, 10),
        { chunkSize: 4, chunkHashes: hashes },
    );
    // Upper-case hex is canonicalized to lower-case.
    assert.deepEqual(
        normalizeChunkManifest(4, [hashes[0]!.toUpperCase()], 4),
        { chunkSize: 4, chunkHashes: [hashes[0]!] },
    );
    assert.equal(normalizeChunkManifest(4, hashes.slice(0, 2), 10), undefined, "wrong count");
    assert.equal(normalizeChunkManifest(4, ["abc"], 4), undefined, "not sha256");
    assert.equal(normalizeChunkManifest(4, [], 4), undefined, "empty");
    assert.equal(normalizeChunkManifest(0, hashes, 10), undefined, "chunkSize 0");
    assert.equal(normalizeChunkManifest(4, hashes, 0), undefined, "empty batch");
    assert.equal(isSha256Hex(hashes[0]), true);
    assert.equal(isSha256Hex("abc"), false);
});

const offerWith = (batch: Record<string, unknown>) => ({
    transferId: "tr-m",
    sender: "L-110",
    createdAt: 1,
    expiresAt: 2,
    summary: { fileCount: 1, totalBytes: 10 },
    batches: [{
        batchId: "b0",
        index: 0,
        count: 1,
        kind: "raw",
        asset: {
            hash: sha(Buffer.from("0123456789")),
            name: "b0.bin",
            mimeType: "application/octet-stream",
            size: 10,
            source: "url",
            url: "https://example.test/files/blob/tr-m/b0",
        },
        files: [{ name: "b0.bin", size: 10 }],
        ...batch,
    }],
});

test("offer round trip keeps a valid manifest", () => {
    const chunkHashes = [sha(Buffer.from("0123")), sha(Buffer.from("4567")), sha(Buffer.from("89"))];
    const packet = buildFilesOfferPacket(offerWith({ chunkSize: 4, chunkHashes }));
    const parsed = parseFilesOfferPayload(packet.payload);
    assert.ok(parsed);
    assert.equal(parsed.batches[0]!.chunkSize, 4);
    assert.deepEqual(parsed.batches[0]!.chunkHashes, chunkHashes);
});

test("offer round trip drops a malformed manifest but keeps the offer", () => {
    const packet = buildFilesOfferPacket(
        offerWith({ chunkSize: 4, chunkHashes: [sha(Buffer.from("0123"))] }),
    );
    const parsed = parseFilesOfferPayload(packet.payload);
    assert.ok(parsed, "a bad manifest must not reject the offer");
    assert.equal(parsed.batches[0]!.chunkSize, undefined);
    assert.equal(parsed.batches[0]!.chunkHashes, undefined);
});
