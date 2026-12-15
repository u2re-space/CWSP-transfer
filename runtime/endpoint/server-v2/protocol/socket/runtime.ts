import type { Server as HttpServer } from "node:http";
import type { Server as HttpsServer } from "node:https";

import type { Packet } from "./types.ts";
import { inferWhatFromLegacyType } from "./packet.ts";
import {
    RELAY_VIA_KEY,
    SELF_DATA,
    areNodeIdsEquivalent,
    findOrInitiateConnection,
    gatewayRelayWrappers,
    internalNodeMap,
    isBulkFilesPacket,
    knownClients,
    loadFromClientsConfig,
    makeSocketServer,
    packetRelayVia,
    resolveGatewayPeerId,
    resolveKnownClientIdForPeerInstance,
    resolveKnownClientId,
    resolveLocalSocketWrappersForTarget,
    socketMatchesRoutingTarget,
    type SocketWrapper
} from "./coordinator.ts";

type SocketServerInput = HttpServer | HttpsServer;

type ConnectionProfile = {
    id: string;
    aliases: string[];
    userId: string;
    deviceId: string;
    label: string;
    socketId: string;
    transport: "socketio";
    connectedAt: number;
    lastSeenAt: number;
};

const normalizeToken = (value: unknown): string => String(value || "").trim().toLowerCase();

const asRecord = (value: unknown): Record<string, unknown> => {
    return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
};

const toStringArray = (values: unknown[]): string[] => {
    return values.map((entry) => String(entry || "").trim()).filter(Boolean);
};

const normalizeString = (value: unknown): string => String(value || "").trim();

const toPositiveInteger = (value: unknown, fallback: number): number => {
    const parsed = Number(value);
    if (Number.isFinite(parsed) && parsed > 0) {
        return Math.trunc(parsed);
    }
    return fallback;
};

const splitList = (value: unknown): string[] => {
    if (Array.isArray(value)) return value.map((entry) => normalizeString(entry)).filter(Boolean);
    if (typeof value === "string") return value.split(/[;,]/).map((entry) => entry.trim()).filter(Boolean);
    return [];
};

const packetClone = (packet: Packet): Packet => JSON.parse(JSON.stringify(packet || {})) as Packet;

/** Packet uuids this hub already relayed to a gateway (10 s window). */
const relayedPacketIds = new Set<string>();

const collectTargetIds = (packet: Packet): string[] => {
    const targets = new Set<string>();
    if (Array.isArray(packet.nodes)) {
        for (const entry of packet.nodes) {
            const normalized = normalizeToken(entry);
            if (normalized) targets.add(normalized);
        }
    }
    for (const candidate of [(packet as any).target, (packet as any).targetId, (packet as any).deviceId]) {
        const normalized = normalizeToken(candidate);
        if (normalized) targets.add(normalized);
    }
    return Array.from(targets);
};

export class ServerV2SocketRuntime {
    private readonly selfId: string;
    private readonly token: string;
    private readonly clientSeed: Record<string, any>;
    private readonly bridgeConfig: Record<string, unknown>;
    private socketServer?: ReturnType<typeof makeSocketServer>;
    private preconnectTimer?: ReturnType<typeof setInterval>;

    constructor(selfId: string, token: string, clientSeed: Record<string, any> = {}, bridgeConfig: Record<string, unknown> = {}) {
        this.selfId = selfId || "server-v2";
        this.token = token || "";
        this.clientSeed = clientSeed;
        this.bridgeConfig = bridgeConfig;
    }

    attach(server: SocketServerInput): void {
        if (this.socketServer) return;
        SELF_DATA.ASSOCIATED_ID = this.selfId;
        SELF_DATA.ASSOCIATED_TOKEN = this.token;
        if (this.clientSeed && Object.keys(this.clientSeed).length > 0) {
            loadFromClientsConfig(this.clientSeed as any);
        }
        this.socketServer = makeSocketServer(server as any, this.selfId);
        this.startBridgePreconnect();
    }

    close(): void {
        if (this.preconnectTimer) {
            clearInterval(this.preconnectTimer);
            this.preconnectTimer = undefined;
        }
        this.socketServer?.server?.close?.();
        this.socketServer = undefined;
    }

    getConnectedDevices(_ownerId?: string): string[] {
        return Array.from(new Set(Array.from(internalNodeMap.keys()).filter(Boolean)));
    }

    getConnectedPeerProfiles(_ownerId?: string): Array<{ id: string; label: string; userId: string; deviceId: string; transport: string }> {
        return this.getConnectedDevices().map((id) => this.profileFor(id));
    }

    getStatus() {
        return {
            socketio: {
                connected: this.getConnectedDevices().length,
                ids: this.getConnectedDevices()
            }
        };
    }

