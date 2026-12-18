/*
 * Filename: blob-store.ts
 * FullPath: apps/CWSP-reborn/runtime/endpoint/server-v2/files/blob-store.ts
 * Change date and time: 14.38.00_21.07.2026
 * Reason for changes: Wave 2 Task 1 — TTL-gated on-disk blob store for
 * files-transfer batches. Stores one blob per (transferId, batchId) under a
 * configurable root, mints HMAC tokens that bind (transferId, batchId, expiry)
 * so the HTTP layer can hand out a single-use fetch credential without a
 * session. Missing/expired/bad-token reads return `null`; the HTTP layer maps
 * that to 404/410. Lazy GC on get + optional `sweep()`.
 *
 * Review fix (14.38 21.07.2026): split HMAC signature verification from expiry
 * check so a well-formed expired token (valid HMAC) still triggers lazy GC of
 * blob+meta on `get()` instead of short-circuiting at the token gate and
 * leaking files on disk.
 */

import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { createWriteStream } from "node:fs";
import { mkdir, readdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { Transform, type Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

// WHY: tokens are `exp.base64url(sig)` so verification can reject expired
// tokens before any HMAC work and without a separate metadata file.
const TOKEN_SEP = ".";

export interface FilesBlobStoreOptions {
    rootDir?: string;
    ttlMs?: number;
    // Shared upload secret gating PUT uploads. WHY: the HTTP router must reject
    // anonymous PUTs; this is the credential a sender presents via
    // `X-CWSP-Files-Upload-Secret` (or a valid per-batch blob token). When
    // unset, the store falls back to `CWS_FILES_BLOB_UPLOAD_SECRET` then
    // `CWS_FILES_BLOB_SECRET` env at creation time. SECURITY: never logged.
    uploadSecret?: string;
}

export interface FilesBlobPutInput {
    transferId: string;
    batchId: string;
    bytes: Buffer;
    token?: string;
    expiresAt?: number;
}

export interface FilesBlobPutResult {
    token: string;
    size: number;
    path: string;
}

export interface FilesBlobGetInput {
    transferId: string;
    batchId: string;
    token: string;
}

/**
 * Streaming upload. WHY: a 512 MiB gateway mirror must never become a Buffer —
 * the HTTP router hands the raw request stream straight to the store.
 * `maxBytes` aborts (and discards) an oversized body.
 */
export interface FilesBlobPutStreamInput {
    transferId: string;
    batchId: string;
    source: Readable;
    token?: string;
    expiresAt?: number;
    maxBytes?: number;
}

/**
 * Resumable upload leg: append {@code source} at {@code offset} in the
 * upload part. The part survives a dropped connection; the blob is finalized
 * (renamed into place) only once the declared {@code total} is reached.
 */
export interface FilesBlobAppendInput {
    transferId: string;
    batchId: string;
    source: Readable;
    /** Where this body starts in the blob; must equal the current part length. */
    offset: number;
    /** Declared total size; the upload completes when the part reaches it. */
    total?: number;
    token?: string;
    expiresAt?: number;
    maxBytes?: number;
}

export interface FilesBlobAppendResult extends FilesBlobPutResult {
    /** Bytes now in the upload part (or the blob once complete). */
    offset: number;
    complete: boolean;
}

/**
 * Outcome of a gated `get`. WHY: the HTTP layer must distinguish a bad token
 * (401) from a missing blob (404) and an expired-but-valid token (410). The
 * plain `get()` contract collapses all three to `null`, so `getWithStatus`
 * exposes the discriminated status while keeping the HMAC secret encapsulated
 * inside the store (the router never sees the secret).
 */
export type FilesBlobGetStatus = "ok" | "missing" | "expired" | "unauthorized";

export interface FilesBlobGetResult {
    status: FilesBlobGetStatus;
    bytes: Buffer | null;
}

/** Token-gated handle for streaming reads (Range/206) — no bytes in memory. */
export interface FilesBlobOpenResult {
    status: FilesBlobGetStatus;
    path: string | null;
    size: number;
}

export interface FilesBlobStore {
    put(input: FilesBlobPutInput): Promise<FilesBlobPutResult>;
    putStream(input: FilesBlobPutStreamInput): Promise<FilesBlobPutResult>;
    /** Bytes already received for an in-flight upload (0 when none). */
    uploadOffset(transferId: string, batchId: string): Promise<number>;
    appendStream(input: FilesBlobAppendInput): Promise<FilesBlobAppendResult>;
    get(input: FilesBlobGetInput): Promise<Buffer | null>;
    getWithStatus(input: FilesBlobGetInput): Promise<FilesBlobGetResult>;
    /** Same token/expiry gates as `getWithStatus`, without reading the bytes. */
    open(input: FilesBlobGetInput): Promise<FilesBlobOpenResult>;
    /** True when blob bytes already on disk (Cap/Neu mirror) — skip pull-cache. */
    has(transferId: string, batchId: string): Promise<boolean>;
    delete(transferId: string, batchId?: string): Promise<void>;
    sweep(): Promise<void>;
    // Authorize a PUT upload. Accepts either a shared upload secret (matched
    // in constant time) OR a pre-existing per-batch blob token with a valid
    // HMAC signature for (transferId, batchId). WHY: the HTTP router must gate
    // PUT on a credential so anonymous peers cannot fill the on-disk store.
    authorizePut(input: { transferId: string; batchId: string; token?: string; uploadSecret?: string }): boolean;
}

/**
 * Default blob root. `CWS_FILES_BLOB_DIR` wins; otherwise a process-local
 * `.data/cwsp-files-blobs` under cwd. INVARIANT: never hardcode a production
 * path that would collide across hosts — env override is the supported lever.
 */
function defaultRootDir(): string {
    return process.env.CWS_FILES_BLOB_DIR || join(process.cwd(), ".data", "cwsp-files-blobs");
}

/**
 * Default HMAC secret. SECURITY: production must set `CWS_FILES_BLOB_SECRET`.
 * We fall back to the existing bridge/upstream user-key env if present so a
 * shared-secret deployment reuses one configured value. If none is set we
 * derive a per-process random key (non-persistent: tokens invalidate on
 * restart, which is acceptable for tests but not for multi-process deploys).
 */
function defaultSecret(): string {
    // WHY: Cap mirrors putBlob to gateway using the same client/ecosystem token
    // as WS auth (`CWS_ASSOCIATED_TOKEN`). Prefer an explicit files secret, then
    // bridge keys, then the associated token so WAN Accept works without a new
    // env knob on .200.
    const env = process.env.CWS_FILES_BLOB_SECRET
        || process.env.CWS_BRIDGE_USER_KEY
        || process.env.CWS_UPSTREAM_USER_KEY
        || process.env.CWS_ASSOCIATED_TOKEN
        || process.env.CWS_CLIENT_TOKEN;
    if (env && env.trim()) return env.trim();
    // NOTE: per-process fallback only; logged once by caller if needed.
    return randomBytes(32).toString("hex");
}

function base64url(input: Buffer | string): string {
    return Buffer.from(input).toString("base64url");
}

function fromBase64url(input: string): Buffer {
    return Buffer.from(input, "base64url");
}

/**
 * Mint a bearer token for a batch blob. Format: `<expiresAt>.<hmac>` where
 * hmac = HMAC_SHA256(secret, `transferId|batchId|expiresAt`), both base64url.
 * WHY: binding `batchId` into the MAC means a token issued for one batch
 * cannot be replayed against another batch of the same transfer.
 */
export function mintFilesBlobToken(
    transferId: string,
    batchId: string,
    secret: string,
    expiresAt: number,
): string {
    const payload = `${transferId}|${batchId}|${expiresAt}`;
    const sig = createHmac("sha256", secret).update(payload).digest();
    return `${expiresAt}${TOKEN_SEP}${base64url(sig)}`;
}

/**
 * Parse a blob token and verify only its HMAC signature (NOT expiry).
 * Returns the parsed `expiresAt` on valid shape + signature, or `null` on any
 * malformed input (never throws). WHY: `get()` must distinguish a "valid
 * token that simply expired" from a "bad token" so it can lazy-delete the
 * on-disk blob+meta for the former while leaving unknown tokens alone. Splitting
 * the signature gate from the expiry gate keeps the public `verifyFilesBlobToken`
 * contract intact for callers that only need a boolean.
 */
export function verifyFilesBlobTokenSignature(
    token: string,
    transferId: string,
    batchId: string,
    secret: string,
): number | null {
    if (!token || typeof token !== "string") return null;
    const sep = token.indexOf(TOKEN_SEP);
    if (sep <= 0) return null;
    const expiresStr = token.slice(0, sep);
    const sigB64 = token.slice(sep + 1);
    const expiresAt = Number(expiresStr);
    if (!Number.isFinite(expiresAt)) return null;
    const payload = `${transferId}|${batchId}|${expiresAt}`;
    const expected = createHmac("sha256", secret).update(payload).digest();
    let given: Buffer;
    try {
        given = fromBase64url(sigB64);
    } catch {
        return null;
    }
    if (given.length !== expected.length) return null;
    if (!timingSafeEqual(given, expected)) return null;
    return expiresAt;
}

/**
 * Verify a blob token. Rejects expired tokens and mismatched MACs in constant
 * time. Returns `false` on any malformed input (never throws). Composed from
 * `verifyFilesBlobTokenSignature` so the signature gate stays the single source
 * of truth.
 */
export function verifyFilesBlobToken(
    token: string,
    transferId: string,
    batchId: string,
    secret: string,
): boolean {
    const expiresAt = verifyFilesBlobTokenSignature(token, transferId, batchId, secret);
    if (expiresAt === null) return false;
    return expiresAt > Date.now();
}

function blobPath(rootDir: string, transferId: string, batchId: string): string {
    // WHY: hash the ids so hostile/odd transfer ids cannot escape the root via
    // path traversal, and keep the layout sharded by transfer for easy delete.
    const tHash = createHash("sha256").update(transferId).digest("hex").slice(0, 24);
    const bHash = createHash("sha256").update(batchId).digest("hex").slice(0, 24);
    return join(rootDir, tHash, `${bHash}.blob`);
}

function uploadPath(rootDir: string, transferId: string, batchId: string): string {
    return `${blobPath(rootDir, transferId, batchId)}.upload`;
}

function metaPath(rootDir: string, transferId: string, batchId: string): string {
    const tHash = createHash("sha256").update(transferId).digest("hex").slice(0, 24);
    const bHash = createHash("sha256").update(batchId).digest("hex").slice(0, 24);
    return join(rootDir, tHash, `${bHash}.meta.json`);
}

interface BlobMeta {
    transferId: string;
    batchId: string;
    expiresAt: number;
    size: number;
}

/**
 * Resolve the shared PUT upload secret. `CWS_FILES_BLOB_UPLOAD_SECRET` wins;
 * otherwise we fall back to the blob HMAC secret env (`CWS_FILES_BLOB_SECRET`)
 * so a single configured value can serve both minting and upload gating. WHY:
 * keeps deployment to one env var when a shared secret is acceptable, while
 * still allowing operators to split upload-gating from token-minting.
 */
function resolveUploadSecret(explicit?: string): string {
    if (explicit && explicit.trim()) return explicit.trim();
    const env = process.env.CWS_FILES_BLOB_UPLOAD_SECRET
        || process.env.CWS_FILES_BLOB_SECRET
        || process.env.CWS_ASSOCIATED_TOKEN
        || process.env.CWS_CLIENT_TOKEN
        || process.env.CWS_BRIDGE_USER_KEY;
    return String(env || "").trim();
}

/**
 * Constant-time string compare. WHY: avoid timing oracles on the upload secret
 * even though the blob token path already uses `timingSafeEqual` internally.
 */
function safeEqualStrings(left: string, right: string): boolean {
    const a = Buffer.from(left);
    const b = Buffer.from(right);
    if (a.length !== b.length) return false;
    return timingSafeEqual(a, b);
}

export function createFilesBlobStore(options?: FilesBlobStoreOptions): FilesBlobStore {
    const rootDir = options?.rootDir ?? defaultRootDir();
    const ttlMs = options?.ttlMs ?? 15 * 60 * 1000;
    const secret = defaultSecret();
    const uploadSecret = resolveUploadSecret(options?.uploadSecret);

    async function ensureDir(filePath: string): Promise<void> {
        await mkdir(join(filePath, ".."), { recursive: true });
    }

    async function writeMeta(metaPathStr: string, meta: BlobMeta): Promise<void> {
        await ensureDir(metaPathStr);
        await writeFile(metaPathStr, JSON.stringify(meta), "utf8");
    }

    async function readMeta(metaPathStr: string): Promise<BlobMeta | null> {
        try {
            const raw = await readFile(metaPathStr, "utf8");
            return JSON.parse(raw) as BlobMeta;
        } catch {
            return null;
        }
    }

    async function isExpired(expiresAt: number): Promise<boolean> {
        return expiresAt <= Date.now();
    }

    function resolvePutIdentity(
        transferId: string,
        batchId: string,
        providedToken: string | undefined,
        providedExpiresAt: number | undefined,
    ): { token: string; expiresAt: number } {
        const expiresAt = providedExpiresAt ?? (Date.now() + ttlMs);
        const token = providedToken && providedToken.length > 0
            ? providedToken
            : mintFilesBlobToken(transferId, batchId, secret, expiresAt);
        return { token, expiresAt };
    }

    return {
        async put(input: FilesBlobPutInput): Promise<FilesBlobPutResult> {
            const { transferId, batchId, bytes, token: providedToken, expiresAt: providedExpiresAt } = input;
            const { token, expiresAt } = resolvePutIdentity(
                transferId, batchId, providedToken, providedExpiresAt,
            );
            const filePath = blobPath(rootDir, transferId, batchId);
            const metaPathStr = metaPath(rootDir, transferId, batchId);
            await ensureDir(filePath);
            await writeFile(filePath, bytes);
            await writeMeta(metaPathStr, { transferId, batchId, expiresAt, size: bytes.length });
            return { token, size: bytes.length, path: filePath };
        },

        async putStream(input: FilesBlobPutStreamInput): Promise<FilesBlobPutResult> {
            const {
                transferId,
                batchId,
                source,
                token: providedToken,
                expiresAt: providedExpiresAt,
                maxBytes,
            } = input;
            const { token, expiresAt } = resolvePutIdentity(
                transferId, batchId, providedToken, providedExpiresAt,
            );
            const filePath = blobPath(rootDir, transferId, batchId);
            const metaPathStr = metaPath(rootDir, transferId, batchId);
            await ensureDir(filePath);
            // WHY: write beside the blob and rename — an aborted upload must never
            // replace a complete blob with a truncated one.
            const tempPath = `${filePath}.part-${randomBytes(6).toString("hex")}`;
            const limit = Number(maxBytes) > 0 ? Number(maxBytes) : 0;
            let size = 0;
            let overflow = false;
            const counter = new Transform({
                transform(chunk: Buffer, _encoding, done) {
                    size += chunk.length;
                    if (limit > 0 && size > limit) {
                        // WHY: stop writing but keep draining the body — an early
                        // 413 with an unread request resets the connection on
                        // some clients (Java HttpURLConnection). Disk and memory
                        // stay capped either way.
                        overflow = true;
                        done();
                        return;
                    }
                    done(null, chunk);
                },
            });
            try {
                await pipeline(source, counter, createWriteStream(tempPath));
            } catch (err) {
                await rm(tempPath, { force: true }).catch(() => {});
                throw err;
            }
            if (overflow) {
                await rm(tempPath, { force: true }).catch(() => {});
                throw new Error("CWSP_FILES_BLOB_TOO_LARGE");
            }
            await rename(tempPath, filePath);
            await writeMeta(metaPathStr, { transferId, batchId, expiresAt, size });
            return { token, size, path: filePath };
        },

        async uploadOffset(transferId: string, batchId: string): Promise<number> {
            if (!transferId || !batchId) return 0;
            try {
                const st = await stat(uploadPath(rootDir, transferId, batchId));
                return st.isFile() ? st.size : 0;
            } catch {
                return 0;
            }
        },

        async appendStream(input: FilesBlobAppendInput): Promise<FilesBlobAppendResult> {
            const {
                transferId,
                batchId,
                source,
                offset,
                total,
                token: providedToken,
                expiresAt: providedExpiresAt,
                maxBytes,
            } = input;
            const { token, expiresAt } = resolvePutIdentity(
                transferId, batchId, providedToken, providedExpiresAt,
            );
            const filePath = blobPath(rootDir, transferId, batchId);
            const partPath = uploadPath(rootDir, transferId, batchId);
            await ensureDir(filePath);
            const have = await this.uploadOffset(transferId, batchId);
            if (offset !== have) {
                throw new Error(`CWSP_FILES_BLOB_OFFSET_MISMATCH:${have}`);
            }
            if (offset === 0) await rm(partPath, { force: true });
            const limit = Number(maxBytes) > 0 ? Number(maxBytes) : 0;
            let size = have;
            let overflow = false;
            const counter = new Transform({
                transform(chunk: Buffer, _encoding, done) {
                    size += chunk.length;
                    if (limit > 0 && size > limit) {
                        // Drain the rest without writing — see putStream.
                        overflow = true;
                        done();
                        return;
                    }
                    done(null, chunk);
                },
            });
            // WHY: no cleanup on failure — what landed is the resume point.
            await pipeline(source, counter, createWriteStream(partPath, { flags: "a" }));
            if (overflow) {
                await rm(partPath, { force: true }).catch(() => {});
                throw new Error("CWSP_FILES_BLOB_TOO_LARGE");
            }
            const complete = total == null || size >= total;
            if (!complete) {
                return { token, size, path: partPath, offset: size, complete: false };
            }
            await rename(partPath, filePath);
            await writeMeta(metaPath(rootDir, transferId, batchId), {
                transferId,
                batchId,
                expiresAt,
                size,
            });
            return { token, size, path: filePath, offset: size, complete: true };
        },

        async get(input: FilesBlobGetInput): Promise<Buffer | null> {
            // WHY: delegate to `getWithStatus` so the discriminated-status path
            // is the single source of truth; `get` keeps its null-collapsing
            // contract for callers that only need the bytes.
            const result = await this.getWithStatus(input);
            return result.bytes;
        },

        async has(transferId: string, batchId: string): Promise<boolean> {
            if (!transferId || !batchId) return false;
            try {
                const st = await stat(blobPath(rootDir, transferId, batchId));
                return st.isFile() && st.size > 0;
            } catch {
                return false;
            }
        },

        async open(input: FilesBlobGetInput): Promise<FilesBlobOpenResult> {
            const { transferId, batchId, token } = input;
            const denied = (status: FilesBlobGetStatus): FilesBlobOpenResult => ({
                status,
                path: null,
                size: 0,
            });
            // No token at all is an auth failure, not a missing blob.
            if (!token || typeof token !== "string") return denied("unauthorized");
            // Token gate first: a bad token never reaches the filesystem.
            // WHY: we split HMAC verification from expiry so a well-formed
            // expired token (valid signature) still triggers lazy GC below
            // instead of short-circuiting here and leaking blob+meta on disk.
            const sigExpiresAt = verifyFilesBlobTokenSignature(token, transferId, batchId, secret);
            if (sigExpiresAt === null) return denied("unauthorized");
            if (sigExpiresAt <= Date.now()) {
                // Lazy GC: valid-but-expired token — drop blob + meta, report 410.
                await this.delete(transferId, batchId).catch(() => {});
                return denied("expired");
            }
            const meta = await readMeta(metaPath(rootDir, transferId, batchId));
            if (!meta) return denied("missing");
            if (await isExpired(meta.expiresAt)) {
                // Lazy GC: meta expired (e.g. ttlMs shorter than token). Drop and 410.
                await this.delete(transferId, batchId).catch(() => {});
                return denied("expired");
            }
            const filePath = blobPath(rootDir, transferId, batchId);
            try {
                const st = await stat(filePath);
                if (!st.isFile()) return denied("missing");
                return { status: "ok", path: filePath, size: st.size };
            } catch {
                return denied("missing");
            }
        },

        async getWithStatus(input: FilesBlobGetInput): Promise<FilesBlobGetResult> {
            const opened = await this.open(input);
            if (opened.status !== "ok" || !opened.path) {
                return { status: opened.status, bytes: null };
            }
            try {
                return { status: "ok", bytes: await readFile(opened.path) };
            } catch {
                return { status: "missing", bytes: null };
            }
        },

        async delete(transferId: string, batchId?: string): Promise<void> {
            if (batchId) {
                const filePath = blobPath(rootDir, transferId, batchId);
                const metaPathStr = metaPath(rootDir, transferId, batchId);
                await rm(filePath, { force: true });
                await rm(metaPathStr, { force: true });
                // WHY: an aborted streaming PUT leaves a `.part-*` sibling behind;
                // a cancel must not leak it on disk.
                try {
                    const dir = join(filePath, "..");
                    const prefix = `${basename(filePath)}.part-`;
                    const uploadName = `${basename(filePath)}.upload`;
                    for (const entry of await readdir(dir)) {
                        if (entry.startsWith(prefix) || entry === uploadName) {
                            await rm(join(dir, entry), { force: true });
                        }
                    }
                } catch {
                    /* shard dir gone */
                }
                return;
            }
            // No batchId: drop the whole transfer shard dir.
            const tHash = createHash("sha256").update(transferId).digest("hex").slice(0, 24);
            await rm(join(rootDir, tHash), { recursive: true, force: true });
        },

        authorizePut(input: { transferId: string; batchId: string; token?: string; uploadSecret?: string }): boolean {
            // SECURITY: PUT requires a credential. Two accepted forms:
            //   1. shared upload secret (env CWS_FILES_BLOB_UPLOAD_SECRET, fallback
            //      CWS_FILES_BLOB_SECRET) via header/query — covers the initial
            //      upload before any token exists.
            //   2. an existing per-batch blob token with a valid HMAC signature —
            //      covers re-PUT / overwrite of a batch the caller already owns.
            // WHY: rejecting anonymous PUTs prevents hostile peers from filling
            //   the on-disk store with arbitrary blobs.
            const providedSecret = String(input?.uploadSecret || "").trim();
            if (uploadSecret && providedSecret && safeEqualStrings(providedSecret, uploadSecret)) {
                return true;
            }
            const providedToken = String(input?.token || "").trim();
            if (providedToken) {
                const sigExpiresAt = verifyFilesBlobTokenSignature(
                    providedToken,
                    input.transferId,
                    input.batchId,
                    secret,
                );
                if (sigExpiresAt !== null) return true;
            }
            return false;
        },

        async sweep(): Promise<void> {
            // Optional coarse sweep: walk root, expire per-meta. Kept simple;
            // production can run this on a timer. Errors are swallowed so a
            // sweep never takes down a request path.
            let shards: string[];
            try {
                shards = await readdir(rootDir);
            } catch {
                return;
            }
            for (const shard of shards) {
                const shardDir = join(rootDir, shard);
                let entries: string[];
                try {
                    entries = await readdir(shardDir);
                } catch {
                    continue;
                }
                for (const entry of entries) {
                    if (!entry.endsWith(".meta.json")) continue;
                    const metaPathStr = join(shardDir, entry);
                    const meta = await readMeta(metaPathStr);
                    if (!meta) continue;
                    if (await isExpired(meta.expiresAt)) {
                        await this.delete(meta.transferId, meta.batchId).catch(() => {});
                    }
                }
            }
        },
    };
}

/**
 * Process-singleton store shared by HTTP `/files/blob` and gateway offer
 * rewrite/pull-cache. INVARIANT: one HMAC secret + one on-disk root per process
 * so PUT-minted and rewrite-minted tokens both GET the same bytes.
 */
let sharedFilesBlobStore: FilesBlobStore | undefined;

export function getSharedFilesBlobStore(): FilesBlobStore {
    if (!sharedFilesBlobStore) {
        sharedFilesBlobStore = createFilesBlobStore();
        // WHY: sweep() existed but nothing ever called it, so expired transfer
        // blobs accumulated forever (7.4 GB on the main hub). One sweep per TTL
        // keeps the store bounded; errors are swallowed inside sweep().
        const sweepMs = Math.max(
            60_000,
            Number(process.env.CWS_FILES_BLOB_SWEEP_MS || "") || 5 * 60 * 1000
        );
        const timer = setInterval(() => {
            void sharedFilesBlobStore?.sweep().catch(() => undefined);
        }, sweepMs);
        timer.unref?.();
    }
    return sharedFilesBlobStore;
}
