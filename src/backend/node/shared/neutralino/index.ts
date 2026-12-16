/*
 * Filename: index.ts
 * FullPath: apps/CWSP-reborn/src/backend/node/shared/neutralino/index.ts
 * Change date and time: 17.40.00_23.07.2026
 * Reason for changes: Export the files-hub SoT (createFilesHub + types) so the
 *   Neutralino backend and the hardlinked generic/ mirror can consume it.
 *   2026-07-23: Forward local client identity to pair/hello control handlers.
 *   2026-07-25: Forward onTransferHistoryGet/Action into controlShared (History
 *   was always empty — hooks were accepted by windows/linux but dropped here).
 *   2026-07-25f: Forward onTransferHistoryPreview for file-backed image thumbs.
 *   2026-07-26: Forward Silent Mode GET/POST hooks (tray suppress toast).
 */

import path from "node:path";

import {
    createNodeSettingsBackend,
    type NodeSettingsBackend
} from "../settings/index.ts";
import {
    createNeutralinoControlServer,
    publishPromptEvent,
    subscribePromptEvents,
    type NeutralinoControlAuth,
    type NeutralinoControlServer
} from "./control.ts";
import {
    createClipboardHub,
    type ClipboardHubAdapters,
    type ClipboardHubOptions,
    type ClipboardHubRuntime,
    type ClipboardHubStatus,
    type ClipboardPromptState,
    type ClipboardPromptKind,
    type ClipboardPromptMode,
    type ClipboardPromptAction
} from "./clipboard-hub.ts";
import {
    createClipboardPromptHost,
    type ClipboardPromptHost,
    type ClipboardPromptHostAuth,
    type ClipboardPromptHostOptions
} from "./clipboard-prompt-host.ts";
import {
    startPathCapabilityMesh,
    getPathCapabilityCache,
    type PathCapabilityMeshOptions,
    type PathCapabilityMeshRuntime
} from "./path-capability-mesh.ts";
import {
    createFilesHub,
    type FilesHubFile,
    type FilesHubIngressInput,
    type FilesHubOptions,
    type FilesHubPhaseEvent,
    type FilesHubRuntime,
    type FilesHubSession,
    type FilesIncomingOffer,
    type FilesPromptKind,
    type FilesPromptState,
    type FilesPutBlobInput,
    type FilesPutBlobResult
} from "./files-hub.ts";

export {
    createNeutralinoControlServer,
    publishPromptEvent,
    subscribePromptEvents,
    createClipboardHub,
    createClipboardPromptHost,
    createFilesHub,
    startPathCapabilityMesh,
    getPathCapabilityCache
};
export type { PathCapabilityMeshOptions, PathCapabilityMeshRuntime };
export type {
    NeutralinoControlAuth,
    NeutralinoControlServer,
    ClipboardHubAdapters,
    ClipboardHubOptions,
    ClipboardHubRuntime,
    ClipboardHubStatus,
    ClipboardPromptState,
    ClipboardPromptKind,
    ClipboardPromptMode,
    ClipboardPromptAction,
    ClipboardPromptHost,
    ClipboardPromptHostAuth,
    ClipboardPromptHostOptions,
    FilesHubFile,
    FilesHubIngressInput,
    FilesHubOptions,
    FilesHubPhaseEvent,
    FilesHubRuntime,
    FilesHubSession,
    FilesIncomingOffer,
    FilesPromptKind,
    FilesPromptState,
    FilesPutBlobInput,
    FilesPutBlobResult
};

