// Movable blocks in a note (Notion's, and the fork's `block-gutter.ts`, redone on Atlas's readers): Alt+Shift+↑/↓ move
// the block the caret is in past its neighbour, always; with `[editor] block_handles` a `⋮⋮` handle shows left of the
// block under the pointer — drag it to move the block (a line shows where it lands), click it for its menu (move,
// duplicate, copy a link to it, delete). Blocks are block-spans.ts's; every move is one change (`move.block`, one
// undo), the text otherwise untouched. A block id (`^id`, Obsidian's) is written only by "Copy link to block".
import { EditorView, ViewPlugin, keymap, type Command } from "@codemirror/view";
import { Prec, type Extension, type Text } from "@codemirror/state";
import { blockSpans, moveBlock, moveBlockTo, type Span } from "./block-spans";
import { popMenu, type MenuItem } from "../menu";
import { toast } from "../state.svelte";

type Moved = { lines: string[]; moved: Span };
/** Where the caret was inside the block: its line (from the block's first) and column. */
type Within = { line: number; col: number };

const LIST = /^\s*(?:[-*+]|\d+[.)])\s/;
const ID_AT_END = /\s\^([\w-]+)\s*$/;

// the note's blocks, read again only when its text changed (the pointer moves far more often than the text)
const read = new WeakMap<Text, { lines: string[]; spans: Span[] }>();
function blocksOf(doc: Text): { lines: string[]; spans: Span[] } {
  let r = read.get(doc);
  if (!r) {
    const lines = doc.toString().split("\n");
    r = { lines, spans: blockSpans(lines) };
    read.set(doc, r);
  }
  return r;
}
const spanAt = (spans: Span[], line: number) => spans.find((s) => s.from <= line && s.to >= line) ?? null;

/** The offset of line `n` (1-based) in `lines` joined by newlines. */
function offsetOf(lines: string[], n: number): number {
  let at = 0;
  for (let i = 0; i < n - 1; i++) at += lines[i].length + 1;
  return at;
}

/** `after` in place of `before` as one change: only the lines that differ are replaced (the rest keep their marks). */
function apply(view: EditorView, before: string[], r: Moved, within: Within, event: string): void {
  const after = r.lines;
  let a = 0;
  while (a < before.length && a < after.length && before[a] === after[a]) a++;
  let b = 0;
  while (b < before.length - a && b < after.length - a && before[before.length - 1 - b] === after[after.length - 1 - b]) b++;
  const doc = view.state.doc;
  const from = a < before.length ? doc.line(a + 1).from : doc.length;
  const to = before.length - b > a ? doc.line(before.length - b).to : from;
  let insert = after.slice(a, after.length - b).join("\n");
  if (before.length - b <= a && insert) insert = (from > 0 ? "\n" : "") + insert; // lines only added
  const line = Math.min(r.moved.from + within.line, r.moved.to);
  const anchor = offsetOf(after, line) + Math.min(within.col, after[line - 1].length);
  view.dispatch({ changes: { from, to, insert }, selection: { anchor }, userEvent: event, scrollIntoView: true });
}

/** The block the caret is in, and where in it the caret is. */
function caretBlock(view: EditorView): { span: Span; within: Within } | null {
  const head = view.state.selection.main.head;
  const line = view.state.doc.lineAt(head);
  const span = spanAt(blocksOf(view.state.doc).spans, line.number);
  return span && { span, within: { line: line.number - span.from, col: head - line.from } };
}

function move(view: EditorView, span: Span, dir: -1 | 1, within: Within = { line: 0, col: 0 }): boolean {
  if (view.state.readOnly) return false;
  const { lines } = blocksOf(view.state.doc);
  const r = moveBlock(lines, span, dir);
  if (r) apply(view, lines, r, within, "move.block");
  return true; // at the first or last block too: the key is the block move's, nothing else's
}

const moveKey = (dir: -1 | 1): Command => (view) => {
  const at = caretBlock(view);
  return at ? move(view, at.span, dir, at.within) : false;
};

/** Alt+Shift+↑/↓: the caret's block past its neighbour (whether or not the handles show), above CodeMirror's default
 *  keymap, where the same keys copy the line. */
export const blockKeys: Extension = Prec.high(keymap.of([
  { key: "Alt-Shift-ArrowUp", run: moveKey(-1) },
  { key: "Alt-Shift-ArrowDown", run: moveKey(1) },
]));

