/*
 * Filename: network.ts
 * FullPath: apps/CWSP-reborn/runtime/endpoint/server-v2/protocol/socket/handlers/network.ts
 * Reason for changes: hub-mediated address exchange — remember the Control
 *   origins peers announce on `network:pathCapability` and answer
 *   `network:peerRegistry` asks with them, so two peers that both reach the
 *   hub can learn each other's direct routes (other Wi‑Fi, tethering, VPN).
 *
 * INVARIANT: only SELF-ANNOUNCED origins are returned. NAT source addresses
 *   are never advertised — they are not reliable peer dial endpoints — and
 *   every origin has already passed the shared sanitizer and per-peer cap in
 *   `parsePathCapabilityPayload`. Announce packets stay relay-only.
 */

import {
    NETWORK_WHAT_PATH_CAPABILITY,
    NETWORK_WHAT_PEER_REGISTRY,
    parsePathCapabilityPayload,
    peerIdsEqual,
    type PeerEndpoint,
    type PeerRegistryPeer,
} from "../../../../shared/v2/path-capability.ts";
import type { Packet } from "../types.ts";

/** An announce is only good for a short while — peers move between networks. */
export const ANNOUNCE_TTL_MS = 5 * 60 * 1000;

const announced = new Map<string, { endpoints: PeerEndpoint[]; ts: number }>();

/**
 * Remember the endpoints a peer announced for itself.
 * @returns number of endpoints stored (0 when the payload is not an announce)
 */
export function recordPathCapabilityAnnounce(payload: unknown, now = Date.now()): number {
    const parsed = parsePathCapabilityPayload(payload);
    if (!parsed) return 0;
    const endpoints = (parsed.endpoints ?? []).filter((ep) => ep.toId && ep.origin);
    if (!endpoints.length) return 0;
    announced.set(parsed.fromId, { endpoints, ts: now });
    return endpoints.length;
}

/** Self-announced origins for the requested peers (empty request = all). */
export function peerRegistryPeers(
    peerIds: readonly string[],
    now = Date.now(),
): PeerRegistryPeer[] {
    const wantsAll = !peerIds.length || peerIds.includes("*");
    const out: PeerRegistryPeer[] = [];
    for (const [id, entry] of announced) {
        if (now - entry.ts > ANNOUNCE_TTL_MS) {
            announced.delete(id);
            continue;
        }
        if (!wantsAll && !peerIds.some((wanted) => peerIdsEqual(wanted, id))) continue;
        out.push({
            id,
            origins: entry.endpoints.map((ep) => ({ class: ep.class, origin: ep.origin })),
            viaHub: true,
            ts: entry.ts,
        });
    }
    return out;
}

/** Test seam — forget everything announced so far. */
export function resetPeerRegistry(): void {
    announced.clear();
}

export interface NetworkHandlerResult {
    handled: boolean;
    forward: boolean;
    what: string;
    payload?: unknown;
    reason: string;
}

/** `network:pathCapability` act — record, then keep relaying to other peers. */
export const handleNetworkAction = async (
    what: string,
    payload: unknown,
    _packet: Packet,
): Promise<NetworkHandlerResult | null> => {
    if (what !== NETWORK_WHAT_PATH_CAPABILITY) return null;
    const stored = recordPathCapabilityAnnounce(payload);
    return {
        handled: true,
        forward: true,
        what,
        payload,
        reason: stored > 0 ? "forward:path-capability-recorded" : "forward:path-capability",
    };
};

/** `network:peerRegistry` ask — answer with what peers announced for themselves. */
export const handleNetworkAsk = async (
    what: string,
    payload: unknown,
    _packet: Packet,
): Promise<{ ok: true; peers: PeerRegistryPeer[]; ts: number; viaHub: true } | null> => {
    if (what !== NETWORK_WHAT_PEER_REGISTRY) return null;
    const requested = payload
        && typeof payload === "object"
        && Array.isArray((payload as { peerIds?: unknown }).peerIds)
        ? (payload as { peerIds: unknown[] }).peerIds
            .map((value) => String(value || "").trim())
            .filter(Boolean)
        : [];
    return {
        ok: true,
        peers: peerRegistryPeers(requested),
        ts: Date.now(),
        viaHub: true,
    };
};
