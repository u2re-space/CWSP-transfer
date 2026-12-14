/*
 * Filename: settings-bridge.test.ts
 * FullPath: apps/CWSP-transfer/src/frontend/web/webnative/web/settings-bridge.test.ts
 * Reason for changes: the PWA is served BY the Node control server, so a page opened
 *   from a LAN host / https origin must talk to that origin — hardcoding 127.0.0.1
 *   made every settings save hit the viewer's own loopback and vanish silently.
 *   A failed patch must also surface, not resolve to `{}`. Both platform copies of
 *   the bridge are covered so they cannot drift.
 * FIND:cwsp-pwa-settings-arm
 * TAG:cwsp,pwa,settings,control,loopback
 */

import assert from "node:assert/strict";
import test from "node:test";

type Bridge = typeof import("./settings-bridge.ts");

const BRIDGES: Array<{ name: string; mod: Bridge }> = [
    { name: "webnative", mod: await import("./settings-bridge.ts") },
    { name: "neutralino", mod: await import("../../neutralino/web/settings-bridge.ts") }
];

type FetchCall = { url: string; method: string };

const realFetch = globalThis.fetch;
const GLOBALS = [
    "location",
    "__CWSP_CONTROL_AUTH__",
    "__NEUTRALINO_AUTH__",
    "__WEBNATIVE_AUTH__",
    "NL_PORT"
] as const;

const withGlobals = async (
    globals: Record<string, unknown>,
    respond: (url: string, method: string) => Response | never,
    run: (calls: FetchCall[]) => Promise<void>
): Promise<void> => {
    const calls: FetchCall[] = [];
    const g = globalThis as Record<string, unknown>;
    for (const key of GLOBALS) delete g[key];
    Object.assign(g, globals);
    g.fetch = (async (input: unknown, init?: { method?: string }) => {
        const url = String(input);
        const method = String(init?.method || "GET");
        calls.push({ url, method });
        return respond(url, method);
    }) as unknown as typeof fetch;
    try {
        await run(calls);
    } finally {
        g.fetch = realFetch;
        for (const key of GLOBALS) delete g[key];
    }
};

const json = (status: number, body: unknown): Response =>
    new Response(JSON.stringify(body), {
        status,
        headers: { "content-type": "application/json" }
    });

const MERGED = {
    ok: true,
    settings: { shell: { filesTempDir: "R:\\cwsp", filesDestDir: "D:\\Inbox" } }
};

/** The Node backend answers on the page origin only — the viewer's loopback is dead. */
const originOnly = (url: string): Response => {
    if (url.startsWith("http://192.168.0.110:29110/")) return json(200, MERGED);
    throw new TypeError("fetch failed");
};

const CONTROL_SERVED = {
    location: {
        origin: "http://192.168.0.110:29110",
        hostname: "192.168.0.110",
        protocol: "http:"
    },
    __CWSP_CONTROL_AUTH__: { port: 29110, key: "desk-key" }
};

for (const { name, mod } of BRIDGES) {
    test(`[${name}] PWA patches the page origin, not the viewer loopback`, async () => {
        await withGlobals(CONTROL_SERVED, (url) => originOnly(url), async (calls) => {
            const arm = mod.createNeutralinoSettingsArm();
            assert.ok(arm, "arm must resolve from the injected control auth");
            const merged = await arm.patch({ shell: { filesTempDir: "R:\\cwsp" } });
            const post = calls.find((c) => c.method === "POST");
            assert.ok(post, "patch must reach the control RPC");
            assert.equal(post.url, "http://192.168.0.110:29110/service/config");
            assert.equal((merged.shell as { filesTempDir?: string }).filesTempDir, "R:\\cwsp");
        });
    });

    test(`[${name}] PWA get() hydrates from the page origin`, async () => {
        await withGlobals(CONTROL_SERVED, (url) => originOnly(url), async (calls) => {
            const arm = mod.createWebnativeSettingsArm();
            assert.ok(arm, "the webnative arm must also read the injected control auth");
            const settings = await arm.get();
            assert.ok(
                calls.some((c) => c.url === "http://192.168.0.110:29110/service/config"),
                "get must hit the page origin"
            );
            assert.equal((settings.shell as { filesDestDir?: string }).filesDestDir, "D:\\Inbox");
        });
    });

    test(`[${name}] a rejected Control patch throws instead of resolving to {}`, async () => {
        await withGlobals(CONTROL_SERVED, () => json(401, { error: "Unauthorized" }), async () => {
            const arm = mod.createNeutralinoSettingsArm();
            assert.ok(arm);
            await assert.rejects(
                () => arm.patch({ shell: { filesTempDir: "R:\\cwsp" } }),
                /Control RPC POST .*401/i
            );
        });
    });

    test(`[${name}] an unreachable Control host throws on patch (no fake success)`, async () => {
        await withGlobals(
            CONTROL_SERVED,
            () => {
                throw new TypeError("fetch failed");
            },
            async () => {
                const arm = mod.createNeutralinoSettingsArm();
                assert.ok(arm);
                await assert.rejects(
                    () => arm.patch({ shell: { filesTempDir: "R:\\cwsp" } }),
                    /Control RPC POST .*fetch failed/i
                );
            }
        );
    });

    test(`[${name}] Neutralino keeps loopback (its origin is the document server)`, async () => {
        await withGlobals(
            {
                location: { origin: "http://localhost:5173", hostname: "localhost", protocol: "http:" },
                __NEUTRALINO_AUTH__: { port: 29110, key: "cwsp-neutralino-local" }
            },
            () => json(200, MERGED),
            async (calls) => {
                const arm = mod.createNeutralinoSettingsArm();
                assert.ok(arm);
                await arm.patch({ shell: { filesTempDir: "R:\\cwsp" } });
                const post = calls.find((c) => c.method === "POST");
                assert.equal(post?.url, "http://127.0.0.1:29110/service/config");
            }
        );
    });
}
