/*
 * Filename: files-prompt-control.test.ts
 * FullPath: apps/CWSP-transfer/src/backend/node/shared/neutralino/files-prompt-control.test.ts
 * Reason for changes: the desktop "Send?" gate lives in this mapping — cover the
 *   wire shape the popup branches on (domain / kind / mode) and the kinds that must
 *   NOT surface as a prompt.
 * FIND:cwsp-files-prompt-control
 * TAG:cwsp,files,prompt,popup,pip
 */

import assert from "node:assert/strict";
import test from "node:test";

import { buildFilesPromptControlState, formatFilesBytes } from "./files-prompt-control.ts";
import type { FilesPromptState } from "./files-hub.ts";

const EXPIRES_AT = 1_700_000_000_000;

const base = (over: Partial<FilesPromptState>): FilesPromptState => ({
    id: "t-1",
    transferId: "t-1",
    kind: "need-destinations",
    fileCount: 2,
    totalBytes: 12_400_000,
    destinations: [],
    ...over
});

test("need-destinations maps to the outbound files-send gate", () => {
    const state = buildFilesPromptControlState(
        base({ destinations: ["L-196", "L-210"] }),
        EXPIRES_AT
    );
    assert.ok(state);
    assert.equal(state.domain, "files-send");
    assert.equal(state.kind, "outbound");
    assert.equal(state.mode, "ask");
    assert.equal(state.id, "send:t-1");
    assert.equal(state.transferId, "t-1");
    assert.equal(state.expiresAt, EXPIRES_AT);
    assert.deepEqual(state.destinations, ["L-196", "L-210"]);
    assert.match(String(state.textPreview), /Send 2 file\(s\).*to L-196, L-210\?/);
});

test("need-destinations without DST says so instead of offering an empty send", () => {
    const state = buildFilesPromptControlState(base({ destinations: [] }), EXPIRES_AT);
    assert.ok(state);
    assert.equal(state.domain, "files-send");
    assert.deepEqual(state.destinations, []);
    assert.match(String(state.textPreview), /No destinations \(DST\) configured/);
});

test("need-destinations drops blank destination entries", () => {
    const state = buildFilesPromptControlState(
        base({ destinations: [" L-196 ", "", "  "] }),
        EXPIRES_AT
    );
    assert.deepEqual(state?.destinations, ["L-196"]);
});

test("accept maps to the inbound files prompt", () => {
    const state = buildFilesPromptControlState(
        base({ kind: "accept", sender: "L-208", destinations: ["L-110"] }),
        EXPIRES_AT
    );
    assert.equal(state?.domain, "files");
    assert.equal(state?.kind, "inbound");
    assert.equal(state?.mode, "ask");
    assert.equal(state?.sender, "L-208");
    assert.match(String(state?.textPreview), /from L-208/);
});

test("ready maps to files-ready and keeps notify when already copied", () => {
    const copied = buildFilesPromptControlState(
        base({
            kind: "ready",
            fileCount: 1,
            paths: ["/tmp/in/a.txt"],
            landingDir: "/tmp/in",
            copied: true
        }),
        EXPIRES_AT
    );
    assert.equal(copied?.domain, "files-ready");
    assert.equal(copied?.mode, "notify");
    assert.equal(copied?.copied, true);

    const manual = buildFilesPromptControlState(
        base({ kind: "ready", fileCount: 1, paths: ["/tmp/in/a.txt"], copied: false }),
        EXPIRES_AT
    );
    assert.equal(manual?.mode, "ask");
});

test("staged / offering kinds never surface as a prompt", () => {
    assert.equal(buildFilesPromptControlState(base({ kind: "open-for-share" }), EXPIRES_AT), null);
    assert.equal(buildFilesPromptControlState(base({ kind: "progress" }), EXPIRES_AT), null);
});

test("formatFilesBytes stays human readable", () => {
    assert.equal(formatFilesBytes(0), "0 B");
    assert.equal(formatFilesBytes(512), "512 B");
    // ≥10 units round; below 10 keep one decimal (existing toast wording).
    assert.equal(formatFilesBytes(12_400_000), "12 MB");
    assert.equal(formatFilesBytes(1_500_000), "1.4 MB");
});