/** The block's lines once more under it (list items stay one list; anything else after a blank line). */
function duplicate(view: EditorView, s: Span): void {
  const { lines } = blocksOf(view.state.doc);
  const body = lines.slice(s.from - 1, s.to);
  const sep = LIST.test(body[0]) ? "\n" : "\n\n";
  const at = view.state.doc.line(s.to).to;
  view.dispatch({ changes: { from: at, insert: sep + body.join("\n") }, userEvent: "input.duplicate", scrollIntoView: true });
}

/** The block gone, with one of the blank lines that set it apart. */
function remove(view: EditorView, s: Span): void {
  const doc = view.state.doc;
  let from = doc.line(s.from).from, to = doc.line(s.to).to;
  if (s.to < doc.lines && !doc.line(s.to + 1).text.trim()) to = doc.line(s.to + 1).to + (s.to + 1 < doc.lines ? 1 : 0);
  else if (s.from > 1) from = doc.line(s.from - 1).to;
  else if (to < doc.length) to += 1;
  view.dispatch({ changes: { from, to }, userEvent: "delete.block" });
}

/** `[[note#^id]]` on the clipboard; the block gets its id (Obsidian's `^id`) when it has none: at the end of its last
 *  line for text, on a line of its own under a table, code, math or quote, where Obsidian looks for it. */
