/*
 * Filename: files-hub-resume.test.ts
 * FullPath: apps/CWSP-reborn/src/backend/node/shared/neutralino/files-hub-resume.test.ts
 * Reason for changes: resumable Accept — a dropped connection continues with
 * Range instead of restarting, a corrupt chunk is refetched alone (manifest),
 * and a part left by a failed Accept is reused by a later Accept of the same
 * bytes (content-addressed resume store).
 */

import assert from "node:assert/strict";
import test from "node:test";
import { createServer, type Server } from "node:http";
import { createHash, randomBytes } from "node:crypto";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { createFilesHub } from "./files-hub.ts";
import { buildFilesOfferPacket } from "@fest-lib/cwsp-shared/v2/index.ts";

const MiB = 1024 * 1024;
const sha = (bytes: Buffer): string => createHash("sha256").update(bytes).digest("hex");

type Behaviour = {
    body: Buffer;
    /** Requests 1..n: write this many bytes, then kill the socket mid-body. */
    dropFirstRequestsAfter?: { count: number; bytes: number };
    /** After a dropped request, answer every later request with 503. */
    refuseAfterDrop?: boolean;
    /** Full (non-Range) responses corrupt this chunk. */
    corruptChunk?: { index: number; chunkSize: number };
};

type RangeServer = {
    url: string;
    requests: { range?: string }[];
    close: () => Promise<void>;
};

async function startRangeServer(behaviour: Behaviour): Promise<RangeServer> {
    const requests: { range?: string }[] = [];
    const server: Server = createServer((req, res) => {
        const total = behaviour.body.length;
        const rangeHeader = typeof req.headers.range === "string" ? req.headers.range : undefined;
        requests.push({ range: rangeHeader });
        const drop = behaviour.dropFirstRequestsAfter;
        if (behaviour.refuseAfterDrop && drop && requests.length > drop.count) {
            res.writeHead(503, { "Content-Type": "text/plain" });
            res.end("unavailable");
            return;
        }
        let start = 0;
        let end = total - 1;
        let partial = false;
        const match = rangeHeader ? /^bytes=(\d+)-(\d*)$/.exec(rangeHeader) : null;
        if (match) {
            start = Number(match[1]);
            end = match[2] ? Math.min(Number(match[2]), total - 1) : total - 1;
            if (start >= total) {
                res.writeHead(416, { "Content-Range": `bytes */${total}` });
                res.end();
                return;
            }
            partial = true;
        }
        const out = Buffer.from(behaviour.body.subarray(start, end + 1));
        if (!partial && behaviour.corruptChunk) {
            const at = behaviour.corruptChunk.index * behaviour.corruptChunk.chunkSize;
            if (at < out.length) out[at] = out[at]! ^ 0xff;
        }
        res.writeHead(partial ? 206 : 200, {
            "Content-Type": "application/octet-stream",
            "Content-Length": String(out.length),
            "Accept-Ranges": "bytes",
            ...(partial ? { "Content-Range": `bytes ${start}-${end}/${total}` } : {}),
        });
        if (drop && requests.length <= drop.count && out.length > 1) {
            // Flush the partial slice, then kill the socket: the client sees a
            // truncated body with every sent byte on disk.
            const partialBytes = Math.min(drop.bytes, out.length - 1);
            res.write(out.subarray(0, partialBytes), () => {
                res.socket?.destroy();
            });
            return;
        }
        res.end(out);
    });
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
    const port = (server.address() as { port: number }).port;
    return {
        url: `http://127.0.0.1:${port}/service/files-blob/t/b?token=x`,
        requests,
        close: () => new Promise<void>((resolve) => server.close(() => resolve())),
    };
}

function offerFor(
    transferId: string,
    url: string,
    body: Buffer,
    manifest?: { chunkSize: number; chunkHashes: string[] },
) {
    return buildFilesOfferPacket({
        transferId,
        sender: "L-196",
        destinations: ["L-110"],
        createdAt: Date.now(),
        expiresAt: Date.now() + 60_000,
        summary: { fileCount: 1, totalBytes: body.length },
        batches: [{
            batchId: `${transferId}-0`,
            index: 0,
            count: 1,
            kind: "raw",
            asset: {
                hash: sha(body),
                name: "blob.bin",
                mimeType: "application/octet-stream",
                size: body.length,
                source: "url",
                url,
            },
            files: [{ name: "blob.bin", size: body.length }],
            ...(manifest ?? {}),
        }],
    });
}

function hubFor(root: string, sent: { what: string }[]) {
    return createFilesHub({
        stageRoot: join(root, "stage"),
        landingRoot: join(root, "in"),
        acceptMode: "manual",
        senderId: "L-110",
        sendPacket: async (packet) => {
            sent.push(packet as { what: string });
        },
        getBlob: async () => {
            throw new Error("adapter fallback must not be used when bytes are on disk");
        },
    });
}

