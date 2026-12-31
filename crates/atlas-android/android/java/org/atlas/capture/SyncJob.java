package org.atlas.capture;

import android.app.job.JobInfo;
import android.app.job.JobParameters;
import android.app.job.JobScheduler;
import android.app.job.JobService;
import android.content.ComponentName;
import android.content.Context;
import android.util.Log;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * Every folder of this device that has a copy on a server brought in step with it, the one in use or not: as the app
 * opens, after it is left, and now and then while it is closed, when Android finds it fit. The core does the work (a
 * round, atlas-core's sync_rounds.rs); here its core is started, asked, and kept awake until it is done.
 */
public final class SyncJob extends JobService {
    private static final String TAG = "AtlasSync";
    private static final int LEFT = 4244, EVERY = 4245;
    private static final long EVERY_MS = 60 * 60_000L, PATIENCE_MS = 8 * 60_000L;
    /** What each folder's core was last told of its server, so that it is told again only when that changed. */
    private static final Map<String, String> told = new HashMap<>();

    private volatile boolean stopped;

    @Override public boolean onStartJob(JobParameters params) {
        stopped = false;
        new Thread(() -> {
            boolean fine = all(this, () -> stopped);
            if (!stopped) jobFinished(params, !fine);
        }, "sync-job").start();
        return true;
    }

    @Override public boolean onStopJob(JobParameters params) { stopped = true; return true; }

    /** The app was left: once soon, and from then on every hour. Nothing is asked for without a folder to sync. */
    static void left(Context c) {
        JobScheduler js = c.getSystemService(JobScheduler.class);
        if (js == null) return;
        if (folders(c).isEmpty()) { js.cancel(LEFT); js.cancel(EVERY); return; }
        try {
            js.schedule(job(c, LEFT).setMinimumLatency(5_000).build());
            if (js.getPendingJob(EVERY) == null) js.schedule(job(c, EVERY).setPeriodic(EVERY_MS).build());
        } catch (RuntimeException e) { Log.w(TAG, "no job: " + e); }
    }

    private static JobInfo.Builder job(Context c, int id) {
        return new JobInfo.Builder(id, new ComponentName(c, SyncJob.class)).setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setPersisted(true);
    }

    private static List<String> folders(Context c) {
        Vaults vaults = new Vaults(c);
        List<String> out = new ArrayList<>();
        for (String v : vaults.list()) if (!Server.is(v) && vaults.mirror(v) != null) out.add(v);
        return out;
    }

    interface Over { boolean yet(); }

    /** All of them, one after the other. Off the main thread. False: one could not be done and is worth trying again. */
    static boolean all(Context c, Over over) {
        Context app = c.getApplicationContext();
        Server.init(app);
        boolean fine = true;
        for (String v : folders(app)) {
            if (over.yet()) return false;
            try { fine &= round(app, v, over); }
            catch (IOException | JSONException e) { Log.w(TAG, Vaults.name(v) + ": " + e.getMessage()); fine = false; }
        }
        return fine;
    }

    /** The folder's core, told which server vault holds its copy and this app's sign-in there. True: told just now, and
     *  its first round begins by itself. */
    static boolean link(Context c, String vault) throws IOException {
        Local.of(c, vault);
        String mirror = new Vaults(c).mirror(vault), at = mirror == null ? "" : mirror, cookies = mirror == null ? "" : Web.cookies(c, mirror);
        synchronized (told) {
            String now = at + "\n" + cookies;
            if (now.equals(told.get(vault))) return false;
            try {
                JSONObject r = new JSONObject(Core.mirror(vault, at, cookies));
                if (r.has("error")) throw new IOException(r.optString("error"));
            } catch (JSONException e) { throw new IOException(e.getMessage()); }
            told.put(vault, now);
            return true;
        }
    }

    /** The person chose this server vault as the folder's copy: from now on all of the folder is kept in step with it. */
    static void turnOn(Context c, String vault) throws IOException {
        link(c, vault);
        try { files(c, vault).send("POST", "/api/vaults/own-sync", "application/json", new JSONObject().put("path", state(c, vault).getString("path")).put("on", true).toString().getBytes(StandardCharsets.UTF_8)); }
        catch (JSONException e) { throw new IOException(e.getMessage()); }
    }

    private static VaultFiles.OnServer files(Context c, String vault) { return new VaultFiles.OnServer(c, vault); }

    private static JSONObject state(Context c, String vault) throws IOException, JSONException {
        return new JSONObject(new String(files(c, vault).get("/api/sync/state"), StandardCharsets.UTF_8));
    }

    private static String last(JSONObject state) { return String.valueOf(state.opt("round")); }

    private static boolean round(Context c, String vault, Over over) throws IOException, JSONException {
        boolean begins = link(c, vault);
        JSONObject s = state(c, vault);
        // not switched on for this folder: what Atlas itself wrote is carried all the same, by the core's own thread
        if (!"rounds".equals(s.optString("bytes"))) return true;
        String before = begins ? "null" : last(s);
        if (!begins) files(c, vault).send("POST", "/api/sync/round", "application/json", new JSONObject().put("path", s.getString("path")).toString().getBytes(StandardCharsets.UTF_8));
        long end = System.currentTimeMillis() + PATIENCE_MS;
        while (System.currentTimeMillis() < end && !over.yet()) {
            s = state(c, vault);
            if (!s.optBoolean("syncing") && !last(s).equals(before)) {
                JSONObject r = s.optJSONObject("round");
                boolean failed = r != null && !r.isNull("error") && r.has("error");
                Log.i(TAG, Vaults.name(vault) + (failed ? ": " + r.optString("error") : ": in step"));
                return !failed;
            }
            try { Thread.sleep(1_000); } catch (InterruptedException e) { return false; }
        }
        return false;
    }
}
