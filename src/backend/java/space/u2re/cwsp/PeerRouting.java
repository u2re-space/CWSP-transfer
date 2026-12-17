package space.u2re.cwsp;

import java.util.List;
import java.util.Map;

/** Recipient selection for direct peer delivery, independent of credentials. */
final class PeerRouting {
    private PeerRouting() {}

    private static String shortId(String id) {
        String value = id == null ? "" : id.trim();
        if (value.regionMatches(true, 0, "L-192.168.0.", 0, 12)) {
            return "L-" + value.substring(12);
        }
        return value;
    }

    static boolean accepts(Map<String, Object> packet, String peerId, String selfId) {
        if (peerId == null || peerId.trim().isEmpty() || shortId(peerId).equalsIgnoreCase(shortId(selfId))) return false;
        Object destinations = packet.get("destinations");
        if (!(destinations instanceof List) || ((List<?>) destinations).isEmpty()) destinations = packet.get("nodes");
        if (!(destinations instanceof List) || ((List<?>) destinations).isEmpty()) return true;
        for (Object value : (List<?>) destinations) {
            String id = value == null ? "" : String.valueOf(value).trim();
            if ("*".equals(id) || "all".equalsIgnoreCase(id) || "broadcast".equalsIgnoreCase(id)) return true;
            if (!id.isEmpty() && shortId(id).equalsIgnoreCase(shortId(peerId))) return true;
        }
        return false;
    }
}
