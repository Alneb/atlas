package org.atlas.capture;

import android.content.Context;
import android.content.Intent;

/** Which of the three apps this is, from its package (one Java, one Rust library, three manifests — build-apk.sh):
 *  the capture app, the full app, and the full app for Boox e-ink tablets, which is always in e-ink mode and carries the pen and reading features. */
enum Edition {
    CAPTURE, ATLAS, BOOX;

    static Edition of(Context c) {
        switch (c.getPackageName()) {
            case "org.atlas.app": case "org.atlas.phone": return ATLAS;
            case "org.atlas.boox": return BOOX;
            default: return CAPTURE;
        }
    }

    /** The new phone app's package: this Java under its own screens (crates/atlas-android/phone). */
    static final String PHONE = "org.atlas.phone";

    /** An intent to this app's own main window, whichever app this code runs in. The new phone app's window takes the
     *  same extras as AtlasActivity (MainActivity.kt); it is named by its text, being compiled after this. */
    static Intent front(Context c) {
        if (c.getPackageName().equals(PHONE)) return new Intent().setClassName(c, PHONE + ".MainActivity");
        return new Intent(c, of(c).full() ? AtlasActivity.class : SettingsActivity.class);
    }

    /** The full app (Today, Files, notes, the in-app server), not only the capture box. */
    boolean full() { return this != CAPTURE; }
}