export interface StartNeutralinoBackendOptions {
    platform: "windows" | "linux";
    configPath?: string;
    publicDir?: string;
    /**
     * Serve a built frontend (PWA) from this directory on the control port.
     * Env: CWSP_WEB_ROOT. Unset = no static serving (Neutralino path unchanged).
     */
    webRoot?: string;
    controlPort?: number;
    apiKey?: string;
    shellMeta?: Record<string, unknown>;
    onDispatch?: (packet: unknown) => Promise<unknown>;
    onClipboard?: {
        read(opts?: { kind?: string }): Promise<unknown>;
        write(payload: Record<string, unknown>): Promise<unknown>;
    };
    /** Node-owned clipboard /ws hub status for GET /service/clipboard-hub. */
    onClipboardHubStatus?: () => Record<string, unknown> | Promise<Record<string, unknown>>;
    onClipboardHubReload?: () => void | Promise<void>;
    /** Peer Control `/ws` inbound (LAN autonomy when hub down). */
    onPeerWsMessage?: (raw: unknown, meta?: { peerId?: string; remoteAddress?: string }) => void;
    resolvePeerWsToken?: () => string | Promise<string>;
    /** Local client id for identity-verified GET /service/pair/hello. */
    resolveLocalClientId?: () => string | Promise<string>;
    /** Clipboard prompt state for GET /service/clipboard-prompt (popup UI polling). */
    onClipboardPromptGet?: () => Record<string, unknown> | null | Promise<Record<string, unknown> | null>;
    /** Resolve the active clipboard prompt (POST /service/clipboard-prompt). */
    onClipboardPromptAction?: (
        action: "share" | "dismiss" | "erase" | "accept" | "undo" | "take"
    ) => Promise<boolean | { applied: boolean; text?: string; hasImage?: boolean }>;
    /**
     * Transfer History snapshot for GET /service/transfer-history (WebView History).
     * WHY (2026-07-25): must be forwarded — without it control always returns
     * `{ entries: [], replace: true }` and the UI stays empty forever.
     */
    onTransferHistoryGet?: () =>
        | { entries: unknown[]; replace?: boolean }
        | Promise<{ entries: unknown[]; replace?: boolean }>;
    /** History row action POST /service/transfer-history. */
    onTransferHistoryAction?: (body: {
        action: string;
        id?: string;
        transferId?: string;
        kind?: string;
        direction?: string;
    }) => Promise<{ applied: boolean }>;
    /** GET /service/transfer-history/preview?id=&key= — Neu History <img>. */
    onTransferHistoryPreview?: (
        id: string
    ) => Promise<{ filePath: string; mimeType: string } | null> | { filePath: string; mimeType: string } | null;
    /** Silent Mode — GET/POST /service/silent-mode (tray checkmark). */
    onSilentModeGet?: () => boolean | Promise<boolean>;
    onSilentModeSet?: (enabled: boolean) => boolean | Promise<boolean>;
    /**
     * Absolute paths → filesHub.ingressLocalPaths (POST /service/files-ingress).
     * WHY: Neutralino Network drop-zone Open-for-Share without Explorer Copy.
     */
    onFilesIngress?: (input: {
        paths?: string[];
        fromClipboard?: boolean;
    }) => Promise<Record<string, unknown>>;
    /** GET /service/files-blob/:transferId/:batchId?token= — Cap large-batch pull. */
    onFilesBlobGet?: (
        transferId: string,
        batchId: string,
        token: string
    ) => Promise<{ bytes: Buffer; mimeType: string; name: string } | null>;
}

/**
 * CRX Extension default Local hub port — cleartext Control alias when free.
 *
 * WHY env-overridable: an SSH/VSCodium port-forward of :8434 makes the desk backend
 * fail with EADDRINUSE and log `alias-skip`. The app must be able to move the alias
 * off the forwarded port instead of retrying forever.
 * `CWSP_CONTROL_ALIAS_PORT=0` disables the alias entirely.
 */
const RAW_ALIAS_PORT = String(process.env.CWSP_CONTROL_ALIAS_PORT ?? "8434").trim();
const PARSED_ALIAS_PORT = Number(RAW_ALIAS_PORT);
export const NEUTRALINO_CONTROL_HUB_ALIAS_PORT =
    RAW_ALIAS_PORT === "" || !Number.isFinite(PARSED_ALIAS_PORT) || PARSED_ALIAS_PORT < 0
        ? 8434
        : Math.floor(PARSED_ALIAS_PORT);
/** True when the alias must not be opened at all. */
export const NEUTRALINO_CONTROL_HUB_ALIAS_DISABLED =
    NEUTRALINO_CONTROL_HUB_ALIAS_PORT === 0;

export interface NeutralinoBackendRuntime {
    platform: "windows" | "linux";
    settings: NodeSettingsBackend;
    control: NeutralinoControlServer;
    /** Extra /service/config listener (e.g. :8434) when primary is :29110. */
    controlAlias: NeutralinoControlServer | null;
    publicDir: string;
    auth: NeutralinoControlAuth;
    close(): Promise<void>;
}

