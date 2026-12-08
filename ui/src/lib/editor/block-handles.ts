// Movable blocks in a note (Notion's, and the fork's `block-gutter.ts`, redone on Atlas's readers): Alt+Shift+↑/↓ move
// the block the caret is in past its neighbour, always; with `[editor] block_handles` a `+` and a `⋮⋮` handle show left
// of the block under the pointer. `+` starts a new block under it (above with Alt) and opens the `/` menu there; drag
// `⋮⋮` to move the block (a line shows where it lands), click it for its menu (turn into another kind, move,
// duplicate, copy a link to it, delete). Blocks are block-spans.ts's; every move is one change (`move.block`, one
// undo), the text otherwise untouched. A block id (`^id`, Obsidian's) is written only by "Copy link to block".
import { EditorView, ViewPlugin, keymap, type Command } from "@codemirror/view";
import { startCompletion } from "@codemirror/autocomplete";
import { Prec, type Extension, type Text } from "@codemirror/state";
import { blockSpans, moveBlock, moveBlockTo, type Span } from "./block-spans";
import { popMenu, type MenuItem } from "../menu";
import { toast } from "../state.svelte";
import { settings } from "../settings.svelte";
import type { IconName } from "../panes";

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

// --- Turn into: the block's markup changed, its words kept ---------------------------------------
/** What a block can be turned into. A callout carries its kind (`[!note]`…). */
type Kind = { to: "text" | "h1" | "h2" | "h3" | "bullet" | "numbered" | "todo" | "quote" } | { to: "callout"; callout: string };

