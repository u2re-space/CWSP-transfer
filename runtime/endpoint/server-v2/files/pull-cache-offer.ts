/*
 * Filename: pull-cache-offer.ts
 * FullPath: apps/CWSP-reborn/runtime/endpoint/server-v2/files/pull-cache-offer.ts
 * Change date and time: 00.20.00_22.07.2026
 * Reason for changes: Gateway rewrite alone remints tokens without bytes —
 *   WAN Accept then 404s. When the original offer URL is a private LAN
 *   control/blob path reachable from the gateway (Neu :29110 / Cap :8434 on
 *   home LAN), pull once and store under the reminted token.
 *   2026-07-22: offer forward must NOT await pull — GB/LAN reconnect delays
 *   Accept prompt otherwise. Large batches are skipped (sender mirrors).
 *   2026-07-23x: skip pull when Cap/Neu already mirrored bytes into the store
 *   (same transferId/batchId) — avoid a second copy of the same file.
 *
 * INVARIANT: never blocks forever — per-batch timeout + size cap. Failures
 *   leave rewrite URL in place (receiver may still succeed if sender mirrored).
 */

import { request as httpsRequest } from "node:https";
import { request as httpRequest } from "node:http";
import { URL } from "node:url";
import type { IncomingMessage } from "node:http";

import type { FilesOfferPayload } from "../../shared/v2/files-types.ts";
import type { FilesBlobStore } from "./blob-store.ts";

/** Skip pulling blobs larger than this into the gateway store (sender should mirror). */
const PULL_MAX_BYTES = Number(process.env.CWS_FILES_GATEWAY_PULL_MAX_BYTES || "")
    || (64 * 1024 * 1024);
/** Mid-size WAN pull (30–50MiB) needs headroom beyond a short LAN RTT. */
const PULL_TIMEOUT_MS = Number(process.env.CWS_FILES_GATEWAY_PULL_TIMEOUT_MS || "")
    || 180_000;

function isPrivateOrLanHost(host: string): boolean {
    const h = String(host || "").toLowerCase();
    if (!h) return false;
    if (h === "localhost" || h === "127.0.0.1") return true;
    if (/^192\.168\.\d{1,3}\.\d{1,3}$/.test(h)) return true;
    if (/^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(h)) return true;
    if (/^172\.(1[6-9]|2\d|3[0-1])\.\d{1,3}\.\d{1,3}$/.test(h)) return true;
    return false;
}

/**
 * Outcome of one pull attempt. Flat (not a discriminated union) so callers
 * need no narrowing under the endpoint's non-strict tsconfig.
 */
interface PullOutcome {
    ok: boolean;
    /** Bytes stored on success, 0 otherwise. */
    size: number;
    /** Failure cause for logs: "request" | "status" | "store" | "". */
    reason: string;
}

/**
 * Stream a private LAN blob straight into the gateway store.
 * WHY: pulling into a Buffer put up to {@link PULL_MAX_BYTES} in RAM per offer;
 * the store writes the response to disk and discards anything over the cap.
 */
function httpGetToStore(
    urlStr: string,
    target: {
        store: FilesBlobStore;
        transferId: string;
        batchId: string;
        token: string;
        expiresAt: number;
    },
): Promise<PullOutcome> {
    return new Promise((resolve) => {
        let settled = false;
        const done = (value: PullOutcome) => {
            if (settled) return;
            settled = true;
            resolve(value);
        };
        try {
            const url = new URL(urlStr);
            const isHttps = url.protocol === "https:";
            const reqFn = isHttps ? httpsRequest : httpRequest;
            const req = reqFn(
                {
                    protocol: url.protocol,
                    hostname: url.hostname,
                    port: url.port || (isHttps ? 443 : 80),
                    path: url.pathname + url.search,
                    method: "GET",
                    rejectUnauthorized: false,
                    timeout: PULL_TIMEOUT_MS,
                    headers: { Accept: "*/*" }
                },
                (res: IncomingMessage) => {
                    const code = res.statusCode || 0;
                    if (code < 200 || code >= 300) {
                        res.resume();
                        done({ ok: false, size: 0, reason: "status" });
                        return;
                    }
                    target.store.putStream({
                        transferId: target.transferId,
                        batchId: target.batchId,
                        source: res,
                        token: target.token,
                        expiresAt: target.expiresAt,
                        maxBytes: PULL_MAX_BYTES,
                    }).then(
                        (result) => done({ ok: true, size: result.size, reason: "" }),
                        () => {
                            try {
                                res.destroy();
                            } catch {
                                /* */
                            }
                            done({ ok: false, size: 0, reason: "store" });
                        },
                    );
                }
            );
            req.on("error", () => done({ ok: false, size: 0, reason: "request" }));
            req.on("timeout", () => {
                try {
                    req.destroy();
                } catch {
                    /* */
                }
                done({ ok: false, size: 0, reason: "request" });
            });
            req.end();
        } catch {
            done({ ok: false, size: 0, reason: "request" });
        }
    });
}

