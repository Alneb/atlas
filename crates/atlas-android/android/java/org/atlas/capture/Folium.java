package org.atlas.capture;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import java.util.Locale;

/**
 * On a Boox, PDFs and drawings open in Folium, the notes and reading app made for its pen, when it is installed; elsewhere,
 * or when it cannot take the file, in the app's own readers. Folium reads the vault from the server, so a folder that is
 * no mirror of one stays here. Its side: ReaderActivity (READ), and DRAW once it declares it.
 */
final class Folium {
    private Folium() {}
    private static final String APP = "io.github.alneb.folium";
    /** The vault's address, the file's path in it, the place in the file (or ""). */
    private static final String LINK = "link";

    /** Whether Folium was opened at `path` (`paper.pdf#page=3`, `sketch.excalidraw#Page 2`) of the vault in use. */
    static boolean takes(Activity from, String path) {
        if (Edition.of(from) != Edition.BOOX) return false;
        int hash = path.indexOf('#');
        String file = hash < 0 ? path : path.substring(0, hash), name = file.toLowerCase(Locale.ROOT);
        Intent i;
        if (name.endsWith(".pdf")) i = new Intent(APP + ".READ").setClassName(APP, APP + ".ReaderActivity");
        else if (name.endsWith(".excalidraw")) i = new Intent(APP + ".DRAW").setPackage(APP);
        else return false;
        String vault = address(new Vaults(from));
        if (vault == null) return false;
        try {
            from.startActivity(i.putExtra(LINK, new String[] { vault, file, hash < 0 ? "" : path.substring(hash + 1) }).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
            return true;
        } catch (ActivityNotFoundException e) { return false; } // not installed, or an older one
    }

    /** The vault's address on its server, as Folium keeps it; null for a folder that is only here. */
    private static String address(Vaults vaults) {
        String v = vaults.current();
        String at = v == null || Server.is(v) ? v : vaults.mirror(v);
        return at == null ? null : at.replaceAll("/+$", "");
    }
}
