// Where a file dragged from the explorer goes when dropped on a pane: within EDGE_DROP of the pane's edge the dock opens
// it there, split (lib/dock.ts); anywhere else the pane takes it (a note writes its link). One rule for both, so a drop
// is never taken twice: the note's editor sees the drop before the dock does, and once wrote the link into the note
// as well as opening the split.
export const EDGE_DROP = 60;

/** The pane (dock group) the event is over, if any. */
export const paneAt = (e: Event): HTMLElement | null => (e.target as Element | null)?.closest?.<HTMLElement>(".dv-groupview") ?? null;

/** Whether the pointer is within EDGE_DROP of an edge of `pane`. */
export function nearPaneEdge(e: DragEvent, pane: Element | null = paneAt(e)): boolean {
  if (!pane) return false;
  const r = pane.getBoundingClientRect();
  return Math.min(e.clientX - r.left, r.right - e.clientX, e.clientY - r.top, r.bottom - e.clientY) < EDGE_DROP;
}