test("accept resumes with Range after a mid-stream connection drop", async () => {
    const root = await mkdtemp(join(tmpdir(), "cwsp-fh-resume-"));
    const body = randomBytes(3 * MiB);
    const server = await startRangeServer({ body, dropFirstRequestsAfter: { count: 1, bytes: MiB } });
    const sent: { what: string }[] = [];
    const hub = hubFor(root, sent);
    try {
        await hub.handleIncomingOffer(offerFor("res-1", server.url, body));
        await hub.acceptIncomingOffer("res-1");
        const landed = await readFile(join(root, "in", "res-1", "blob.bin"));
        assert.ok(landed.equals(body), "landed bytes must equal the source");
        assert.ok(server.requests.length >= 2, "a dropped GET must be retried");
        const retry = server.requests[1]?.range;
        assert.ok(retry && /^bytes=\d+-$/.test(retry), `retry must resume, got ${retry}`);
        assert.ok(
            Number(/^bytes=(\d+)-$/.exec(retry)?.[1] ?? 0) > 0,
            `resume offset must be > 0, requests=${JSON.stringify(server.requests)}`,
        );
        assert.ok(sent.some((p) => p.what === "files:done"));
    } finally {
        await server.close();
        await rm(root, { recursive: true, force: true });
    }
});

test("accept refetches only the corrupt chunk named by the manifest", async () => {
    const root = await mkdtemp(join(tmpdir(), "cwsp-fh-repair-"));
    const body = randomBytes(3 * MiB);
    const chunkSize = MiB;
    const chunkHashes = [0, 1, 2].map((i) =>
        sha(body.subarray(i * chunkSize, Math.min((i + 1) * chunkSize, body.length))),
    );
    const server = await startRangeServer({
        body,
        corruptChunk: { index: 1, chunkSize },
    });
    const sent: { what: string }[] = [];
    const hub = hubFor(root, sent);
    try {
        await hub.handleIncomingOffer(
            offerFor("rep-1", server.url, body, { chunkSize, chunkHashes }),
        );
        await hub.acceptIncomingOffer("rep-1");
        const landed = await readFile(join(root, "in", "rep-1", "blob.bin"));
        assert.ok(landed.equals(body), "repaired bytes must equal the source");
        const repair = server.requests.find((r) => r.range === `bytes=${MiB}-${2 * MiB - 1}`);
        assert.ok(repair, `expected a bounded refetch of chunk 1, saw ${JSON.stringify(server.requests)}`);
        assert.equal(server.requests.length, 2, "only the bad chunk may be refetched");
        assert.ok(sent.some((p) => p.what === "files:done"));
    } finally {
        await server.close();
        await rm(root, { recursive: true, force: true });
    }
});

test("a part left by a failed Accept is reused by a later Accept of the same bytes", async () => {
    const root = await mkdtemp(join(tmpdir(), "cwsp-fh-cross-"));
    const body = randomBytes(3 * MiB);
    const chunkSize = MiB;
    const chunkHashes = [0, 1, 2].map((i) =>
        sha(body.subarray(i * chunkSize, Math.min((i + 1) * chunkSize, body.length))),
    );
    const failing = await startRangeServer({
        body,
        dropFirstRequestsAfter: { count: 1, bytes: 2 * MiB },
        refuseAfterDrop: true,
    });
    const sent: { what: string }[] = [];
    const hub = hubFor(root, sent);
    try {
        await hub.handleIncomingOffer(
            offerFor("cross-1", failing.url, body, { chunkSize, chunkHashes }),
        );
        await assert.rejects(() => hub.acceptIncomingOffer("cross-1"));
        assert.ok(!sent.some((p) => p.what === "files:done"), "a failed Accept must not report done");

        // Second share of the same bytes from a healthy server.
        const healthy = await startRangeServer({ body });
        try {
            await hub.handleIncomingOffer(
                offerFor("cross-2", healthy.url, body, { chunkSize, chunkHashes }),
            );
            await hub.acceptIncomingOffer("cross-2");
            const landed = await readFile(join(root, "in", "cross-2", "blob.bin"));
            assert.ok(landed.equals(body), "resumed bytes must equal the source");
            const first = healthy.requests[0]?.range;
            assert.ok(
                Number(/^bytes=(\d+)-$/.exec(first ?? "")?.[1] ?? 0) >= chunkSize,
                `the healthy server must be asked to resume, got ${first}`,
            );
            // The whole batch was never re-downloaded: first request was a resume.
            assert.ok(sent.some((p) => p.what === "files:done"));
        } finally {
            await healthy.close();
        }
    } finally {
        await failing.close();
        await rm(root, { recursive: true, force: true });
    }
});

test("without a manifest a corrupt batch fails and is not reported done", async () => {
    const root = await mkdtemp(join(tmpdir(), "cwsp-fh-nomanifest-"));
    const body = randomBytes(3 * MiB);
    const server = await startRangeServer({
        body,
        corruptChunk: { index: 1, chunkSize: MiB },
    });
    const sent: { what: string }[] = [];
    const hub = hubFor(root, sent);
    try {
        await hub.handleIncomingOffer(offerFor("nom-1", server.url, body));
        await assert.rejects(
            () => hub.acceptIncomingOffer("nom-1"),
            /CWSP_FILES_HASH_MISMATCH/,
        );
        assert.ok(!sent.some((p) => p.what === "files:done"));
        assert.ok(sent.some((p) => p.what === "files:error"));
    } finally {
        await server.close();
        await rm(root, { recursive: true, force: true });
    }
});
