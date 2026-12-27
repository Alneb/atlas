// The one list of the interface's commands: actions.ts fills it with the built-in ones, plugins add theirs
// (plugin-commands.ts); the keymap, the palette, the menus and the toolbars read it. Types only are imported, so
// whatever shows or runs a command does not pull in every feature a command can start.
import type { BuiltinId } from "./builtin-plugins";
import type { IconName } from "./panes";

export interface Action {
  id: string;
  title: string;
  keys?: string;
  /** More chords for the same command (not rebindable; `keys` is the one shown and overridden). */
  alsoKeys?: string[];
  /** "note": the chord counts only while the keyboard is in a note, and there it wins over a
   *  command bound to the same chord everywhere (Ctrl+B: bold in a note, the side panel elsewhere). */
  where?: "note";
  /** A focused terminal keeps every key without Super (F-keys aside) for its shell; `true` lets this
   *  command's keys reach it from a terminal too (switching tabs, the terminal toggle). */
  fromTerminal?: boolean;
  /** A built-in plugin's command (builtin-plugins.ts): it exists only while that plugin is on. */
  plugin?: BuiltinId;
  /** CSS selector of panes that keep this chord for themselves (the PDF zooms its page, not the app). */
  yieldTo?: string;
  /** As a toolbar button (lib/toolbar.ts): its icon, and a short name when the title is a sentence. */
  icon?: IconName | (() => IconName);
  label?: string;
  /** A count shown on its toolbar button (the inbox's unread notices); 0 shows none. */
  badge?: () => number;
  run(): void | Promise<void>;
}

/** Plain, not reactive: whoever changes it touches `keymap.server`, which derived lists read (plugin-commands.ts). */
export const actions: Action[] = [];
export const addActions = (list: Action[]): void => { actions.push(...list); };