/**
 * Start the thin Neutralino Node backend: settings store + loopback control RPC.
 *
 * NOTE: Full Neutralino packaging is via `npm run build:neutralino`. This runtime
 * is enough for settings:get/patch and for the extNode bridge to share auth.
 */
export async function startNeutralinoBackend(
    options: StartNeutralinoBackendOptions
): Promise<NeutralinoBackendRuntime> {
    const publicDir = path.resolve(
        options.publicDir ?? path.join(process.cwd(), "build", "neutralino")
    );
    const settings = createNodeSettingsBackend({
        filePath: options.configPath
    });
    const controlShared = {
        backend: settings,
        apiKey: options.apiKey,
        shellMeta: {
            platform: options.platform,
            publicDir,
            applicationId: "com.u2re.cwsp-reborn",
            ...(options.shellMeta ?? {})
        },
        onDispatch: options.onDispatch,
        onClipboard: options.onClipboard,
        onClipboardHubStatus: options.onClipboardHubStatus,
        onClipboardHubReload: options.onClipboardHubReload,
        onPeerWsMessage: options.onPeerWsMessage,
        resolvePeerWsToken: options.resolvePeerWsToken,
        resolveLocalClientId: options.resolveLocalClientId,
        onClipboardPromptGet: options.onClipboardPromptGet,
        onClipboardPromptAction: options.onClipboardPromptAction,
        onTransferHistoryGet: options.onTransferHistoryGet,
        onTransferHistoryAction: options.onTransferHistoryAction,
        onTransferHistoryPreview: options.onTransferHistoryPreview,
        onSilentModeGet: options.onSilentModeGet,
        onSilentModeSet: options.onSilentModeSet,
        onFilesIngress: options.onFilesIngress,
        onFilesBlobGet: options.onFilesBlobGet
    };

    const control = await createNeutralinoControlServer({
        ...controlShared,
        port: options.controlPort,
        webRoot: options.webRoot
    });

    // WHY: CRX Extension Local hub URL defaults to http(s)://127.0.0.1:8434 — expose the
    // same /service/config SoT there when the port is free (skip if local CWSP hub owns it).
    let controlAlias: NeutralinoControlServer | null = null;
    const primaryPort = control.auth.port;
    if (NEUTRALINO_CONTROL_HUB_ALIAS_DISABLED) {
        console.log(
            JSON.stringify({
                channel: "cwsp-control",
                event: "alias-disabled",
                primaryPort,
                note: "CWSP_CONTROL_ALIAS_PORT=0"
            })
        );
    } else if (primaryPort !== NEUTRALINO_CONTROL_HUB_ALIAS_PORT) {
        try {
            controlAlias = await createNeutralinoControlServer({
                ...controlShared,
                // WHY: peers in the LAN probe this port for identity/hello and blob
                // GETs; loopback-only made the desk look unreachable to every phone
                // (`Failed to connect to 192.168.0.110:8434`), so direct LAN routing
                // never engaged. Same auth gate as the primary control port.
                host: "0.0.0.0",
                port: NEUTRALINO_CONTROL_HUB_ALIAS_PORT,
                strictPort: true
            });
            console.log(
                JSON.stringify({
                    channel: "cwsp-control",
                    event: "alias-listen",
                    port: NEUTRALINO_CONTROL_HUB_ALIAS_PORT,
                    primaryPort,
                    path: "/service/config"
                })
            );
        } catch (error) {
            const msg = error instanceof Error ? error.message : String(error);
            console.log(
                JSON.stringify({
                    channel: "cwsp-control",
                    event: "alias-skip",
                    port: NEUTRALINO_CONTROL_HUB_ALIAS_PORT,
                    reason: msg.includes("EADDRINUSE") ? "EADDRINUSE" : msg
                })
            );
            controlAlias = null;
        }
    }

    return {
        platform: options.platform,
        settings,
        control,
        controlAlias,
        publicDir,
        auth: control.auth,
        close: async () => {
            if (controlAlias) await controlAlias.close();
            await control.close();
        }
    };
}
