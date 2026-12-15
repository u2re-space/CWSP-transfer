/*
 * Filename: deploy-vds-endpoint.mjs
 * FullPath: apps/CWSP-transfer/scripts/deploy-vds-endpoint.mjs
 * Change date and time: 17.30.00_15.12.2026
 * Reason for changes: Deploy the CWSP hub/relay (`runtime/endpoint`, server-v2) to the
 *   VDS as an always-on anchor: pack the portable bundle, install dependencies on the
 *   host and run it under systemd (the VDS has no PM2).
 *
 * Usage:
 *   node scripts/deploy-vds-endpoint.mjs            # pack + remote install + systemd
 *   node scripts/deploy-vds-endpoint.mjs --dry-run  # print the plan only
 *   node scripts/deploy-vds-endpoint.mjs --profile runtime/endpoint/config/portable.config.vds-hub.json
 *
 * WHY not `deploy-runtime.mjs --runtime node`: that stages the DESK backend (clipboard,
 * prompt window, dev alias loader) which cannot run standalone. The hub is
 * `runtime/endpoint`; its packer (`scripts/pack-portable.mjs`) owns the bundle layout
 * and the remote mirror, so this script only adds what a headless host needs:
 * `npm ci` + a systemd unit. Profile values (identity, TLS, listen host) come from the
 * profile's `launcherEnv`, which server-v2 applies itself on boot.
 *
 * SECURITY: no secrets here. Identity / tokens live in the profile or in the remote copy
 * of `portable.config.json` (preserved across deploys).
 */

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
/** apps/CWSP-transfer */
const APP_ROOT = path.resolve(HERE, "..");
const ENDPOINT_ROOT = path.join(APP_ROOT, "runtime", "endpoint");
const PACK_SCRIPT = path.join(ENDPOINT_ROOT, "scripts", "pack-portable.mjs");
const DEFAULT_PROFILE = path.join(ENDPOINT_ROOT, "config", "portable.config.vds-hub.json");
const SERVICE_NAME = "cwsp-endpoint";

function parseArgs(argv) {
    const out = { dryRun: false, profile: DEFAULT_PROFILE };
    for (let i = 0; i < argv.length; i++) {
        const a = argv[i];
        if (a === "--dry-run") out.dryRun = true;
        else if (a === "--profile") out.profile = path.resolve(argv[++i] || "");
        else if (a.startsWith("--profile=")) out.profile = path.resolve(a.slice("--profile=".length));
    }
    return out;
}

function loadJson(file) {
    try {
        return JSON.parse(fs.readFileSync(file, "utf8"));
    } catch (error) {
        throw new Error(`cannot read ${file}: ${error?.message || error}`);
    }
}

