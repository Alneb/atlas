// Whether every plugin's main.js has run: until then a block, a tool or a command a plugin gives may still come; after
// it, one that is missing is missing. No imports: the plugin loader says it, whoever draws a plugin's part asks.
let started = false;
const waiting = new Set<() => void>();

export const pluginsStarted = (): boolean => started;

/** Runs `f` once the plugins have started (never, when they already have); returns the undo. */
export function onPluginsStarted(f: () => void): () => void {
  if (!started) waiting.add(f);
  return () => { waiting.delete(f); };
}

export function markPluginsStarted(): void {
  started = true;
  const fs = [...waiting];
  waiting.clear();
  for (const f of fs) f();
}