    multicast(_ownerId: string, payload: Record<string, unknown>, _namespace?: string, exclude?: Set<unknown>): boolean {
        let delivered = false;
        for (const socket of internalNodeMap.values()) {
            if (exclude?.has(socket)) continue;
            socket.emit("data", payload);
            delivered = true;
        }
        return delivered;
    }

    notify(ownerId: string, type: string, data: unknown): boolean {
        return this.multicast(ownerId, {
            type,
            data,
            from: this.selfId,
            byId: this.selfId,
            timestamp: Date.now()
        });
    }

    dispatchPacket(packet: Packet): boolean {
        const targets = collectTargetIds(packet).filter((entry) => entry !== normalizeToken(this.selfId));
        const outbound = packetClone(packet);
        if (!outbound.byId) outbound.byId = this.selfId;
        if (!outbound.from) outbound.from = this.selfId;
        if (!outbound.timestamp) outbound.timestamp = Date.now();
        if (!targets.length || targets.includes("*")) {
            // WHY: a gateway link gets the stamped relay copy below, never the raw
            // local multicast (that copy carried no relayVia and fed the echo storm).
            const gatewaySockets = new Set<unknown>(
                gatewayRelayWrappers(this.selfId, []).map((gateway) => gateway.socket)
            );
            const delivered = this.multicast(this.selfId, outbound, undefined, gatewaySockets);
            // WHY: peer discovery is hub-mediated (network:pathCapability announces
            // are stored per hub and served via network:peerRegistry). A broadcast
            // used to stop at the local sockets, so two gateways never learned
            // each other's leaves and nodes behind different gateways could not
            // discover one another. The receiving hub fans it out to its leaves.
            const relayed = this.relayToGateways(outbound, "*");
            return delivered || relayed > 0;
        }

        let delivered = false;
        const pendingTargets = [...targets];
        for (const [peerInstanceId, socket] of internalNodeMap.entries()) {
            const matches = pendingTargets.some((targetId) => socketMatchesRoutingTarget(peerInstanceId, targetId));
            if (!matches) continue;
            socket.emit("data", outbound);
            delivered = true;
            for (let index = pendingTargets.length - 1; index >= 0; index -= 1) {
                if (socketMatchesRoutingTarget(peerInstanceId, pendingTargets[index])) {
                    pendingTargets.splice(index, 1);
                }
            }
        }
        if (pendingTargets.length) {
            // Gateway first (existing link, stamped as transit); direct dial last.
            const relayed = this.relayToGateways({ ...outbound, nodes: pendingTargets }, pendingTargets, pendingTargets);
            if (relayed > 0) {
                delivered = true;
            } else if (this.socketServer) {
                this.socketServer.populate({ ...outbound, nodes: pendingTargets }, pendingTargets);
                delivered = true;
            }
        } else if (!delivered && this.socketServer) {
            this.socketServer.populate(outbound, targets);
            delivered = true;
        }
        return delivered;
    }

    /**
     * Hand a packet to every neighbouring gateway (policy `flags.gateway: true`).
     * The packet is stamped with this hub as transit (relayVia), which is what
     * stops gateways from bouncing it back and forth. Shared by both ingress
     * paths: socket.io/HTTP (`dispatchPacket`) and the native /ws hub.
     * @returns number of gateways that accepted the packet
     */
    relayToGateways(packet: Packet, nodes: string[] | "*", skipTargets: string[] = []): number {
        const outbound = packetClone(packet);
        if (!outbound.byId) outbound.byId = this.selfId;
        if (!outbound.from) outbound.from = this.selfId;
        if (!outbound.timestamp) outbound.timestamp = Date.now();
        const relayVia = packetRelayVia(outbound);
        if (relayVia.some((id) => areNodeIdsEquivalent(id, this.selfId))) return 0;
        // Storm breaker: one relay per packet uuid AND direction. A relay that loses
        // its relayVia (stripped by an intermediary) would otherwise be relayed again
        // on every hop. Replies share the ask's uuid, so they get their own bucket.
        const relayKey = outbound.uuid
            ? `${outbound.uuid}:${["resolve", "result", "error"].includes(String(outbound.op || "")) ? "reply" : "req"}`
            : "";
        if (relayKey) {
            if (relayedPacketIds.has(relayKey)) return 0;
            relayedPacketIds.add(relayKey);
            setTimeout(() => relayedPacketIds.delete(relayKey), 10_000).unref?.();
        }
        const wirePacket = {
            ...outbound,
            nodes: nodes === "*" ? ["*"] : [...nodes],
            [RELAY_VIA_KEY]: [...relayVia, this.selfId]
        } as Packet;
        let sent = 0;
        const via = gatewayRelayWrappers(this.selfId, relayVia);
        for (const gateway of via) {
            if (skipTargets.some((targetId) => socketMatchesRoutingTarget(gateway.peerId || gateway.socketId, targetId))) {
                continue;
            }
            gateway.direct("data", wirePacket);
            sent += 1;
        }
        // Route log (see network.mdc "Route log channel"): explains every hub-to-hub hop.
        if (!isBulkFilesPacket(outbound.what || outbound.type)) {
            console.log(JSON.stringify({
                channel: "cwsp-route",
                event: "gateway-relay",
                from: this.selfId,
                gateways: via.map((gateway) => resolveGatewayPeerId(gateway, gateway.peerId || gateway.socketId)),
                skipped: via.length - sent,
                relayVia,
                what: outbound.what || outbound.type,
                op: outbound.op,
                nodes: wirePacket.nodes
            }));
        }
        return sent;
    }

