// A note's blocks as a person sees them (Notion's and the fork's "movable blocks"), read from its lines: a paragraph,
// a heading, a list item with the lines under it, a fenced code block, a `$$` math block, a table, a quote or callout,
// a divider. The frontmatter is no block (it stays first). Pure: lines in, 1-based line spans out, so the handles,
// the drag and the keys (block-handles.ts) share one reader, and the same moves can be checked without an editor.
import { fences } from "../fence-walk";

/** A block's first and last line (1-based, inclusive). */
export interface Span { from: number; to: number }

const blank = (l: string) => !l.trim();
const indentOf = (l: string) => l.length - l.trimStart().length;
const LIST = /^\s*(?:[-*+]|\d+[.)])\s/;
const HEADING = /^#{1,6}(?:\s|$)/;
const RULE = /^ {0,3}(?:(?:-\s*){3,}|(?:\*\s*){3,}|(?:_\s*){3,})$/;
const MATH = /^\s*\$\$/;
const FENCE = /^ {0,3}(?:`{3,}|~{3,})/;
/** A line that starts a block of its own kind (it ends a paragraph above it). */
const starts = (l: string) => HEADING.test(l) || LIST.test(l) || l.trimStart().startsWith(">") || l.trimStart().startsWith("|") || MATH.test(l) || FENCE.test(l) || RULE.test(l);

/** The frontmatter's last line (`---` closing it), or 0 when the note has none. */
export function frontmatterEnd(lines: string[]): number {
  if (lines[0]?.trimEnd() !== "---") return 0;
  for (let i = 1; i < lines.length; i++) if (/^(---|\.\.\.)\s*$/.test(lines[i])) return i + 1;
  return 0;
}

/** Every block of the note, in order (blank lines between them belong to none). */
export function blockSpans(lines: string[]): Span[] {
  const out: Span[] = [];
  let i = frontmatterEnd(lines); // 0-based index of the next line to read
  while (i < lines.length) {
    const l = lines[i];
    if (blank(l)) { i++; continue; }
    let j = i; // the block's last line (0-based)
    const fence = fences();
    if (fence.code(l)) {
      // a fenced code block, to its closing fence (or the note's end), read as CommonMark reads it (fence-walk.ts)
      while (fence.inside() && j + 1 < lines.length) fence.code(lines[++j]);
    } else if (MATH.test(l)) {
      // `$$` alone opens a block closed by the next `$$`; `$$ x $$` on one line is the whole block
      const one = l.trim().length > 2 && l.trim().endsWith("$$");
      if (!one) while (j + 1 < lines.length && !lines[++j].trimEnd().endsWith("$$"));
    } else if (HEADING.test(l) || RULE.test(l)) {
      // one line
    } else if (LIST.test(l)) {
      // the item and what is under it: lines indented more than its marker, blank lines between them included
      const own = indentOf(l);
      let k = i + 1;
      while (k < lines.length) {
        if (blank(lines[k])) { k++; continue; }
        if (indentOf(lines[k]) > own) { j = k; k++; continue; }
        break;
      }
    } else if (l.trimStart().startsWith(">") || l.trimStart().startsWith("|")) {
      const mark = l.trimStart()[0];
      while (j + 1 < lines.length && lines[j + 1].trimStart().startsWith(mark)) j++;
    } else {
      while (j + 1 < lines.length && !blank(lines[j + 1]) && !starts(lines[j + 1])) j++;
    }
    out.push({ from: i + 1, to: j + 1 });
    i = j + 1;
  }
  return out;
}

/** The block holding line `line` (1-based), or the next one below when it is a blank line; null past the last. */
export function blockAt(lines: string[], line: number): Span | null {
  return blockSpans(lines).find((s) => s.to >= line) ?? null;
}

/** The text after moving block `b` one block up (`dir` -1) or down (+1): it trades places with its neighbour. Only the
 *  three boundaries the move touches change, each given the gap its two blocks want (see [`gap`]); the rest of the
 *  note keeps its lines. null when there is no neighbour that way. Lines are 1-based. */
export function moveBlock(lines: string[], b: Span, dir: -1 | 1): { lines: string[]; moved: Span } | null {
  const spans = blockSpans(lines);
  const at = spans.findIndex((s) => s.from === b.from && s.to === b.to);
  if (at < 0 || !spans[at + dir]) return null;
  const i = dir < 0 ? at - 1 : at; // the first of the pair
  const [first, second, prev, next] = [spans[i], spans[i + 1], spans[i - 1], spans[i + 2]];
  const body = (s: Span) => lines.slice(s.from - 1, s.to);
  const A = body(first), B = body(second);
  // before the pair: the note up to the block before it and the gap after that block (or, for the first block, all
  // that is above it: the frontmatter and its blank lines, as they are)
  const head = prev ? [...lines.slice(0, prev.to), ...gap(body(prev), B)] : lines.slice(0, first.from - 1);
  const tail = next ? [...gap(A, body(next)), ...lines.slice(next.from - 1)] : lines.slice(second.to);
  const mid = gap(B, A);
  const out = [...head, ...B, ...mid, ...A, ...tail];
  const fromB = head.length + 1, fromA = fromB + B.length + mid.length;
  return { lines: out, moved: dir < 0 ? { from: fromB, to: fromB + B.length - 1 } : { from: fromA, to: fromA + A.length - 1 } };
}

/** The blank lines between two blocks set side by side by a move: none between two items of a list (they stay one
 *  list), one otherwise (a paragraph put right under a list item would run on into it, one over `---` would become a
 *  heading). */
function gap(above: string[], below: string[]): string[] {
  return LIST.test(above[0]) && LIST.test(below[0]) ? [] : [""];
}

/** The text after moving block `b` so it is the `to`-th block (0-based, among the blocks as they are now: `to` = the
 *  number of blocks puts it last). Done as moves one block at a time, so the blank lines keep their places as with the
 *  keys. null when it stays where it is. */
export function moveBlockTo(lines: string[], b: Span, to: number): { lines: string[]; moved: Span } | null {
  const spans = blockSpans(lines);
  const at = spans.findIndex((s) => s.from === b.from && s.to === b.to);
  if (at < 0) return null;
  const steps = to > at ? to - 1 - at : to - at; // dropped below itself: it passes the blocks between
  if (!steps) return null;
  let cur: { lines: string[]; moved: Span } = { lines, moved: b };
  for (let n = 0; n < Math.abs(steps); n++) {
    const next = moveBlock(cur.lines, cur.moved, steps < 0 ? -1 : 1);
    if (!next) break;
    cur = next;
  }
  return cur.lines === lines ? null : cur;
}
