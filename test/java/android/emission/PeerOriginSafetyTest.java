/*
 * Filename: PeerOriginSafetyTest.java
 * FullPath: apps/CWSP-reborn/test/java/android/emission/PeerOriginSafetyTest.java
 * Reason for changes: host-free test for the trust rule applied to announced
 *   peer Control origins and for the ordering of own IPv4 candidates.
 *
 * Run via: scripts/check-java-android-pure.sh
 */
package emission;

import java.util.Arrays;

public class PeerOriginSafetyTest {

    private static int failures = 0;

    public static void main(String[] args) {
        checkSafeOrigins();
        checkUnsafeOrigins();
        checkOrdering();

        if (failures > 0) {
            System.err.println("PeerOriginSafetyTest FAILED: " + failures + " assertion(s)");
            System.exit(1);
        }
        System.out.println("PeerOriginSafetyTest OK: all assertions passed");
    }

    static void checkSafeOrigins() {
        assertEqual("tethering", true, PeerOriginSafety.isSafePeerOrigin("http://192.168.43.1:8434"), "safe-tethering");
        assertEqual("hotspot", true, PeerOriginSafety.isSafePeerOrigin("http://172.20.10.1:8434"), "safe-hotspot");
        assertEqual("vpn", true, PeerOriginSafety.isSafePeerOrigin("http://10.8.0.2:8434"), "safe-vpn");
        assertEqual("public", true, PeerOriginSafety.isSafePeerOrigin("https://203.0.113.7:8434"), "safe-public");
        assertEqual("bare", true, PeerOriginSafety.isSafePeerOrigin("192.168.0.196:8434"), "safe-bare");
    }

    static void checkUnsafeOrigins() {
        assertEqual("loopback", false, PeerOriginSafety.isSafePeerOrigin("http://127.0.0.1:8434"), "unsafe-loopback");
        assertEqual("localhost", false, PeerOriginSafety.isSafePeerOrigin("http://localhost:8434"), "unsafe-localhost");
        assertEqual("mdns", false, PeerOriginSafety.isSafePeerOrigin("http://desk.local:8434"), "unsafe-mdns");
        assertEqual("metadata", false, PeerOriginSafety.isSafePeerOrigin("http://169.254.169.254"), "unsafe-metadata");
        assertEqual("cgnat", false, PeerOriginSafety.isSafePeerOrigin("http://100.64.0.1:8434"), "unsafe-cgnat");
        assertEqual("multicast", false, PeerOriginSafety.isSafePeerOrigin("http://224.0.0.1:8434"), "unsafe-multicast");
        assertEqual("v6-loopback", false, PeerOriginSafety.isSafePeerOrigin("http://[::1]:8434"), "unsafe-v6-loopback");
        assertEqual("v6-linklocal", false, PeerOriginSafety.isSafePeerOrigin("http://[fe80::1]:8434"), "unsafe-v6-linklocal");
        assertEqual("scheme", false, PeerOriginSafety.isSafePeerOrigin("file:///etc/passwd"), "unsafe-scheme");
        assertEqual("empty", false, PeerOriginSafety.isSafePeerOrigin(""), "unsafe-empty");
        assertEqual("null", false, PeerOriginSafety.isSafePeerOrigin(null), "unsafe-null");
    }

    static void checkOrdering() {
        String ordered = String.valueOf(PeerOriginSafety.orderLanCandidates(Arrays.asList(
                "127.0.0.1", "10.8.0.2", "192.168.43.10", "169.254.1.1", "192.168.43.10", "203.0.113.7")));
        assertEqual("order", "[192.168.43.10, 10.8.0.2, 203.0.113.7]", ordered, "order-lan");
        assertEqual("empty", "[]", String.valueOf(PeerOriginSafety.orderLanCandidates(null)), "order-null");
        assertEqual("rfc1918", true, PeerOriginSafety.isRfc1918("172.20.10.1"), "rfc1918-172");
        assertEqual("rfc1918-public", false, PeerOriginSafety.isRfc1918("203.0.113.7"), "rfc1918-public");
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
