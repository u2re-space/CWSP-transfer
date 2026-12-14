/*
 * Filename: control-files-blob.test.ts
 * FullPath: apps/CWSP-reborn/src/backend/node/shared/neutralino/control-files-blob.test.ts
 * Reason for changes: stage 2 — the desk Control blob GET must honour a single
 * `Range` (206 / 416) so Cap Accept can resume or refetch a slice, and must
 * keep serving the whole blob for any header a server may ignore.
 */

import assert from "node:assert/strict";
import test from "node:test";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { AddressInfo } from "node:net";

import { createNeutralinoControlServer } from "./control.ts";

const BODY = "0123456789";
const URL_PATH = "/service/files-blob/tr-1/b-0?token=tok";

async function withBlobServer(
    run: (baseUrl: string) => Promise<void>,
    blob: { inMemory?: boolean } = {},
): Promise<void> {
    const dir = await mkdtemp(join(tmpdir(), "cwsp-control-blob-"));
    const filePath = join(dir, "blob.bin");
    await writeFile(filePath, BODY);
    const cwd = process.cwd();
    // The control server persists its device code / public token under cwd `.data`.
    process.chdir(dir);
    const server = await createNeutralinoControlServer({
        backend: { get: async () => ({}), patch: async () => ({}) } as never,
        host: "127.0.0.1",
        port: 0,
        onFilesBlobGet: async (_transferId, _batchId, token) => {
            if (token !== "tok") return null;
            return blob.inMemory
                ? {
                    bytes: Buffer.from(BODY),
                    mimeType: "application/octet-stream",
                    name: "blob.bin",
                }
                : {
                    filePath,
                    size: BODY.length,
                    mimeType: "application/octet-stream",
                    name: "blob.bin",
                };
        },
    });
    const port = (server.server.address() as AddressInfo).port;
    try {
        await run(`http://127.0.0.1:${port}`);
    } finally {
        await server.close();
        process.chdir(cwd);
        await rm(dir, { recursive: true, force: true });
    }
}

test("files-blob GET without Range serves the whole blob and advertises Accept-Ranges", async () => {
    await withBlobServer(async (base) => {
        const res = await fetch(base + URL_PATH);
        assert.equal(res.status, 200);
        assert.equal(res.headers.get("accept-ranges"), "bytes");
        assert.equal(res.headers.get("content-length"), String(BODY.length));
        assert.equal(await res.text(), BODY);
    });
});

test("files-blob GET with a closed Range returns 206 and exactly that slice", async () => {
    await withBlobServer(async (base) => {
        const res = await fetch(base + URL_PATH, { headers: { range: "bytes=2-4" } });
        assert.equal(res.status, 206);
        assert.equal(res.headers.get("content-range"), "bytes 2-4/10");
        assert.equal(res.headers.get("content-length"), "3");
        assert.equal(await res.text(), "234");
    });
});

test("files-blob GET with an open-ended Range resumes from the offset", async () => {
    await withBlobServer(async (base) => {
        const res = await fetch(base + URL_PATH, { headers: { range: "bytes=7-" } });
        assert.equal(res.status, 206);
        assert.equal(res.headers.get("content-range"), "bytes 7-9/10");
        assert.equal(await res.text(), "789");
    });
});

test("files-blob GET with an unsatisfiable Range is 416", async () => {
    await withBlobServer(async (base) => {
        const res = await fetch(base + URL_PATH, { headers: { range: "bytes=50-" } });
        assert.equal(res.status, 416);
        assert.equal(res.headers.get("content-range"), "bytes */10");
    });
});

test("files-blob HEAD reports the full length without a body", async () => {
    await withBlobServer(async (base) => {
        const res = await fetch(base + URL_PATH, { method: "HEAD" });
        assert.equal(res.status, 200);
        assert.equal(res.headers.get("accept-ranges"), "bytes");
        assert.equal(res.headers.get("content-length"), String(BODY.length));
        assert.equal(await res.text(), "");
    });
});

test("files-blob GET without a token is 401", async () => {
    await withBlobServer(async (base) => {
        const res = await fetch(base + "/service/files-blob/tr-1/b-0");
        assert.equal(res.status, 401);
    });
});

test("files-blob GET slices an in-memory blob the same way", async () => {
    await withBlobServer(async (base) => {
        const res = await fetch(base + URL_PATH, { headers: { range: "bytes=4-6" } });
        assert.equal(res.status, 206);
        assert.equal(res.headers.get("content-range"), "bytes 4-6/10");
        assert.equal(await res.text(), "456");
    }, { inMemory: true });
});
