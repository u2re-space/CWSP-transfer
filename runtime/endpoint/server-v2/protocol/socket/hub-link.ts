/*
 * Filename: hub-link.ts
 * FullPath: apps/CWSP-transfer/runtime/endpoint/server-v2/protocol/socket/hub-link.ts
 * Change date and time: 19.30.00_15.12.2026
 * Reason for changes: hub-to-hub link over the native /ws protocol.
 *   A gateway keeps ONE /ws client connection to each neighbouring gateway — exactly
 *   like a phone does, authenticated with its own registry id + token. Frames the local
 *   registry cannot serve are handed to that link (see WsHub.relayToGateways); frames
 *   arriving on the link are ingested as "came from a gateway": fanned out to local
 *   clients, remembered for the merged peer registry, never relayed further.
 *
 * WHY native /ws and not the socket.io coordinator: the coordinator keeps two
 * Socket.IO servers on one HTTP server, alias-indexed wrapper caches and a legacy
 * AirPad router; using it as a gateway bridge produced duplicate links and echo
 * storms. /ws is the path every phone already uses and recovers by itself.
 *
 * Config: CWS_HUB_LINKS = comma list of neighbouring gateway ids (registry keys),
 * e.g. "L-200". Their origins come from the registry policy (config.endpointIDs).
 */

import fs from "node:fs";
import path from "node:path";
import WebSocket from "ws";

export type HubLinkTarget = {
    /** Registry id of the neighbouring gateway (e.g. "L-200"). */
    id: string;
    /** Candidate `https://host:port` origins, tried in order. */
    origins: string[];
};

export type HubLinkHub = {
    /** Process a frame that arrived from a neighbouring gateway. */
    ingestRelayedFrame: (frame: Record<string, unknown>, meta: { gatewayId: string; send: (frame: Record<string, unknown>) => void }) => void;
    /** Register an outbound link so relayToGateways can use it. */
    registerHubLink: (gatewayId: string, send: (frame: Record<string, unknown>) => void | null) => void;
};

export type HubLinkRuntime = {
    links: Map<string, { socket: WebSocket | null; state: string }>;
    status: () => Record<string, string>;
    stop: () => void;
};

const RECONNECT_MS = 3_000;
const CONNECT_TIMEOUT_MS = 5_000;
const RELAY_VIA_KEY = "relayVia";

const isPrivateHost = (host: string): boolean =>
    /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[0-1])\.|127\.|169\.254\.)/.test(host) || host === "localhost";

const resolveCa = (): Buffer | undefined => {
    const configured = String(process.env.CWS_HTTPS_CA || "").replace(/^fs:/, "").trim();
    if (!configured) return undefined;
    try {
        const file = path.resolve(process.cwd(), configured);
        return fs.existsSync(file) ? fs.readFileSync(file) : undefined;
    } catch {
        return undefined;
    }
};

/**
 * Registry origins of a gateway → wss URLs. Public origins first: a gateway on the
 * internet cannot reach the neighbour's LAN addresses, and each of those costs a
 * connect timeout before the right one is tried.
 */
export const hubLinkOrigins = (policy: Record<string, any> | undefined, listenPort = 8434): string[] => {
    const out: string[] = [];
    for (const raw of Array.isArray(policy?.origins) ? policy.origins : []) {
        const host = String(raw || "").trim().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
        if (!host) continue;
        out.push(`https://${host}:${listenPort}`);
    }
    return [...out.filter((origin) => !isPrivateHost(new URL(origin).hostname)), ...out.filter((origin) => isPrivateHost(new URL(origin).hostname))]
        .filter((origin, index, all) => all.indexOf(origin) === index);
};

