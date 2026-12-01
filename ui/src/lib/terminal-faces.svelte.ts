// Faces plugins give their own agents' terminal tabs (`atlas.terminal.face`, API 39): another way to see the same
// session, drawn in the tab itself in place of the terminal — the Claude plugin's rendered conversation. The tab's
// corner switches between the terminal and each face; the program keeps running in the terminal underneath, and a
// face types into it through `atlas.pane.terminal` (TerminalFaceHost.svelte). The app knows nothing of what a face
// draws: it mounts the plugin's view module with the tab.
import type { IconName } from "./panes";

export interface TerminalFace { plugin: string; id: string; title: string; icon?: IconName; view: string }

export const terminalFaces = $state<TerminalFace[]>([]);

/** Adds `f` for its plugin's agent tabs; returns its removal (the plugin unloading). */
export function addTerminalFace(f: TerminalFace): () => void {
  terminalFaces.push(f);
  return () => {
    const i = terminalFaces.findIndex((x) => x.plugin === f.plugin && x.id === f.id);
    if (i >= 0) terminalFaces.splice(i, 1);
  };
}

/** Which face a tab shows ("" the terminal), kept per tab across reloads of the window. */
const KEY = "atlas.terminal-face";
export function shownFace(tab: string): string {
  try { return (JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, string>)[tab] ?? ""; } catch { return ""; }
}
export function keepFace(tab: string, face: string): void {
  try {
    const all = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, string>;
    if (face) all[tab] = face; else delete all[tab];
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch { /* storage off: for this run only */ }
}
