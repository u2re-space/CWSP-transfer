/*
 * Filename: FilesResumePart.java
 * FullPath: apps/CWSP-reborn/src/backend/java/android/emission/FilesResumePart.java
 * Reason for changes: framework-free core of the resumable Accept — partial
 *   batch inspection (whole + per-chunk digests in one pass), verification,
 *   and the sidecar that binds a partial file to the offer it belongs to.
 *
 * WHY framework-free: scripts/check-java-android-pure.sh compiles + runs this
 * with JDK only (java.io / java.security / java.util), so the resume
 * decisions are unit-testable without the Android SDK.
 *
 * INVARIANT: no android.* imports. The caller owns where parts live and when
 * they are dropped; this class never deletes a part on its own.
 */
package emission;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.RandomAccessFile;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.ArrayList;
import java.util.List;

public final class FilesResumePart {

    /** Parts older than this are swept by the caller. */
    public static final long TTL_MS = 24L * 60L * 60L * 1000L;

    private FilesResumePart() {}

    /** One streaming pass over a partial batch: whole hash + per-chunk verdicts. */
    public static final class Inspection {
        public final long size;
        public final String wholeHash;
        /** Chunks that are missing (short file), corrupt, or beyond the manifest. */
        public final List<Integer> badChunks;

        Inspection(long size, String wholeHash, List<Integer> badChunks) {
            this.size = size;
            this.wholeHash = wholeHash;
            this.badChunks = badChunks;
        }
    }

    /** Binds a partial file to the offer bytes it belongs to. */
    public static final class Sidecar {
        public final String hash;
        public final long size;
        public final int chunkSize;
        public final long updatedAt;

        public Sidecar(String hash, long size, int chunkSize, long updatedAt) {
            this.hash = hash;
            this.size = size;
            this.chunkSize = chunkSize;
            this.updatedAt = updatedAt;
        }
    }

    public static boolean isSha256Hex(String value) {
        return value != null && value.matches("^[0-9a-f]{64}$");
    }

    public static String toHex(byte[] digest) {
        StringBuilder sb = new StringBuilder(digest.length * 2);
        for (byte b : digest) sb.append(String.format("%02x", b & 0xff));
        return sb.toString();
    }

    /**
     * Whole-blob sha256 plus per-chunk verdicts of what is on disk.
     * {@code chunkSize <= 0} or an empty {@code hashes} list means "no
     * manifest": only the whole hash and size are reported.
     */
    public static Inspection inspect(File part, int chunkSize, List<String> hashes)
            throws IOException {
        boolean manifest = chunkSize > 0 && hashes != null && !hashes.isEmpty();
        MessageDigest whole = newDigest();
        MessageDigest chunk = manifest ? newDigest() : null;
        long inChunk = 0L;
        int index = 0;
        long size = 0L;
        List<Integer> bad = new ArrayList<>();
        try (FileInputStream in = new FileInputStream(part)) {
            byte[] buf = new byte[64 * 1024];
            int n;
            while ((n = in.read(buf)) > 0) {
                whole.update(buf, 0, n);
                size += n;
                if (chunk == null) continue;
                int offset = 0;
                while (offset < n) {
                    int take = (int) Math.min((long) chunkSize - inChunk, (long) (n - offset));
                    chunk.update(buf, offset, take);
                    inChunk += take;
                    offset += take;
                    if (inChunk == chunkSize) {
                        String expected = index < hashes.size() ? hashes.get(index) : null;
                        if (!toHex(chunk.digest()).equals(expected)) bad.add(index);
                        index++;
                        chunk = newDigest();
                        inChunk = 0L;
                    }
                }
            }
        }
        if (chunk != null) {
            if (inChunk > 0L) {
                // A trailing partial chunk is only valid as the last one.
                String expected = index == hashes.size() - 1 ? hashes.get(index) : null;
                if (!toHex(chunk.digest()).equals(expected)) bad.add(index);
                index++;
            }
            // Chunks the file never reached.
            for (; index < hashes.size(); index++) bad.add(index);
        }
        return new Inspection(size, toHex(whole.digest()), bad);
    }

