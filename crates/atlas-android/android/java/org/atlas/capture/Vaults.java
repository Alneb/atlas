package org.atlas.capture;

import android.content.Context;
import android.content.SharedPreferences;
import java.io.File;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONArray;

/** The vaults the phone knows (folders), and which one captures go to; kept in the app's preferences. */
final class Vaults {
    private final SharedPreferences prefs;

    Vaults(Context c) { prefs = c.getSharedPreferences("atlas", Context.MODE_PRIVATE); }

    List<String> list() {
        List<String> out = new ArrayList<>();
        try {
            JSONArray a = new JSONArray(prefs.getString("vaults", "[]"));
            for (int i = 0; i < a.length(); i++) if (Server.is(a.getString(i)) || new File(a.getString(i)).isDirectory()) out.add(a.getString(i));
        } catch (Exception e) { /* none */ }
        return out;
    }

    String current() {
        List<String> l = list();
        String c = prefs.getString("current", null);
        if (c != null && l.contains(c)) return c;
        return l.isEmpty() ? null : l.get(0);
    }

    /** A server's address as it is kept: without the slash a browser shows after it. */
    static String plain(String url) { return Server.is(url) ? url.replaceAll("/+$", "") : url; }

    /** The server of a vault's address, whose sign-in is good for all its vaults: what stands before `/v/`. */
    static String serverOf(String url) {
        String u = plain(url);
        int v = u.indexOf("/v/"), host = u.indexOf('/', u.indexOf("://") + 3), end = v < 0 ? u.length() : v;
        return host < 0 || host > end ? u.substring(0, end).toLowerCase(java.util.Locale.ROOT) : u.substring(0, host).toLowerCase(java.util.Locale.ROOT) + u.substring(host, end);
    }

    /** `url` as it may have been kept, then the other vaults of its server here. */
    private List<String> alike(String url) {
        java.util.LinkedHashSet<String> out = new java.util.LinkedHashSet<>();
        out.addAll(written(url));
        if (Server.is(url)) for (String p : list()) if (Server.is(p) && serverOf(p).equals(serverOf(url))) out.addAll(written(p));
        return new ArrayList<>(out);
    }

    /** One address in the ways it may have been kept: with and without the slash at its end. */
    private static List<String> written(String url) {
        return Server.is(url) ? java.util.Arrays.asList(url, plain(url), plain(url) + "/") : java.util.Arrays.asList(url);
    }

    private String signIn(String what, String url) {
        for (String u : alike(url)) { String s = prefs.getString(what + u, ""); if (!s.isEmpty()) return s; }
        return "";
    }

    private void keepSignIn(String what, String url, String value) {
        SharedPreferences.Editor e = prefs.edit();
        for (String u : alike(url)) if (value.isEmpty()) e.remove(what + u); else e.putString(what + u, value);
        e.apply();
    }

    void use(String path) {
        List<String> l = list();
        if (!l.contains(path)) for (String p : l) if (plain(p).equals(plain(path))) path = p; // the same one, written another way
        if (!l.contains(path)) l.add(path);
        prefs.edit().putString("vaults", new JSONArray(l).toString()).putString("current", path).apply();
    }

    /** A folder by its name; a server by its host and vault (`host · notes`). */
    static String name(String dest) {
        if (!Server.is(dest)) return new File(dest).getName();
        String rest = dest.replaceFirst("^https?://", "").replaceAll("/+$", "");
        int v = rest.indexOf("/v/");
        return v < 0 ? rest : rest.substring(0, v) + " · " + rest.substring(v + 3);
    }

    /** Taken off this device's list with all it kept for it (sign-ins, label): the folder or the server itself is
     *  untouched. The next vault becomes the current one. */
    void remove(String path) {
        List<String> l = list();
        // its server's other vaults keep the sign-in that may have been kept under this one
        String token = token(path), gate = gate(path);
        boolean cookies = cookies(path);
        if (Server.is(path)) for (String p : l) if (!p.equals(path) && Server.is(p) && serverOf(p).equals(serverOf(path)))
            prefs.edit().putString("token:" + p, token).putString("gate:" + p, gate).putBoolean("cookies:" + p, cookies).apply();
        l.remove(path);
        android.content.SharedPreferences.Editor e = prefs.edit().putString("vaults", new JSONArray(l).toString());
        for (String k : new String[] {"token:", "cookies:", "gate:", "header:", "open:", "label:"}) for (String u : written(path)) e.remove(k + u);
        if (path.equals(prefs.getString("current", null))) e.remove("current");
        e.apply();
    }

