// The notification inbox: the notices worth finding again after their toast has gone — the core's notices (a new
// mail, a finished job), errors, and anything with a button (Open, Undo) — newest first, with what is still unread
// counted on the footer's bell. Kept for this window only (the last 50): the things they point at are files, and
// their own places (sync conflicts, captures) are linked from the inbox rather than copied into it.
import type { ToastAction, ToastKind } from "./state.svelte";

export interface InboxItem {
  id: number;
  title: string;
  body?: string;
  kind: ToastKind;
  actions: ToastAction[];
  at: number;
  /** the core's notice id and subject: a later notice of that id updates the item, a withdrawal takes it away */
  notice?: string;
  subject?: string;
}

const MAX = 50;
export const inbox = $state({ items: [] as InboxItem[], open: false, /** items up to this id were seen */ seen: 0 });
let seq = 0;

/** How many items came since the inbox was last opened. */
export const unread = (): number => inbox.items.filter((i) => i.id > inbox.seen).length;

/** A notice that was shown: kept when it is one to find again (a core notice, an error, one with a button). */
export function keepNotice(n: Omit<InboxItem, "id" | "at">): void {
  if (!n.notice && n.kind !== "error" && !n.actions.length) return; // "Saved", "Copied": nothing to come back to
  // the same notice again (by its id, or the same words) moves up instead of standing twice
  const again = n.notice ? inbox.items.find((i) => i.notice === n.notice) : inbox.items.find((i) => !i.notice && i.title === n.title && i.body === n.body && i.kind === n.kind);
  if (again) inbox.items.splice(inbox.items.indexOf(again), 1);
  inbox.items.unshift({ ...n, id: ++seq, at: Date.now() });
  if (inbox.items.length > MAX) inbox.items.length = MAX;
}

/** `Event::Withdraw`: what it was about is settled, so its items go. */
export function withdrawNotice(id: string): void {
  inbox.items = inbox.items.filter((i) => i.notice !== id && i.subject !== id);
}

export function openInbox(): void { inbox.open = true; inbox.seen = seq; }
export function closeInbox(): void { inbox.open = false; inbox.seen = seq; }
export function clearInbox(): void { inbox.items = []; }
export function dropItem(id: number): void { inbox.items = inbox.items.filter((i) => i.id !== id); }
