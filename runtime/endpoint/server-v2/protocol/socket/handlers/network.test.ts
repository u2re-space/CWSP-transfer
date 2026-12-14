/*
 * Filename: network.test.ts
 * FullPath: apps/CWSP-reborn/runtime/endpoint/server-v2/protocol/socket/handlers/network.test.ts
 * Reason for changes: hub-mediated address exchange — the registry must return
 * only what peers announced for themselves, sanitized, and only while fresh.
 */

import assert from "node:assert/strict";
import test from "node:test";

import {
    ANNOUNCE_TTL_MS,
    handleNetworkAction,
    handleNetworkAsk,
    peerRegistryPeers,
    recordPathCapabilityAnnounce,
    resetPeerRegistry,
} from "./network.ts";
import type { Packet } from "../types.ts";

const packet = { what: "network:pathCapability" } as Packet;

const announce = (fromId: string, endpoints: unknown[]) => ({
    fromId,
    ts: Date.now(),
    ttlMs: 90_000,
    paths: [],
    endpoints,
});

test("announced origins are answered by the registry, sanitized", async () => {
    resetPeerRegistry();
    try {
        const stored = recordPathCapabilityAnnounce(announce("L-210", [
            { class: "lan-direct", origin: "http://192.168.43.1:8434" },
            { class: "wan-direct", origin: "https://203.0.113.7:8434" },
            { class: "lan-direct", origin: "http://127.0.0.1:8434" },
            { class: "lan-direct", origin: "http://169.254.169.254" },
        ]));
        assert.equal(stored, 2, "loopback and link-local must be dropped");

        const answer = await handleNetworkAsk("network:peerRegistry", { peerIds: ["*"] }, packet);
        assert.ok(answer);
        assert.equal(answer.viaHub, true);
        assert.equal(answer.peers.length, 1);
        assert.equal(answer.peers[0].id, "L-210");
        assert.deepEqual(
            answer.peers[0].origins.map((o) => o.origin).sort(),
            ["http://192.168.43.1:8434", "https://203.0.113.7:8434"],
        );
    } finally {
        resetPeerRegistry();
    }
});

test("registry honours requested peer ids in short or long form", () => {
    resetPeerRegistry();
    try {
        recordPathCapabilityAnnounce(announce("L-192.168.0.196", [
            { class: "lan-direct", origin: "http://192.168.0.196:8434" },
        ]));
        assert.equal(peerRegistryPeers(["L-196"]).length, 1);
        assert.equal(peerRegistryPeers(["L-192.168.0.196"]).length, 1);
        assert.equal(peerRegistryPeers(["L-208"]).length, 0);
        assert.equal(peerRegistryPeers([]).length, 1, "empty request means all");
    } finally {
        resetPeerRegistry();
    }
});

test("stale announces are not handed out", () => {
    resetPeerRegistry();
    try {
        const now = Date.now();
        recordPathCapabilityAnnounce(announce("L-110", [
            { class: "lan-direct", origin: "http://192.168.0.110:8434" },
        ]), now - ANNOUNCE_TTL_MS - 1);
        assert.equal(peerRegistryPeers(["*"], now).length, 0);
    } finally {
        resetPeerRegistry();
    }
});

test("pathCapability acts stay relay-only and non-network actions fall through", async () => {
    resetPeerRegistry();
    try {
        const result = await handleNetworkAction(
            "network:pathCapability",
            announce("L-208", [{ class: "lan-direct", origin: "http://192.168.0.208:8434" }]),
            packet,
        );
        assert.ok(result);
        assert.equal(result.forward, true);
        assert.equal(result.reason, "forward:path-capability-recorded");
        assert.equal(await handleNetworkAction("clipboard:update", {}, packet), null);
        assert.equal(await handleNetworkAsk("clipboard:read", {}, packet), null);
        assert.equal(recordPathCapabilityAnnounce({ notAnAnnounce: true }), 0);
    } finally {
        resetPeerRegistry();
    }
});