    /** The name the user gave it here, else its own (name below). */
    String title(String path) { String l = prefs.getString("label:" + path, ""); return l.isEmpty() ? name(path) : l; }

    void label(String path, String label) { prefs.edit().putString("label:" + path, label == null ? "" : label.trim()).apply(); }

    /** A server that lets anyone in (its probe said so, and the user chose it): nothing to sign in with, remembered. */
    void markOpen(String url, boolean open) { prefs.edit().putBoolean("open:" + url, open).apply(); }

    boolean open(String url) { return prefs.getBoolean("open:" + url, false); }

    /** Every sign-in kept for a server forgotten (the token, the sessions, the header): the next use signs in again. */
    void forgetSignIn(String url) {
        SharedPreferences.Editor e = prefs.edit();
        for (String u : alike(url)) for (String k : new String[] {"token:", "cookies:", "gate:", "header:", "open:"}) e.remove(k + u);
        e.apply();
    }

    /** Signed in to a server: it is used from now on, unless it is the mirror of the folder in use (a sign-in for the
     *  mirror, from the folder's details), which stays in use. */
    void useServer(String url, String token) {
        keepSignIn("token:", url, token);
        String now = current();
        if (now != null && !Server.is(now) && url.equals(mirror(now))) return;
        use(url);
    }

    String token(String url) { return signIn("token:", url); }

    /** The folder's copy on a server (docs/design/DESIGN-mirror-v2.md): the one set for it, else the known server vault of
     *  the same name (~/Notes ↔ https://…/v/notes/); null when none. Files are still written in the folder
     *  (docs/design/DESIGN-mirror-v2.md), captures go to the mirror first (CaptureSend.toMirror); the mirror is the
     *  live rooms' server. */
    String mirror(String folder) {
        String set = prefs.getString("mirror:" + folder, "");
        if (NONE.equals(set)) return null; // turned off (Setup.chooseMirror)
        if (!set.isEmpty()) return set;
        String name = new java.io.File(folder).getName().toLowerCase(java.util.Locale.ROOT);
        for (String p : list()) {
            if (!Server.is(p)) continue;
            String[] parts = p.replaceAll("/+$", "").split("/");
            if (parts.length > 3 && parts[parts.length - 1].equalsIgnoreCase(name)) return p;
        }
        return null;
    }

    /** Whether the user chose this folder's mirror (or none) rather than it being the same-name guess. */
    boolean mirrorChosen(String folder) { return !prefs.getString("mirror:" + folder, "").isEmpty(); }

    /** The server vaults that are a folder's mirror: one vault with that folder, not listed again (Setup). */
    java.util.Set<String> mirrors() {
        java.util.Set<String> out = new java.util.HashSet<>();
        for (String p : list()) if (!Server.is(p)) { String m = mirror(p); if (m != null) out.add(m); }
        return out;
    }

    /** `null`: no mirror, the guess included. */
    void setMirror(String folder, String server) { prefs.edit().putString("mirror:" + folder, server == null ? NONE : server).apply(); }
    private static final String NONE = "none";

    /** Signed in through a WebView: its cookies (the sign-in in front's session) go with every request. */
    void keepCookies(String url, boolean on) {
        SharedPreferences.Editor e = prefs.edit();
        for (String u : alike(url)) e.putBoolean("cookies:" + u, on);
        e.apply();
    }

    boolean cookies(String url) {
        for (String u : alike(url)) if (prefs.getBoolean("cookies:" + u, false)) return true;
        return false;
    }

    /** The gate's session (its cookies, `name=value; …`), handed over by Atlas after a sign-in in the browser. */
    void keepGate(String url, String cookies) { keepSignIn("gate:", url, cookies); }

    String gate(String url) { return signIn("gate:", url); }

    /** The extra header of before (`Name: value`, per server): moved into the device's sign-ins by Signins.migrate. */
    String legacyHeader(String url) { return prefs.getString("header:" + url, ""); }

    void dropLegacyHeader(String url) { prefs.edit().remove("header:" + url).apply(); }

    /** How this phone is signed in to a server, in a few words. */
    String how(Context c, String url) {
        String t = token(url).isEmpty() ? "" : "token";
        String via = !gate(url).isEmpty() ? "browser sign-in" : cookies(url) ? "sign-in in the app" : "";
        if (t.isEmpty() && via.isEmpty()) return open(url) ? "no sign-in needed" : "not signed in";
        return via.isEmpty() ? t : t.isEmpty() ? via : via + " + " + t;
    }

    String draft() { return prefs.getString("draft", ""); }

    void keepDraft(String s) { prefs.edit().putString("draft", s).apply(); }
}
