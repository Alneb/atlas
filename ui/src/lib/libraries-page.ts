// Which plugin's pane is the Libraries page, and the page as a pane (libraries.svelte.ts keeps the list it draws).
import type { PaneSpec } from "./panes";
import { pluginOn, plugins } from "./plugin-registry.svelte";

/** The role of the plugin whose pane is the Libraries page. */
export const LIBRARIES_ROLE = "libraries";
/** The plugin Atlas ships the page in: named only to read a layout or a note saved before the plugin list loaded. */
const SHIPPED = "catalog";

/** The plugin whose pane is the Libraries page, while one is on. */
export const librariesPage = () => plugins.list.find((p) => p.provides.includes(LIBRARIES_ROLE) && p.view && pluginOn(p)) ?? null;

/** The Libraries page as a pane, at library `at`: one tab whatever the library (`anchor` is not part of its id; an open
 *  page goes to it, `atlas.pane.onAnchor`). Before the plugin list is loaded, the plugin Atlas ships it in. */
export function librariesSpec(at?: string): PaneSpec {
  return { kind: "plugin", id: librariesPage()?.id ?? SHIPPED, title: "Library", icon: "library", ...(at ? { anchor: at } : {}) };
}
