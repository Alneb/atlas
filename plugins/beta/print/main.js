// @ts-check
// Print — a dialog (view.js) with the document as it will print and the options; CUPS through the helper (helper/helper.ts:
// `lp`, run by the core). A note prints as the document the Export plugin makes of it, any other file as it is.
/** @param {import("../../../ui/src/lib/plugin-api").PluginApi} atlas */
export function register(atlas) {
  // the print dialog (view.js): the document as it will print beside the options; a popup (API 20), a tab in an older app
  /** @param {string} path */
  const print = (path) => {
    const opts = { title: `Print ${path.split("/").pop()}`, icon: "file" };
    if (atlas.openDialog) void atlas.openDialog(path, { ...opts, width: 1000, height: 720 });
    else atlas.openView(path, opts);
  };
  /** @param {string | undefined} p @returns {p is string} */
  const printable = (p) => !!p && !p.endsWith("/");
  atlas.shell.menu("file", (t) => { const p = t.path; return p && !t.dir ? [{ label: "Print", icon: "file", run: () => print(p) }] : []; });
  atlas.shell.menu("tab", (t) => { const p = t.path; return printable(p) ? [{ label: "Print", icon: "file", run: () => print(p) }] : []; });
  atlas.registerCommand({ id: "this", title: "Print the open file", run: () => {
    const path = atlas.context().active?.path;
    if (!printable(path)) return atlas.toast("Print", "Open a file first.");
    return print(path);
  } });
}
