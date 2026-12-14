/*
 * Filename: files-roots.test.ts
 * FullPath: apps/CWSP-transfer/src/backend/node/shared/neutralino/files-roots.test.ts
 * Reason for changes: Desktop Temp/Dest directories come from Settings as text —
 *   cover the reject paths (unset, relative, file-in-the-way) so a bad value can
 *   never break staging/landing.
 * FIND:cwsp-files-roots
 * TAG:cwsp,files,desktop,settings,ramdisk
 */

import assert from "node:assert/strict";
import test from "node:test";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { resolveFilesRoot } from "./files-roots.ts";

const silent = { log: () => undefined };

test("resolveFilesRoot returns null when unset or blank", () => {
    assert.equal(resolveFilesRoot(undefined, "temp", silent), null);
    assert.equal(resolveFilesRoot("", "dest", silent), null);
    assert.equal(resolveFilesRoot("   ", "temp", silent), null);
});

test("resolveFilesRoot rejects a relative path instead of anchoring it to cwd", () => {
    assert.equal(resolveFilesRoot("relative/dir", "temp", silent), null);
    assert.equal(resolveFilesRoot("./x", "dest", silent), null);
});

test("resolveFilesRoot creates a missing absolute directory and returns it", async () => {
    const root = await mkdtemp(join(tmpdir(), "cwsp-roots-"));
    const target = join(root, "ramdisk-ish", "cwsp-files");
    const resolved = resolveFilesRoot(target, "temp", silent);
    assert.equal(resolved, target);
    assert.equal(statSync(target).isDirectory(), true);
    await rm(root, { recursive: true, force: true });
});

test("resolveFilesRoot rejects a path that is an existing file", async () => {
    const root = await mkdtemp(join(tmpdir(), "cwsp-roots-"));
    const file = join(root, "not-a-dir");
    await writeFile(file, "x");
    assert.equal(resolveFilesRoot(file, "dest", silent), null);
    await rm(root, { recursive: true, force: true });
});

test("resolveFilesRoot keeps an existing directory and trims the value", async () => {
    const root = await mkdtemp(join(tmpdir(), "cwsp-roots-"));
    assert.equal(resolveFilesRoot(`  ${root}  `, "dest", silent), root);
    await rm(root, { recursive: true, force: true });
});
