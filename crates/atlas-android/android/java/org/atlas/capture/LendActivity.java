package org.atlas.capture;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Intent;
import android.os.Bundle;

/**
 * Folium asks for this app's sign-in to a server (`server`, the address of one of the vaults here), so that nobody signs in
 * twice on one device. The person is asked each time; the answer is `token` and `gate`, the cookies of the sign-in in front.
 * Only Folium itself is answered, known by its signature as in FolderDoor, and only about a server this app has a vault on.
 */
public final class LendActivity extends Activity {
    private AlertDialog asks;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        setResult(RESULT_CANCELED);
        Vaults vaults = new Vaults(this);
        String server = known(vaults, getIntent().getStringExtra("server"));
        // the caller is Android's word, and there only for one that waits for the answer
        if (server == null || !FolderDoor.isFolium(this, getCallingPackage())) { finish(); return; }
        java.util.Map<String, String> sent = Server.headerMap(this, server);
        String token = vaults.token(server), gate = sent.getOrDefault("Cookie", "");
        if (token.isEmpty() && gate.isEmpty()) { finish(); return; } // not signed in here either
        asks = new AlertDialog.Builder(this)
            .setTitle("Let Folium use your sign-in?")
            .setMessage("Folium will reach " + android.net.Uri.parse(server).getHost() + " as this app does, and can read and change your vaults there. To end it, take the vaults off in Folium.")
            .setPositiveButton("Allow", (d, w) -> { setResult(RESULT_OK, new Intent().putExtra("token", token).putExtra("gate", gate)); finish(); })
            .setNegativeButton("Don't allow", (d, w) -> finish())
            .setOnCancelListener(d -> finish())
            .show();
    }

    /** The vault of this app, or the copy of one of its folders, on the server that is asked about; null: none. */
    private static String known(Vaults vaults, String server) {
        if (!Server.is(server)) return null;
        for (String v : vaults.list()) {
            String at = Server.is(v) ? v : vaults.mirror(v);
            if (at != null && Vaults.serverOf(at).equals(Vaults.serverOf(server))) return at;
        }
        return null;
    }

    @Override protected void onDestroy() {
        if (asks != null) asks.dismiss();
        super.onDestroy();
    }
}
