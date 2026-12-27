// A mail being written, kept on this device until the server has it (as a draft, or sent): closing the window, a crash or
// no network never loses it. One entry per mail in localStorage; read again when the pane next starts.
import type { Draft } from "./api";

const PREFIX = "atlas-email-writing-";
/** One left by a window still open is that window's: it writes its entry again at every change, and at least this often. */
export const BEAT = 20_000;

export interface Kept { id: string; draft: Draft; at: number }
type Store = Pick<Storage, "getItem" | "setItem" | "removeItem" | "key" | "length">;

const here = (): Store | null => { try { return localStorage; } catch { return null; } };

export const newId = () => Math.random().toString(36).slice(2, 12);

/** False when it could not be kept (no room, no storage). Files dropped in are kept too while there is room for them. */
export function keep(id: string, draft: Draft, now = Date.now(), store = here()): boolean {
  if (!store) return false;
  const write = (d: Draft) => { try { store.setItem(PREFIX + id, JSON.stringify({ draft: d, at: now })); return true; } catch { return false; } };
  return write(draft) || write({ ...draft, files: draft.files.filter((f) => !f.data) });
}

export function forget(id: string, store = here()) { try { store?.removeItem(PREFIX + id); } catch { /* nothing kept */ } }

/** The mails no open window is writing, oldest first; their entries are taken (whoever opens them keeps them anew). */
export function left(now = Date.now(), store = here()): Kept[] {
  if (!store) return [];
  const ids = Array.from({ length: store.length }, (_, i) => store.key(i)).filter((k): k is string => !!k?.startsWith(PREFIX)).map((k) => k.slice(PREFIX.length));
  const out: Kept[] = [];
  for (const id of ids) {
    try {
      const k = JSON.parse(store.getItem(PREFIX + id)!) as { draft: Draft; at: number };
      if (now - k.at < BEAT * 2) continue;
      if (k.draft && typeof k.draft.body === "string") out.push({ id, draft: { ...k.draft, files: k.draft.files ?? [] }, at: k.at });
    } catch { /* not ours to read: dropped */ }
    forget(id, store);
  }
  return out.sort((a, b) => a.at - b.at);
}
