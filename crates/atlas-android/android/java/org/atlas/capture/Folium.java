package org.atlas.capture;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import java.util.Locale;

/**
 * On a Boox, PDFs and drawings open in Folium, the notes and reading app made for its pen, when it is installed; elsewhere,
 * or when it cannot take the file, in the app's own readers. Folium reads a vault from its server, and a folder of this
 * device through this app (FolderDoor). A drawing without pages stays here, as Folium cannot show it. Its side: ReaderActivity (READ) and TextActivity (DRAW); Back there leads here again.
 */
final class Folium {
    private Folium() {}
    private static final String NAME = "io.github.alneb.folium";
    /** As it is released, and as it is built to be tried. Both are in the manifest's <queries>: Android hides the rest. */
    private static final String[] APPS = { NAME, NAME + ".debug" };
    /** The vault's address, the file's path in it, the place in the file (or ""). */
    private static final String LINK = "link";

    /** Whether files go to Folium on this device: any Boox, whichever Atlas is on it. An ordinary phone or tablet keeps
     *  to the app's own readers, Folium installed or not. */
    static boolean wanted(Context c) { return Look.eink(c); }

    /** The Folium here that takes Atlas's files, asked anew each time (it may be installed meanwhile); null: none. One
     *  without DRAW is older, or the one made without Atlas. */
    static String app(Context c) {
        for (String app : APPS) if (new Intent(NAME + ".DRAW").setPackage(app).resolveActivity(c.getPackageManager()) != null) return app;
        return null;
    }

    /** Whether a Folium is here at all, taking Atlas's files or not. */
    static boolean installed(Context c) {
        for (String app : APPS) if (c.getPackageManager().getLaunchIntentForPackage(app) != null) return true;
        return false;
    }

    /** Whether Folium takes `path` (`paper.pdf#page=3`, `sketch.excalidraw#Page 2`) of the vault in use. A drawing is
     *  looked into first, off the main thread: `here` opens it in this app when it is not for Folium after all. */
    static boolean takes(Activity from, String path, Runnable here) {
        if (!wanted(from)) return false;
        int hash = path.indexOf('#');
        String file = hash < 0 ? path : path.substring(0, hash), name = file.toLowerCase(Locale.ROOT);
        boolean pdf = name.endsWith(".pdf");
        if (!pdf && !name.endsWith(".excalidraw")) return false;
        String app = app(from), vault = address(from, app);
        if (app == null || vault == null) return false;
        Intent i = (pdf ? new Intent(NAME + ".READ").setClassName(app, NAME + ".ReaderActivity") : new Intent(NAME + ".DRAW").setPackage(app))
            .putExtra(LINK, new String[] { vault, file, hash < 0 ? "" : path.substring(hash + 1) }).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        if (pdf) return opened(from, i);
        String inUse = new Vaults(from).current();
        new Thread(() -> {
            boolean pages = hasPages(from, inUse, file);
            from.runOnUiThread(() -> { if (!pages || !opened(from, i)) here.run(); });
        }, "folium").start();
        return true;
    }

    /** Whether a drawing has pages: a frame each (an endless canvas has none, a new drawing not yet). */
    private static boolean hasPages(Context c, String vault, String file) {
        try (java.io.InputStream in = VaultFiles.of(c, vault).read(file)) {
            org.json.JSONArray all = new org.json.JSONObject(new String(Bytes.all(in), java.nio.charset.StandardCharsets.UTF_8)).optJSONArray("elements");
            for (int k = 0; all != null && k < all.length(); k++) {
                org.json.JSONObject e = all.optJSONObject(k);
                if (e != null && "frame".equals(e.optString("type")) && !e.optBoolean("isDeleted")) return true;
            }
        } catch (Exception e) { android.util.Log.w("AtlasFolium", "not read: " + e); }
        return false;
    }

    private static boolean opened(Activity from, Intent i) {
        try {
            from.startActivity(i);
            return true;
        } catch (RuntimeException e) { // it went meanwhile, or does not let others in
            android.util.Log.w("AtlasFolium", "not opened there: " + e);
            return false;
        }
    }

    /** The address of the vault in use, as Folium keeps it: on its server, or this app's own for a folder that is only
     *  here; null when this Folium is older and knows servers alone. */
    static String address(Context c, String app) {
        Vaults vaults = new Vaults(c);
        String v = vaults.current();
        String at = v == null || Server.is(v) ? v : vaults.mirror(v);
        if (at != null) return at.replaceAll("/+$", "");
        return v != null && folders(c, app) ? FolderDoor.address(c, v) : null;
    }

    private static boolean folders(Context c, String app) {
        try {
            android.os.Bundle says = c.getPackageManager().getApplicationInfo(app, android.content.pm.PackageManager.GET_META_DATA).metaData;
            return says != null && says.getBoolean(NAME + ".folders");
        } catch (android.content.pm.PackageManager.NameNotFoundException e) { return false; }
    }
}
