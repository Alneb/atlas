package org.atlas.capture;

import android.content.Context;
import android.content.Intent;

/** Which of the three apps this is, from its package (one Java, one Rust library — build-apk.sh): the capture app, Atlas on
 *  the phone, whose own screens are Kotlin (crates/atlas-android/phone), and Atlas for Boox e-ink tablets, always in e-ink mode. */
enum Edition {
    CAPTURE, ATLAS, BOOX;

    static Edition of(Context c) {
        switch (c.getPackageName()) {
            case "org.atlas.app": return ATLAS;
            case "org.atlas.boox": return BOOX;
            default: return CAPTURE;
        }
    }

    /** Where the phone app's own screens are: named by their text, being compiled after this. */
    private static final String SCREENS = "org.atlas.phone.";

    /** An intent to this app's own main window, whichever app this code runs in. The phone app's takes the same extras
     *  as AtlasActivity (MainActivity.kt). */
    static Intent front(Context c) {
        switch (of(c)) {
            case ATLAS: return new Intent().setClassName(c, SCREENS + "MainActivity");
            case BOOX: return new Intent(c, AtlasActivity.class);
            default: return new Intent(c, SettingsActivity.class);
        }
    }

    /** The capture box as this app has it. */
    static Intent box(Context c) {
        return of(c) == ATLAS ? new Intent().setClassName(c, SCREENS + "CaptureActivity") : new Intent(c, CaptureActivity.class);
    }

    /** The box's window over other apps, for as long as the screen service is on; null where CaptureOverlay is it. */
    static ScreenBox window(ScreenService s) {
        if (of(s) != ATLAS) return null;
        try { return (ScreenBox) Class.forName("org.atlas.capture.CaptureFloat").getConstructor(Context.class).newInstance(s); }
        catch (ReflectiveOperationException e) { throw new IllegalStateException(e); }
    }

    /** The full app (Today, Files, notes, the in-app server), not only the capture box. */
    boolean full() { return this != CAPTURE; }
}
