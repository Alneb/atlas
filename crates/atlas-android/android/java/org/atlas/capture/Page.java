package org.atlas.capture;

import android.content.Context;
import android.content.pm.PackageManager;
import android.view.accessibility.AccessibilityNodeInfo;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.List;

/**
 * What the app on screen was showing, read once when the tile or the button is pressed: its views walked in reading order
 * (depth first, at most MOST or BUDGET_MS) and handed to Onscreen, which finds the thing's address and title — a browser's page, a YouTube
 * video, a Spotify song, a Letterboxd film, a Wikipedia article — or, in an app it does not know, the title it shows (a
 * guess, so the box offers it off). This class is only the Android side: the recognising is plain Java, tested.
 */
final class Page {
    final String pkg, app;
    final Onscreen.Found found;

    private Page(String pkg, String app, Onscreen.Found found) { this.pkg = pkg; this.app = app; this.found = found; }

    static Page read(Context c, AccessibilityNodeInfo root) {
        if (root == null) return null;
        String pkg = root.getPackageName() == null ? "" : root.getPackageName().toString();
        List<Onscreen.Node> nodes = new ArrayList<>();
        ArrayDeque<AccessibilityNodeInfo> todo = new ArrayDeque<>();
        todo.push(root);
        // each view not prefetched is a call into the app: a busy screen is cut at BUDGET_MS, what was read is used
        long until = android.os.SystemClock.uptimeMillis() + BUDGET_MS;
        while (!todo.isEmpty() && nodes.size() < MOST && android.os.SystemClock.uptimeMillis() < until) {
            AccessibilityNodeInfo n = todo.pop();
            CharSequence extra = n.getExtras() == null ? null : n.getExtras().getCharSequence("url"); // Chromium's web root
            nodes.add(new Onscreen.Node(str(n.getText()), n.getViewIdResourceName(), str(n.getClassName()), str(n.getContentDescription()),
                str(extra), n.isVisibleToUser()));
            for (int i = n.getChildCount() - 1; i >= 0; i--) { AccessibilityNodeInfo k = n.getChild(i); if (k != null) todo.push(k); } // first child on top
        }
        String app = label(c, pkg);
        Onscreen.Found f = Onscreen.read(pkg, nodes);
        if (f.url == null && !todo.isEmpty()) { // a long page, read before the bar with its address was reached: the bar asked for by name
            for (String bar : BARS) {
                List<AccessibilityNodeInfo> at = root.findAccessibilityNodeInfosByViewId(pkg + ":id/" + bar);
                for (AccessibilityNodeInfo n : at) nodes.add(0, new Onscreen.Node(str(n.getText()), n.getViewIdResourceName(), str(n.getClassName()), str(n.getContentDescription()), null, n.isVisibleToUser()));
                if (!at.isEmpty()) { f = Onscreen.read(pkg, nodes); break; }
            }
        }
        if (f.guess != null && f.guess.equals(app)) f = new Onscreen.Found(null, null, null, null, null, null, false);
        return new Page(pkg, app, f);
    }

    /** How long the walk may take: the box opens after it (ScreenService). The address bar and a title come first. */
    static final long BUDGET_MS = 400;
    private static final int MOST = 600;
    /** The address bars of the common browsers: Chrome and those made from it, Firefox, Samsung's, DuckDuckGo's. */
    private static final String[] BARS = {"url_bar", "mozac_browser_toolbar_url_view", "location_bar_edit_text", "omnibarTextInput"};

    private static String str(CharSequence s) { return s == null ? null : s.toString(); }

    private static String label(Context c, String pkg) {
        try {
            PackageManager pm = c.getPackageManager();
            return pm.getApplicationLabel(pm.getApplicationInfo(pkg, 0)).toString();
        } catch (Exception e) {
            return null;
        }
    }
}
