/*
 * Filename: files-open.test.ts
 * FullPath: apps/CWSP-transfer/src/backend/node/shared/neutralino/files-open.test.ts
 * Reason for changes: cover the exact argv that made Explorer open Documents — the
 *   `/select,` switch must quote only the path, and a comma must never reach it.
 * FIND:cwsp-files-open
 * TAG:cwsp,files,explorer,open-folder,desktop
 */

import assert from "node:assert/strict";
import test from "node:test";

import { buildWindowsOpenInvocation } from "./files-open.ts";

test("paths with spaces are passed verbatim (not quoted as a whole by Node)", () => {
    const inv = buildWindowsOpenInvocation(
        "C:\\Users\\Bob Smith\\AppData\\Local\\Temp\\cwsp-files-in\\t-1\\file.bin",
        true
    );
    assert.equal(inv.command, "explorer.exe");
    assert.equal(inv.windowsVerbatimArguments, true);
    // WHY: the path is quoted inside the switch — quoting the whole
    // `/select,…` token is what made Explorer fall back to Documents.
    assert.deepEqual(inv.args, [
        '/select,"C:\\Users\\Bob Smith\\AppData\\Local\\Temp\\cwsp-files-in\\t-1\\file.bin"'
    ]);
});

test("reveal with a comma in the path opens the parent folder instead of /select", () => {
    const inv = buildWindowsOpenInvocation("D:\\Inbox, old\\t-1\\file.bin", true);
    assert.equal(inv.windowsVerbatimArguments, true);
    assert.deepEqual(inv.args, ['"D:\\Inbox, old\\t-1"']);
});

test("a directory is opened as a plain quoted path (no /select switch)", () => {
    const inv = buildWindowsOpenInvocation("D:\\My Inbox\\t-1", false);
    assert.deepEqual(inv.args, ['"D:\\My Inbox\\t-1"']);
    assert.equal(inv.windowsVerbatimArguments, true);
});

test("an empty target is rejected instead of resolving to cwd", () => {
    assert.throws(() => buildWindowsOpenInvocation("", false), /CWSP_FILES_OPEN_NO_PATH/);
    assert.throws(() => buildWindowsOpenInvocation("   ", true), /CWSP_FILES_OPEN_NO_PATH/);
});

test("embedded quotes are stripped from the path", () => {
    const inv = buildWindowsOpenInvocation('C:\\Inbox\\a"b.bin', true);
    assert.deepEqual(inv.args, ['/select,"C:\\Inbox\\ab.bin"']);
});
