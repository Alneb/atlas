package org.atlas.capture;

import android.content.Intent;

/** The capture box as a window of the screen service (Edition.window). */
public interface ScreenBox {
    void open(Intent box);
    /** Another app's window came up (home, a switch). */
    void appCameUp(String pkg);
    void end();
}
