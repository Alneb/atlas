package org.atlas.capture;

import java.io.IOException;
import java.io.InputStream;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;

/** What becomes of a file saved here while its server was out of reach. Plain Java (no Android): tested on the desktop
 *  JVM (android/test/run.sh). */
final class Versions {
    private Versions() {}

    enum Do {
        /** The server's is still the one this was made from, or it has none: ours takes its place. */
        WRITE,
        /** The server has it already. */
        SAME,
        /** It was changed there meanwhile, or nobody knows: ours goes beside it, and neither is lost. */
        ASIDE
    }

    /** By their hashes: `base` the server's last seen here, `there` the server's now (null: none), `ours` the one saved. */
    static Do settle(String base, String there, String ours) {
        if (there == null) return Do.WRITE;
        if (there.equals(ours)) return Do.SAME;
        return there.equals(base) ? Do.WRITE : Do.ASIDE;
    }

    /** The name of a version set aside, as the core reads it (sync_merge.rs, `conflict_copy`): its Sync conflicts list it.
     *  The device in small letters: the core knows by it that the copy parts from a version of ours, not from its own base. */
    static String aside(String path, long at, ZoneId zone, String device) {
        int slash = path.lastIndexOf('/') + 1, dot = path.indexOf('.', slash + 1);
        String who = device.replaceAll("[^A-Za-z0-9]", "").toLowerCase(java.util.Locale.ROOT);
        if (who.matches("[0-9]*")) who = "android" + who;
        String stamp = DateTimeFormatter.ofPattern("yyyyMMdd-HHmmss").withZone(zone).format(Instant.ofEpochMilli(at));
        String mark = ".sync-conflict-" + stamp + "-" + who.substring(0, Math.min(12, who.length()));
        return dot < 0 ? path + mark : path.substring(0, dot) + mark + path.substring(dot);
    }

    /** Only a convenience: not worth asking anybody which of two versions is right. */
    static boolean minor(String path) { return path.equals(".atlas/notepad/last-pages.json"); }

    static boolean isAside(String path) { return path.contains(".sync-conflict-"); }

    static MessageDigest digest() {
        try { return MessageDigest.getInstance("SHA-256"); } catch (NoSuchAlgorithmException e) { throw new IllegalStateException(e); }
    }

    static String hex(MessageDigest d) {
        StringBuilder b = new StringBuilder();
        for (byte x : d.digest()) b.append(Character.forDigit((x >> 4) & 15, 16)).append(Character.forDigit(x & 15, 16));
        return b.toString();
    }

    static String hash(byte[] bytes) { MessageDigest d = digest(); d.update(bytes); return hex(d); }

    static String hash(InputStream in) throws IOException {
        MessageDigest d = digest();
        byte[] buf = new byte[65536];
        for (int n; (n = in.read(buf)) > 0; ) d.update(buf, 0, n);
        return hex(d);
    }
}
