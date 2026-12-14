/*
 * Filename: FilesResumePartTest.java
 * FullPath: apps/CWSP-reborn/test/java/android/emission/FilesResumePartTest.java
 * Reason for changes: host-free pure test for the resumable Accept core —
 *   partial-batch inspection (whole + per-chunk verdicts), verification,
 *   sidecar binding, resume key, truncate. No Android SDK / Robolectric.
 *
 * Run via: scripts/check-java-android-pure.sh
 */
package emission;

import java.io.File;
import java.io.FileOutputStream;
import java.nio.file.Files;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class FilesResumePartTest {

    private static int failures = 0;

    public static void main(String[] args) throws Exception {
        checkInspectComplete();
        checkInspectCorruptChunk();
        checkInspectShortFile();
        checkInspectWithoutManifest();
        checkVerify();
        checkSidecarRoundTrip();
        checkResumeKey();
        checkTruncate();

        if (failures > 0) {
            System.err.println("FilesResumePartTest FAILED: " + failures + " assertion(s)");
            System.exit(1);
        }
        System.out.println("FilesResumePartTest OK: all assertions passed");
    }

    private static byte[] payload() {
        byte[] bytes = new byte[10];
        for (int i = 0; i < bytes.length; i++) bytes[i] = (byte) i;
        return bytes;
    }

    private static List<String> chunkHashes(byte[] bytes, int chunkSize) throws Exception {
        List<String> out = new ArrayList<>();
        for (int offset = 0; offset < bytes.length; offset += chunkSize) {
            int end = Math.min(offset + chunkSize, bytes.length);
            out.add(sha256Hex(bytes, offset, end - offset));
        }
        return out;
    }

    static void checkInspectComplete() throws Exception {
        File dir = Files.createTempDirectory("cwsp-resume-ok-").toFile();
        File part = new File(dir, "a.part");
        write(part, payload());
        FilesResumePart.Inspection inspection =
                FilesResumePart.inspect(part, 4, chunkHashes(payload(), 4));
        assertEqual("size", 10L, inspection.size, "inspect-complete-size");
        assertEqual("wholeHash", sha256Hex(payload(), 0, 10), inspection.wholeHash, "inspect-complete-hash");
        assertEqual("badChunks", "[]", String.valueOf(inspection.badChunks), "inspect-complete-bad");
        deleteRecursively(dir);
    }

    static void checkInspectCorruptChunk() throws Exception {
        File dir = Files.createTempDirectory("cwsp-resume-bad-").toFile();
        File part = new File(dir, "a.part");
        byte[] bytes = payload();
        bytes[5] = (byte) (bytes[5] ^ 0xff);
        write(part, bytes);
        FilesResumePart.Inspection inspection =
                FilesResumePart.inspect(part, 4, chunkHashes(payload(), 4));
        assertEqual("badChunks", "[1]", String.valueOf(inspection.badChunks), "inspect-corrupt-bad");
        deleteRecursively(dir);
    }

    /**
     * A short file: the complete chunk stays valid, the trailing partial chunk
     * is bad, and every chunk the file never reached is reported missing.
     */
    static void checkInspectShortFile() throws Exception {
        File dir = Files.createTempDirectory("cwsp-resume-short-").toFile();
        File part = new File(dir, "a.part");
        write(part, Arrays.copyOf(payload(), 6));
        FilesResumePart.Inspection inspection =
                FilesResumePart.inspect(part, 4, chunkHashes(payload(), 4));
        assertEqual("size", 6L, inspection.size, "inspect-short-size");
        assertEqual("badChunks", "[1, 2]", String.valueOf(inspection.badChunks), "inspect-short-bad");
        deleteRecursively(dir);
    }

    static void checkInspectWithoutManifest() throws Exception {
        File dir = Files.createTempDirectory("cwsp-resume-plain-").toFile();
        File part = new File(dir, "a.part");
        write(part, payload());
        FilesResumePart.Inspection inspection =
                FilesResumePart.inspect(part, 0, new ArrayList<>());
        assertEqual("wholeHash", sha256Hex(payload(), 0, 10), inspection.wholeHash, "inspect-plain-hash");
        assertEqual("badChunks", "[]", String.valueOf(inspection.badChunks), "inspect-plain-bad");
        deleteRecursively(dir);
    }

    static void checkVerify() throws Exception {
        File dir = Files.createTempDirectory("cwsp-resume-verify-").toFile();
        File part = new File(dir, "a.part");
        write(part, payload());
        FilesResumePart.Inspection inspection =
                FilesResumePart.inspect(part, 4, chunkHashes(payload(), 4));
        String hash = sha256Hex(payload(), 0, 10);

        assertEqual("match", null,
                FilesResumePart.verify(inspection, hash, 10L), "verify-match");
        assertEqual("hash-mismatch", "CWSP_FILES_HASH_MISMATCH",
                FilesResumePart.verify(inspection, sha256Hex(new byte[]{1}, 0, 1), 10L),
                "verify-hash-mismatch");
        // WHY: content proven by hash is accepted even when the size hint is stale.
        assertEqual("stale-size", null,
                FilesResumePart.verify(inspection, hash, 999L), "verify-stale-size");
        // Hash-less offers fall back to the size hint.
        assertEqual("size-ok", null,
                FilesResumePart.verify(inspection, "h0", 10L), "verify-size-ok");
        assertEqual("size-mismatch", "CWSP_FILES_SIZE_MISMATCH:10/11",
                FilesResumePart.verify(inspection, "h0", 11L), "verify-size-mismatch");
        assertEqual("isSha256Hex", true, FilesResumePart.isSha256Hex(hash), "verify-is-sha");
        assertEqual("isSha256Hex-short", false, FilesResumePart.isSha256Hex("h0"), "verify-is-sha-short");
        deleteRecursively(dir);
    }

    static void checkSidecarRoundTrip() throws Exception {
        File dir = Files.createTempDirectory("cwsp-resume-sidecar-").toFile();
        File sidecar = new File(dir, "a.json");
        assertEqual("missing", null, FilesResumePart.readSidecar(sidecar), "sidecar-missing");

        FilesResumePart.writeSidecar(sidecar, new FilesResumePart.Sidecar("abc", 42L, 4, 1234L));
        FilesResumePart.Sidecar read = FilesResumePart.readSidecar(sidecar);
        if (read == null) {
            fail("sidecar-roundtrip: unreadable");
        } else {
            assertEqual("hash", "abc", read.hash, "sidecar-hash");
            assertEqual("size", 42L, read.size, "sidecar-size");
            assertEqual("chunkSize", 4, read.chunkSize, "sidecar-chunkSize");
            assertEqual("updatedAt", 1234L, read.updatedAt, "sidecar-updatedAt");
        }

        // Garbage must never throw — the caller treats it as "not my part".
        write(new File(dir, "garbage.json"), "not a sidecar".getBytes("UTF-8"));
        FilesResumePart.Sidecar garbage = FilesResumePart.readSidecar(new File(dir, "garbage.json"));
        if (garbage != null && (garbage.hash.length() > 0 || garbage.size != -1L)) {
            fail("sidecar-garbage: expected defaults, got hash=" + garbage.hash + " size=" + garbage.size);
        }
        deleteRecursively(dir);
    }

    static void checkResumeKey() throws Exception {
        String hash = sha256Hex(payload(), 0, 10);
        // Content-addressed: independent of transfer/batch, stable across shares.
        String a = FilesResumePart.resumeKey(hash, "tr-1", "b0");
        String b = FilesResumePart.resumeKey(hash, "tr-2", "b9");
        assertEqual("content-addressed", a, b, "resume-key-content");
        if (!FilesResumePart.isSha256Hex(a)) fail("resume-key: not sha256 hex: " + a);
        // Hash-less offers are keyed by transfer + batch.
        String c = FilesResumePart.resumeKey("h0", "tr-1", "b0");
        String d = FilesResumePart.resumeKey("h0", "tr-1", "b1");
        if (c.equals(d)) fail("resume-key: transfer-scoped keys must differ per batch");
    }

    static void checkTruncate() throws Exception {
        File dir = Files.createTempDirectory("cwsp-resume-trunc-").toFile();
        File part = new File(dir, "a.part");
        write(part, payload());
        FilesResumePart.truncate(part, 4L);
        assertEqual("length", 4L, part.length(), "truncate-length");
        // Missing file / negative length must never throw.
        FilesResumePart.truncate(new File(dir, "missing.part"), 4L);
        FilesResumePart.truncate(part, -5L);
        assertEqual("length-zero", 0L, part.length(), "truncate-zero");
        deleteRecursively(dir);
    }

    // ------------------------------------------------------------------
    // helpers
    // ------------------------------------------------------------------

    static void write(File f, byte[] bytes) throws Exception {
        try (FileOutputStream fos = new FileOutputStream(f)) {
            fos.write(bytes);
        }
    }

    static String sha256Hex(byte[] bytes, int offset, int length) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        md.update(bytes, offset, length);
        return FilesResumePart.toHex(md.digest());
    }

    static void deleteRecursively(File f) {
        if (f == null) return;
        if (f.isDirectory()) {
            File[] kids = f.listFiles();
            if (kids != null) for (File k : kids) deleteRecursively(k);
        }
        //noinspection ResultOfMethodCallIgnored
        f.delete();
    }

    static void assertEqual(String field, Object expected, Object actual, String label) {
        if (expected == null || actual == null) {
            if (expected != actual) fail(label + ": " + field + " expected=" + expected + " actual=" + actual);
            return;
        }
        if (!expected.equals(actual)) {
            fail(label + ": " + field + " expected=" + expected + " actual=" + actual);
        }
    }

    static void fail(String msg) {
        failures++;
        System.err.println("ASSERT FAIL: " + msg);
    }
}
