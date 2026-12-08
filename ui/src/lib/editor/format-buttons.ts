// The format bar's buttons (components/FormatBar.svelte), in the spirit of Obsidian's Editing Toolbar plugin but not all
// of it (as there, the heading button opens a menu of the levels, and superscript / subscript are among the extras): a default set of the most used — marks, headings, lists, tasks, callouts (and a Note and a Question callout of
// their own), links, a table, math, undo — and the rest to switch on in Settings → Writing → Format bar buttons
// (`[editor] format_bar_buttons`: the ids shown, in order; empty means the default set). Every button runs the same
// function as its key or `/` entry (md-format.ts `formatNote`): one formatter.
import type { MdFormat } from "../registry";
import type { IconName } from "../panes";
import { settings, change } from "../settings.svelte";

export interface FormatButton {
  id: string;
  kind: MdFormat;
  /** what `formatNote` is also given: a callout's type */
  arg?: string;
  icon: IconName;
  title: string;
  /** the command whose key the tooltip names */
  command?: string;
  /** buttons of one group sit together; a line between groups */
  group: "marks" | "lines" | "tasks" | "blocks" | "insert" | "edit";
  /** in the default set */
  on?: boolean;
}

export const FORMAT_BUTTONS: FormatButton[] = [
  { id: "bold", kind: "bold", icon: "bold", title: "Bold", command: "note.bold", group: "marks", on: true },
  { id: "italic", kind: "italic", icon: "italic", title: "Italic", command: "note.italic", group: "marks", on: true },
  { id: "highlight", kind: "highlight", icon: "highlighter", title: "Highlight (==text==)", group: "marks", on: true },
  { id: "strike", kind: "strike", icon: "strike", title: "Strikethrough (~~text~~)", group: "marks", on: true },
  { id: "code", kind: "code", icon: "code", title: "Code", group: "marks", on: true },
  { id: "underline", kind: "underline", icon: "underline", title: "Underline (<u>text</u>)", group: "marks" },
  { id: "sup", kind: "sup", icon: "superscript", title: "Superscript (<sup>text</sup>)", group: "marks" },
  { id: "sub", kind: "sub", icon: "subscript", title: "Subscript (<sub>text</sub>)", group: "marks" },
  { id: "clear", kind: "clear", icon: "eraser", title: "Clear formatting", group: "marks" },
  { id: "heading", kind: "heading", icon: "heading", title: "Heading: a level, or normal text", group: "lines", on: true },
  { id: "bullet", kind: "bullet", icon: "list", title: "List", group: "lines", on: true },
  { id: "number", kind: "number", icon: "list-ordered", title: "Numbered list", group: "lines", on: true },
  { id: "quote", kind: "quote", icon: "quote", title: "Quote", group: "lines", on: true },
  { id: "cycle", kind: "cycle", icon: "repeat", title: "Cycle the line: text → list → to-do", command: "note.cycle", group: "lines" },
  { id: "indent", kind: "indent", icon: "indent", title: "Indent", group: "lines" },
  { id: "outdent", kind: "outdent", icon: "outdent", title: "Outdent", group: "lines" },
  { id: "task", kind: "task", icon: "list-todo", title: "To-do (again: done)", command: "note.task", group: "tasks", on: true },
  { id: "taskDialog", kind: "taskDialog", icon: "calendar", title: "Task: dates, priority, repeat…", command: "note.task-edit", group: "tasks", on: true },
  { id: "callout", kind: "callout", icon: "sticky", title: "Callout…", group: "blocks", on: true },
  { id: "callout-note", kind: "callout", arg: "note", icon: "notes", title: "Note callout", group: "blocks", on: true },
  { id: "callout-question", kind: "callout", arg: "question", icon: "help", title: "Question callout", group: "blocks", on: true },
  { id: "callout-warning", kind: "callout", arg: "warning", icon: "warning", title: "Warning callout", group: "blocks" },
  { id: "callout-tip", kind: "callout", arg: "tip", icon: "flag", title: "Tip callout", group: "blocks" },
  { id: "codeBlock", kind: "codeBlock", icon: "file-code", title: "Code block", group: "blocks" },
  { id: "mathBlock", kind: "mathBlock", icon: "sigma", title: "Math block ($$)", group: "blocks", on: true },
  { id: "math", kind: "math", icon: "brackets", title: "Inline math ($)", group: "blocks" },
  { id: "comment", kind: "comment", icon: "eye", title: "Comment, hidden when read (%%)", group: "blocks" },
  { id: "link", kind: "link", icon: "link", title: "Link", command: "note.link", group: "insert", on: true },
  { id: "embed", kind: "embed", icon: "image", title: "Embed (![[ ]])", group: "insert" },
  { id: "table", kind: "table", icon: "table", title: "Insert a table", group: "insert", on: true },
  { id: "footnote", kind: "footnote", icon: "hash", title: "Footnote", group: "insert" },
  { id: "divider", kind: "divider", icon: "minus", title: "Divider (---)", group: "insert" },
  { id: "date", kind: "date", icon: "clock", title: "Today's date", group: "insert" },
  { id: "template", kind: "insertTemplate", icon: "file-plus", title: "Insert a template", group: "insert" },
  { id: "undo", kind: "undo", icon: "undo", title: "Undo", group: "edit", on: true },
  { id: "redo", kind: "redo", icon: "redo", title: "Redo", group: "edit", on: true },
];

/** The callout types the Callout… button offers: Obsidian's, and the ones a maths note uses. */
export const CALLOUT_TYPES = ["note", "tip", "important", "warning", "question", "example", "quote", "abstract", "todo", "theorem", "lemma", "definition", "proof"];

const byId = new Map(FORMAT_BUTTONS.map((b) => [b.id, b]));
const DEFAULT = FORMAT_BUTTONS.filter((b) => b.on).map((b) => b.id);

/** The ids shown, in order: the vault's list (unknown ids left out), or the default set. */
export function shownIds(): string[] {
  const list = (settings.config?.editor.format_bar_buttons ?? []).filter((id) => byId.has(id));
  return list.length ? list : DEFAULT;
}
/** The buttons the bar shows, in order. */
export const shownButtons = (): FormatButton[] => shownIds().map((id) => byId.get(id)!);

/** Every button for Settings: the shown ones first, in their order, then the others. */
export function allInOrder(): FormatButton[] {
  const shown = shownIds();
  return [...shown.map((id) => byId.get(id)!), ...FORMAT_BUTTONS.filter((b) => !shown.includes(b.id))];
}

export function setShown(id: string, on: boolean): void {
  const ids = shownIds().filter((x) => x !== id);
  if (on) {
    // in its place in the full order: after the last shown button that comes before it
    const order = allInOrder().map((b) => b.id), at = order.indexOf(id);
    const after = ids.filter((x) => order.indexOf(x) < at).length;
    ids.splice(after, 0, id);
  }
  change("Format bar", (c) => { c.editor.format_bar_buttons = ids; });
}

export function moveButton(id: string, by: -1 | 1): void {
  const order = allInOrder().map((b) => b.id), shown = new Set(shownIds());
  const i = order.indexOf(id), j = i + by;
  if (i < 0 || j < 0 || j >= order.length) return;
  [order[i], order[j]] = [order[j], order[i]];
  change("Format bar", (c) => { c.editor.format_bar_buttons = order.filter((x) => shown.has(x)); });
}
