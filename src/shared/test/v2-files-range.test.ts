/*
 * Range contract shared by every files-blob GET server (desk Control, Cap
 * Control, gateway `/files/blob`). WHY: resume and partial refetch must behave
 * identically on all three, and an ignorable header must never fail a transfer.
 */

import assert from "node:assert/strict";
import test from "node:test";

import {
    formatFilesContentRange,
    formatFilesUnsatisfiedRange,
    parseFilesByteRange,
} from "../src/v2/files-range.ts";

test("no or foreign Range header serves the whole blob", () => {
    assert.deepEqual(parseFilesByteRange(undefined, 10), { kind: "full" });
    assert.deepEqual(parseFilesByteRange("", 10), { kind: "full" });
    assert.deepEqual(parseFilesByteRange("items=0-1", 10), { kind: "full" });
    assert.deepEqual(parseFilesByteRange("bytes=", 10), { kind: "full" });
    assert.deepEqual(parseFilesByteRange("bytes=-", 10), { kind: "full" });
});

test("closed range keeps inclusive bounds and clamps to the blob", () => {
    assert.deepEqual(parseFilesByteRange("bytes=2-4", 10), { kind: "range", start: 2, end: 4 });
    assert.deepEqual(parseFilesByteRange("bytes=0-0", 10), { kind: "range", start: 0, end: 0 });
    assert.deepEqual(parseFilesByteRange("bytes=5-999", 10), { kind: "range", start: 5, end: 9 });
    assert.deepEqual(parseFilesByteRange("BYTES=2-4", 10), { kind: "range", start: 2, end: 4 });
});

test("open-ended and suffix ranges", () => {
    assert.deepEqual(parseFilesByteRange("bytes=4-", 10), { kind: "range", start: 4, end: 9 });
    assert.deepEqual(parseFilesByteRange("bytes=0-", 10), { kind: "range", start: 0, end: 9 });
    assert.deepEqual(parseFilesByteRange("bytes=-3", 10), { kind: "range", start: 7, end: 9 });
    assert.deepEqual(parseFilesByteRange("bytes=-999", 10), { kind: "range", start: 0, end: 9 });
});

test("well-formed ranges outside the blob are unsatisfiable", () => {
    assert.deepEqual(parseFilesByteRange("bytes=10-", 10), { kind: "unsatisfiable" });
    assert.deepEqual(parseFilesByteRange("bytes=20-30", 10), { kind: "unsatisfiable" });
    assert.deepEqual(parseFilesByteRange("bytes=-0", 10), { kind: "unsatisfiable" });
    assert.deepEqual(parseFilesByteRange("bytes=0-0", 0), { kind: "unsatisfiable" });
});

test("ignorable specs fall back to the whole blob", () => {
    // Multi-range: a server MAY ignore it.
    assert.deepEqual(parseFilesByteRange("bytes=0-1,5-6", 10), { kind: "full" });
    // Malformed / inverted specs are not a reason to fail a transfer.
    assert.deepEqual(parseFilesByteRange("bytes=abc-def", 10), { kind: "full" });
    assert.deepEqual(parseFilesByteRange("bytes=5-2", 10), { kind: "full" });
    assert.deepEqual(parseFilesByteRange("bytes=1.5-2", 10), { kind: "full" });
});

test("content-range formatting", () => {
    assert.equal(formatFilesContentRange({ start: 4, end: 9 }, 10), "bytes 4-9/10");
    assert.equal(formatFilesUnsatisfiedRange(10), "bytes */10");
    assert.equal(formatFilesUnsatisfiedRange(-5), "bytes */0");
});
