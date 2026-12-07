// How a tool call and its answer are drawn in an agent's rendered conversation (chat.ts). A tool is known by the SHAPE
// of what it was asked, never by its name, so Claude Code's Bash and Codex's shell are both a command, an Edit and an
// apply_patch both a diff, and a tool added tomorrow still draws as something sensible:
// - a command (`command`: a line, or Codex's argv) · an edit (`old_string`/`new_string`, `edits[]`) · a patch
//   (`*** Begin Patch`) · a file written (`content` + a path) · a file read (a path alone) · a search (`pattern`,
//   `query`) · a web page (`url`) · a plan (`todos[]`, `plan[]`) · a sub-agent (`prompt` + `subagent_type`/`description`)
// - anything else: its input as a table.
// The kind also decides how a run of steps folds (reads and searches into one "Explored" line) and which steps count as
// the turn's changes (the files edited, with their lines added and taken out).

export type Input = Record<string, unknown>;
export type ToolKind = "command" | "edit" | "patch" | "write" | "read" | "search" | "web" | "plan" | "agent" | "ask" | "doc" | "other";

/** Terminal control bytes that leak into a transcript (a program's own status line, a `/compact` notice, a hook's
 *  output): CSI/OSC escape sequences and lone control chars. Never meaningful to show, so dropped before rendering. */
export function stripAnsi(s: string): string {
  /* eslint-disable no-control-regex */
  return s
    .replace(/\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)/g, "")      // OSC … (BEL or ST)
    .replace(/\x1b\[[0-?]*[ -/]*[@-~]/g, "")                 // CSI params intermediates final
    .replace(/\x1b[@-Z\\-_]/g, "")                           // other two-byte escapes
    .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, "");       // stray control chars
  /* eslint-enable no-control-regex */
}

