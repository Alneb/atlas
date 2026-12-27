// Which commands can do anything where the person is: the palette leaves out the rest (a note's "bold" with no note open
// ran and did nothing). Shortcuts and Settings' list of keys keep every command.
import type { PaneSpec } from "./panes";

export interface Place { /** the pane in front */ spec: PaneSpec | undefined; /** something is playing */ playing: boolean }

/** A command's prefix → where it can act. Any other command acts anywhere. */
const FITS: readonly [prefix: string, fits: (at: Place) => boolean][] = [
  ["note.", ({ spec }) => spec?.kind === "editor" && /\.(md|markdown)$/i.test(spec.path ?? "")],
  ["pdf.export-", ({ spec }) => spec?.kind === "pdf"],
  ["draw.export", ({ spec }) => spec?.kind === "excalidraw"],
  ["draw.properties", ({ spec }) => spec?.kind === "excalidraw"],
  ["player.", ({ playing }) => playing],
];

export const commandFits = (id: string, at: Place): boolean => FITS.find(([p]) => id.startsWith(p))?.[1](at) ?? true;
