import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (relative) => readFileSync(new URL(relative, import.meta.url), "utf8");

test("Android clipboard respects explicit recipients rather than adding fleet defaults", () => {
    const configure = read("../src/backend/java/android/core/Configure.java");
    const body = configure.split("public static List<String> readClipboardDestinations(Context context) {")[1]
        ?.split("/** Desk Neutralino")[0];
    assert.ok(body);
    assert.match(body, /return base;/);
    assert.doesNotMatch(body, /ensureDeskPeerInDestinations|ensureFleetPhonesWhenDeskOnly|\.putString\(/);
    const client = read("../src/backend/java/space/u2re/cwsp/CwspWsClient.java");
    const send = client.split("private boolean sendClipboardPacket(")[1]?.split("private void connectNow()")[0];
    assert.ok(send);
    assert.match(send, /Configure\.readClipboardDestinations\(appContext\)/);
    assert.doesNotMatch(send, /ensureDeskInDestinations/);
});
