/*
 * Filename: index.ts
 * FullPath: apps/CWSP-reborn/runtime/endpoint/server-v2/protocol/http/routers/files/index.ts
 * Change date and time: 14.43.00_21.07.2026
 * Reason for changes: Wave 2 Task 3 — HTTP `/files/blob` router exposing the
 * TTL-gated on-disk blob store over PUT/GET/HEAD/DELETE. Auth is a per-batch
 * HMAC token carried via `?token=` or `X-CWSP-Files-Token`; the store mints one
 * on PUT when the caller omits it. Status mapping: bad/missing token -> 401,
 * missing blob -> 404, expired-but-valid token -> 410 (lazy GC), success -> 200.
 *   2026-12-14 (stage 2): PUT streams the request body to disk and GET streams
 *   from disk with `Range` support (206 / 416) — a gateway mirror must never
 *   hold a whole batch in RAM, and receivers need byte-range resume.
 *
 * INVARIANT: this router must NOT register a wildcard content-type parser —
 * doing so would hijack JSON/text parsing for every other router mounted on
 * the shared server-v2 app. Only `application/octet-stream` is claimed, and it
 * is claimed as a STREAM (never buffered).
 */

import { createReadStream } from "node:fs";
import type { Readable } from "node:stream";

import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";

import {
    createFilesBlobStore,
    type FilesBlobStore
} from "../../../../files/blob-store.ts";
import {
    formatFilesContentRange,
    formatFilesUnsatisfiedRange,
    parseFilesByteRange,
} from "../../../../../shared/v2/files-range.ts";

const FILES_TOKEN_HEADER = "X-CWSP-Files-Token";
const FILES_UPLOAD_SECRET_HEADER = "X-CWSP-Files-Upload-Secret";
const OCTET_STREAM = "application/octet-stream";

function queryValue(request: FastifyRequest, name: string): string | undefined {
    const query = request.query as Record<string, unknown> | undefined;
    const value = query?.[name];
    return typeof value === "string" && value.length > 0 ? value : undefined;
}

function headerValue(request: FastifyRequest, name: string): string | undefined {
    const headers = request.headers as Record<string, string | string[] | undefined> | undefined;
    const value = headers?.[name.toLowerCase()];
    if (typeof value === "string") return value.length > 0 ? value : undefined;
    return Array.isArray(value) && typeof value[0] === "string" && value[0].length > 0
        ? value[0]
        : undefined;
}

/**
 * Resolve the per-request blob token. `?token=` wins over the header so a
 * caller can hand a fetch URL to a peer without forcing a header.
 */
function resolveToken(request: FastifyRequest): string | undefined {
    return queryValue(request, "token") ?? headerValue(request, FILES_TOKEN_HEADER);
}

/**
 * Resolve the per-request PUT upload secret. `?uploadSecret=` wins over the
 * header for symmetry with `resolveToken`. WHY: a sender re-PUTting a batch
 * may carry the secret in the query so the same URL works for the follow-up.
 */
function resolveUploadSecret(request: FastifyRequest): string | undefined {
    return queryValue(request, "uploadSecret") ?? headerValue(request, FILES_UPLOAD_SECRET_HEADER);
}

/**
 * Map a `FilesBlobGetStatus` to an HTTP status code. WHY: the store exposes a
 * discriminated status so the router can return 401/404/410 precisely instead
 * of collapsing all failures to 404.
 */
function statusToHttp(status: "ok" | "missing" | "expired" | "unauthorized"): number {
    switch (status) {
        case "ok": return 200;
        case "missing": return 404;
        case "expired": return 410;
        case "unauthorized": return 401;
    }
}

/**
 * Parse `Content-Range: bytes <start>-<end>/<total>` (resumable PUT leg).
 * `total` may be `*`. Anything else → null (the PUT is a plain full upload).
 */
function parseContentRange(
    header: string | undefined,
): { start: number; end?: number; total?: number } | null {
    if (!header) return null;
    const match = /^bytes\s+(\d+)-(\d*)\/(\d+|\*)$/i.exec(header.trim());
    if (!match) return null;
    const start = Number(match[1]);
    if (!Number.isSafeInteger(start) || start < 0) return null;
    const end = match[2] ? Number(match[2]) : undefined;
    const total = match[3] === "*" ? undefined : Number(match[3]);
    if (end !== undefined && (!Number.isSafeInteger(end) || end < start)) return null;
    if (total !== undefined && !Number.isSafeInteger(total)) return null;
    return { start, end, total };
}

