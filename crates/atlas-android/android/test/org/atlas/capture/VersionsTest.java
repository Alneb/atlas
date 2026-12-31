package org.atlas.capture;

import java.time.ZoneId;

/** What becomes of a file saved offline (Versions). Run by android/test/run.sh. */
public final class VersionsTest {
    private static void is(Object got, Object want, String what) {
        if (!want.equals(got)) throw new AssertionError(what + ": " + got + ", not " + want);
    }

    public static void main(String[] a) {
        is(Versions.settle("base", "base", "ours"), Versions.Do.WRITE, "nobody changed it");
        is(Versions.settle("base", null, "ours"), Versions.Do.WRITE, "new, or deleted there");
        is(Versions.settle("base", "ours", "ours"), Versions.Do.SAME, "sent before, the answer lost");
        is(Versions.settle("base", "theirs", "ours"), Versions.Do.ASIDE, "changed on both sides");
        is(Versions.settle(null, "theirs", "ours"), Versions.Do.ASIDE, "never seen here");
        ZoneId utc = ZoneId.of("UTC");
        long at = 1_792_538_129_000L;
        is(Versions.aside("notes/a.excalidraw", at, utc, "Tab Ultra C-Pro"), "notes/a.sync-conflict-20261020-231529-tabultracpro.excalidraw", "the name");
        is(Versions.aside("a.b/Makefile", at, utc, "?"), "a.b/Makefile.sync-conflict-20261020-231529-android", "no extension, no device");
        is(Versions.isAside(Versions.aside("a.md", at, utc, "x")), true, "known again");
        is(Versions.hash("x".getBytes()).length(), 64, "a hash");
        System.out.println("VersionsTest ok");
    }
}
