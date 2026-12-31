package org.atlas.capture;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.net.Uri;
import android.os.Binder;
import android.os.Bundle;

import java.io.File;
import java.io.IOException;

/**
 * Lets Folium read and write a vault that is a folder on this device: it is told where the core serving that folder
 * listens (Local) and the key of this run, and speaks to it as to any server. Asked again before each use, as both change
 * when this app starts anew; while Folium holds the provider, Android keeps this app awake.
 *
 * Only Folium as it is released gets an answer, known by its signature (any app can take a name), and only for a folder
 * that is a vault here. An Atlas built to be tried lets a Folium built to be tried in.
 */
public final class FolderDoor extends ContentProvider {
    private static final String SCHEME = "atlas-folder://";
    private static final String FOLIUM = "io.github.alneb.folium";
    private static final String SIGNED = "fd5150cda9a73e6acc111117b31ff312f923923afa64c2b0f7c4848a674cb49a";

    /** The address of a folder vault for another app: `atlas-folder://<this app>/v/<the folder's path>`. */
    static String address(Context c, String folder) { return SCHEME + c.getPackageName() + "/v/" + Uri.encode(folder); }

    /** The vault here with such an address, or null. */
    static String vault(Context c, String address) {
        String start = SCHEME + c.getPackageName() + "/v/";
        if (address == null || !address.startsWith(start)) return null;
        String folder = Uri.decode(address.substring(start.length()));
        for (String v : new Vaults(c).list()) if (!Server.is(v) && v.equals(folder)) return v;
        return null;
    }

    @Override public boolean onCreate() { return true; }

    /** Every vault of this app under the address Folium knows it by: on its server, a folder's too when it has a copy there. */
    private static void vaults(Context c, Bundle out) {
        Vaults vaults = new Vaults(c);
        java.util.LinkedHashMap<String, String> all = new java.util.LinkedHashMap<>();
        for (String v : vaults.list()) {
            String at = Server.is(v) ? v : vaults.mirror(v);
            all.putIfAbsent(at == null ? address(c, v) : Vaults.plain(at), vaults.title(v));
        }
        out.putStringArray("at", all.keySet().toArray(new String[0]));
        out.putStringArray("names", all.values().toArray(new String[0]));
    }

    /** `vaults` → `at` and `names`, side by side, and no sign-in (LendActivity asks the person for that).
     *  `open`, with the vault's address → `base`, `key` and the vault's `name`, or `error` in words. */
    @Override public Bundle call(String method, String address, Bundle extras) {
        Context c = getContext();
        if (!known(c)) throw new SecurityException("not for this app");
        Bundle out = new Bundle();
        if ("vaults".equals(method)) {
            long me = Binder.clearCallingIdentity();
            try { vaults(c, out); } finally { Binder.restoreCallingIdentity(me); }
            return out;
        }
        if (!"open".equals(method)) return out;
        String vault = vault(c, address);
        if (vault == null) { out.putString("error", "Atlas has no such folder any more"); return out; }
        long me = Binder.clearCallingIdentity(); // the core starts as this app, not as who asked
        try {
            Local.Endpoint e = Local.of(c.getApplicationContext(), vault);
            out.putString("base", e.base);
            out.putString("key", e.key);
            out.putString("name", new File(vault).getName());
        } catch (IOException e) {
            out.putString("error", "Atlas could not open the folder: " + e.getMessage());
        } finally { Binder.restoreCallingIdentity(me); }
        return out;
    }

    private static boolean known(Context c) {
        String[] from = c.getPackageManager().getPackagesForUid(Binder.getCallingUid());
        for (String app : from == null ? new String[0] : from) if (isFolium(c, app)) return true;
        return false;
    }

    /** Whether the app of this name is Folium itself, and not one that took its name. */
    static boolean isFolium(Context c, String app) {
        boolean tried = (c.getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0;
        return tried && (FOLIUM + ".debug").equals(app) || FOLIUM.equals(app) && signed(c.getPackageManager(), app);
    }

    private static boolean signed(PackageManager all, String app) {
        byte[] want = new byte[SIGNED.length() / 2];
        for (int i = 0; i < want.length; i++) want[i] = (byte) Integer.parseInt(SIGNED.substring(2 * i, 2 * i + 2), 16);
        // the call is from Android 9 on, and no Boox that Folium runs on is older
        return android.os.Build.VERSION.SDK_INT >= 28 && all.hasSigningCertificate(app, want, PackageManager.CERT_INPUT_SHA256);
    }

    @Override public String getType(Uri uri) { return null; }
    @Override public Cursor query(Uri uri, String[] p, String s, String[] a, String o) { return null; }
    @Override public Uri insert(Uri uri, ContentValues v) { return null; }
    @Override public int delete(Uri uri, String s, String[] a) { return 0; }
    @Override public int update(Uri uri, ContentValues v, String s, String[] a) { return 0; }
}