/**
 * For each rewritten batch whose *original* URL was a private LAN blob,
 * HTTP-GET the original and `store.put` under the reminted token so WAN
 * receivers can GET the public `/files/blob` URL.
 */
export async function pullCacheRewrittenOfferBlobs(input: {
    original: FilesOfferPayload;
    rewritten: FilesOfferPayload;
    store: FilesBlobStore;
}): Promise<{ pulled: number; failed: number }> {
    const { original, rewritten, store } = input;
    let pulled = 0;
    let failed = 0;
    const n = Math.min(original.batches?.length || 0, rewritten.batches?.length || 0);
    for (let i = 0; i < n; i++) {
        const src = original.batches[i];
        const dst = rewritten.batches[i];
        const srcUrl = typeof src?.asset?.url === "string" ? src.asset.url.trim() : "";
        const dstUrl = typeof dst?.asset?.url === "string" ? dst.asset.url.trim() : "";
        if (!srcUrl || !dstUrl || srcUrl === dstUrl) continue;
        let host = "";
        try {
            host = new URL(srcUrl).hostname;
        } catch {
            failed += 1;
            continue;
        }
        if (!isPrivateOrLanHost(host)) {
            // WHY: a sender on WAN/LTE publishes its Control on a PUBLIC address. The
            // old rule skipped the pull for those, forwarded the offer with links to
            // this gateway — and the receiver got 404 because the bytes were never
            // here. Pull from public senders too, under the same size cap.
            const publicCap = Number(process.env.CWS_FILES_GATEWAY_PULL_PUBLIC_MAX_BYTES || "")
                || (32 * 1024 * 1024);
            const declaredPublic = Number(src?.asset?.size || dst?.asset?.size || 0);
            if (declaredPublic > publicCap) {
                console.log(
                    JSON.stringify({
                        channel: "cwsp-files-gateway",
                        event: "pull-cache-skip-large",
                        transferId: original.transferId,
                        batchId: src.batchId,
                        size: declaredPublic,
                        max: publicCap,
                        srcHost: host,
                        scope: "public"
                    })
                );
                continue;
            }
        }
        // Already public gateway URL on source — Cap/Neu mirrored; skip pull.
        if (/\/files\/blob\//i.test(srcUrl)) continue;

        const batchId = String(src.batchId || dst.batchId || "");
        // WHY: Cap/Neu sync-mirror PUT lands bytes before offer forward — do not
        // re-GET the peer LAN URL into the same store (volume ×2 on the wire).
        if (batchId && typeof store.has === "function") {
            try {
                if (await store.has(original.transferId, batchId)) {
                    console.log(
                        JSON.stringify({
                            channel: "cwsp-files-gateway",
                            event: "pull-cache-skip-already-mirrored",
                            transferId: original.transferId,
                            batchId,
                            srcHost: host
                        })
                    );
                    continue;
                }
            } catch {
                /* best-effort */
            }
        }

        // WHY: never pull GB blobs into gateway RAM/disk on the offer hot path.
        // Sender should background-mirror; LAN Accept uses peer URL in asset.urls.
        const declared = Number(src?.asset?.size || dst?.asset?.size || 0);
        if (declared > PULL_MAX_BYTES) {
            console.log(
                JSON.stringify({
                    channel: "cwsp-files-gateway",
                    event: "pull-cache-skip-large",
                    transferId: original.transferId,
                    batchId: src.batchId,
                    size: declared,
                    max: PULL_MAX_BYTES
                })
            );
            continue;
        }

        let token = "";
        try {
            token = new URL(dstUrl).searchParams.get("token") || "";
        } catch {
            failed += 1;
            continue;
        }
        if (!token) {
            failed += 1;
            continue;
        }

        const outcome = await httpGetToStore(srcUrl, {
            store,
            transferId: original.transferId,
            batchId: String(src.batchId || dst.batchId || ""),
            token,
            expiresAt: rewritten.expiresAt || original.expiresAt,
        });
        const logMiss = (reason: string): void => {
            console.warn(
                JSON.stringify({
                    channel: "cwsp-files-gateway",
                    event: "pull-cache-miss",
                    transferId: original.transferId,
                    batchId: src.batchId,
                    srcHost: host,
                    reason
                })
            );
        };
        if (!outcome.ok) {
            failed += 1;
            logMiss(outcome.reason);
            continue;
        }
        if (outcome.size === 0) {
            failed += 1;
            logMiss("empty");
            continue;
        }
        pulled += 1;
        console.log(
            JSON.stringify({
                channel: "cwsp-files-gateway",
                event: "pull-cache-ok",
                transferId: original.transferId,
                batchId: src.batchId,
                size: outcome.size,
                srcHost: host
            })
        );
    }
    return { pulled, failed };
}
