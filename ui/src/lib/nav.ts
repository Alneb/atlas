// Going somewhere: open a pane, a file, a place in a PDF. What most of the interface needs of the dock, without the dock:
// this module imports only types, so a link, a list or a block that opens something does not pull in the layout, the
// tabs and every pane with them. lib/dock.ts gives the implementation as it loads (`setNavigator`), before any pane.
import type { DockviewPanelApi } from "dockview-core";
import type { PaneKind, PaneSpec, SpecOf } from "./panes";
import type { SideId } from "./side-panel.svelte";

export interface OpenOpts { activate?: boolean; beside?: boolean }

export interface Navigator {
  open(spec: PaneSpec, opts?: OpenOpts): DockviewPanelApi | null;
  openPath(path: string, line?: number, opts?: { beside?: boolean; anchor?: string }): void;
  openPdfAt(path: string, page: number, extra?: { quote?: string; annotation?: string }, opts?: { beside?: boolean }): void;
  openDrawingAt(path: string, page: string, opts?: { beside?: boolean }): void;
  openNative(path: string): boolean;
  openSide(id: SideId): void;
  focusPanel(id: string): void;
  focusOrOpen<K extends PaneKind>(kind: K, make: () => SpecOf<K>, match?: (id: string) => boolean): void;
  restorePath(path: string): void;
  /** One step back or forward, as the browser's buttons; whether there was one. */
  navigate(step: -1 | 1, at?: Element | null): boolean;
  canNavigate(step: -1 | 1, at?: Element | null): boolean;
  closePanel(api: DockviewPanelApi): Promise<void>;
  /** A pane has unsaved text (its tab says so, closing it asks). */
  setDirty(id: string, dirty: boolean): void;
}

let nav: Navigator | undefined;
export function setNavigator(n: Navigator): void { nav = n; }
const to = (): Navigator => { if (!nav) throw new Error("lib/nav.ts: the dock is not loaded yet"); return nav; };

export const open: Navigator["open"] = (spec, opts) => to().open(spec, opts);
export const openPath: Navigator["openPath"] = (path, line, opts) => to().openPath(path, line, opts);
export const openPdfAt: Navigator["openPdfAt"] = (path, page, extra, opts) => to().openPdfAt(path, page, extra, opts);
export const openDrawingAt: Navigator["openDrawingAt"] = (path, page, opts) => to().openDrawingAt(path, page, opts);
export const openNative: Navigator["openNative"] = (path) => to().openNative(path);
export const openSide: Navigator["openSide"] = (id) => to().openSide(id);
export const focusPanel: Navigator["focusPanel"] = (id) => to().focusPanel(id);
export const focusOrOpen: Navigator["focusOrOpen"] = (kind, make, match) => to().focusOrOpen(kind, make, match);
export const restorePath: Navigator["restorePath"] = (path) => to().restorePath(path);
export const navigate: Navigator["navigate"] = (step, at) => to().navigate(step, at);
export const canNavigate: Navigator["canNavigate"] = (step, at) => to().canNavigate(step, at);
export const closePanel: Navigator["closePanel"] = (api) => to().closePanel(api);
export const setDirty: Navigator["setDirty"] = (id, dirty) => to().setDirty(id, dirty);
