package org.atlas.capture;

import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import java.io.File;
import java.util.ArrayList;
import java.util.List;

/** What a capture box is opened with, read the same way for every box: the files of a share, what the screen showed. */
final class CaptureIn {
    private CaptureIn() {}

    /** The files of a SEND / SEND_MULTIPLE. */
    static List<Uri> files(Intent i) {
        List<Uri> out = new ArrayList<>();
        if (Intent.ACTION_SEND.equals(i.getAction()) && i.getParcelableExtra(Intent.EXTRA_STREAM) instanceof Uri) out.add(i.getParcelableExtra(Intent.EXTRA_STREAM));
        if (Intent.ACTION_SEND_MULTIPLE.equals(i.getAction()) && i.getParcelableArrayListExtra(Intent.EXTRA_STREAM) != null) {
            for (Object o : i.getParcelableArrayListExtra(Intent.EXTRA_STREAM)) if (o instanceof Uri) out.add((Uri) o);
        }
        return out;
    }

    /** A shared file copied into the cache under its own name; null when it cannot be read. `taken`: the names already
     *  used in this capture (two files of one name, or none, must not overwrite each other). Off the main thread. */
    static File copy(Context c, Uri u, java.util.Set<String> taken) {
        File dir = new File(c.getCacheDir(), "shared");
        dir.mkdirs();
        String name = "shared";
        try (android.database.Cursor q = c.getContentResolver().query(u, new String[] {android.provider.OpenableColumns.DISPLAY_NAME}, null, null, null)) {
            if (q != null && q.moveToFirst() && q.getString(0) != null) name = q.getString(0);
        } catch (Exception e) { /* the plain name */ }
        name = name.replace('/', '_');
        int dot = name.lastIndexOf('.') > 0 ? name.lastIndexOf('.') : name.length();
        String base = name.substring(0, dot), ext = name.substring(dot);
        for (int k = 2; !taken.add(name); k++) name = base + " (" + k + ")" + ext;
        File f = new File(dir, name);
        try (java.io.InputStream in = c.getContentResolver().openInputStream(u); java.io.FileOutputStream out = new java.io.FileOutputStream(f)) {
            byte[] b = new byte[65536];
            for (int n; (n = in.read(b)) > 0; ) out.write(b, 0, n);
            return f;
        } catch (Exception e) { return null; }
    }

    /** What to look up for a known app that showed no address (ScreenService's extras); null when there is nothing to. */
    static Onscreen.Found wanted(Intent i) {
        if (i.getStringExtra("site") == null) return null;
        try {
            return new Onscreen.Found(Onscreen.Site.valueOf(i.getStringExtra("site")), null, i.getStringExtra("query"), i.getStringExtra("query"), i.getStringExtra("year"), null, false);
        } catch (IllegalArgumentException e) { return null; } // a site this version does not know
    }

    /** The address of what the app showed, and whether it is certain enough to be taken without asking. */
    static final class Shown {
        final Onscreen.Found found; final boolean sure;
        Shown(Onscreen.Found found, boolean sure) { this.found = found; this.sure = sure; }
    }

    /** `want` looked up: the app's own media session is what it shows (YouTube's video, Spotify's song; its title is the
     *  app's own, so it is sure); else its site is asked, and a search from a title guessed on the screen is not sure.
     *  Network, off the main thread. */
    static Shown shown(Onscreen.Found want, Playing mine) {
        if (mine != null && mine.url != null) return new Shown(want.withUrl(mine.url, mine.label(), mine.searched), true);
        Onscreen.Found f = Onscreen.resolve(want, languages());
        return new Shown(f, !f.searched);
    }

    /** Wikipedia's languages to try: the phone's, then English. */
    private static List<String> languages() {
        List<String> out = new ArrayList<>();
        android.os.LocaleList l = android.os.LocaleList.getDefault();
        for (int k = 0; k < l.size(); k++) if (!out.contains(l.get(k).getLanguage())) out.add(l.get(k).getLanguage());
        if (!out.contains("en")) out.add("en");
        return out;
    }
}
