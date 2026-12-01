// Faces plugins give their own agents' terminal tabs (`atlas.terminal.face`, API 39): another way to see the same
// session, drawn in the tab itself in place of the terminal — the Claude plugin's rendered conversation. The tab's
// corner switches between the terminal and each face; the program keeps running in the terminal underneath, and a
// face types into it through `atlas.pane.terminal` (TerminalFaceHost.svelte). The app knows nothing of what a face
// draws: it mounts the plugin's view module with the tab.
import type { IconName } from "./panes";

/** `first`: a tab of the plugin's agents that has no choice kept yet opens on this face, not on the terminal (the
 *  plugin's "open on" setting). */
export interface TerminalFace { plugin: string; id: string; title: string; icon?: IconName; view: string; first?: boolean }

export const terminalFaces = $state<TerminalFace[]>([]);

/** Adds `f` for its plugin's agent tabs; returns its removal (the plugin unloading). */
export function addTerminalFace(f: TerminalFace): () => void {
  terminalFaces.push(f);
  return () => {
    const i = terminalFaces.findIndex((x) => x.plugin === f.plugin && x.id === f.id);
    if (i >= 0) terminalFaces.splice(i, 1);
  };
}

/** Which face a tab shows ("" the terminal), kept per tab across reloads of the window; undefined: no choice made in
 *  it yet (it opens on its plugin's `first` face, else the terminal). */
const KEY = "atlas.terminal-face";
export function shownFace(tab: string): string | undefined {
  try { return (JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, string>)[tab]; } catch { return undefined; }
}
export function keepFace(tab: string, face: string): void {
  try {
    const all = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, string>;
    all[tab] = face; // "" kept too: the terminal chosen over a `first` face
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch { /* storage off: for this run only */ }
}
