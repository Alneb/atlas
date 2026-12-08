// Obsidian's formatting keys for notes: bold, italic, link, to-do — on the note editor that has the keys
// (a tab or an embedded one). Each is a toggle on every selection range.
import { EditorSelection, type ChangeSpec } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { noteFormat, type MdFormat } from "../registry";
import { tickTaskLine } from "./task-tick";
import { indentLess, indentMore, redo, undo } from "@codemirror/commands";
import { localDay } from "../local-day";

const MARK = { bold: "**", italic: "*" } as const;

/** How many `*` touch position `pos` on that side (`**bold**` and `*italic*` share the character). */
function stars(view: EditorView, pos: number, dir: -1 | 1): number {
  let n = 0;
  while (view.state.sliceDoc(dir < 0 ? pos - n - 1 : pos + n, dir < 0 ? pos - n : pos + n + 1) === "*") n++;
  return n;
}
/** Is the range already wrapped in this mark, just outside it? Italic is an odd run of stars, bold two or more. */
const wrapped = (view: EditorView, from: number, to: number, kind: "bold" | "italic"): boolean => {
  const n = Math.min(stars(view, from, -1), stars(view, to, 1));
  return kind === "bold" ? n >= 2 : n % 2 === 1;
};

function toggleMark(view: EditorView, kind: "bold" | "italic"): void {
  const mark = MARK[kind], len = mark.length;
  view.dispatch(view.state.changeByRange((r) => {
    const text = view.state.sliceDoc(r.from, r.to);
    // the marks are inside the selection: `**word**` selected whole
    if (text.length >= 2 * len && text.startsWith(mark) && text.endsWith(mark) && (kind === "bold" || !text.startsWith("**") || text.startsWith("***"))) {
      const inner = text.slice(len, -len);
      return { changes: { from: r.from, to: r.to, insert: inner }, range: EditorSelection.range(r.from, r.from + inner.length) };
    }
    if (wrapped(view, r.from, r.to, kind)) { // or just outside it (also the empty pair right after pressing the key)
      const changes: ChangeSpec = [{ from: r.from - len, to: r.from }, { from: r.to, to: r.to + len }];
      return { changes, range: EditorSelection.range(r.from - len, r.to - len) };
    }
    // typing inside `**word|**`: the key ends the bold — the caret steps over the closing mark
    const after = stars(view, r.to, 1);
    if (r.empty && (kind === "bold" ? after >= 2 : after % 2 === 1) && /\S/.test(view.state.sliceDoc(r.from - 1, r.from))) return { range: EditorSelection.cursor(r.to + len) };
    return { changes: [{ from: r.from, insert: mark }, { from: r.to, insert: mark }], range: EditorSelection.range(r.from + len, r.to + len) };
  }), { userEvent: "input.format", scrollIntoView: true });
}

/** `[selection](|)`; a selected URL becomes the target: `[|](url)`; nothing selected: `[|]()`. */
function insertLink(view: EditorView): void {
  view.dispatch(view.state.changeByRange((r) => {
    const text = view.state.sliceDoc(r.from, r.to);
    const url = /^(https?:\/\/|www\.)\S+$/.test(text);
    const insert = url ? `[](${text})` : `[${text}]()`;
    const caret = r.from + (url || !text ? 1 : insert.length - 1);
    return { changes: { from: r.from, to: r.to, insert }, range: EditorSelection.cursor(caret) };
  }), { userEvent: "input.format", scrollIntoView: true });
}

/** A list item's start: indentation, the bullet or number, the checkbox — any of them or none. */
const LIST_START = /^(\s*)(?:([-*+]|\d+[.)])\s+(?:\[([ xX])\]\s+)?)?/;

/** Each line of the selection once (blank lines only when the caret is on them): what `start` matches at its
 *  beginning is replaced by `head(match)` — the one loop behind every line-start command. */
function rewriteLineStarts(view: EditorView, start: RegExp, head: (m: RegExpExecArray) => string): void {
  const { state } = view, changes: ChangeSpec[] = [], seen = new Set<number>();
  for (const r of state.selection.ranges) {
    for (let n = state.doc.lineAt(r.from).number; n <= state.doc.lineAt(r.to).number; n++) {
      const line = state.doc.line(n);
      if (seen.has(n) || (!line.text.trim() && !r.empty)) continue;
      seen.add(n);
      const m = start.exec(line.text)!; // every pattern here can match empty
      changes.push({ from: line.from, to: line.from + m[0].length, insert: head(m) });
    }
  }
  // a caret at the line's start (an empty line) or inside the old start goes after the new one: typing continues the
  // to-do, not before its box
  const set = state.changes(changes);
  view.dispatch({ changes: set, selection: state.selection.map(set, 1), userEvent: "input.format" });
}

/** Each line of the selection: text → to-do → done → to-do… (a plain or bulleted line becomes `- [ ]`). */
function toggleTask(view: EditorView): void {
  const { state } = view;
  // one to-do under the caret: ticked as a box click ticks it (done date, next occurrence)
  const one = state.selection.ranges.length === 1 && state.selection.main.empty;
  if (one && tickTaskLine(view, state.doc.lineAt(state.selection.main.head).number)) return;
  rewriteLineStarts(view, LIST_START, ([, indent, bullet, box]) =>
    box === undefined ? `${indent}${bullet ?? "-"} [ ] ` : `${indent}${bullet} [${box === " " ? "x" : " "}] `);
}

