// Where each file was left: its caret and the line at the top of the screen, per device (localStorage, one origin per vault),
// the last MAX files. A file opened at a given line (a link's heading, a search hit) goes there instead.
import type { EditorView } from "@codemirror/view";
import { load, save } from "../prefs";

const KEY = "atlas.places.v1";
const MAX = 400;
/** `top` of a place whose caret was not on screen yet when it was left: it opens with the caret in the middle. */
export const AT_CARET = -1;
/** Offsets into the file: the caret, the first line on screen (or `AT_CARET`). */
export interface Place { head: number; top: number }

type Places = Record<string, Place>;
let cache: Places | null = null;
const all = (): Places => (cache ??= load<Places>(KEY, {}));

export function placeOf(path: string): Place | null {
  const p = all()[path];
  return p && Number.isFinite(p.head) && Number.isFinite(p.top) ? p : null;
}

/** `path`'s place now; the least recently left files are forgotten past MAX. */
export function keepPlace(path: string, p: Place): void {
  const places = all();
  delete places[path]; // re-inserted last: key order is the recency
  places[path] = p;
  const keys = Object.keys(places);
  for (const k of keys.slice(0, Math.max(0, keys.length - MAX))) delete places[k];
  save(KEY, places);
}

/** The start of the line block at the scroller's top edge (reads the layout: call it in a measure phase). */
export function topIn(view: EditorView): number {
  return view.lineBlockAtHeight(view.scrollDOM.scrollTop - view.documentPadding.top).from;
}

/** Whether the caret's line is on screen (reads the layout: call it in a measure phase). */
export function caretShown(view: EditorView): boolean {
  const { top, bottom } = view.lineBlockAt(view.state.selection.main.head);
  const from = view.scrollDOM.scrollTop - view.documentPadding.top;
  return bottom > from && top < from + view.scrollDOM.clientHeight;
}
