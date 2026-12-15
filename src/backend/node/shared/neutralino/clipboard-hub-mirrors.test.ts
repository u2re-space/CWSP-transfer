/*
 * Filename: clipboard-hub-mirrors.test.ts
 * FullPath: apps/CWSP-reborn/src/backend/node/shared/neutralino/clipboard-hub-mirrors.test.ts
 * Change date and time: 20.10.00_15.12.2026
 * Reason for changes: Multi-hub links — prove that every outbound packet is sent
 *   once per hub link and that a frame arriving on several links (mirrors, or
 *   gateways linked to each other) is applied exactly once.
 */

import assert from "node:assert/strict";
import test from "node:test";
import { createClipboardHub } from "./clipboard-hub.ts";
import { getPathCapabilityCache } from "./path-capability-mesh.ts";

function createMockWs(readyOpen = true) {
    const listeners = new Map<string, Array<(...args: unknown[]) => void>>();
    const sent: string[] = [];
    const sock = {
        readyState: readyOpen ? 1 : 0,
        sent,
        send(data: string) {
            sent.push(data);
        },
        close() {
            sock.readyState = 3;
        },
        on(event: string, listener: (...args: unknown[]) => void) {
            const arr = listeners.get(event) || [];
            arr.push(listener);
            listeners.set(event, arr);
            if (event === "open" && readyOpen) {
                queueMicrotask(() => listener());
            }
        },
        emit(event: string, ...args: unknown[]) {
            for (const fn of listeners.get(event) || []) fn(...args);
        },
    };
    return sock;
}

const tick = (ms = 60) => new Promise((resolve) => setTimeout(resolve, ms));

test("multi-hub: outbound fans out to every hub link; a duplicate inbound frame applies once", async () => {
    getPathCapabilityCache().clear();
    const sockets = new Map<string, ReturnType<typeof createMockWs>>();
    const offers: Record<string, unknown>[] = [];

    const hub = createClipboardHub({
        localId: "L-110",
        getSettings: async () =>
            ({
                core: { ops: { clientToken: "test-token", accessToken: "test-token" }, endpointUrl: "wss://hub-a.invalid/ws" },
                shell: { hubUrl: "wss://hub-b.invalid/ws", clientToken: "test-token" }
            }) as never,
        adapters: {
            readText: async () => "",
            writeText: async () => {},
            ingest: async () => {}
        } as never,
        onInboundFilesPacket: (packet) => offers.push(packet),
        openWebSocket: async (url: string) => {
            const sock = createMockWs(true);
            sockets.set(url, sock);
            return sock;
        }
    });

    hub.start();
    await tick();

    const links = [...sockets.keys()].filter((url) => url.includes("hub-a.invalid") || url.includes("hub-b.invalid"));
    assert.equal(links.length, 2, "both hub candidates must be linked (active + mirror)");

    // Outbound: once per link.
    hub.sendWirePacket({
        what: "files:offer",
        payload: { transferId: "t1", batches: [] },
        destinations: ["L-196"],
        nodes: ["L-196"],
        byId: "L-110",
        from: "L-110",
        uuid: "out-1",
        timestamp: Date.now()
    });
    for (const url of links) {
        const copies = sockets.get(url)!.sent.filter((body) => body.includes("\"out-1\"")).length;
        assert.equal(copies, 1, `${url} must receive the packet exactly once`);
    }

    // Inbound: the same frame (same uuid) on both links → applied once.
    const frame = JSON.stringify({
        what: "files:offer",
        payload: { transferId: "t1", batches: [] },
        from: "L-196",
        byId: "L-196",
        uuid: "in-1",
        timestamp: Date.now()
    });
    for (const url of links) sockets.get(url)!.emit("message", frame);
    await tick(20);
    assert.equal(offers.length, 1, "duplicate frame must be applied exactly once");

    // A different uuid on the same link is still applied.
    sockets.get(links[0])!.emit("message", frame.replace("in-1", "in-2"));
    await tick(20);
    assert.equal(offers.length, 2);

    hub.stop();
});