    /**
     * Verify an inspection against the offer.
     *
     * @return null when the bytes are acceptable, otherwise the failure code.
     * The sender's sha256 wins: the size hint only guards hash-less offers.
     */
    public static String verify(Inspection inspection, String declaredHash, long declaredSize) {
        if (isSha256Hex(declaredHash)) {
            return inspection.wholeHash.equals(declaredHash) ? null : "CWSP_FILES_HASH_MISMATCH";
        }
        if (declaredSize > 0L && inspection.size != declaredSize) {
            return "CWSP_FILES_SIZE_MISMATCH:" + inspection.size + "/" + declaredSize;
        }
        return null;
    }

    /**
     * Resume key for a batch: content-addressed with a usable sha256 (a
     * re-share of the same bytes resumes), transfer + batch otherwise.
     */
    public static String resumeKey(String declaredHash, String transferId, String batchId)
            throws IOException {
        String seed = isSha256Hex(declaredHash)
                ? declaredHash
                : transferId + ":" + batchId;
        MessageDigest md = newDigest();
        md.update(seed.getBytes(StandardCharsets.UTF_8));
        return toHex(md.digest());
    }

    /** @return the sidecar, or null when it is missing or unreadable. */
    public static Sidecar readSidecar(File f) {
        if (f == null || !f.isFile()) return null;
        try {
            String text = readText(f);
            String hash = "";
            long size = -1L;
            int chunkSize = 0;
            long updatedAt = 0L;
            for (String line : text.split("\n")) {
                int eq = line.indexOf('=');
                if (eq <= 0) continue;
                String key = line.substring(0, eq).trim();
                String value = line.substring(eq + 1).trim();
                try {
                    if ("hash".equals(key)) hash = value;
                    else if ("size".equals(key)) size = Long.parseLong(value);
                    else if ("chunkSize".equals(key)) chunkSize = Integer.parseInt(value);
                    else if ("updatedAt".equals(key)) updatedAt = Long.parseLong(value);
                } catch (NumberFormatException ignored) { /* leave the default */ }
            }
            return new Sidecar(hash, size, chunkSize, updatedAt);
        } catch (Exception e) {
            return null;
        }
    }

    public static void writeSidecar(File f, Sidecar sidecar) throws IOException {
        StringBuilder sb = new StringBuilder();
        sb.append("hash=").append(sidecar.hash).append('\n');
        sb.append("size=").append(sidecar.size).append('\n');
        sb.append("chunkSize=").append(sidecar.chunkSize).append('\n');
        sb.append("updatedAt=").append(sidecar.updatedAt).append('\n');
        try (FileOutputStream out = new FileOutputStream(f, false)) {
            out.write(sb.toString().getBytes(StandardCharsets.UTF_8));
        }
    }

    /** Cut a part to {@code length} bytes (no-op when it is missing). */
    public static void truncate(File f, long length) {
        try (RandomAccessFile raf = new RandomAccessFile(f, "rw")) {
            raf.setLength(Math.max(0L, length));
        } catch (Exception ignored) { /* missing file — nothing to cut */ }
    }

    private static String readText(File f) throws IOException {
        try (FileInputStream in = new FileInputStream(f)) {
            ByteArrayOutputStream bos = new ByteArrayOutputStream();
            byte[] buf = new byte[8 * 1024];
            int n;
            while ((n = in.read(buf)) > 0) bos.write(buf, 0, n);
            return new String(bos.toByteArray(), StandardCharsets.UTF_8);
        }
    }

    private static MessageDigest newDigest() throws IOException {
        try {
            return MessageDigest.getInstance("SHA-256");
        } catch (NoSuchAlgorithmException e) {
            throw new IOException("CWSP_FILES_HASH_ALG", e);
        }
    }
}
