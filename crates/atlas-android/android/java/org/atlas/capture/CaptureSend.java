package org.atlas.capture;

import android.content.Context;
import java.io.File;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

/** Sending a capture, for every box of the phone: to a folder, to a folder's mirror, to a server; kept in the Outbox when
 *  the server does not answer. Never on the main thread. The answer is JSON: `{path, line, source, at}` (`at`: the vault
 *  or server that has it, for taking it back), `{queued: why}` when it waits, or `{error: why}`; `here: why` beside the
 *  first when a mirrored folder's capture was written on the phone, `catalog` when links were catalogued. */
final class CaptureSend {
    private CaptureSend() {}

    /** `files` are attached first, in order; `catalog`: links that also go to the server's catalog (none: empty). */
    static JSONObject send(Context c, Vaults vaults, String to, String text, List<String> files, List<String> catalog) {
        String mirror = Server.is(to) ? null : vaults.mirror(to);
        JSONObject r;
        if (Server.is(to)) r = toServer(c, to, vaults.token(to), text, files, catalog);
        else if (mirror != null) r = toMirror(c, to, mirror, vaults.token(mirror), text, files, catalog);
        else r = put(toFolder(to, text, files), "at", to);
        return r;
    }

    /** Whether Android lets the app write in this vault. A folder on the phone's storage needs "All files access", which
     *  a reinstall takes away while the chosen vault stays; one with a mirror is sent to the server first. */
    static boolean mayWrite(Context c, Vaults vaults, String to) {
        if (Server.is(to) || vaults.mirror(to) != null) return true;
        String own = c.getFilesDir().getParent();
        return own != null && new File(to).getAbsolutePath().startsWith(own) || VaultChoice.canWriteStorage(c);
    }

    /** A mirrored folder's capture goes to the server first, so the other devices have it at once (Syncthing brings
     *  it back here); only when the server cannot be reached does the in-app core write it (DESIGN-android.md). */
    private static JSONObject toMirror(Context c, String folder, String server, String token, String text, List<String> files, List<String> catalog) {
        Sent s = post(c, server, token, text, files, catalog);
        if (!s.answer.optBoolean("retry")) return put(s.answer, "at", server);
        // the files already sent stay embedded (they arrive with Syncthing); the rest are attached here
        return put(put(toFolder(folder, s.text, s.left), "at", folder), "here", s.answer.optString("error"));
    }

    private static JSONObject toFolder(String vault, String text, List<String> files) {
        for (String f : files) {
            try {
                JSONObject a = new JSONObject(Core.attach(vault, new File(f).getName(), f));
                if (a.has("error")) return a;
                text = text + "\n" + a.getString("embed");
            } catch (org.json.JSONException e) { /* the text alone */ }
        }
        String said = Core.save(vault, text);
        try { return new JSONObject(said); } catch (org.json.JSONException e) { return put(new JSONObject(), "error", said); }
    }

    /** The links to the catalog's `add` tool (Outbox too, for a capture kept offline): what came of them, in words. */
    static String catalogue(String server, String token, List<String> urls) {
        List<String> made = new ArrayList<>();
        for (String u : urls) {
            try {
                JSONObject r = Server.post(server, token, "/api/plugins/catalog/tools/add", "application/json", new JSONObject().put("text", u).toString().getBytes("UTF-8"));
                if (r.has("error")) {
                    String why = r.optString("error");
                    return made.isEmpty() ? (why.contains("403") ? "this phone's sign-in may only capture: catalogue from the full app" : why) : "catalogued " + made.size() + ", then: " + why;
                }
                String path = r.optString("path", "");
                made.add(path.isEmpty() ? u : Look.shownName(path));
            } catch (Exception e) { return String.valueOf(e.getMessage()); }
        }
        return "catalogued: " + String.join(", ", made);
    }

    /** What a send to a server came to: its answer, the text with the embeds of the files it took, the files left. */
    private static final class Sent {
        final JSONObject answer; final String text; final List<String> left;
        Sent(JSONObject answer, String text, List<String> left) { this.answer = answer; this.text = text; this.left = left; }
    }

    /** The files, then the text, to a server — behind captures still in its Outbox, so they arrive in the order made. */
    private static Sent post(Context c, String server, String token, String text, List<String> files, List<String> catalog) {
        List<String> left = new ArrayList<>(files);
        JSONObject r = new JSONObject();
        if (Outbox.waiting(c, server) > 0) Outbox.send(c);
        if (Outbox.waiting(c, server) > 0) r = put(put(r, "error", "older captures are still waiting"), "retry", true);
        while (!r.has("error") && !left.isEmpty()) {
            JSONObject a = Server.attach(server, token, new File(left.get(0)));
            if (a.has("error")) { r = a; break; }
            text = text + "\n" + a.optString("embed");
            left.remove(0);
        }
        if (!r.has("error")) r = Server.capture(server, token, text);
        if (!r.has("error") && !catalog.isEmpty()) put(r, "catalog", catalogue(server, token, catalog));
        return new Sent(r, text, left);
    }

    /** To a server vault; when it cannot be reached (or wants a sign-in), the capture waits in the Outbox. */
    private static JSONObject toServer(Context c, String server, String token, String text, List<String> files, List<String> catalog) {
        Sent s = post(c, server, token, text, files, catalog);
        if (!s.answer.optBoolean("retry")) return put(s.answer, "at", server);
        try {
            Outbox.keep(c, server, s.text, s.left, catalog); // catalogued when sent
            return put(new JSONObject(), "queued", s.answer.optString("error"));
        } catch (Exception e) {
            return s.answer; // not even kept: said as the error it is
        }
    }

    private static JSONObject put(JSONObject o, String key, Object value) {
        try { return o.put(key, value); } catch (org.json.JSONException e) { return o; } // only a NaN is refused
    }
}