    sendLegacyMessage(targets: string[], type: string, data: unknown, from?: string): boolean {
        return this.dispatchPacket({
            op: "act",
            what: inferWhatFromLegacyType(type),
            type,
            data,
            payload: data,
            nodes: targets,
            byId: from || this.selfId,
            from: from || this.selfId,
            timestamp: Date.now()
        } as Packet);
    }

    private hasEquivalentLiveConnection(targetId: string): boolean {
        for (const [connectedId, socket] of internalNodeMap.entries()) {
            if (!socketMatchesRoutingTarget(connectedId, targetId)) continue;
            // WHY: only a socket that is really open counts. A dropped link stays in
            // the map until its disconnect is processed; trusting the cache here kept
            // preconnect from re-dialling a restarted peer gateway.
            if ((socket as { connected?: boolean } | undefined)?.connected === false) continue;
            return true;
        }
        // An outbound dial is registered under its technical peer-instance id, not
        // under the target id — consult the dial cache as well, or preconnect keeps
        // opening duplicate links to an already connected gateway.
        for (const entry of resolveLocalSocketWrappersForTarget(targetId)) {
            const wrapper = entry as SocketWrapper;
            if (wrapper && typeof wrapper === "object" && (wrapper.socket as { connected?: boolean } | undefined)?.connected) {
                return true;
            }
        }
        return false;
    }

    private resolveBridgePreconnectTargets(): string[] {
        const bridge = asRecord(this.bridgeConfig);
        const preconnect = asRecord(bridge.preconnect);
        // WHY: bridge.endpoints / endpointUrl are coordinator origins (often self + peers),
        // NOT dial targets. Using them here forced endless initiate to offline L-110 via
        // network.json `https://192.168.0.110:8434/`.
        const rawTargets = [
            ...splitList(preconnect.targets),
            ...splitList(bridge.preconnectTargets)
        ];
        const resolved: string[] = [];
        for (const candidate of rawTargets) {
            const targetId = resolveKnownClientId(candidate) || normalizeString(candidate);
            if (!targetId) continue;
            if (areNodeIdsEquivalent(targetId, this.selfId)) continue;
            const canonicalTargetId = resolveKnownClientId(targetId);
            if (!canonicalTargetId) continue;
            if (resolved.some((entry) => areNodeIdsEquivalent(entry, canonicalTargetId))) continue;
            resolved.push(canonicalTargetId);
        }
        return resolved;
    }

    private startBridgePreconnect(): void {
        const bridge = asRecord(this.bridgeConfig);
        if (bridge.enabled === false) return;

        const preconnect = asRecord(bridge.preconnect);
        if (preconnect.enabled === false) return;

        const targets = this.resolveBridgePreconnectTargets();
        if (!targets.length) return;

        // Prefer preconnect-specific reconnect interval.
        // Default to ~1s so connections can recover quickly after a link drop.
        const reconnectMs = Math.max(1000, toPositiveInteger(preconnect.reconnectMs ?? bridge.reconnectMs, 1000));
        const connectTargets = () => {
            for (const targetId of targets) {
                if (this.hasEquivalentLiveConnection(targetId)) continue;
                void Promise.resolve(findOrInitiateConnection(targetId, this.selfId)).catch(() => undefined);
            }
        };

        connectTargets();
        this.preconnectTimer = setInterval(connectTargets, reconnectMs);
        console.log(`[server-v2] bridge preconnect active: ${targets.join(", ")} (${reconnectMs}ms)`);
    }

    private profileFor(id: string): ConnectionProfile {
        const known = asRecord(knownClients.get(id));
        const aliases = Array.from(
            new Set(
                toStringArray([id, ...(Array.isArray(known.aliases) ? known.aliases : []), ...(Array.isArray(known.tokens) ? known.tokens : [])]).map((entry) => normalizeToken(entry))
            )
        );
        return {
            id,
            aliases,
            userId: String(known.userId || id).trim(),
            deviceId: String(known.deviceId || id).trim(),
            label: String(known.label || known.name || id).trim(),
            socketId: id,
            transport: "socketio",
            connectedAt: Date.now(),
            lastSeenAt: Date.now()
        };
    }
}
