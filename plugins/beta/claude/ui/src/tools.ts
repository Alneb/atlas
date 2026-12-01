// How a Claude Code tool call and its answer are drawn inside a step of the rendered conversation (view.ts): each tool
// in its own shape — a command as a command, an edit as a red/green diff, a file written as its first lines, a to-do
// list as a checklist, a search as its pattern — and anything else as a table of its input. Answers that are JSON are
// shown indented; long ones folded to their first lines. And the person's lines cleaned of what Claude Code wraps
// around them (system reminders, slash-command tags), which used to show as raw XML in the bubbles.

type Input = Record<string, unknown>;
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = "", text?: string): HTMLElementTagNameMap[K] => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};
const str = (v: unknown) => (typeof v === "string" ? v : v === undefined || v === null ? "" : JSON.stringify(v, null, 2));

/** A labelled line: `file  notes/x.md`. */
function field(label: string, value: string, mono = true): HTMLElement {
  const row = el("div", "cc-field");
  row.append(el("span", "cc-key", label), el(mono ? "code" : "span", "cc-val", value));
  return row;
}

/** A block of code (a command, a file's text), its first `max` lines unless unfolded. */
export function codeBlock(text: string, cls = "", max = 30): HTMLElement {
  const box = el("div", `cc-io ${cls}`);
  const lines = text.replace(/\n$/, "").split("\n");
  const pre = el("pre", "", lines.slice(0, max).join("\n"));
  box.append(pre);
  if (lines.length > max) {
    const more = el("button", "cc-more", `Show all ${lines.length} lines`);
    more.addEventListener("click", () => { pre.textContent = lines.join("\n"); more.remove(); });
    box.append(more);
  }
  return box;
}

/** old → new as lines taken out (−, red) and put in (+, green), the lines both share at the ends left as context. */
function diff(oldText: string, newText: string): HTMLElement {
  const a = oldText.split("\n"), b = newText.split("\n");
  let head = 0;
  while (head < a.length && head < b.length && a[head] === b[head]) head++;
  let tail = 0;
  while (tail < a.length - head && tail < b.length - head && a[a.length - 1 - tail] === b[b.length - 1 - tail]) tail++;
  const pre = el("pre", "cc-diff");
  const line = (cls: string, mark: string, t: string) => { const s = el("span", cls, `${mark} ${t}\n`); pre.append(s); };
  for (const t of a.slice(Math.max(0, head - 2), head)) line("ctx", " ", t);
  for (const t of a.slice(head, a.length - tail)) line("del", "−", t);
  for (const t of b.slice(head, b.length - tail)) line("add", "+", t);
  for (const t of a.slice(a.length - tail, Math.min(a.length, a.length - tail + 2))) line("ctx", " ", t);
  const box = el("div", "cc-io");
  box.append(pre);
  return box;
}

/** What the call asked, drawn for its tool; null when its one line (the step's summary) already says all of it. */
export function toolInput(name: string, input: Input | undefined): HTMLElement | null {
  if (!input || typeof input !== "object") return null;
  const box = el("div", "cc-input");
  const file = str(input.file_path ?? input.notebook_path ?? input.path);
  switch (name) {
    case "Bash":
      box.append(codeBlock(`$ ${str(input.command)}`, "cc-cmd", 12));
      return box;
    case "Edit":
      box.append(field("file", file), diff(str(input.old_string), str(input.new_string)));
      if (input.replace_all) box.append(field("", "every occurrence", false));
      return box;
    case "MultiEdit":
      box.append(field("file", file));
      for (const e of (input.edits as Input[] | undefined) ?? []) box.append(diff(str(e.old_string), str(e.new_string)));
      return box;
    case "Write":
      box.append(field("file", file), codeBlock(str(input.content), "", 20));
      return box;
    case "Read": {
      const range = input.offset || input.limit ? ` · lines ${Number(input.offset ?? 1)}–${Number(input.offset ?? 1) + Number(input.limit ?? 0)}` : "";
      box.append(field("file", file + range));
      return box;
    }
    case "Grep": case "Glob":
      box.append(field("pattern", str(input.pattern)));
      if (input.path) box.append(field("in", str(input.path)));
      if (input.glob || input.type) box.append(field("files", str(input.glob ?? input.type)));
      return box;
    case "TodoWrite": {
      const ul = el("ul", "cc-todos");
      for (const t of (input.todos as Input[] | undefined) ?? []) {
        const li = el("li", `cc-todo ${str(t.status)}`);
        li.append(el("span", "cc-box", t.status === "completed" ? "☑" : t.status === "in_progress" ? "◐" : "☐"), el("span", "", str(t.content)));
        ul.append(li);
      }
      box.append(ul);
      return box;
    }
    case "WebFetch": case "WebSearch":
      if (input.url) box.append(field("address", str(input.url)));
      if (input.query) box.append(field("search", str(input.query), false));
      if (input.prompt) box.append(field("asks", str(input.prompt), false));
      return box;
    default: {
      // any other tool (MCP ones): its input as a table, a long or structured value as a block of its own
      const keys = Object.keys(input);
      if (!keys.length) return null;
      for (const k of keys) {
        const v = input[k], s = str(v);
        if (s.includes("\n") || s.length > 120 || (typeof v === "object" && v !== null)) {
          box.append(el("div", "cc-key cc-key-block", k), codeBlock(s, "", 16));
        } else box.append(field(k, s, typeof v !== "string"));
      }
      return box;
    }
  }
}

/** A tool's answer: JSON indented, Claude Code's `cat -n` numbering kept, long text folded. */
export function toolResult(text: string, error: boolean): HTMLElement {
  let shown = text || "(nothing)";
  const t = shown.trim();
  if ((t.startsWith("{") && t.endsWith("}")) || (t.startsWith("[") && t.endsWith("]"))) {
    try { shown = JSON.stringify(JSON.parse(t), null, 2); } catch { /* not JSON after all */ }
  }
  return codeBlock(shown, error ? "cc-out failed" : "cc-out", 24);
}

/** A line the person typed, without what Claude Code wraps around it: reminders gone, a slash command as `/name args`,
 *  its printed output as a block, the shell's `!` lines as a command and its output. */
export function cleanUser(text: string): string {
  const tag = (name: string) => new RegExp(`<${name}>([\\s\\S]*?)</${name}>`, "g");
  let t = text
    .replace(tag("system-reminder"), "")
    .replace(tag("local-command-caveat"), "")
    .replace(/<command-message>[\s\S]*?<\/command-message>/g, "");
  const name = /<command-name>([\s\S]*?)<\/command-name>/.exec(t)?.[1]?.trim();
  const args = /<command-args>([\s\S]*?)<\/command-args>/.exec(t)?.[1]?.trim();
  t = t.replace(/<command-name>[\s\S]*?<\/command-name>/g, "").replace(/<command-args>[\s\S]*?<\/command-args>/g, "");
  t = t.replace(tag("local-command-stdout"), (_m, out: string) => (out.trim() ? "\n```\n" + out.trim() + "\n```\n" : ""));
  t = t.replace(tag("bash-input"), (_m, cmd: string) => "\n```\n$ " + cmd.trim() + "\n```\n");
  t = t.replace(tag("bash-stdout"), (_m, out: string) => (out.trim() ? "\n```\n" + out.trim() + "\n```\n" : ""));
  t = t.replace(tag("bash-stderr"), (_m, out: string) => (out.trim() ? "\n```\n" + out.trim() + "\n```\n" : ""));
  if (name) t = `\`${name}${args ? ` ${args}` : ""}\`\n\n${t}`;
  return t.replace(/\n{3,}/g, "\n\n").trim();
}