export const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = "", text?: string): HTMLElementTagNameMap[K] => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};
export const str = (v: unknown): string => (typeof v === "string" ? v : v === undefined || v === null ? "" : JSON.stringify(v, null, 2));
const path = (i: Input) => str(i.file_path ?? i.notebook_path ?? i.path ?? i.file);
/** A path shown shorter in the timeline: the home folder as `~` (opening still uses the full path). */
const shortPath = (p: string) => p.replace(/^\/(?:home|Users)\/[^/]+\//, "~/");

/** A command as one line: Codex's argv (`["bash", "-lc", "…"]`) is the script it runs. */
export function commandLine(c: unknown): string {
  if (Array.isArray(c)) {
    const words = c.map(String);
    const shell = words.findIndex((w) => w === "-lc" || w === "-c");
    return shell >= 0 && words[shell + 1] !== undefined ? words.slice(shell + 1).join(" ") : words.join(" ");
  }
  return str(c);
}

const isPatch = (s: unknown) => typeof s === "string" && s.trimStart().startsWith("*** Begin Patch");

export function kindOf(name: string, i: Input | undefined): ToolKind {
  if (!i) return "other";
  if (i.command !== undefined || i.cmd !== undefined) {
    const line = commandLine(i.command ?? i.cmd);
    // a command that only looks (ls, cat, rg, grep, find, head…) folds with the reads
    return /^\s*(ls|cat|rg|grep|find|head|tail|wc|sed -n|nl|tree|fd|git (status|log|diff|show))\b/.test(line) ? "read" : "command";
  }
  if (isPatch(i.patch) || isPatch(i.input)) return "patch";
  if (i.old_string !== undefined || Array.isArray(i.edits)) return "edit";
  if (typeof i.content === "string" && path(i)) return "write";
  // questions put to the person, each with options (Claude's AskUserQuestion): drawn as cards, the answer marked
  if (Array.isArray(i.questions) && (i.questions as Input[]).some((q) => Array.isArray(q?.options))) return "ask";
  if (Array.isArray(i.todos) || Array.isArray(i.plan)) return "plan";
  // a plan written out for approval (Claude's ExitPlanMode): Markdown
  if (typeof i.plan === "string") return "doc";
  if (typeof i.prompt === "string" && (i.subagent_type !== undefined || /^(task|agent)$/i.test(name))) return "agent";
  if (typeof i.url === "string" || /web/i.test(name)) return "web";
  if (i.pattern !== undefined || (i.query !== undefined && !/web/i.test(name))) return "search";
  if (path(i)) return "read";
  return "other";
}

/** What a patch (`*** Begin Patch` … `*** End Patch`) does, file by file: its path, verb and the lines in and out. */
export function patchFiles(text: string): { path: string; verb: string; lines: string[] }[] {
  const out: { path: string; verb: string; lines: string[] }[] = [];
  for (const line of text.split("\n")) {
    const head = /^\*\*\* (Add|Update|Delete) File: (.+)$/.exec(line);
    if (head) { out.push({ verb: head[1], path: head[2].trim(), lines: [] }); continue; }
    const moved = /^\*\*\* Move to: (.+)$/.exec(line);
    if (moved && out.length) { out[out.length - 1].path += ` → ${moved[1].trim()}`; continue; }
    if (out.length && /^[+\- @]/.test(line) && !line.startsWith("***")) out[out.length - 1].lines.push(line);
  }
  return out;
}

/** The files a step changed, and how many lines went in and out: what the turn's summary adds up. */
export function changesOf(i: Input | undefined): { path: string; added: number; removed: number }[] {
  if (!i) return [];
  // an edit's lines in and out: those of the new text not in the old and the other way round (an unchanged line the
  // edit quotes for context counts neither way)
  const diff = (was: string, now: string) => {
    const left = new Map<string, number>();
    for (const l of was ? was.split("\n") : []) left.set(l, (left.get(l) ?? 0) + 1);
    let added = 0;
    for (const l of now ? now.split("\n") : []) {
      const n = left.get(l) ?? 0;
      if (n > 0) left.set(l, n - 1); else added++;
    }
    let removed = 0;
    for (const n of left.values()) removed += n;
    return { added, removed };
  };
  const patch = isPatch(i.patch) ? str(i.patch) : isPatch(i.input) ? str(i.input) : "";
  if (patch) return patchFiles(patch).map((f) => ({ path: f.path, added: f.lines.filter((l) => l.startsWith("+")).length, removed: f.lines.filter((l) => l.startsWith("-")).length }));
  if (Array.isArray(i.edits)) {
    const each = (i.edits as Input[]).map((e) => diff(str(e.old_string), str(e.new_string)));
    return [{ path: path(i), added: each.reduce((n, d) => n + d.added, 0), removed: each.reduce((n, d) => n + d.removed, 0) }];
  }
  if (i.old_string !== undefined) return [{ path: path(i), ...diff(str(i.old_string), str(i.new_string)) }];
  // a written file's line count: its trailing newline does not add an empty last line (a file "a\nb\n" is two lines)
  if (typeof i.content === "string" && path(i)) return [{ path: path(i), added: diff("", i.content.replace(/\n$/, "")).added, removed: 0 }];
  return [];
}

/** A labelled line: `file  notes/x.md`. */
function field(label: string, value: string, mono = true): HTMLElement {
  const row = el("div", "ac-field");
  row.append(el("span", "ac-key", label), el(mono ? "code" : "span", "ac-val", value));
  return row;
}

/** A block of text (a command, a file's text, an answer), its first `max` lines until unfolded. */
export function codeBlock(text: string, cls = "", max = 30): HTMLElement {
  const box = el("div", `ac-io ${cls}`);
  const lines = text.replace(/\n$/, "").split("\n");
  const pre = el("pre", "", lines.slice(0, max).join("\n"));
  box.append(pre);
  if (lines.length > max) {
    box.classList.add("folded");
    const more = el("button", "ac-more", `Show all ${lines.length} lines`);
    more.addEventListener("click", () => { pre.textContent = lines.join("\n"); box.classList.remove("folded"); more.remove(); });
    box.append(more);
  }
  return box;
}

/** old → new as the lines taken out (red) and put in (green), two shared lines of context at each end. */
function diff(oldText: string, newText: string): HTMLElement {
  const a = oldText.split("\n"), b = newText.split("\n");
  let head = 0;
  while (head < a.length && head < b.length && a[head] === b[head]) head++;
  let tail = 0;
  while (tail < a.length - head && tail < b.length - head && a[a.length - 1 - tail] === b[b.length - 1 - tail]) tail++;
  const lines: [string, string][] = [
    ...a.slice(Math.max(0, head - 2), head).map((t): [string, string] => ["ctx", ` ${t}`]),
    ...a.slice(head, a.length - tail).map((t): [string, string] => ["del", `-${t}`]),
    ...b.slice(head, b.length - tail).map((t): [string, string] => ["add", `+${t}`]),
    ...a.slice(a.length - tail, Math.min(a.length, a.length - tail + 2)).map((t): [string, string] => ["ctx", ` ${t}`]),
  ];
  return diffLines(lines);
}

/** Diff lines (`+`, `-`, context, `@@`) drawn coloured, folded past 40. */
function diffLines(lines: [string, string][]): HTMLElement {
  const box = el("div", "ac-io ac-diff");
  const pre = el("pre");
  const draw = (all: boolean) => {
    pre.replaceChildren();
    for (const [cls, t] of all ? lines : lines.slice(0, 40)) pre.append(el("span", cls, `${t}\n`));
  };
  draw(false);
  box.append(pre);
  if (lines.length > 40) {
    const more = el("button", "ac-more", `Show all ${lines.length} lines`);
    more.addEventListener("click", () => { draw(true); more.remove(); });
    box.append(more);
  }
  return box;
}

/** A command as shown on its step's line: without a leading `cd <dir> &&` (or `;`), which agents put before most
 *  commands and which would fill the line with the same folder each time. */
export const shownCommand = (line: string): string => line.replace(/^\s*cd\s+("[^"]*"|'[^']*'|\S+)\s*(&&|;)\s*/, "");

/** The one line a step is shown by in the timeline: a verb and its object. `term`: as the agent's own terminal names
 *  it — the tool and what it was given, `Bash(git status)`, `Read(src/a.ts)` — the "terminal" look (chat.ts). */
export function headline(name: string, kind: ToolKind, i: Input | undefined, what: string, term = false): { verb: string; object: string } {
  const p = i ? shortPath(path(i)) : "";
  const cmd = shownCommand(commandLine(i?.command ?? i?.cmd));
  if (term) return { verb: termName(name, kind), object: kind === "plan" ? "" : kind === "command" || (kind === "read" && i?.command !== undefined) ? cmd || what : headline(name, kind, i, what).object };
  switch (kind) {
    // the agent's own few words on a command (Claude's Bash `description`) say more than the command; it is in the body
    case "command": return { verb: "Ran", object: str(i?.description) || cmd || what };
    case "read": return i?.command !== undefined ? { verb: "Looked", object: str(i.description) || cmd } : { verb: "Read", object: p || what };
    case "edit": return { verb: "Edited", object: p || what };
    case "write": return { verb: "Wrote", object: p || what };
    case "patch": {
      const files = patchFiles(str(i?.patch ?? i?.input));
      return { verb: "Changed", object: files.map((f) => shortPath(f.path)).join(", ") || what };
    }
    case "search": return { verb: "Searched", object: str(i?.pattern ?? i?.query) || what };
    case "web": return { verb: i?.url ? "Fetched" : "Searched the web", object: str(i?.url ?? i?.query) || what };
    case "plan": return { verb: "Planned", object: `${((i?.todos ?? i?.plan) as unknown[]).length} steps` };
    case "agent": return { verb: "Asked a sub-agent", object: str(i?.description) || what };
    case "ask": {
      const qs = (i?.questions as Input[]) ?? [];
      return { verb: "Asked you", object: qs.map((q) => str(q.header) || str(q.question)).join(" · ") || what };
    }
    case "doc": return { verb: "Proposed a plan", object: (str(i?.plan).split("\n").find((l) => l.trim()) ?? "").replace(/^#+\s*/, "") || what };
    default: return { verb: name.replace(/^mcp__([^_]+)__/, "$1 · "), object: what };
  }
}

/** A tool's name as a terminal agent shows it: Claude Code's own (`Edit` shows as `Update`, `TodoWrite` as
 *  `Update Todos`), an MCP tool as `server - tool`, another agent's lower-case names capitalised (Codex's `shell`). */
export function termName(name: string, kind: ToolKind): string {
  const mcp = /^mcp__(.+?)__(.+)$/.exec(name);
  if (mcp) return `${mcp[1]} - ${mcp[2]}`;
  if (kind === "plan") return "Update Todos";
  if (/^(Edit|MultiEdit)$/.test(name)) return "Update";
  if (kind === "command" && /^(shell|exec_command|local_shell|bash)$/i.test(name)) return "Bash";
  return name ? name[0].toUpperCase() + name.slice(1) : "Tool";
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
/** The few lines a terminal agent shows under a finished step (its `⎿`): what the step came to, the rest a click away.
 *  Empty: nothing worth a line (a plan is drawn as its list). */
export function peek(kind: ToolKind, i: Input | undefined, text: string, error: boolean): { lines: string[]; more: number } {
  const all = stripAnsi(text).replace(/\n+$/, "").split("\n");
  const first = (n: number) => {
    const shown = all.filter((l, k) => l.trim() || k > 0).slice(0, n);
    return { lines: shown.length && shown.some((l) => l.trim()) ? shown : ["(No content)"], more: Math.max(0, all.length - shown.length) };
  };
  if (error) return first(3);
  switch (kind) {
    case "read": return i?.command !== undefined ? first(3) : { lines: [`Read ${plural(all.length, "line")}`], more: 0 };
    case "search": {
      const n = all.filter((l) => l.trim()).length;
      return { lines: [n ? `Found ${plural(n, "result")}` : "Nothing found"], more: 0 };
    }
    case "edit": case "patch": case "write": {
      const c = changesOf(i);
      if (!c.length) return first(1);
      return { lines: c.map((f) => kind === "write" && !f.removed ? `Wrote ${plural(f.added, "line")} to ${shortPath(f.path)}` : `Updated ${shortPath(f.path)} with ${plural(f.added, "addition")} and ${plural(f.removed, "removal")}`), more: 0 };
    }
    case "plan": case "ask": return { lines: [], more: 0 };
    case "agent": case "doc": return first(1);
    default: return first(3);
  }
}

/** What the call asked, drawn in its shape; null when its headline already says all of it. */
export function toolBody(kind: ToolKind, i: Input | undefined): HTMLElement | null {
  if (!i || typeof i !== "object") return null;
  const box = el("div", "ac-input");
  switch (kind) {
    case "command": {
      const line = commandLine(i.command ?? i.cmd);
      if (!line.includes("\n") && line.length < 90 && !i.description) return null; // the headline is the command
      box.append(codeBlock(`$ ${line}`, "ac-cmd", 14));
      if (i.description) box.prepend(el("div", "ac-note", str(i.description)));
      return box;
    }
    case "read": return null;
    case "edit":
      if (Array.isArray(i.edits)) for (const e of i.edits as Input[]) box.append(diff(str(e.old_string), str(e.new_string)));
      else box.append(diff(str(i.old_string), str(i.new_string)));
      if (i.replace_all) box.append(field("", "every occurrence", false));
      return box;
    case "write": box.append(codeBlock(str(i.content), "", 16)); return box;
    case "patch":
      for (const f of patchFiles(str(i.patch ?? i.input))) {
        box.append(el("div", "ac-file", `${f.verb === "Update" ? "" : `${f.verb} `}${f.path}`));
        box.append(diffLines(f.lines.map((l): [string, string] => [l.startsWith("+") ? "add" : l.startsWith("-") ? "del" : l.startsWith("@@") ? "hunk" : "ctx", l])));
      }
      return box;
    case "search":
      if (i.path) box.append(field("in", str(i.path)));
      if (i.glob || i.type) box.append(field("files", str(i.glob ?? i.type)));
      return box.childElementCount ? box : null;
    case "web": if (i.prompt) box.append(field("asks", str(i.prompt), false)); return box.childElementCount ? box : null;
    case "plan": box.append(planList(i)); return box;
    case "agent": box.append(codeBlock(str(i.prompt), "ac-prompt", 10)); return box;
    case "ask": case "doc": return null; // drawn by the view, with its Markdown (chat.ts)
    default: {
      const keys = Object.keys(i);
      if (!keys.length) return null;
      for (const k of keys) {
        const v = i[k], s = str(v);
        if (s.includes("\n") || s.length > 120 || (typeof v === "object" && v !== null)) box.append(el("div", "ac-key ac-key-block", k), codeBlock(s, "", 16));
        else box.append(field(k, s, typeof v !== "string"));
      }
      return box;
    }
  }
}

/** A plan (Claude's `todos`, Codex's `plan`) as a checklist: done ticked, the current one half. */
export function planList(i: Input): HTMLElement {
  const ul = el("ul", "ac-plan");
  for (const t of ((i.todos ?? i.plan) as Input[] | undefined) ?? []) {
    const status = str(t.status);
    const li = el("li", status.replace(/[^a-z_]/g, ""));
    li.append(el("span", "ac-box", status === "completed" ? "✓" : status === "in_progress" ? "◐" : ""), el("span", "", str(t.content ?? t.step)));
    ul.append(li);
  }
  return ul;
}

/** A tool's answer: JSON indented, long text folded. */
export function toolResult(text: string, error: boolean): HTMLElement {
  let shown = text || "(nothing)";
  const t = shown.trim();
  if ((t.startsWith("{") && t.endsWith("}")) || (t.startsWith("[") && t.endsWith("]"))) {
    try { shown = JSON.stringify(JSON.parse(t), null, 2); } catch { /* not JSON after all */ }
  }
  return codeBlock(shown, error ? "ac-out failed" : "ac-out", 18);
}

/** A line the person typed, without what an agent wraps around it: Claude Code's reminders and slash-command tags,
 *  Codex's environment and instructions blocks; a slash command as `/name args`, a shell `!` line as a command. */
/** A message the harness itself injected in the user's place — a background task or monitor reporting back. */
export type HarnessEvent = { summary: string; status: string; detail: string };

/** The harness's own notices inside a "user" message (`<task-notification>…`): they were never typed by the person,
 *  so they render as a quiet event line in the conversation flow, not as the person's bubble. */
export function harnessEvents(text: string): HarnessEvent[] {
  const field = (body: string, name: string) => stripAnsi(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`).exec(body)?.[1] ?? "").trim();
  return [...text.matchAll(/<task-notification>([\s\S]*?)<\/task-notification>/g)].map((m) => ({
    summary: field(m[1], "summary") || "A background task reported back",
    status: field(m[1], "status"),
    detail: [field(m[1], "event"), field(m[1], "result")].filter(Boolean).join("\n\n"),
  }));
}

export function cleanUser(text: string): string {
  const tag = (name: string) => new RegExp(`<${name}>([\\s\\S]*?)</${name}>`, "g");
  let t = text
    .replace(tag("task-notification"), "")
    .replace(tag("system-reminder"), "")
    .replace(tag("local-command-caveat"), "")
    .replace(tag("environment_context"), "")
    .replace(tag("user_instructions"), "")
    .replace(/<command-message>[\s\S]*?<\/command-message>/g, "");
  const name = /<command-name>([\s\S]*?)<\/command-name>/.exec(t)?.[1]?.trim();
  const args = /<command-args>([\s\S]*?)<\/command-args>/.exec(t)?.[1]?.trim();
  t = t.replace(/<command-name>[\s\S]*?<\/command-name>/g, "").replace(/<command-args>[\s\S]*?<\/command-args>/g, "");
  // a captured stdout/stderr block is terminal output: its control bytes (a `/compact` notice, a hook's status line,
  // a program's own frame) are dropped, and a block left with nothing to show is omitted rather than fenced empty
  // fenced as `output`: drawn as the program's answer under the command (md.ts), not as a code block
  const fence = (_m: string, out: string) => { const o = stripAnsi(out).trim(); return o ? "\n```output\n" + o + "\n```\n" : ""; };
  t = t.replace(tag("local-command-stdout"), fence).replace(tag("bash-stdout"), fence).replace(tag("bash-stderr"), fence);
  t = t.replace(tag("bash-input"), (_m, cmd: string) => "\n```\n$ " + cmd.trim() + "\n```\n");
  if (name) t = `\`${name}${args ? ` ${args}` : ""}\`\n\n${t}`;
  return t.replace(/\n{3,}/g, "\n\n").trim();
}

/** A numbered menu the program shows in its terminal — Claude Code's questions (a form's tabs, each option with its
 *  description) and its permission prompts: the question above the options, each option with what is written under
 *  it, the form's tabs. Only with the menu's own footer ("Enter to select", "Esc to cancel") or a "Yes" option, so a
 *  numbered list in the agent's answer is not taken for one. */
export type ScreenMenu = { tabs: string; question: string; options: { n: string; label: string; hint: string; on: boolean }[] };
export function screenMenu(lines: string[]): ScreenMenu | null {
  const clean = lines.map((l) => stripAnsi(l).replace(/[│┃╭╮╰╯]/g, " ").replace(/\s+$/, ""));
  const footer = clean.findIndex((l) => /enter to (select|confirm)|esc to cancel|to navigate/i.test(l));
  const rule = (t: string) => /^[─━—-]{3,}$/.test(t);
  const options: { n: string; label: string; hint: string; on: boolean }[] = [];
  let first = -1;
  for (let i = 0; i < clean.length && (footer < 0 || i < footer); i++) {
    const m = /^\s*([❯›>]\s*)?(\d{1,2})\.\s+(.+)$/.exec(clean[i]);
    const t = clean[i].trim();
    if (m) {
      if (first < 0) first = i;
      options.push({ n: m[2], label: m[3].trim(), hint: "", on: !!m[1] });
    } else if (options.length && t && !rule(t)) {
      const o = options[options.length - 1];
      o.hint = o.hint ? `${o.hint} ${t}` : t;
    }
  }
  if (options.length < 2 || (footer < 0 && !options.some((o) => /^yes\b/i.test(o.label)))) return null;
  const q: string[] = [];
  let tabs = "";
  for (let i = first - 1; i >= 0; i--) {
    const t = clean[i].trim();
    if (!t) {
      if (!q.length) continue;
      // the question ends at a blank line; a form's tabs may sit just above it
      const above = clean.slice(0, i).reverse().find((l) => l.trim())?.trim() ?? "";
      if (/←.*→/.test(above)) tabs = above.replace(/^←\s*|\s*→$/g, "");
      break;
    }
    if (rule(t)) break;
    if (/←.*→/.test(t)) { tabs = t.replace(/^←\s*|\s*→$/g, ""); break; }
    q.unshift(t);
  }
  return { tabs, question: q.join(" "), options };
}

/** The messages a program holds for its running turn, off its screen — Claude Code's queue: each message starts with
 *  "❯", its lines wrapped below it, and the block ends with its hint "<keys> to send now". It is in no file until the
 *  turn takes it in, so the screen is the only place it shows. `sendNow`: the hint's keys as bytes (only the Ctrl
 *  chords it names, "ctrl+x ctrl+s"), to send it into the turn at once. */
export type ScreenQueue = { texts: string[]; sendNow: string };
export function screenQueue(lines: string[]): ScreenQueue | null {
  const clean = lines.map((l) => stripAnsi(l).replace(/[│┃]/g, " ").replace(/\s+$/, ""));
  const hint = clean.findLastIndex((l) => /\bto send now\s*$/i.test(l));
  if (hint < 0) return null;
  const texts: string[] = [];
  let cur: string[] = [];
  for (let i = hint - 1; i >= 0; i--) {
    const t = clean[i].trim();
    if (!t || /^[─━╭╰]/.test(t) || /esc to (interrupt|cancel)/i.test(t)) break; // the box, a gap, the status line
    const m = /^[❯›>]\s?(.*)$/.exec(t);
    cur.unshift(m ? m[1] : t);
    if (m) { texts.unshift(cur.join(" ").trim()); cur = []; }
  }
  if (!texts.length) return null; // no "❯" above the hint: not a queue
  const keys = (/((?:ctrl\+[a-z]\s*)+)to send now/i.exec(clean[hint])?.[1] ?? "").trim();
  const sendNow = keys ? keys.split(/\s+/).map((k) => String.fromCharCode(k.toLowerCase().charCodeAt(5) - 96)).join("") : "";
  return { texts, sendNow };
}

/** The answers in a question step's result, by question. Claude's AskUserQuestion: `The user answered: "<q>"="<a>",
 *  "<q2>"="<a2>". …` (the questions are known, so each answer runs to the next question's start: an answer may itself
 *  hold quotes). omp's ask: `User selected: <a>` or `User provided custom input: <text>` for one question, and
 *  `User answers:` then a JSON object `{ "<id>": "<value>" }` (an array when several), keyed by the questions' `ids`. */
export function askAnswers(text: string, questions: string[], ids: string[] = []): Map<string, string> {
  const out = new Map<string, string>();
  const one = /^User (?:selected|provided custom input): ([\s\S]*)$/.exec(text.trim());
  if (one && questions.length) { out.set(questions[0], one[1].trim()); return out; }
  if (text.startsWith("User answers:")) {
    // omp's form answer: a JSON object keyed by each field's `name` (the question's id), the value picked (an array
    // when several). The value is matched to an option by its `value` (markAnswers), since it is not the shown label.
    const body = text.slice(text.indexOf("\n") + 1).trim();
    try {
      const obj = JSON.parse(body) as Record<string, unknown>;
      for (const [id, v] of Object.entries(obj)) {
        const i = ids.indexOf(id);
        if (i >= 0) out.set(questions[i], Array.isArray(v) ? v.map(String).join(", ") : String(v));
      }
      if (out.size) return out;
    } catch { /* an older line form: fall through */ }
    for (const line of text.split("\n").slice(1)) {
      const m = /^([^:]+):\s*(.*)$/.exec(line);
      const i = m ? ids.indexOf(m[1].trim()) : -1;
      if (m && i >= 0) out.set(questions[i], m[2].replace(/^\[(.*)\]$/, "$1").trim());
    }
    return out;
  }
  const starts = questions.map((q) => ({ q, at: text.indexOf(`"${q}"="`) })).filter((x) => x.at >= 0).sort((a, b) => a.at - b.at);
  starts.forEach(({ q, at }, k) => {
    const from = at + q.length + 4;
    let end = k + 1 < starts.length ? text.lastIndexOf('", ', starts[k + 1].at) : -1;
    if (end < from) { const r = text.indexOf('". ', from); end = r >= 0 ? r : text.lastIndexOf('"'); }
    if (end >= from) out.set(q, text.slice(from, end));
  });
  return out;
}
