/*
 * Filename: PeerOriginSafety.java
 * FullPath: apps/CWSP-reborn/src/backend/java/android/emission/PeerOriginSafety.java
 * Reason for changes: framework-free guard for announced peer Control origins
 *   and ordering of this device's own IPv4 candidates (mirrors cwsp-shared
 *   isSafePeerOrigin / orderLocalLanCandidates).
 *
 * WHY framework-free: scripts/check-java-android-pure.sh compiles + runs this
 * with JDK only, so the trust rule for untrusted announce input is unit-tested
 * without the Android SDK.
 *
 * INVARIANT: no android.* imports.
 */
package emission;

import java.net.URI;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

public final class PeerOriginSafety {

    private PeerOriginSafety() {}

    /**
     * An announced Control origin is untrusted input: only http(s) with a
     * routable unicast host may become a probe/dial target. Loopback,
     * link-local (incl. cloud metadata), CGNAT, multicast and unspecified
     * hosts are rejected so a hostile peer cannot steer probes at the
     * receiver's own services.
     */
    public static boolean isSafePeerOrigin(String origin) {
        if (origin == null) return false;
        String raw = origin.trim();
        if (raw.isEmpty()) return false;
        URI uri;
        try {
            uri = URI.create(raw.contains("://") ? raw : "http://" + raw);
        } catch (Exception e) {
            return false;
        }
        String scheme = uri.getScheme();
        if (scheme == null
                || (!"http".equalsIgnoreCase(scheme) && !"https".equalsIgnoreCase(scheme))) {
            return false;
        }
        String host = uri.getHost();
        if (host == null || host.isEmpty()) return false;
        host = host.toLowerCase(Locale.US);
        if (host.startsWith("[") && host.endsWith("]")) {
            host = host.substring(1, host.length() - 1);
        }
        if ("localhost".equals(host) || host.endsWith(".localhost") || host.endsWith(".local")) {
            return false;
        }
        if ("::1".equals(host) || "::".equals(host) || "0.0.0.0".equals(host)) return false;
        // IPv6 link-local (fe80::/10) and unique-local (fc00::/7) are not peer routes.
        if (host.startsWith("fe8") || host.startsWith("fe9")
                || host.startsWith("fea") || host.startsWith("feb")) {
            return false;
        }
        if (host.startsWith("fc") || host.startsWith("fd")) return false;
        if (host.matches("^\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$")) {
            String[] parts = host.split("\\.");
            int a;
            int b;
            try {
                a = Integer.parseInt(parts[0]);
                b = Integer.parseInt(parts[1]);
            } catch (NumberFormatException e) {
                return false;
            }
            if (a == 127 || a == 0) return false;
            if (a == 169 && b == 254) return false;
            if (a == 100 && b >= 64 && b <= 127) return false;
            if (a >= 224) return false;
        }
        return true;
    }

    public static boolean isRfc1918(String host) {
        if (host == null) return false;
        return host.startsWith("10.") || host.startsWith("192.168.")
                || host.matches("^172\\.(1[6-9]|2\\d|3[0-1])\\..*");
    }

    /**
     * Order this device's own IPv4 addresses for self-announce: home 192.168.*
     * first (fleet compat), then other RFC1918, then public. Loopback,
     * link-local and CGNAT addresses are never announced.
     */
    public static List<String> orderLanCandidates(List<String> addresses) {
        List<String> home = new ArrayList<>();
        List<String> rfc = new ArrayList<>();
        List<String> other = new ArrayList<>();
        if (addresses != null) {
            for (String raw : addresses) {
                if (raw == null) continue;
                String address = raw.trim();
                if (address.isEmpty()) continue;
                if (!isSafePeerOrigin("http://" + address + ":8434")) continue;
                if (home.contains(address) || rfc.contains(address) || other.contains(address)) continue;
                if (address.startsWith("192.168.")) home.add(address);
                else if (isRfc1918(address)) rfc.add(address);
                else other.add(address);
            }
        }
        List<String> out = new ArrayList<>(home.size() + rfc.size() + other.size());
        out.addAll(home);
        out.addAll(rfc);
        out.addAll(other);
        return out;
    }
}
