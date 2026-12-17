import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("activity startup reconnect does not wait for the network", () => {
    const source = readFileSync(new URL("../src/backend/java/space/u2re/cwsp/CwspBridgeService.java", import.meta.url), "utf8");
    const reconnect = source.split("public static void requestReconnect(Context context) {")[1]
        ?.split("/** Start / resume FGS")[0];
    assert.ok(reconnect);
    assert.match(reconnect, /ACTION_RESTART/);
    assert.doesNotMatch(reconnect, /waitUntilConnected|Thread\.sleep/);
});
