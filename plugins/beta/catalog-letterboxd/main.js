// @ts-check
// Letterboxd: a command to read the user's export (helper `import_export`), then one sync to start filing it — in
// the import dialog (import.js), or a pick and toasts on an app without `openDialog`'s `view` (API < 23).
/** @param {import("../../../ui/src/lib/plugin-api").PluginApi} atlas */
export function register(atlas) {
  /** @param {string} text @param {"success" | "error"} [kind] */
  const say = (text, kind = "success") => atlas.toast("Letterboxd", text, kind);
  /** @param {unknown} e */
  const fail = (e) => say(e instanceof Error ? e.message : String(e), "error");
  /** @param {string} path */
  const importFrom = async (path) => {
    try {
      say(/** @type {{ summary: string }} */ (await atlas.helper.call("import_export", { path }, { timeout: 60 })).summary);
      say(/** @type {{ summary: string }} */ (await atlas.helper.call("sync", { settings: atlas.plugin.settings }, { timeout: 300 })).summary);
    } catch (e) { fail(e); }
  };
  atlas.registerCommand({ id: "import-export", title: "Letterboxd: import your export…", run: async () => {
    if ((atlas.version ?? 0) >= 23) return atlas.openDialog(undefined, { title: "Import from Letterboxd", width: 520, height: 420, view: "import.js" });
    /** @type {string[]} */
    let found;
    try { found = /** @type {{ exports: string[] }} */ (await atlas.helper.call("exports", {}, { timeout: 60 })).exports; } catch (e) { return fail(e); }
    atlas.pick({
      placeholder: found.length ? "Your Letterboxd export…" : "No export in the vault: its path (letterboxd.com → Settings → Data → Export)",
      tag: "Letterboxd", icon: "film",
      typed: (t) => (t.trim() ? `Import from “${t.trim()}”` : null), // let the user type a path, not only pick a found export
      items: found.map((p) => ({ value: p, title: p })),
      onpick: (path) => { if (path) void importFrom(path); },
    });
  } });
}
