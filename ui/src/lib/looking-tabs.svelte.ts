// The tab one is only looking through (`ui.reuse_tab`): a file or a view opened in the editor area takes the place of the
// last one opened and never touched, so going through ten files leaves one tab, not ten. A tab stays once it is worked in: its
// text changed, it was pinned, dragged, double-clicked, or kept from its menu. Each split has one of its own.
// No import of the dock or the tab list: both ask this module.
import { isApp } from "./app-tabs.svelte";
import type { PaneKind, PaneSpec } from "./panes";
import { settings } from "./settings.svelte";
import { saveShellPrefs, shellPart } from "./shell-prefs";

const looking = $state({ ids: [] as string[] });
shellPart("looking", {
  get: () => ({ ids: [...looking.ids] }),
  set: (v) => { if (Array.isArray(v.ids)) looking.ids = v.ids.filter((x): x is string => typeof x === "string"); },
});

/** Kinds never closed for another: what runs in them (a shell, a page being filled in, an agent) would be lost. */
const STAY: ReadonlySet<PaneKind> = new Set(["terminal", "web", "plugin", "today", "block"]);
export const canLook = (id: string, spec: PaneSpec): boolean =>
  settings.config?.ui.reuse_tab !== false && !isApp(id, spec) && (!STAY.has(spec.kind) || (spec.kind === "plugin" && !!spec.path));

export const isLooking = (id: string): boolean => looking.ids.includes(id);
export function markLooking(id: string, open: readonly string[]): void {
  looking.ids = [...looking.ids.filter((x) => x !== id && open.includes(x)), id];
  saveShellPrefs("looking");
}
export function keepTab(id: string): void {
  if (!isLooking(id)) return;
  looking.ids = looking.ids.filter((x) => x !== id);
  saveShellPrefs("looking");
}