export const startHubLinks = (options: {
    hub: HubLinkHub;
    selfId: string;
    token: string;
    targets: HubLinkTarget[];
    log?: (line: string) => void;
}): HubLinkRuntime => {
    const { hub, selfId, token } = options;
    const log = options.log || ((line) => console.log(line));
    const links = new Map<string, { socket: WebSocket | null; state: string }>();
    const stickyOrigin = new Map<string, string>();
    let stopped = false;
    const timers = new Set<ReturnType<typeof setTimeout>>();

    const routeLog = (event: string, target: string, extra: Record<string, unknown> = {}) =>
        log(JSON.stringify({ channel: "cwsp-route", event, from: selfId, target, ...extra }));

    const connect = (target: HubLinkTarget) => {
        if (stopped) return;
        const entry = links.get(target.id);
        if (entry?.socket && entry.socket.readyState === WebSocket.OPEN) return;
        const sticky = stickyOrigin.get(target.id);
        const origins = [...(sticky ? [sticky] : []), ...target.origins.filter((origin) => origin !== sticky)];
        const ca = resolveCa();
        const rejectUnauthorized = String(process.env.CWS_BRIDGE_REJECT_UNAUTHORIZED || "").trim().toLowerCase() === "false" ? false : undefined;

        const tryOrigin = (index: number) => {
            if (stopped || index >= origins.length) {
                const current = links.get(target.id);
                if (current) current.state = "down";
                const timer = setTimeout(() => { timers.delete(timer); connect(target); }, RECONNECT_MS);
                timers.add(timer);
                return;
            }
            const origin = origins[index];
            const url = new URL(`${origin}/ws`);
            url.search = new URLSearchParams({
                userId: selfId,
                userKey: token,
                clientId: selfId,
                deviceId: selfId,
                label: `hub-link-${selfId}`,
                mode: "push"
            }).toString();
            routeLog("hub-link-connect", target.id, { origin });
            const socket = new WebSocket(url, {
                ...(ca ? { ca } : {}),
                ...(rejectUnauthorized === false ? { rejectUnauthorized: false } : {}),
                handshakeTimeout: CONNECT_TIMEOUT_MS
            });
            let opened = false;
            socket.on("open", () => {
                opened = true;
                stickyOrigin.set(target.id, origin);
                const current = links.get(target.id) || { socket: null, state: "down" };
                // One live link per gateway: drop an older socket if it is still around.
                if (current.socket && current.socket !== socket) {
                    try { current.socket.close(); } catch { /* ignore */ }
                }
                current.socket = socket;
                current.state = "up";
                links.set(target.id, current);
                hub.registerHubLink(target.id, (frame) => {
                    if (socket.readyState !== WebSocket.OPEN) return null;
                    socket.send(JSON.stringify(frame));
                });
                routeLog("hub-link-up", target.id, { origin });
            });
            socket.on("message", (data) => {
                let frame: Record<string, unknown> | null = null;
                try {
                    frame = JSON.parse(String(data));
                } catch {
                    return;
                }
                if (!frame || typeof frame !== "object") return;
                hub.ingestRelayedFrame(frame, {
                    gatewayId: target.id,
                    send: (reply) => {
                        if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify(reply));
                    }
                });
            });
            socket.on("error", () => { /* handled by close */ });
            socket.on("close", () => {
                if (stopped) return;
                const current = links.get(target.id);
                if (current?.socket === socket) {
                    current.socket = null;
                    current.state = "down";
                }
                if (!opened) {
                    // This origin never answered: try the next one straight away.
                    tryOrigin(index + 1);
                    return;
                }
                routeLog("hub-link-down", target.id, { origin });
                const timer = setTimeout(() => { timers.delete(timer); connect(target); }, RECONNECT_MS);
                timers.add(timer);
            });
        };
        tryOrigin(0);
    };

    for (const target of options.targets) {
        links.set(target.id, { socket: null, state: "down" });
        connect(target);
    }

    return {
        links,
        status: () => Object.fromEntries([...links.entries()].map(([id, entry]) => [id, entry.state])),
        stop: () => {
            stopped = true;
            for (const timer of timers) clearTimeout(timer);
            for (const entry of links.values()) {
                try { entry.socket?.close(); } catch { /* ignore */ }
            }
        }
    };
};

/** `CWS_HUB_LINKS="L-200,L-…"` → ids (empty when unset). */
export const parseHubLinkTargets = (raw: unknown): string[] => {
    const list = Array.isArray(raw) ? raw : String(raw || "").split(/[,;]/);
    return list.map((entry) => String(entry || "").trim()).filter((entry) => entry && entry !== "*");
};

export const relayViaOf = (frame: Record<string, unknown> | undefined): string[] => {
    const raw = frame?.[RELAY_VIA_KEY];
    return Array.isArray(raw) ? raw.map((entry) => String(entry || "").trim()).filter(Boolean) : [];
};

export { RELAY_VIA_KEY };