const QUOTE = /^\s*>\s?/;
const CALLOUT_HEAD = /^\[!([\w-]+)\][+-]?\s*(.*)$/;
/** A first line's own markup: a heading's `#`s, a list marker (with a task box), a number. */
const LEAD = /^(\s*)(?:#{1,6}\s+|[-*+]\s+(?:\[.\]\s+)?|\d+[.)]\s+)/;
/** Blocks whose lines are not prose (code, math, a table, an embedded view): never turned into anything. */
const RAW = /^\s*(?:```|~~~|\$\$|\|)/;

/** The block's words without its markup: a quote's `>`s gone (a callout's head line kept as text when it has a title),
 *  the first line's marker gone and the lines under it unindented by as much. */
function bare(lines: string[]): string[] {
  let out = lines;
  if (out.every((l) => QUOTE.test(l) || !l.trim())) {
    out = out.map((l) => l.replace(QUOTE, ""));
    const head = CALLOUT_HEAD.exec(out[0]);
    if (head) out = head[2] ? [head[2], ...out.slice(1)] : out.slice(1);
  }
  if (!out.length) return [""];
  const m = LEAD.exec(out[0]);
  if (!m) return out;
  const width = m[0].length;
  const indent = new RegExp(`^ {0,${width}}`);
  const under = out.slice(1).map((l) => l.replace(indent, ""));
  return [m[1] + out[0].slice(width), ...under];
}

/** `bare` lines dressed as `k`: a heading or a list marker on the first line (the lines under a list item indented
 *  to stay in it), `> ` before every line of a quote or a callout. */
function dress(lines: string[], k: Kind): string[] {
  const first = (mark: string) => [mark + lines[0].trimStart(), ...lines.slice(1).map((l) => (l.trim() ? " ".repeat(mark.length) + l : l))];
  switch (k.to) {
    case "text": return lines;
    case "h1": return ["# " + lines[0].trimStart(), ...lines.slice(1)];
    case "h2": return ["## " + lines[0].trimStart(), ...lines.slice(1)];
    case "h3": return ["### " + lines[0].trimStart(), ...lines.slice(1)];
    case "bullet": return first("- ");
    case "numbered": return first("1. ");
    case "todo": return first("- [ ] ");
    case "quote": return lines.map((l) => "> " + l);
    case "callout": return [`> [!${k.callout}]`, ...lines.map((l) => "> " + l)];
  }
}

/** The block as kind `k`: one change (one undo), the caret at the end of its first line. */
function turnInto(view: EditorView, s: Span, k: Kind): void {
  const doc = view.state.doc;
  const from = doc.line(s.from).from, to = doc.line(s.to).to;
  const lines = dress(bare(doc.sliceString(from, to).split("\n")), k);
  const insert = lines.join("\n");
  view.dispatch({ changes: { from, to, insert }, selection: { anchor: from + lines[0].length }, userEvent: "input.turn", scrollIntoView: true });
  view.focus();
}

/** The "Turn into" rows (none for code, math, tables: their lines are not prose). */
function turnRows(view: EditorView, s: Span): MenuItem[] {
  const row = (label: string, hint: string, k: Kind, icon?: IconName): MenuItem =>
    ({ label, hint, icon, run: () => turnInto(view, s, k) });
  return [
    row("Text", "", { to: "text" }),
    row("Heading 1", "#", { to: "h1" }, "heading"),
    row("Heading 2", "##", { to: "h2" }, "heading"),
    row("Heading 3", "###", { to: "h3" }, "heading"),
    row("Bulleted list", "-", { to: "bullet" }, "list"),
    row("Numbered list", "1.", { to: "numbered" }, "list-ordered"),
    row("To-do", "- [ ]", { to: "todo" }, "list-todo"),
    row("Quote", ">", { to: "quote" }, "quote"),
    "sep",
    ...["note", "tip", "warning", "theorem", "definition", "proof"].map((c) => row(`Callout: ${c}`, `[!${c}]`, { to: "callout", callout: c })),
  ];
}

/** A new block beside `s` (under it; above it with `above`), the caret in it and the `/` menu open there. Under a
 *  list item it is the next item of the list (same indent and marker, a task box empty), elsewhere a paragraph set
 *  apart by a blank line. With `[editor] slash_menu` off no `/` is typed. */
function addBlock(view: EditorView, s: Span, above: boolean): void {
  if (view.state.readOnly) return;
  const doc = view.state.doc;
  const first = doc.line(s.from).text;
  const list = /^(\s*)([-*+]|\d+[.)])(\s+)(\[.\]\s+)?/.exec(first);
  const slash = (settings.config?.editor.slash_menu ?? true) ? "/" : "";
  const lead = list ? list[1] + (/\d/.test(list[2]) ? "1." : list[2]) + list[3] + (list[4] ? "[ ] " : "") : slash;
  let at: number, insert: string;
  if (above) {
    at = doc.line(s.from).from;
    insert = lead + (list ? "\n" : "\n\n");
  } else {
    at = doc.line(s.to).to;
    insert = (list ? "\n" : "\n\n") + lead;
  }
  const caret = above ? at + lead.length : at + insert.length;
  view.dispatch({ changes: { from: at, insert }, selection: { anchor: caret }, userEvent: "input.block", scrollIntoView: true });
  view.focus();
  if (!list && slash) startCompletion(view);
}

function menuItems(view: EditorView, s: Span): MenuItem[] {
  const { spans } = blocksOf(view.state.doc);
  const i = spans.findIndex((x) => x.from === s.from);
  const prose = !RAW.test(view.state.doc.line(s.from).text);
  return [
    ...(prose ? [{ label: "Turn into", icon: "edit", items: turnRows(view, s) } as MenuItem, "sep" as const] : []),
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
  plus = document.createElement("div");
  dropLine = document.createElement("div");
  span: Span | null = null;
  drag: { span: Span; y: number; moved: boolean; to: number } | null = null;
  off: (() => void)[] = [];

  constructor(readonly view: EditorView) {
    this.handle.className = "cm-block-handle";
    this.handle.textContent = "⋮⋮";
    this.handle.title = "Drag to move this block; click for its menu";
    this.handle.setAttribute("aria-hidden", "true");
    this.plus.className = "cm-block-plus";
    this.plus.textContent = "+";
    this.plus.title = "Add a block below (Alt: above)";
    this.plus.setAttribute("aria-hidden", "true");
    this.dropLine.className = "cm-block-drop";
    view.dom.append(this.plus, this.handle, this.dropLine);
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, k: K, f: (e: HTMLElementEventMap[K]) => void) => {
      el.addEventListener(k, f);
      this.off.push(() => el.removeEventListener(k, f));
    };
    on(view.contentDOM, "mousemove", (e) => this.hover(e));
    on(view.dom, "mouseleave", (e) => { if (!this.drag && e.relatedTarget !== this.handle && e.relatedTarget !== this.plus) this.hide(); });
    on(view.scrollDOM, "scroll", () => { if (!this.drag) this.hide(); });
    // mousedown kept from the editor: the caret stays where it is until the new block takes it
    on(this.plus, "mousedown", (e) => e.preventDefault());
    on(this.plus, "click", (e) => { const s = this.span; this.hide(); if (s) addBlock(this.view, s, e.altKey); });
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
    const left = content.left - box.left - 22;
    this.handle.style.left = `${Math.max(0, left)}px`;
    this.handle.classList.add("shown");
    // the `+` beside the handle when there is room for it in the margin
    this.plus.style.top = `${top}px`;
    this.plus.style.left = `${left - 20}px`;
    this.plus.classList.toggle("shown", left - 20 >= 0);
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
    this.plus.classList.remove("shown");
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
    this.plus.remove();
    this.dropLine.remove();
  }
});

const handleTheme = EditorView.theme({
  ".cm-block-handle, .cm-block-plus": {
    position: "absolute", zIndex: "5", width: "18px", height: "1.5em", display: "none", alignItems: "center", justifyContent: "center",
    borderRadius: "var(--radius-sm, 4px)", color: "var(--text-faint)", fontSize: "12px", letterSpacing: "-2px", cursor: "grab", userSelect: "none",
  },
  ".cm-block-handle.shown, .cm-block-plus.shown": { display: "flex" },
  ".cm-block-handle:hover, .cm-block-plus:hover": { background: "var(--bg-hover)", color: "var(--text-muted)" },
  ".cm-block-handle:active": { cursor: "grabbing" },
  ".cm-block-plus": { fontSize: "16px", height: "18px", lineHeight: "18px", letterSpacing: "0", cursor: "pointer" },
  ".cm-block-drop": { position: "absolute", zIndex: "5", height: "2px", background: "var(--accent)", borderRadius: "1px", display: "none", pointerEvents: "none" },
  ".cm-block-drop.shown": { display: "block" },
});

/** The handles (`[editor] block_handles`). */
export const blockHandles: Extension = [handles, handleTheme];