/** Discard an unconsumed body so the response can still flush on the socket. */
function drainBody(body: unknown): void {
    const stream = body as { resume?: () => void } | undefined;
    try {
        stream?.resume?.();
    } catch {
        /* best-effort */
    }
}

/**
 * Register the `/files/blob/:transferId/:batchId` routes on a Fastify app.
 *
 * NOTE: unlike the clipboard/dispatch routers this registrar does NOT require
 * a runtimeContext — it builds a default `createFilesBlobStore()` when none is
 * supplied. Inject tests may pass `runtimeContext.filesBlobStore` to root the
 * store in a temp dir; production wiring passes the shared store the same way.
 */
export const registerFilesHttpRouter = async (
    app: FastifyInstance,
    runtimeContext?: { filesBlobStore?: FilesBlobStore } & Record<string, unknown>
): Promise<void> => {
    // WHY: a single store instance per app; the secret lives inside it and is
    // never exposed to the router. Tests override via runtimeContext.
    const store: FilesBlobStore = runtimeContext?.filesBlobStore ?? createFilesBlobStore();

    // Claim only `application/octet-stream`, and hand the RAW STREAM to the
    // handler. COMPAT: a wildcard here would break JSON/text parsing for sibling
    // routers on the shared app; buffering here would put a whole mirror in RAM.
    app.addContentTypeParser(
        OCTET_STREAM,
        (_request, payload, done) => {
            done(null, payload);
        }
    );

    const routePath = "/files/blob/:transferId/:batchId";
    // Cap for one PUT body. Fastify's bodyLimit does not apply to a stream body,
    // so the store enforces this while writing and the router maps it to 413.
    const filesPutBodyLimit = Number(process.env.CWS_FILES_BLOB_BODY_LIMIT_BYTES || "")
        || (512 * 1024 * 1024);

    // PUT: upload raw bytes. SECURITY: requires a valid upload credential —
    // either a shared upload secret (X-CWSP-Files-Upload-Secret / ?uploadSecret=)
    // or a pre-existing per-batch blob token (X-CWSP-Files-Token / ?token=) with
    // a valid HMAC signature. Anonymous PUTs are rejected with 401 so hostile
    // peers cannot fill the on-disk store. When the caller omits a token, the
    // store mints one and returns it.
    app.put(routePath, async (request, reply: FastifyReply) => {
        const { transferId, batchId } = request.params as { transferId: string; batchId: string };
        const body = request.body as Readable | undefined;
        const providedToken = resolveToken(request);
        const providedUploadSecret = resolveUploadSecret(request);

        const authorized = store.authorizePut({
            transferId,
            batchId,
            token: providedToken,
            uploadSecret: providedUploadSecret
        });
        if (!authorized) {
            drainBody(body);
            return reply.code(401).send({ ok: false, error: "unauthorized-upload" });
        }
        if (!body || typeof body.pipe !== "function") {
            return reply.code(400).send({ ok: false, error: "stream-body-required" });
        }

        // Resumable leg: Content-Range appends at an offset in the upload part.
        const contentRange = parseContentRange(headerValue(request, "content-range"));
        if (contentRange) {
            try {
                const result = await store.appendStream({
                    transferId,
                    batchId,
                    source: body,
                    offset: contentRange.start,
                    total: contentRange.total,
                    token: providedToken,
                    maxBytes: filesPutBodyLimit
                });
                return reply.code(result.complete ? 200 : 202).send({
                    ok: true,
                    token: result.token,
                    size: result.size,
                    offset: result.offset,
                    complete: result.complete
                });
            } catch (err) {
                drainBody(body);
                const message = err instanceof Error ? err.message : String(err);
                if (message.startsWith("CWSP_FILES_BLOB_OFFSET_MISMATCH")) {
                    const offset = await store.uploadOffset(transferId, batchId);
                    return reply
                        .code(409)
                        .header("upload-offset", String(offset))
                        .send({ ok: false, error: "offset-mismatch", offset });
                }
                const tooLarge = message === "CWSP_FILES_BLOB_TOO_LARGE";
                return reply
                    .code(tooLarge ? 413 : 500)
                    .send({ ok: false, error: tooLarge ? "blob-too-large" : "upload-failed" });
            }
        }

        try {
            const result = await store.putStream({
                transferId,
                batchId,
                source: body,
                token: providedToken,
                maxBytes: filesPutBodyLimit
            });
            return reply.code(200).send({
                ok: true,
                token: result.token,
                size: result.size
            });
        } catch (err) {
            drainBody(body);
            const tooLarge = err instanceof Error && err.message === "CWSP_FILES_BLOB_TOO_LARGE";
            return reply
                .code(tooLarge ? 413 : 500)
                .send({ ok: false, error: tooLarge ? "blob-too-large" : "upload-failed" });
        }
    });

    // GET upload-offset: how many bytes of a resumable upload already landed.
    // SECURITY: same credential as PUT — offsets are only for uploaders.
    app.get(`${routePath}/upload-offset`, async (request, reply: FastifyReply) => {
        const { transferId, batchId } = request.params as { transferId: string; batchId: string };
        const authorized = store.authorizePut({
            transferId,
            batchId,
            token: resolveToken(request),
            uploadSecret: resolveUploadSecret(request)
        });
        if (!authorized) {
            return reply.code(401).send({ ok: false, error: "unauthorized-upload" });
        }
        const offset = await store.uploadOffset(transferId, batchId);
        return reply.code(200).send({ ok: true, offset });
    });

    // GET: stream the blob bytes back to the caller, honouring a single
    // `Range: bytes=…` (206 / 416) so receivers can resume or refetch a slice.
    // WHY: `exposeHeadRoute: false` here because we register an explicit HEAD
    // handler below with cheaper no-body semantics (no file read at all).
    app.get(routePath, { exposeHeadRoute: false }, async (request, reply: FastifyReply) => {
        const { transferId, batchId } = request.params as { transferId: string; batchId: string };
        const token = resolveToken(request);

        const opened = await store.open({
            transferId,
            batchId,
            token: token ?? ""
        });
        if (opened.status !== "ok" || !opened.path) {
            return reply.code(statusToHttp(opened.status)).send();
        }

        const range = parseFilesByteRange(headerValue(request, "range"), opened.size);
        if (range.kind === "unsatisfiable") {
            return reply
                .code(416)
                .header("accept-ranges", "bytes")
                .header("content-range", formatFilesUnsatisfiedRange(opened.size))
                .send();
        }

        const partial = range.kind === "range";
        const start = partial ? range.start : 0;
        const end = partial ? range.end : Math.max(0, opened.size - 1);
        const length = opened.size === 0 ? 0 : end - start + 1;

        reply
            .code(partial ? 206 : 200)
            .header("content-type", OCTET_STREAM)
            .header("content-length", String(length))
            .header("accept-ranges", "bytes");
        if (partial) {
            reply.header("content-range", formatFilesContentRange({ start, end }, opened.size));
        }
        if (length === 0) {
            return reply.send();
        }
        const stream = createReadStream(opened.path, { start, end });
        // WHY: a peer that walks away mid-transfer must not keep the file open.
        reply.raw.on("close", () => stream.destroy());
        return reply.send(stream);
    });

    // HEAD: same status as GET, no body. Used as a cheap readiness/probe.
    app.head(routePath, async (request, reply: FastifyReply) => {
        const { transferId, batchId } = request.params as { transferId: string; batchId: string };
        const token = resolveToken(request);

        const opened = await store.open({
            transferId,
            batchId,
            token: token ?? ""
        });
        if (opened.status !== "ok") {
            return reply.code(statusToHttp(opened.status)).send();
        }
        return reply
            .code(200)
            .header("content-type", OCTET_STREAM)
            .header("content-length", String(opened.size))
            .header("accept-ranges", "bytes")
            .send();
    });

    // DELETE: sender cancel / GC. Gated by the same token as GET so a hostile
    // peer cannot wipe another peer's batch. Expired/missing blobs report 410/404
    // for symmetry with GET; a valid token over an existing blob deletes and 200s.
    app.delete(routePath, async (request, reply: FastifyReply) => {
        const { transferId, batchId } = request.params as { transferId: string; batchId: string };
        const token = resolveToken(request);

        const opened = await store.open({
            transferId,
            batchId,
            token: token ?? ""
        });
        if (opened.status !== "ok") {
            return reply.code(statusToHttp(opened.status)).send();
        }
        await store.delete(transferId, batchId);
        return reply.code(200).send({ ok: true });
    });
};
