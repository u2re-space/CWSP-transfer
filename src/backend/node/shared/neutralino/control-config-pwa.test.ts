/*
 * Filename: control-config-pwa.test.ts
 * FullPath: apps/CWSP-transfer/src/backend/node/shared/neutralino/control-config-pwa.test.ts
 * Reason for changes: the PWA saves settings through POST /service/config — prove the
 *   Node side really persists the desktop files keys (Temp / Dest / DST) into
 *   portable.config.json, and that a wrong desk key is rejected instead of silently
 *   accepting a save that goes nowhere.
 * FIND:cwsp-pwa-settings-arm
 * TAG:cwsp,pwa,settings,control,files
 */

import assert from "node:assert/strict";
import test from "node:test";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { AddressInfo } from "node:net";

import { createNeutralinoControlServer } from "./control.ts";
import { createNodeSettingsBackend } from "../settings/index.ts";

const KEY = "desk-key";

async function withControl(
    run: (baseUrl: string, configPath: string) => Promise<void>
): Promise<void> {
    const dir = await mkdtemp(join(tmpdir(), "cwsp-control-config-"));
    const configPath = join(dir, "portable.config.json");
    const cwd = process.cwd();
    // The control server persists its device code / public token under cwd `.data`.
    process.chdir(dir);
    const server = await createNeutralinoControlServer({
        backend: createNodeSettingsBackend({ filePath: configPath }),
        host: "127.0.0.1",
        port: 0,
        apiKey: KEY
    });
    const port = (server.server.address() as AddressInfo).port;
    try {
        await run(`http://127.0.0.1:${port}`, configPath);
    } finally {
        await server.close();
        process.chdir(cwd);
        await rm(dir, { recursive: true, force: true });
    }
}

test("PWA-shaped POST /service/config persists the desktop files keys", async () => {
    await withControl(async (baseUrl, configPath) => {
        const res = await fetch(`${baseUrl}/service/config`, {
            method: "POST",
            headers: { "Content-Type": "application/json", "X-API-Key": KEY },
            body: JSON.stringify({
                core: { endpointUrl: "https://192.168.0.200:8434", userId: "L-110" },
                shell: {
                    filesShareDestinationIds: "L-196;L-210",
                    filesOpenForShareMode: "manual",
                    filesTempDir: "R:\\cwsp-temp",
                    filesDestDir: "D:\\Inbox"
                },
                appearance: { theme: "dark" }
            })
        });
        assert.equal(res.status, 200);
        const body = (await res.json()) as { ok?: boolean; settings?: { shell?: Record<string, unknown> } };
        assert.equal(body.ok, true);
        assert.equal(body.settings?.shell?.filesTempDir, "R:\\cwsp-temp");

        // The Node instance must own the value, not just echo it back.
        const onDisk = JSON.parse(await readFile(configPath, "utf8")) as {
            shell?: Record<string, unknown>;
        };
        assert.equal(onDisk.shell?.filesTempDir, "R:\\cwsp-temp");
        assert.equal(onDisk.shell?.filesDestDir, "D:\\Inbox");
        assert.equal(onDisk.shell?.filesShareDestinationIds, "L-196;L-210");
        assert.equal(onDisk.shell?.filesOpenForShareMode, "manual");
        // Sibling keys already persisted must survive the one-level merge.
        assert.equal(onDisk.shell?.filesInboundMode, "ask");

        const get = await fetch(`${baseUrl}/service/config`, { headers: { "X-API-Key": KEY } });
        const read = (await get.json()) as { settings?: { shell?: Record<string, unknown> } };
        assert.equal(read.settings?.shell?.filesDestDir, "D:\\Inbox");
    });
});

test("a wrong desk key is rejected instead of silently accepting the save", async () => {
    await withControl(async (baseUrl) => {
        const res = await fetch(`${baseUrl}/service/config`, {
            method: "POST",
            headers: { "Content-Type": "application/json", "X-API-Key": "not-the-key" },
            body: JSON.stringify({ shell: { filesTempDir: "R:\\cwsp-temp" } })
        });
        assert.equal(res.status, 401);
    });
});
