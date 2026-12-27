// Which open tabs are apps (Home, the Library, a plugin with a tile) rather than documents: asked by the dock and by the
// tab list. The tiles themselves are apps.svelte.ts.
import { LIBRARIES_ROLE } from "./libraries-page";
import { paneId, type PaneSpec } from "./panes";
import { plugins } from "./plugin-registry.svelte";

/** Home's tab id: the home document's (a note or a page, `home` in config), else the Today pane's. */
export const home = $state({ id: "today" });
export const setHomeSpec = (s: PaneSpec): void => { home.id = paneId(s); };

/** Whether an open pane is an app rather than a document. A plugin's pane opened on a file ("Open with")
 *  is a document; opened on a value (an account, a host) it is that app's. */
/** A tab shown as an app (in the apps row, not the tab list): Home, and the page of a plugin that has a launcher
 *  tile (`rail` with a pane, or the Libraries page behind the Library tile). A plugin with no tile (Claude's
 *  rendered conversation) opens plain tabs. */
export const isApp = (id: string, s: PaneSpec | undefined): boolean =>
  id === home.id || s?.kind === "today" || (s?.kind === "plugin" && !s.path && hasTile(s.id));
const hasTile = (plugin: string): boolean => plugins.list.some((p) => p.id === plugin && !!p.view && (p.rail || p.provides.includes(LIBRARIES_ROLE)));
