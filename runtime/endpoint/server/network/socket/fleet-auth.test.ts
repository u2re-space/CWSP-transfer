import assert from "node:assert/strict";
import test from "node:test";
import { isValidRelayIdentity } from "./fleet-auth.ts";

test("relay accepts arbitrary device IDs but rejects routing wildcards and empty ids", () => {
    assert.equal(isValidRelayIdentity("L-177"), true);
    assert.equal(isValidRelayIdentity("arbitrary-id"), true);
    assert.equal(isValidRelayIdentity("L-999"), true);
    assert.equal(isValidRelayIdentity(""), false);
    assert.equal(isValidRelayIdentity("   "), false);
    assert.equal(isValidRelayIdentity("*"), false);
    assert.equal(isValidRelayIdentity("all"), false);
    assert.equal(isValidRelayIdentity("broadcast"), false);
    assert.equal(isValidRelayIdentity("L-177,L-196"), false);
});
