// @ts-check
// Kiwix — the command that opens the search pane (view.js).
/** @param {import("../../../ui/src/lib/plugin-api").PluginApi} atlas */
export function register(atlas) {
  atlas.registerCommand({ id: "search", title: "Kiwix: search the offline library", run: () => atlas.openView(undefined, { title: "Kiwix" }) });
}
