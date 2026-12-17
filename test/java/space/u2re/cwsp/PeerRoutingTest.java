package space.u2re.cwsp;

import java.util.List;
import java.util.Map;

public class PeerRoutingTest {
    public static void main(String[] args) {
        Map<String, Object> directed = Map.of("destinations", List.of("L-177"));
        if (PeerRouting.accepts(directed, "L-210", "L-196")) throw new AssertionError("wrong peer received directed packet");
        if (!PeerRouting.accepts(directed, "l-177", "L-196")) throw new AssertionError("target missed");
        if (!PeerRouting.accepts(directed, "L-192.168.0.177", "L-196")) throw new AssertionError("alias missed");
        if (PeerRouting.accepts(Map.of("nodes", List.of("*")), "L-196", "L-196")) throw new AssertionError("self delivery");
        if (!PeerRouting.accepts(Map.of("nodes", List.of("*")), "L-210", "L-196")) throw new AssertionError("broadcast missed");
    }
}