function shQuote(value) {
    return `'${String(value).replace(/'/g, `'\\''`)}'`;
}

/**
 * Run a command on the VDS over SSH (BatchMode: operator keys only).
 * @returns {import("node:child_process").SpawnSyncReturns<string>}
 */
function ssh(spec, command, { capture = false } = {}) {
    const target = `${spec.user}@${spec.host}`;
    const args = ["-o", "BatchMode=yes", "-o", "ConnectTimeout=15"];
    if (Number.isFinite(spec.port) && spec.port !== 22) args.push("-p", String(spec.port));
    args.push(target, command);
    const result = spawnSync("ssh", args, {
        encoding: "utf8",
        stdio: capture ? ["ignore", "pipe", "pipe"] : "inherit"
    });
    if (result.status !== 0) {
        throw new Error(`remote command failed (${result.status}): ${command.slice(0, 120)}`);
    }
    return result;
}

function renderUnit({ dir, nodeBin }) {
    return [
        "[Unit]",
        "Description=CWSP endpoint hub (server-v2)",
        "After=network-online.target",
        "Wants=network-online.target",
        "",
        "[Service]",
        "Type=simple",
        `WorkingDirectory=${dir}`,
        // WHY launcher.mjs: it is the canonical entry (PM2 uses it too) and resolves
        // `--config` / `--data` beside itself. Default KillMode=control-group stops the
        // tsx child together with the launcher.
        `ExecStart=${nodeBin} ${dir}/launcher.mjs`,
        // Host secrets (files blob store secret shared with the other gateways) live in
        // a root-only file so they never travel through the repo or the bundle.
        `EnvironmentFile=-${dir}/.secrets/service.env`,
        "Restart=always",
        "RestartSec=3",
        "",
        "[Install]",
        "WantedBy=multi-user.target",
        ""
    ].join("\n");
}

function main() {
    const args = parseArgs(process.argv.slice(2));
    const profilePath = args.profile;
    const profile = loadJson(profilePath);
    const remote = profile.remote || {};
    const spec = {
        host: String(remote.host || "").trim(),
        user: String(remote.user || "root").trim(),
        port: Number(remote.port || 22),
        dir: String(remote.path || "").replace(/\/+$/, "")
    };
    if (!spec.host || !spec.dir) {
        throw new Error("profile must define remote.host and remote.path");
    }
    const listenHost = String(profile.launcherEnv?.CWS_LISTEN_HOST || "0.0.0.0").trim() || "0.0.0.0";
    const listenPort = Number(loadJson(path.join(ENDPOINT_ROOT, "config", "network.json")).listenPort || 8434);

    console.log(`[deploy:vds] profile ${path.relative(APP_ROOT, profilePath)}`);
    console.log(`[deploy:vds] ${spec.user}@${spec.host}:${spec.dir} (service ${SERVICE_NAME})`);

    const packEnv = {
        ...process.env,
        PORTABLE_CONFIG_PATH: profilePath,
        PORTABLE_COPY_MODE: "remote",
        PORTABLE_NODE_MODULES_MODE: "none"
    };
    console.log(`[deploy:vds] pack + remote mirror: node scripts/pack-portable.mjs`);
    if (args.dryRun) {
        console.log(`[deploy:vds] dry-run: would run npm ci, write /etc/systemd/system/${SERVICE_NAME}.service, enable + restart`);
        return;
    }
    const pack = spawnSync(process.execPath, [PACK_SCRIPT], {
        cwd: ENDPOINT_ROOT,
        env: packEnv,
        stdio: "inherit"
    });
    if (pack.status !== 0) {
        throw new Error("pack-portable failed (see output above)");
    }

    // Dependencies: slim bundle ships no node_modules. WHY the fallback: the lockfile
    // was produced on another platform and lacks some optional `@webviewjs/webview-*`
    // entries, so `npm ci` refuses it on Linux — same fallback as the bundle's run.sh.
    console.log(`[deploy:vds] remote npm install`);
    ssh(
        spec,
        `cd ${shQuote(spec.dir)} && (npm ci --include=dev --no-audit --no-fund || ` +
            `npm install --include=dev --no-audit --no-fund)`
    );

    const nodeBin = ssh(spec, "command -v node", { capture: true }).stdout.trim();
    if (!nodeBin) {
        throw new Error("node not found on the remote host");
    }
    const unit = renderUnit({ dir: spec.dir, nodeBin });
    const unitPath = `/etc/systemd/system/${SERVICE_NAME}.service`;
    const unitB64 = Buffer.from(unit, "utf8").toString("base64");
    console.log(`[deploy:vds] write ${unitPath}`);
    ssh(spec, `printf '%s' ${shQuote(unitB64)} | base64 -d > ${unitPath}`);

    console.log(`[deploy:vds] systemctl enable + restart ${SERVICE_NAME}`);
    ssh(spec, `systemctl daemon-reload && systemctl enable ${SERVICE_NAME} >/dev/null 2>&1 && systemctl restart ${SERVICE_NAME}`);

    // Proof: unit active + hub answers its reachability probe on the configured port.
    const probeHost = listenHost === "0.0.0.0" ? "127.0.0.1" : listenHost;
    const probe = `https://${probeHost}:${listenPort}/lna-probe`;
    console.log(`[deploy:vds] verify ${probe}`);
    ssh(
        spec,
        `sleep 4; systemctl is-active ${SERVICE_NAME}; ` +
            `curl -sk -m 8 -o /dev/null -w 'probe:%{http_code}\\n' ${shQuote(probe)} || true; ` +
            `ss -ltnp 2>/dev/null | grep -E ':${listenPort}\\b' || true`
    );
    console.log(`[deploy:vds] OK ${SERVICE_NAME} — logs: journalctl -u ${SERVICE_NAME} -f`);
}

try {
    main();
} catch (error) {
    console.error("[deploy:vds]", error?.message || error);
    process.exit(1);
}