async function copyLink(view: EditorView, s: Span): Promise<void> {
  const doc = view.state.doc;
  const last = doc.line(s.to), first = doc.line(s.from).text.trimStart();
  let id = ID_AT_END.exec(last.text)?.[1] ?? (s.to < doc.lines ? /^\^([\w-]+)\s*$/.exec(doc.line(s.to + 1).text)?.[1] : undefined);
  if (!id) {
    id = Math.random().toString(36).slice(2, 8);
    const own = /^(?:\||```|~~~|\$\$|>)/.test(first);
    view.dispatch({ changes: { from: last.to, insert: own ? `\n^${id}` : ` ^${id}` }, userEvent: "input.blockid" });
  }
  const note = (view.dom.dataset.note ?? "").split("/").pop()?.replace(/\.md$/i, "") ?? "";
  const link = `[[${note}#^${id}]]`;
  try { await navigator.clipboard.writeText(link); toast("Link copied", link, "success"); }
  catch { toast("Could not copy the link", link, "error"); }
}

function menuItems(view: EditorView, s: Span): MenuItem[] {
  const { spans } = blocksOf(view.state.doc);
  const i = spans.findIndex((x) => x.from === s.from);
  return [
    { label: "Move up", hint: "Alt+Shift+↑", icon: "arrow-up", disabled: i <= 0, run: () => move(view, s, -1) },
    { label: "Move down", hint: "Alt+Shift+↓", icon: "arrow-down", disabled: i < 0 || i >= spans.length - 1, run: () => move(view, s, 1) },
    { label: "Duplicate", icon: "copy", run: () => duplicate(view, s) },
    { label: "Copy link to block", icon: "link", run: () => void copyLink(view, s) },
    "sep",
    { label: "Delete", icon: "trash", danger: true, run: () => remove(view, s) },
  ];
}

/** The handle beside the block under the pointer, its drag and its menu. */
const handles = ViewPlugin.fromClass(class {
  handle = document.createElement("div");
  dropLine = document.createElement("div");
  span: Span | null = null;
  drag: { span: Span; y: number; moved: boolean; to: number } | null = null;
  off: (() => void)[] = [];

  constructor(readonly view: EditorView) {
    this.handle.className = "cm-block-handle";
    this.handle.textContent = "⋮⋮";
    this.handle.title = "Drag to move this block; click for its menu";
    this.handle.setAttribute("aria-hidden", "true");
    this.dropLine.className = "cm-block-drop";
    view.dom.append(this.handle, this.dropLine);
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, k: K, f: (e: HTMLElementEventMap[K]) => void) => {
      el.addEventListener(k, f);
      this.off.push(() => el.removeEventListener(k, f));
    };
    on(view.contentDOM, "mousemove", (e) => this.hover(e));
    on(view.dom, "mouseleave", (e) => { if (!this.drag && e.relatedTarget !== this.handle) this.hide(); });
    on(view.scrollDOM, "scroll", () => { if (!this.drag) this.hide(); });
    on(this.handle, "pointerdown", (e) => this.start(e));
    on(this.handle, "pointermove", (e) => this.moving(e));
    on(this.handle, "pointerup", () => this.end());
    on(this.handle, "pointercancel", () => this.stop());
  }

  update(): void {
    if (!this.drag) this.hide(); // the text changed under it: placed again by the next move of the pointer
  }

  hover(e: MouseEvent): void {
    if (this.drag || this.view.state.readOnly) return;
    const pos = this.view.posAtCoords({ x: e.clientX, y: e.clientY });
    const span = pos == null ? null : spanAt(blocksOf(this.view.state.doc).spans, this.view.state.doc.lineAt(pos).number);
    if (!span) return this.hide();
    this.span = span;
    const top = this.topOf(span.from);
    if (top == null) return this.hide();
    const box = this.view.dom.getBoundingClientRect(), content = this.view.contentDOM.getBoundingClientRect();
    this.handle.style.top = `${top}px`;
    this.handle.style.left = `${Math.max(0, content.left - box.left - 22)}px`;
    this.handle.classList.add("shown");
  }

  /** The top of line `n` in the editor's box (null when it is not drawn). */
  topOf(n: number): number | null {
    const doc = this.view.state.doc;
    const at = n > doc.lines ? this.view.coordsAtPos(doc.length) : this.view.coordsAtPos(doc.line(n).from, 1);
    if (!at) return null;
    return (n > doc.lines ? at.bottom : at.top) - this.view.dom.getBoundingClientRect().top;
  }

  hide(): void {
    this.handle.classList.remove("shown");
    this.dropLine.classList.remove("shown");
  }

  start(e: PointerEvent): void {
    if (!this.span || e.button !== 0) return;
    e.preventDefault();
    this.handle.setPointerCapture(e.pointerId);
    this.drag = { span: this.span, y: e.clientY, moved: false, to: -1 };
  }

  moving(e: PointerEvent): void {
    const d = this.drag;
    if (!d) return;
    if (!d.moved && Math.abs(e.clientY - d.y) < 4) return;
    d.moved = true;
    // the block under the pointer: dropped before it in its upper half, after it in its lower half
    const { spans } = blocksOf(this.view.state.doc);
    const x = this.view.contentDOM.getBoundingClientRect().left + 8;
    const pos = this.view.posAtCoords({ x, y: e.clientY }, false);
    const line = this.view.state.doc.lineAt(pos).number;
    let to = spans.findIndex((s) => s.to >= line);
    if (to < 0) to = spans.length;
    else {
      const top = this.topOf(spans[to].from), bottom = this.topOf(spans[to].to + 1);
      const box = this.view.dom.getBoundingClientRect().top;
      if (top != null && bottom != null && e.clientY - box > (top + bottom) / 2) to++;
    }
    d.to = to;
    const y = to < spans.length ? this.topOf(spans[to].from) : this.topOf(spans[spans.length - 1].to + 1);
    if (y == null) return;
    const box = this.view.dom.getBoundingClientRect(), content = this.view.contentDOM.getBoundingClientRect();
    Object.assign(this.dropLine.style, { top: `${y - 1}px`, left: `${content.left - box.left}px`, width: `${content.width}px` });
    this.dropLine.classList.add("shown");
  }

  end(): void {
    const d = this.drag;
    this.stop();
    if (!d) return;
    if (!d.moved) {
      const r = this.handle.getBoundingClientRect();
      popMenu({ x: r.left, y: r.bottom + 2, items: menuItems(this.view, d.span) }, () => this.view.focus());
      return;
    }
    const { lines } = blocksOf(this.view.state.doc);
    const r = d.to >= 0 ? moveBlockTo(lines, d.span, d.to) : null;
    if (r) apply(this.view, lines, r, { line: 0, col: 0 }, "move.block");
  }

  stop(): void {
    this.drag = null;
    this.hide();
  }

  destroy(): void {
    this.off.forEach((f) => f());
    this.handle.remove();
    this.dropLine.remove();
  }
});

const handleTheme = EditorView.theme({
  ".cm-block-handle": {
    position: "absolute", zIndex: "5", width: "18px", height: "1.5em", display: "none", alignItems: "center", justifyContent: "center",
    borderRadius: "var(--radius-sm, 4px)", color: "var(--text-faint)", fontSize: "12px", letterSpacing: "-2px", cursor: "grab", userSelect: "none",
  },
  ".cm-block-handle.shown": { display: "flex" },
  ".cm-block-handle:hover": { background: "var(--bg-hover)", color: "var(--text-muted)" },
  ".cm-block-handle:active": { cursor: "grabbing" },
  ".cm-block-drop": { position: "absolute", zIndex: "5", height: "2px", background: "var(--accent)", borderRadius: "1px", display: "none", pointerEvents: "none" },
  ".cm-block-drop.shown": { display: "block" },
});

/** The handles (`[editor] block_handles`). */
export const blockHandles: Extension = [handles, handleTheme];