/** Each line of the selection one step on: text → list item → to-do → text (Obsidian's "cycle bullet / checkbox").
 *  A done to-do also goes back to text; a numbered item keeps its number as a to-do. */
function cycleLine(view: EditorView): void {
  rewriteLineStarts(view, LIST_START, ([, indent, bullet, box]) =>
    bullet === undefined ? `${indent}- ` : box === undefined ? `${indent}${bullet} [ ] ` : indent);
}

/** What starts a line: indentation, then a heading, a quote, a list item (with its checkbox) — any of them or none. */
const LINE_START = /^(\s*)(#{1,6}\s+|>\s?|(?:[-*+]|\d+[.)])\s+(?:\[[ xX]\]\s+)?)?/;
/** Each line of the selection gets the start `next` makes of its present one (the formatting bar's line buttons). */
function restart(view: EditorView, next: (now: string) => string): void {
  rewriteLineStarts(view, LINE_START, ([, indent, start = ""]) => indent + next(start));
}
const LINE: Record<"heading" | "bullet" | "number" | "quote", (now: string) => string> = {
  // text → # → ## → ### → text
  heading: (now) => { const h = /^#+/.exec(now)?.[0].length ?? 0; return h >= 3 ? "" : `${"#".repeat(h + 1)} `; },
  bullet: (now) => (/^[-*+]\s+$/.test(now) ? "" : "- "),
  number: (now) => (/^\d+[.)]\s+$/.test(now) ? "" : "1. "),
  quote: (now) => (now.startsWith(">") ? "" : "> "),
};

/** The selection between `open` and `close` (again: without them) — code, highlight, strikethrough, math, a comment.
 *  The marks inside the selection or just around it both count as "already there". */
function toggleWrap(view: EditorView, open: string, close = open): void {
  view.dispatch(view.state.changeByRange((r) => {
    const text = view.state.sliceDoc(r.from, r.to);
    if (text.length >= open.length + close.length && text.startsWith(open) && text.endsWith(close)) {
      const inner = text.slice(open.length, text.length - close.length);
      return { changes: { from: r.from, to: r.to, insert: inner }, range: EditorSelection.range(r.from, r.from + inner.length) };
    }
    if (view.state.sliceDoc(r.from - open.length, r.from) === open && view.state.sliceDoc(r.to, r.to + close.length) === close) {
      return { changes: [{ from: r.from - open.length, to: r.from }, { from: r.to, to: r.to + close.length }], range: EditorSelection.range(r.from - open.length, r.to - open.length) };
    }
    return { changes: [{ from: r.from, insert: open }, { from: r.to, insert: close }], range: EditorSelection.range(r.from + open.length, r.to + open.length) };
  }), { userEvent: "input.format", scrollIntoView: true });
}
const toggleCode = (view: EditorView) => toggleWrap(view, "`");

/** Lines of their own under the caret's line (a fence, a math block, a rule): `before` + the selection + `after`, the
 *  caret where the text goes. */
function insertBlock(view: EditorView, before: string, after: string): void {
  const { from, to } = view.state.selection.main;
  const text = view.state.sliceDoc(from, to);
  const line = view.state.doc.lineAt(from);
  const lead = from === line.from || !line.text.trim() ? "" : "\n";
  const insert = `${lead}${before}${text}${after}`;
  view.dispatch({ changes: { from, to, insert }, selection: { anchor: from + lead.length + before.length + text.length }, userEvent: "input.format", scrollIntoView: true });
}

/** The selected lines as an Obsidian callout of `type` (`> [!type] ` on the first; again on a callout: plain lines).
 *  Nothing selected on an empty line: an empty callout, the caret in its title. */
export function toggleCallout(view: EditorView, type = "note"): void {
  const { state } = view, sel = state.selection.main;
  let first = state.doc.lineAt(sel.from), last = state.doc.lineAt(sel.to);
  // the caret anywhere in a callout (its body, not only its `[!type]` line) means that callout: its `>` lines whole
  const quoted = (n: number) => /^>/.test(state.doc.line(n).text);
  if (quoted(first.number)) {
    let top = first.number, bottom = last.number;
    while (top > 1 && quoted(top - 1)) top--;
    while (bottom < state.doc.lines && quoted(bottom + 1)) bottom++;
    if (/^>\s*\[!/.test(state.doc.line(top).text)) [first, last] = [state.doc.line(top), state.doc.line(bottom)];
  }
  const lines: string[] = [];
  for (let n = first.number; n <= last.number; n++) lines.push(state.doc.line(n).text);
  const isCallout = /^>\s*\[!/.test(lines[0]);
  let insert: string;
  if (isCallout) insert = lines.map((l, i) => (i === 0 ? l.replace(/^>\s*\[![^\]]*\][+-]?\s?/, "") : l.replace(/^>\s?/, ""))).join("\n");
  else if (lines.length === 1 && !lines[0].trim()) insert = `> [!${type}] \n> `;
  else insert = [`> [!${type}]`, ...lines.map((l) => `> ${l}`)].join("\n");
  const anchor = !isCallout && lines.length === 1 && !lines[0].trim() ? first.from + `> [!${type}] `.length : first.from + insert.length;
  view.dispatch({ changes: { from: first.from, to: last.to, insert }, selection: { anchor }, userEvent: "input.format", scrollIntoView: true });
}

/** The selection's inline marks taken off (bold, italic, highlight, strikethrough, code, underline, sup and sub tags). */
function clearMarks(view: EditorView): void {
  view.dispatch(view.state.changeByRange((r) => {
    const text = view.state.sliceDoc(r.from, r.to);
    const plain = text.replace(/(\*\*|__|==|~~|`)(.+?)\1/g, "$2").replace(/(\*|_)(.+?)\1/g, "$2").replace(/<\/?(?:u|sup|sub)>/g, "");
    return { changes: { from: r.from, to: r.to, insert: plain }, range: EditorSelection.range(r.from, r.from + plain.length) };
  }), { userEvent: "input.format" });
}

/** A footnote: `[^n]` at the caret (the next free number), its line `[^n]: ` at the end of the note, the caret there. */
function insertFootnote(view: EditorView): void {
  const doc = view.state.doc.toString();
  let n = 1;
  while (doc.includes(`[^${n}]`)) n++;
  const at = view.state.selection.main.head, end = view.state.doc.length;
  const tail = `${doc.endsWith("\n") ? "" : "\n"}\n[^${n}]: `;
  view.dispatch({ changes: [{ from: at, insert: `[^${n}]` }, { from: end, insert: tail }], selection: { anchor: end + `[^${n}]`.length + tail.length }, userEvent: "input.format", scrollIntoView: true });
}

/** A small table under the caret's line, the caret in its first cell. */
function insertTable(view: EditorView): void {
  const line = view.state.doc.lineAt(view.state.selection.main.head);
  const lead = line.text.trim() ? "\n\n" : "";
  const table = "| Column | Column |\n| --- | --- |\n|  |  |\n";
  view.dispatch({ changes: { from: line.to, insert: lead + table }, selection: { anchor: line.to + lead.length + 2, head: line.to + lead.length + 8 }, userEvent: "input.format", scrollIntoView: true });
}

/** The note editor the keyboard is in, if any (class `live-cm`: lib/editor/create.ts). */
export const focusedNote = (): EditorView | null => {
  const el = (document.activeElement as HTMLElement | null)?.closest<HTMLElement>(".cm-editor.live-cm");
  return el ? EditorView.findFromDOM(el) : null;
};

export function formatNote(view: EditorView, kind: MdFormat, arg?: string): void {
  if (kind === "highlight") toggleWrap(view, "==");
  else if (kind === "strike") toggleWrap(view, "~~");
  else if (kind === "underline") toggleWrap(view, "<u>", "</u>");
  else if (kind === "sup") toggleWrap(view, "<sup>", "</sup>");
  else if (kind === "sub") toggleWrap(view, "<sub>", "</sub>");
  else if (kind === "math") toggleWrap(view, "$");
  else if (kind === "comment") toggleWrap(view, "%%");
  else if (kind === "mathBlock") insertBlock(view, "$$\n", "\n$$");
  else if (kind === "codeBlock") insertBlock(view, "```\n", "\n```");
  else if (kind === "divider") insertBlock(view, "\n---\n", "");
  else if (kind === "embed") toggleWrap(view, "![[", "]]");
  else if (kind === "callout") toggleCallout(view, arg);
  else if (kind === "footnote") insertFootnote(view);
  else if (kind === "clear") clearMarks(view);
  else if (kind === "indent") indentMore(view);
  else if (kind === "outdent") indentLess(view);
  else if (kind === "undo") undo(view);
  else if (kind === "redo") redo(view);
  else if (kind === "date") view.dispatch(view.state.replaceSelection(localDay()), { userEvent: "input.format" });
  else if (kind === "taskDialog") void import("./task-dialog").then((m) => m.editTask(view));
  else if (kind === "insertTemplate") void import("./insert-template").then((m) => m.insertTemplate(view));
  else if (kind === "link") insertLink(view);
  else if (kind === "task") toggleTask(view);
  else if (kind === "cycle") cycleLine(view);
  else if (kind === "code") toggleCode(view);
  else if (kind === "table") insertTable(view);
  // a heading of one level (the format bar's heading menu: "0" is normal text); without one the key's cycle
  else if (kind === "heading" && arg && /^[0-6]$/.test(arg)) restart(view, () => (arg === "0" ? "" : `${"#".repeat(Number(arg))} `));
  else if (kind === "heading" || kind === "bullet" || kind === "number" || kind === "quote") restart(view, LINE[kind]);
  else toggleMark(view, kind);
}
noteFormat.run = (kind: MdFormat): void => { const view = focusedNote(); if (view) formatNote(view, kind); };
