// An agent's conversation drawn as a chat: the view an agent plugin mounts as its terminal tab's face
// (`atlas.terminal.face`) or in a tab of its own. Agent-agnostic: the plugin hands a ChatSource (its helper reads its
// own transcript into types.ts's entries); everything here works by shape (tools.ts).
//
// What it draws, top to bottom:
// - the timeline: your messages as bubbles; the agent's text (Markdown, formulas drawn by the app, [[links]] and vault
//   paths followed); its steps as one line each on a rail of dots (grey done, red failed, pulsing running) that opens
//   on what was asked and answered — reads and searches in a row fold into one "Explored" line, edits show their diff;
//   thinking folded; at the end of a turn the files it changed, with lines in and out;
// - while the agent works: a bar with the program's own live status line (read off the terminal's screen, so it moves
//   before the transcript does), the time since you spoke, and Stop (the agent's interrupt key into the terminal); a
//   question the program asks in the terminal (a permission) is said there, with Yes / No when it is a numbered menu;
// - the plan the agent keeps (Claude's to-dos, Codex's plan), pinned above the prompt while unfinished;
// - the prompt (in a terminal face): Enter sends it into the program as one paste, Shift+Enter a new line, `/` its
//   commands; sent while the agent works, it waits as a chip and goes when the turn ends (or now, with ↑ on the chip).
// - what an agent reports of itself, when its plugin has it (a bridge running inside the agent, omp's): its working
//   state in place of the screen's, its controls in the header (model, thinking, Compact), what the conversation and
//   each turn cost; prompts sent through the agent rather than typed.
//
// Real time: the helper long-polls the transcript (answers as soon as it grows), and the live status comes from the
// screen every 300 ms while the face shows; nothing polls while it is hidden behind the terminal.
import type { PluginApi, TerminalLink } from "../plugin-api";
import type { Block, ChatSource, Control, Entry, Live, Piece, Usage } from "./types";
import { markdown } from "./md";
import { askAnswers, changesOf, cleanUser, el, harnessEvents, headline, kindOf, peek, planList, screenMenu, screenQueue, str, stripAnsi, toolBody, toolResult, type Input, type ToolKind } from "./tools";
import { STYLE } from "./style";
import { PromptUndo } from "./undo";

/** A long conversation opens on its last part (a day's session is tens of MB); the start is a click away. */
const TAIL_BYTES = 6 << 20;
/** How long the helper may hold a read open waiting for the file to grow. */
const WAIT_MS = 800;
/** Past this long without the file growing, a turn that looks unfinished is taken as over (the program stopped). */
const STALE_MS = 10 * 60_000;
/** How long a sent message may stay out of the transcript, the agent idle, before its echo offers to press Enter. */
const UNSEEN_MS = 8000;
/** How long the agent must stay idle before what waits is sent (sendQueued). */
const IDLE_HOLD_MS = 2000;

type Step = { row: HTMLElement; body: HTMLElement; kind: ToolKind; done: boolean; open: boolean; input?: Input };

/** Whether a piece of transcript text has nothing left once terminal control bytes are stripped: a `/compact` echo, a
 *  hook's status line or a program's own frame is all escapes and glyphs, so it renders to nothing and is skipped. */
const isNoise = (s: string): boolean => !stripAnsi(s).trim();

export function mountChat(host: HTMLElement, atlas: PluginApi, source: ChatSource, link?: TerminalLink): () => void {
  const md = markdown();
  const root = el("div", "ac");
  root.tabIndex = -1;
  // the look (the agent plugin's `look` setting): "terminal", as the agent's own terminal draws its conversation —
  // monospace, `>` before what you said, `⏺` before what it says and each tool it ran as `Tool(what)` with its `⎿`
  // result — but with Markdown, formulas and tables drawn; or "chat": bubbles and a rail of steps
  const term = String((atlas.plugin?.settings as Record<string, unknown> | undefined)?.look ?? "terminal") !== "chat";
  root.classList.toggle("term", term);
  const style = el("style");
  style.textContent = STYLE;

  // --- the frame -----------------------------------------------------------------------------------------------
  const title = el("b", "", source.name);
  const sub = el("small", "", "");
  // the permission mode, when not the default: a chip (a click moves Claude Code to its next mode, as Shift+Tab does)
  const mode = el("button", "ac-mode", "");
  mode.hidden = true;
  const meter = el("div", "ac-meter");
  meter.hidden = true;
  // the agent's controls (ChatSource.controls) and what the conversation cost so far (Piece.cost)
  const controls = el("div", "ac-controls");
  const spend = el("span", "ac-spend", "");
  spend.hidden = true;
  const head = el("header", "ac-head");
  const titles = el("div", "ac-title");
  titles.append(title, sub, mode);
  // left the title, right what the agent reports and its controls: the middle is the tab's Terminal · Rendered switch
  const right = el("div", "ac-right");
  right.append(controls, spend, meter);
  head.append(titles, right);
  const list = el("div", "ac-list");
  const scroller = el("div", "ac-scroll");
  const jump = el("button", "ac-jump", "↓ Latest");
  // what was just sent, drawn at once under the conversation until the transcript has it (sendingEcho)
  const sendingBox = el("div", "ac-sending-box");
  scroller.append(list, sendingBox);
  const status = el("div", "ac-status");
  status.hidden = true;
  const statusText = el("span", "ac-status-text", "");
  const statusTime = el("span", "ac-status-time", "");
  const stop = el("button", "ac-stop", "Stop");
  stop.title = "Stop the agent's turn (its Escape key, in the terminal)";
  status.append(el("i", "ac-spin"), statusText, statusTime, stop);
  const ask = el("div", "ac-ask");
  ask.hidden = true;
  const plan = el("div", "ac-plan-card");
  plan.hidden = true;
  const foot = el("footer", "ac-foot");
  foot.append(ask, plan, status);
  root.append(style, head, scroller, jump, foot);
  host.append(root);

  // --- text: Markdown, formulas, links ---------------------------------------------------------------------------
  const draw = typeof atlas.editor?.drawMath === "function" ? atlas.editor.drawMath : null;
  const links = atlas.links;
  /** A path an agent wrote (absolute, or relative to where it ran) as the vault file it names, if one does. */
  function vaultPath(p: string): string | null {
    if (!links || !p) return null;
    const parts = p.replace(/^\.\//, "").split("/").filter(Boolean);
    for (let i = 0; i < parts.length; i++) {
      const hit = links.resolve(parts.slice(i).join("/"));
      if (hit) return hit;
    }
    return null;
  }
  function openPath(p: string, beside = false): void { const v = vaultPath(p); if (v) atlas.open(v, undefined, beside ? { beside: true } : undefined); }
  function text(source: string, cls = "ac-text"): HTMLElement {
    const div = el("div", cls);
    div.innerHTML = md.render(stripAnsi(source));
    if (draw) for (const m of div.querySelectorAll<HTMLElement>(".ac-math")) {
      const tex = m.dataset.tex ?? "";
      m.textContent = "";
      try { draw(m, tex, m.classList.contains("ac-display")); } catch { m.textContent = tex; }
    }
    for (const a of div.querySelectorAll<HTMLAnchorElement>("a.internal-link")) {
      const target = a.dataset.href ?? "";
      if (links && !target.startsWith("#") && !links.resolve(target)) a.classList.add("is-unresolved");
      a.addEventListener("click", (e) => { e.preventDefault(); void links?.open(target); });
      a.addEventListener("auxclick", (e) => { if (e.button === 1) { e.preventDefault(); void links?.open(target, { beside: true }); } });
    }
    for (const a of div.querySelectorAll<HTMLAnchorElement>("a[href]:not(.internal-link)")) a.addEventListener("click", (e) => { e.preventDefault(); atlas.openLink(a.href); });
    // a vault file named in `code` (docs/x.md): opened as a link would be (middle click: beside)
    for (const c of div.querySelectorAll<HTMLElement>(":not(pre) > code")) {
      const t = (c.textContent ?? "").trim();
      if (!/^[\w.~/-][^\s`]*\.[A-Za-z0-9]{1,8}(:\d+)?$/.test(t) || /^https?:/.test(t)) continue;
      const p = vaultPath(t.replace(/:\d+$/, ""));
      if (!p) continue;
      c.classList.add("ac-path");
      c.title = `Open ${p}`;
      c.addEventListener("click", () => atlas.open(p));
      c.addEventListener("auxclick", (e) => { if (e.button === 1) { e.preventDefault(); atlas.open(p, undefined, { beside: true }); } });
    }
    for (const b of div.querySelectorAll<HTMLButtonElement>(".ac-copy")) b.addEventListener("click", () => {
      void navigator.clipboard?.writeText(b.closest(".ac-code")?.querySelector("code")?.textContent ?? "").then(() => { b.textContent = "Copied"; setTimeout(() => (b.textContent = "Copy"), 1200); });
    });
    return div;
  }
  const clock = (iso: string) => { const d = new Date(iso); return isNaN(d.getTime()) ? "" : d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); };

  // --- the timeline ----------------------------------------------------------------------------------------------
  // the turn being drawn: its element, the run of steps it is adding to, its steps by id, what it changed
  let turn: HTMLElement | null = null;
  let rail: HTMLElement | null = null; // the current run of steps (a rail of dots)
  let group: { row: HTMLElement; reads: number; searches: number; looks: number; inner: HTMLElement } | null = null;
  const steps = new Map<string, Step>();
  let pending: Step[] = []; // steps not answered yet, oldest first (an answer without an id takes the oldest)
  let changes = new Map<string, { added: number; removed: number }>();
  let lastUser = ""; // when the person last spoke (the working bar's clock)
  let lastPlan: Input | null = null;
  let lastRole = "";
  let lastBlock: Block["kind"] | "" = "";

  let changesBox: HTMLElement | null = null; // the turn's "N files changed" strip, once drawn
  // what the turn's requests cost (Entry.usage), drawn at its end as one quiet line
  let spent: (Required<Usage> & { requests: number }) | null = null;
  let spentBox: HTMLElement | null = null;
  const tokens = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}k` : String(n));
  const dollars = (n: number) => (n >= 1 ? `$${n.toFixed(2)}` : n >= 0.01 ? `$${n.toFixed(3)}` : `$${n.toFixed(4)}`);
  function drawSpent(): void {
    if (!turn || !spent || !spent.requests) return;
    const box = spentBox ?? el("div", "ac-turn-cost");
    spentBox = box;
    const seen = spent.input + spent.cached;
    const parts = [`${spent.requests} request${spent.requests === 1 ? "" : "s"}`, dollars(spent.cost)];
    if (seen > 0) parts.push(`${Math.round((spent.cached / seen) * 100)}% from cache`);
    if (spent.output) parts.push(`${tokens(spent.output)} written`);
    box.textContent = parts.join(" · ");
    box.title = `This turn: ${tokens(spent.input)} tokens read fresh, ${tokens(spent.cached)} from the cache, ${tokens(spent.output)} written; ${dollars(spent.cost)}`;
    turn.append(box);
  }
  /** The files the turn changed, with lines in and out, at the end of the turn: drawn when the turn ends (or the next
   *  begins), redrawn in place when a later read adds to it. */
  function drawChanges(): void {
    if (!turn || !changes.size) return;
    const box = changesBox ?? el("div", "ac-changes");
    changesBox = box;
    let added = 0, removed = 0;
    for (const c of changes.values()) { added += c.added; removed += c.removed; }
    box.replaceChildren(el("span", "ac-changes-sum", `${changes.size} file${changes.size === 1 ? "" : "s"} changed`), el("span", "add", `+${added}`), el("span", "del", `−${removed}`));
    for (const [p, c] of changes) {
      const chip = el("button", "ac-chip", p.split("/").pop() ?? p);
      chip.title = `${p}\n+${c.added} −${c.removed}${vaultPath(p) ? "\nClick: open it" : ""}`;
      chip.addEventListener("click", () => openPath(p));
      box.append(chip);
    }
    turn.append(box); // at the end, after what came since it was drawn
  }
  function closeTurn(): void {
    drawChanges();
    drawSpent();
    turn = null; rail = null; group = null; changes = new Map(); pending = []; changesBox = null; spent = null; spentBox = null;
  }
  function newTurn(): HTMLElement {
    closeTurn();
    turn = el("section", "ac-turn");
    list.append(turn);
    return turn;
  }
  const ensureTurn = () => turn ?? newTurn();
  function railOf(): HTMLElement {
    // the turn first: starting one closes the last, which forgets its rail
    if (!rail) { const t = ensureTurn(); rail = el("div", "ac-rail"); t.append(rail); }
    return rail;
  }

  function addStep(b: Extract<Block, { kind: "tool" }>): void {
    const kind = kindOf(b.name, b.input);
    const { verb, object } = headline(b.name, kind, b.input, b.what, term);
    const row = el("div", `ac-step ${kind}`);
    const line = el("button", "ac-step-line");
    line.append(el("i", "ac-dot"), el("b", "", verb));
    if (object) line.append(el("code", "ac-obj", object));
    if (b.note) line.append(el("span", "ac-note", b.note));
    line.title = `${b.name}${b.what && b.what !== object ? ` — ${b.what}` : ""}${b.note ? `\n${b.note}` : ""}`;
    const body = el("div", "ac-step-body");
    const input = kind === "ask" ? askCards(b.input) : kind === "doc" ? text(str(b.input?.plan)) : toolBody(kind, b.input);
    if (input) body.append(input);
    row.append(line, body);
    // open at once: what changed and what was asked; in the terminal look also the plan, which the terminal lists
    const step: Step = { row, body, kind, done: false, open: kind === "edit" || kind === "patch" || kind === "write" || kind === "ask" || kind === "doc" || (term && kind === "plan"), input: b.input };
    row.classList.toggle("open", step.open);
    line.addEventListener("click", () => { step.open = !step.open; row.classList.toggle("open", step.open); });
    row.classList.add("running");
    for (const c of changesOf(b.input)) {
      const was = changes.get(c.path) ?? { added: 0, removed: 0 };
      changes.set(c.path, { added: was.added + c.added, removed: was.removed + c.removed });
    }
    if (kind === "plan" && b.input) { lastPlan = b.input; drawPlan(); }
    // a read, a search or a look joins the run of them before it, drawn as one "Explored" line
    if (kind === "read" || kind === "search") {
      if (!group) {
        const into = railOf(); // before `group` is set: a new turn forgets the last turn's group
        const g = el("div", "ac-step ac-group");
        const gl = el("button", "ac-step-line");
        const inner = el("div", "ac-step-body ac-group-body");
        g.append(gl, inner);
        gl.addEventListener("click", () => g.classList.toggle("open"));
        group = { row: g, reads: 0, searches: 0, looks: 0, inner };
        into.append(g);
      }
      if (kind === "search") group.searches++; else if (b.input?.command !== undefined) group.looks++; else group.reads++;
      const n = (k: number, one: string, many: string) => k && `${k} ${k === 1 ? one : many}`;
      const gl = group.row.firstElementChild as HTMLElement;
      // the terminal look says it as Claude Code does ("Read 2 files, searched for 1 pattern, ran 1 command")
      if (term) {
        const said = [n(group.reads, "file", "files") && `read ${n(group.reads, "file", "files")}`, n(group.searches, "pattern", "patterns") && `searched for ${n(group.searches, "pattern", "patterns")}`, n(group.looks, "command", "commands") && `ran ${n(group.looks, "command", "commands")}`].filter(Boolean).join(", ");
        gl.replaceChildren(el("i", "ac-dot"), el("b", "", said[0].toUpperCase() + said.slice(1)));
      } else {
        const parts = [n(group.reads, "file", "files"), n(group.searches, "search", "searches"), n(group.looks, "command", "commands")].filter(Boolean);
        gl.replaceChildren(el("i", "ac-dot"), el("b", "", "Explored"), el("span", "ac-obj-plain", parts.join(", ")));
      }
      group.inner.append(row);
    } else {
      group = null;
      railOf().append(row);
    }
    if (b.id) steps.set(b.id, step);
    pending.push(step);
    if (kind === "ask" && link) askInTerminal(step);
  }
  /** A question step still waiting: the question and its options are drawn as cards (askCards), and the answer is given
   *  in the program's own dialog — Claude Code's numbered menu (shown in the foot by drawAsk, with its option buttons),
   *  omp's ask deck (its own TUI, an animated multi-card picker). The view does not type the answer into that dialog:
   *  it is the program's, tested and live, and it marks the person's pick here once the program reports it
   *  (markAnswers). A button takes the person to the terminal where that dialog is. The bar goes once answered. */
  function askInTerminal(step: Step): void {
    if (step.done || !link) return;
    const bar = el("div", "ac-q-bar");
    const go = el("button", "ac-btn", `Answer in ${source.name}`);
    go.title = `Answer in ${source.name}'s own dialog (the terminal)`;
    go.addEventListener("click", () => link!.show());
    bar.append(el("span", "ac-note", `Answer in ${source.name}'s dialog`), go);
    step.body.append(bar);
  }
  function answer(b: Extract<Block, { kind: "result" }>): void {
    const step = (b.for && steps.get(b.for)) || pending.find((s) => !s.done);
    if (!step) return;
    step.done = true;
    pending = pending.filter((s) => s !== step);
    step.row.classList.remove("running");
    step.row.classList.add("done");
    if (b.error) { step.row.classList.add("failed"); if (!term) { step.row.classList.add("open"); step.open = true; } }
    // the terminal look: what the step came to in a few lines under it (its `⎿`), the whole a click away
    if (term && !step.row.closest(".ac-group")) {
      const { lines, more } = peek(step.kind, step.input, b.text, b.error);
      if (lines.length) {
        const p = el("div", `ac-peek${b.error ? " failed" : ""}`, lines.join("\n"));
        if (more) p.append(el("span", "ac-peek-more", `\n… +${more} line${more === 1 ? "" : "s"}`));
        p.addEventListener("click", () => { step.open = !step.open; step.row.classList.toggle("open", step.open); });
        step.row.insertBefore(p, step.body);
      }
    }
    if (step.kind === "ask") step.body.querySelector(".ac-q-bar")?.remove(); // answered (or not) in the program: no more picking
    if (step.kind === "ask" && !b.error) markAnswers(step, b.text);
    else if (b.text && step.kind === "agent" && !b.error) step.body.append(text(b.text, "ac-text ac-report"));
    else if (b.text && step.kind === "doc" && !b.error) step.body.append(el("div", "ac-note", b.text.split("\n")[0]));
    // a change that went through says so in its diff (and the turn's changes): its "edited" answer is not drawn
    else if (b.text && step.kind !== "plan" && !(!b.error && (step.kind === "edit" || step.kind === "patch" || step.kind === "write"))) step.body.append(toolResult(b.text, b.error));
    // the group's dot follows its worst step
    const g = step.row.closest(".ac-group");
    if (g) { g.classList.toggle("failed", !!g.querySelector(".ac-step.failed")); g.classList.toggle("running", !!g.querySelector(".ac-step.running")); }
  }
  /** The questions put to the person, each a card: the question (Markdown: its [[links]] work), its options with what
   *  each means. The answer, once given, is marked by `markAnswers`. */
  function askCards(i: Input | undefined): HTMLElement {
    const box = el("div", "ac-asked");
    for (const q of ((i?.questions as Input[]) ?? [])) {
      const card = el("div", "ac-q");
      card.dataset.q = str(q.question);
      card.dataset.id = str(q.id);
      const multi = !!(q.multiSelect ?? q.multi); // Claude's name, omp's
      if (multi) card.dataset.multi = "1";
      if (q.header) card.append(el("span", "ac-q-head", str(q.header) + (multi ? " · several" : "")));
      card.append(text(str(q.question), "ac-text ac-q-text"));
      const opts = el("div", "ac-q-opts");
      for (const [k, o] of ((q.options as Input[]) ?? []).entries()) {
        const opt = el("div", "ac-q-opt");
        opt.dataset.label = str(o.label);
        if (o.value !== undefined && str(o.value) !== str(o.label)) opt.dataset.value = str(o.value);
        opt.dataset.k = String(k);
        opt.append(el("b", "", str(o.label)));
        if (q.recommended === k) opt.append(el("span", "ac-q-rec", "recommended"));
        if (o.description) opt.append(text(str(o.description), "ac-text ac-q-desc"));
        opts.append(opt);
      }
      card.append(opts);
      box.append(card);
    }
    return box;
  }
  /** The person's answers on the cards: the chosen option(s) marked, an answer of their own written under the card. */
  function markAnswers(step: Step, result: string): void {
    const cards = [...step.body.querySelectorAll<HTMLElement>(".ac-q")];
    const answers = askAnswers(result, cards.map((c) => c.dataset.q ?? ""), cards.map((c) => c.dataset.id ?? ""));
    for (const card of cards) {
      const a = answers.get(card.dataset.q ?? "");
      if (a === undefined) continue;
      const opts = [...card.querySelectorAll<HTMLElement>(".ac-q-opt")];
      // the answer is matched by an option's shown label or, for omp whose form reports a field's value, by that value
      const picked = a.split(", ");
      const chosen = opts.filter((o) => { const l = o.dataset.label ?? "", v = o.dataset.value ?? ""; return a === l || a === v || picked.includes(l) || (v && picked.includes(v)); });
      for (const o of chosen) o.classList.add("chosen");
      card.classList.add("answered");
      if (!chosen.length) {
        const own = el("div", "ac-q-own");
        own.append(el("span", "ac-q-head", "Your answer"), text(a.replace(/^"|"$/g, ""), "ac-text"));
        card.append(own);
      }
    }
    if (!answers.size && result.trim()) step.body.append(toolResult(result, false)); // a shape not known: as it came
  }
  const queuedSaid = new Set<string>();
  function add(e: Entry): void {
    if (e.role === "user") {
      // background-task / monitor notices the harness injected: an event line in the running turn, not the person's
      for (const b of e.blocks) if (b.kind === "text") for (const ev of harnessEvents(b.text)) {
        const d = el("details", "ac-event" + (/fail|error|kill/i.test(ev.status) ? " failed" : ""));
        d.append(el("summary", "", ev.summary));
        if (ev.detail) d.append(text(ev.detail)); else d.classList.add("bare");
        group = null; rail = null;
        ensureTurn().append(d);
      }
      const pics = e.blocks.filter((b): b is Extract<Block, { kind: "image" }> => b.kind === "image");
      // the program's own placeholders for the pictures ("[Image #1]"): the pictures are drawn instead
      const said = e.blocks.filter((b) => b.kind === "text").map((b) => cleanUser((b as { text: string }).text))
        .map((t) => (pics.length ? t.replace(/\[Image #\d+\]\s?/g, "").trim() : t)).filter(Boolean).join("\n\n");
      if ((!said || isNoise(said)) && !pics.length) return;
      // a message sent while a turn ran, drawn when it was handed over: its plain line later is the same words
      if (e.queued) queuedSaid.add(said);
      else if (queuedSaid.delete(said)) return;
      seen(said);
      const t = newTurn();
      const bubble = el("div", "ac-you");
      if (pics.length) {
        const row = el("div", "ac-pics");
        for (const p of pics) {
          if (!p.data) { row.append(el("span", "ac-pic-gone", "a picture (too big to show here)")); continue; }
          const img = el("img", "ac-pic");
          img.src = `data:${p.media};base64,${p.data}`;
          img.alt = "a picture you gave";
          img.addEventListener("click", () => img.classList.toggle("big"));
          row.append(img);
        }
        bubble.append(row);
      }
      if (said) bubble.append(text(said, "ac-text"));
      const when = clock(e.time);
      if (when) bubble.title = when;
      t.append(bubble);
      lastUser = e.time;
    } else if (e.role === "summary") {
      closeTurn();
      const d = el("details", "ac-compact");
      d.append(el("summary", "", "The conversation was compacted to free up context"));
      d.append(text(e.blocks.map((b) => ("text" in b ? b.text : "")).join("\n\n")));
      list.append(d);
    } else {
      if (e.usage) {
        const u = e.usage;
        spent ??= { cost: 0, input: 0, cached: 0, output: 0, requests: 0 };
        spent.cost += u.cost ?? 0; spent.input += u.input ?? 0; spent.cached += u.cached ?? 0; spent.output += u.output ?? 0; spent.requests++;
        ensureTurn();
      }
      for (const b of e.blocks) {
        if (b.kind === "text") {
          if (!b.text.trim() || isNoise(b.text)) continue;
          group = null; rail = null;
          ensureTurn().append(text(b.text, "ac-text ac-said"));
        } else if (b.kind === "thinking") {
          group = null; rail = null;
          const d = el("details", "ac-think");
          d.append(el("summary", "", "Thinking"), text(b.text, "ac-text ac-think-text"));
          ensureTurn().append(d);
        } else if (b.kind === "tool") addStep(b);
        else if (b.kind === "result") answer(b);
        lastBlock = b.kind;
      }
    }
    lastRole = e.role;
  }

  // --- the plan, the working bar, the question in the terminal ---------------------------------------------------
  function drawPlan(): void {
    const items = ((lastPlan?.todos ?? lastPlan?.plan) as Input[] | undefined) ?? [];
    const open = items.filter((t) => t.status !== "completed").length;
    plan.hidden = !items.length || !open || !working;
    if (plan.hidden || !lastPlan) return;
    const head = el("div", "ac-plan-head", `Plan · ${items.length - open} of ${items.length} done`);
    plan.replaceChildren(head, planList(lastPlan));
  }
  let working = false;
  let grewAt = 0;
  /** The transcript's own word on the turn (a start or end line), once a piece said it. */
  let turnSaid: "working" | "idle" | null = null;
  /** The agent's own report of what it does (Piece.live), when its plugin has one: it wins over the screen. */
  let liveSaid: Live | null = null;
  /** Whether the agent's turn is still going: the terminal shows the program's "esc to interrupt"; else the transcript
   *  says so (its turn lines); else, for a transcript without them, its last line is the person's, a step, or an answer
   *  to a step. Past STALE_MS without the file growing, a turn left open is taken as over (the program stopped). */
  function looksBusy(screenSaysBusy: boolean, screenReadable = false): boolean {
    if (screenSaysBusy) return true;
    // the terminal is the ground truth: when its screen can be read and shows no "esc to interrupt", the agent is at
    // its prompt, not in a turn — trust that over the weaker transcript heuristic (which kept the bar "working" after
    // a turn, e.g. a compaction, until it went stale). The transcript's own explicit "working" still wins.
    if (screenReadable && turnSaid !== "working") return false;
    if (Date.now() - grewAt > STALE_MS) return false;
    if (turnSaid) return turnSaid === "working";
    return lastRole === "user" || lastRole === "tool" || (lastRole === "assistant" && (lastBlock === "tool" || lastBlock === "thinking"));
  }
  const liveLine = (lines: string[]) => lines.map((l) => l.trim()).reverse().find((l) => /esc to (interrupt|cancel)/i.test(l)) ?? "";
  /** The program's own status line, its frame and hints taken off: "✻ Percolating… (12s · ↑ 3.1k tokens)". */
  const tidy = (l: string) => l.replace(/[│╭╮╰╯─]/g, "").replace(/\s*[·(]?\s*esc to (interrupt|cancel)\)?/i, "").replace(/\s+/g, " ").trim();
  function setWorking(on: boolean, live: string, from?: number): void {
    if (working && !on) { drawChanges(); drawSpent(); } // the turn ended: what it changed, what it cost
    working = on;
    status.hidden = !on;
    root.classList.toggle("working", on);
    if (on) {
      statusText.textContent = live ? tidy(live) : `${source.name} is working…`;
      const since = from ?? Date.parse(lastUser);
      if (!isNaN(since)) {
        const s = Math.max(0, Math.round((Date.now() - since) / 1000));
        statusTime.textContent = s < 60 ? `${s}s` : `${Math.floor(s / 60)}m ${s % 60}s`;
      } else statusTime.textContent = "";
    }
    drawPlan();
    sendQueued();
  }
  let askDrawn = "";
  /** A question without a menu (another agent's "Allow this command? (y/n)"): its words, and asked — a "?" or a y/n.
   *  Not a step's note under a tool ("⎿ Allowed by auto mode": Claude Code's past tense, which was shown as a question). */
  const asksInLine = (l: string) => !/^\s*[⎿└]/.test(l) && /do you want|allow|approve|proceed|permission/i.test(l) && /\?|\(y\/n\)|\[y\/n\]/i.test(l);
  /** A question the program asks in its terminal: said here, answered by its menu's numbers (each option a button). */
  function drawAsk(lines: string[]): void {
    const menu = screenMenu(lines);
    const at = menu ? -1 : lines.findIndex(asksInLine);
    const key = menu ? JSON.stringify(menu) : at >= 0 ? lines[at] : "";
    if (key === askDrawn) return;
    askDrawn = key;
    ask.hidden = !menu && at < 0;
    ask.classList.toggle("menu", !!menu);
    if (ask.hidden) return;
    const show = () => {
      const b = el("button", "ac-btn", "Answer in the terminal");
      b.addEventListener("click", () => link?.show());
      return b;
    };
    if (!menu) {
      ask.replaceChildren(el("i", "ac-ask-dot"), el("span", "ac-ask-q", tidy(lines[at])), ...(link ? [show()] : []));
      return;
    }
    const head = el("div", "ac-ask-head");
    head.append(el("i", "ac-ask-dot"), el("span", "ac-ask-q", menu.question || `${source.name} asks`));
    if (menu.tabs) head.append(el("span", "ac-ask-tabs", menu.tabs));
    const opts = el("div", "ac-ask-opts");
    for (const o of menu.options) {
      const b = el("button", `ac-ask-opt${o.on ? " on" : ""}`);
      b.append(el("b", "", `${o.n}. ${o.label}`), ...(o.hint ? [el("span", "", o.hint)] : []));
      b.disabled = !link;
      // a free answer ("Type something", "Other") is typed in the terminal: chosen there, then the terminal shown
      const typed = /type something|^other\b|tell .* differently/i.test(o.label);
      b.title = typed ? "Choose it and answer in the terminal" : `Answer ${o.n} (the key ${o.n} in the terminal)`;
      b.addEventListener("click", () => { link?.keys(o.n); if (typed) link?.show(); });
      opts.append(b);
    }
    ask.replaceChildren(head, opts, ...(link ? [show()] : []));
  }
  stop.addEventListener("click", () => link?.keys(source.stopKeys ?? "\x1b"));
  if (link && source.modeKeys) mode.addEventListener("click", () => link.keys(source.modeKeys!));
  else mode.disabled = true;
  /** "bypassPermissions" → "bypass permissions"; the default mode is not shown. */
  function drawMode(m: string): void {
    const words = m.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[-_]/g, " ").toLowerCase();
    mode.hidden = !m || m === "default";
    mode.textContent = words;
    mode.classList.toggle("danger", /bypass|never|danger|full/i.test(m));
    mode.title = `What ${source.name} may do without asking: ${words}${source.modeKeys && link ? "\nClick: the next mode (as Shift+Tab in the terminal)" : ""}`;
  }
  stop.hidden = !link;

  // --- the prompt ------------------------------------------------------------------------------------------------
  const queue: string[] = [];
  const chips = el("div", "ac-queue");
  // what the program itself holds for its turn (typed in its terminal while it worked): only on its screen
  const held = el("div", "ac-queue");
  let heldDrawn = "";
  function drawHeld(lines: string[]): void {
    const q = working ? screenQueue(lines) : null;
    const key = q ? JSON.stringify(q) : "";
    if (key === heldDrawn) return;
    heldDrawn = key;
    held.replaceChildren(...(q?.texts ?? []).map((t) => {
      const chip = el("div", "ac-queued");
      chip.title = t;
      chip.append(el("span", "ac-queued-label", `Waiting in ${source.name}`), el("span", "ac-queued-text", t));
      if (q!.sendNow && link) {
        const now = el("button", "", "↑");
        now.title = "Send it now (into the turn that is running)";
        now.addEventListener("click", () => link?.keys(q!.sendNow));
        chip.append(now);
      }
      return chip;
    }));
  }
  // pictures handed to the program's own prompt (`imageKeys`), shown until the message goes: blob URLs ("" when the
  // paste carried none — the program read the clipboard itself)
  const given: string[] = [];
  const givenRow = el("div", "ac-given");
  givenRow.hidden = true;
  function drawGiven(): void {
    givenRow.hidden = !given.length;
    givenRow.replaceChildren(...given.map((u, i) => {
      const chip = el("span", "ac-given-pic");
      chip.title = `In ${source.name}'s prompt as [Image #${i + 1}]: it goes with the next message`;
      if (u) { const img = el("img"); img.src = u; img.alt = "a picture given"; chip.append(img); } else chip.textContent = `[Image #${i + 1}]`;
      return chip;
    }));
  }
  const box = el("textarea", "ac-input-box");
  let undo: PromptUndo | null = null; // the box's undo history (undo.ts), once the prompt is set up
  const send = el("button", "ac-send", "↑");
  const hints = el("div", "ac-hints");
  hints.hidden = true;
  if (link) {
    box.rows = 1;
    box.placeholder = `Message ${source.name}…`;
    // the key hints live in the tooltip so the placeholder never wraps or clips in a narrow pane
    box.title = "Enter sends · Shift+Enter: a new line · / for commands (Tab completes one)";
    send.title = "Send (Enter)";
    const prompt = el("div", "ac-prompt");
    prompt.append(box, send);
    foot.append(held, chips, givenRow, hints, prompt);
    const grow = () => { box.style.height = "auto"; box.style.height = `${Math.min(box.scrollHeight, 220)}px`; };
    undo = new PromptUndo(box, grow);
    box.addEventListener("input", (e) => { undo!.record((e as InputEvent).data); grow(); suggest(); });
    // a picture pasted (a screenshot). With `imageKeys` the program takes it itself, from the clipboard, as a paste in
    // its own terminal does (Claude Code's Ctrl+V: "[Image #1]" waits in its prompt, the text typed after it) — also
    // when the paste carries nothing (WebKitGTK hands some pictures over empty, lib/attach.ts). Else it is saved in the
    // vault's cache and its path put in the prompt, which any program takes as a picture dragged into it.
    box.addEventListener("paste", (e) => {
      const pics = [...(e.clipboardData?.files ?? [])].filter((f) => f.type.startsWith("image/"));
      const empty = !pics.length && !(e.clipboardData?.getData("text/plain") ?? "");
      if (source.imageKeys && (pics.length || empty)) {
        e.preventDefault();
        link!.keys(source.imageKeys);
        given.push(pics[0] ? URL.createObjectURL(pics[0]) : "");
        drawGiven();
        return;
      }
      if (!pics.length) return;
      e.preventDefault();
      void pastePictures(pics).then((paths) => {
        const at = box.selectionStart ?? box.value.length, text = paths.map((p) => `${p} `).join("");
        box.setRangeText(text, at, box.selectionEnd ?? at, "end");
        undo!.record();
        grow();
        box.focus();
      }, (err) => { atlas.toast("The picture was not pasted", err instanceof Error ? err.message : String(err), "error"); });
    });
    box.addEventListener("keydown", (e) => {
      if (undo!.key(e)) return;
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        const pick = hints.querySelector<HTMLElement>(".on");
        if (!hints.hidden && pick) { undo!.set(`${pick.dataset.cmd} `); hints.hidden = true; return; }
        submit();
      } else if (e.key === "Tab" && !e.shiftKey && !hints.hidden) {
        // Tab completes the chosen command, as in the terminal (`/compac` Tab → `/compact `)
        e.preventDefault();
        const pick = hints.querySelector<HTMLElement>(".on") ?? hints.querySelector<HTMLElement>("button");
        if (pick) { undo!.set(`${pick.dataset.cmd} `); hints.hidden = true; }
      } else if (e.key === "Escape") {
        if (!hints.hidden) { hints.hidden = true; e.preventDefault(); }
        else if (working) { link.keys(source.stopKeys ?? "\x1b"); e.preventDefault(); }
      } else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !hints.hidden) {
        e.preventDefault();
        const all = [...hints.querySelectorAll<HTMLElement>("button")];
        const i = all.findIndex((b) => b.classList.contains("on"));
        all[i]?.classList.remove("on");
        all[(i + (e.key === "ArrowDown" ? 1 : all.length - 1)) % all.length]?.classList.add("on");
      }
    });
    send.addEventListener("click", submit);
    function submit(): void {
      const t = box.value.trim(), pictures = given.length;
      if (pictures) { for (const u of given) if (u) URL.revokeObjectURL(u); given.length = 0; drawGiven(); }
      // pictures alone: they wait in the program's prompt already, Enter sends them
      if (!t) { if (pictures) link!.keys("\r"); return; }
      undo!.set(""); // a step: Ctrl+Z brings back what was sent
      hints.hidden = true;
      // a command (`/…`) always goes through the terminal: it is the TUI's to run
      if (t.startsWith("/")) { if (working) { queue.push(t); drawQueue(); } else link!.submit(t); }
      // a message mid-turn is held in the view when the agent neither takes it through its own channel (`send`) nor
      // queues it in its terminal (`queues`) — and also while the program is showing a question on screen (a permission
      // menu): sending then would land in that prompt as its answer, not as a new message, so it waits for the prompt to
      // clear. Otherwise it goes now, queued where the agent would queue it.
      else if (working && !source.send && (!source.queues || !ask.hidden)) { queue.push(t); drawQueue(); }
      else deliver(t, working);
    }
  } else {
    send.remove();
  }
  /** Into the agent: through its own channel when the source has one (it queues a prompt sent mid-turn itself), else
   *  typed into its terminal. */
  function deliver(t: string, busy: boolean): void {
    echo(t);
    if (!source.send) { link?.submit(t); return; }
    void source.send(t, busy).catch(() => false).then((ok) => {
      if (ok) return;
      if (busy && working) { queue.push(t); drawQueue(); } else link?.submit(t);
    });
  }
  /** `/` at the start: the agent's commands that begin with what is typed. */
  function suggest(): void {
    const m = /^\/(\S*)$/.exec(box.value);
    const all = source.commands ?? [];
    if (!m || !all.length) { hints.hidden = true; return; }
    const found = all.filter((c) => c.name.startsWith(m[1])).slice(0, 8);
    hints.hidden = !found.length;
    hints.replaceChildren(...found.map((c, i) => {
      const b = el("button", i === 0 ? "on" : "");
      b.dataset.cmd = `/${c.name}`;
      b.append(el("b", "", `/${c.name}`), el("span", "", c.hint ?? ""));
      b.addEventListener("mousedown", (e) => e.preventDefault());
      b.addEventListener("click", () => { undo?.set(`/${c.name} `); hints.hidden = true; box.focus(); });
      return b;
    }));
  }
  /** Pictures saved under `.atlas/cache/agent-pictures/` → their paths as the program takes them: absolute (v40
   *  `vaultRoot`), else from the vault's folder, the agent's working folder. */
  async function pastePictures(pics: File[]): Promise<string[]> {
    const root = atlas.version >= 40 ? await atlas.vaultRoot() : "";
    const out: string[] = [];
    for (const [i, f] of pics.entries()) {
      const ext = (f.type.split("/")[1] || "png").replace("jpeg", "jpg").replace("svg+xml", "svg");
      const rel = `.atlas/cache/agent-pictures/${new Date().toISOString().replace(/[:.]/g, "-")}-${i}.${ext}`;
      await atlas.writeBytes(rel, f);
      out.push(root ? `${root}/${rel}` : rel);
    }
    return out;
  }
  // --- the echo of a sent message ----------------------------------------------------------------------------------
  // A sent message reaches the conversation only once the agent writes it to its transcript — after its own
  // prompt hooks ran, which can take seconds — so it is drawn here at once, dimmed, and dropped when the transcript
  // has the same words. Left unseen while the agent sits idle, it says so and offers Enter: the Enter after a paste can
  // be read as part of the paste (a new line), leaving the message in the program's prompt.
  type Echo = { key: string; at: number; row: HTMLElement; note: HTMLElement; warned: boolean };
  const echoes: Echo[] = [];
  const sameWords = (t: string) => t.replace(/\s+/g, " ").trim();
  function echo(t: string): void {
    const row = el("div", "ac-you ac-sending");
    const note = el("div", "ac-sending-note", "Sending…");
    row.append(text(t, "ac-text"), note);
    sendingBox.append(row);
    echoes.push({ key: sameWords(t), at: Date.now(), row, note, warned: false });
    stuck = true;
    requestAnimationFrame(toEnd);
  }
  /** The transcript has the person's words: their echo goes, and any older one with it (sent before, so taken). The
   *  program may add to the words (a picture's placeholder) or a queue may be joined: containment counts too. */
  function seen(said: string): void {
    const w = sameWords(said);
    if (!w) return;
    const i = echoes.findIndex((x) => x.key === w || w.includes(x.key) || x.key.includes(w));
    if (i >= 0) for (const x of echoes.splice(0, i + 1)) x.row.remove();
  }
  /** Another conversation (a /clear, a resume): what was sent into the last one is no longer looked for. */
  function dropEchoes(): void { for (const x of echoes.splice(0)) x.row.remove(); }
  /** On each screen read: an echo the agent has not taken while idle says so, with its two ways out. */
  function checkEchoes(): void {
    if (working) { for (const x of echoes) x.at = Math.max(x.at, Date.now() - UNSEEN_MS / 2); return; }
    for (const x of echoes) {
      if (x.warned || Date.now() - x.at < UNSEEN_MS || !link) continue;
      x.warned = true;
      x.row.classList.add("unseen");
      const enter = el("button", "", "Press Enter");
      enter.title = `Send what waits in ${source.name}'s prompt`;
      enter.addEventListener("click", () => { link?.keys("\r"); x.warned = false; x.at = Date.now(); x.row.classList.remove("unseen"); x.note.textContent = "Sending…"; });
      const show = el("button", "", "Show the terminal");
      show.addEventListener("click", () => link?.show());
      const drop = el("button", "", "✕");
      drop.title = "Forget this";
      drop.addEventListener("click", () => { echoes.splice(echoes.indexOf(x), 1); x.row.remove(); });
      x.note.replaceChildren(el("span", "", `Not in the conversation yet — still in ${source.name}'s prompt?`), enter, show, drop);
    }
  }
  function drawQueue(): void {
    chips.replaceChildren(...queue.map((t, i) => {
      const chip = el("div", "ac-queued");
      chip.append(el("span", "ac-queued-label", "Waiting to send"), el("span", "ac-queued-text", t));
      const now = el("button", "", "↑");
      now.title = "Send it now (into the turn that is running)";
      now.addEventListener("click", () => { queue.splice(i, 1); drawQueue(); link?.submit(t); });
      const x = el("button", "", "✕");
      x.title = "Take it back into the box";
      x.addEventListener("click", () => { queue.splice(i, 1); drawQueue(); undo?.set(box.value ? `${box.value}\n${t}` : t); box.focus(); });
      chip.append(now, x);
      return chip;
    }));
  }
  /** What waits is sent once the agent has been idle for IDLE_HOLD_MS: between a turn's steps the screen's
   *  "esc to interrupt" drops for a moment, and a queue sent then landed inside the running turn (handed to it as a
   *  message "while you were working", not as the next prompt). setWorking calls this on every screen read. */
  let idleTimer = 0;
  function sendQueued(): void {
    if (working || !queue.length || !link) { clearTimeout(idleTimer); idleTimer = 0; return; }
    if (idleTimer) return;
    idleTimer = window.setTimeout(() => {
      idleTimer = 0;
      if (working || !queue.length || !link) return;
      const all = queue.splice(0, queue.length).join("\n\n");
      echo(all);
      link.submit(all);
      drawQueue();
    }, IDLE_HOLD_MS);
  }

  // --- the agent's controls (ChatSource.controls): buttons, and menus for a choice ----------------------------------
  let drawnControls = "";
  let menu: HTMLElement | null = null;
  const closeMenu = () => { menu?.remove(); menu = null; };
  function drawControls(all: Control[]): void {
    const key = JSON.stringify(all.map((c) => [c.id, c.label, c.value, c.title, c.choices?.map((x) => x.value + x.hint)]));
    if (key === drawnControls) return;
    drawnControls = key;
    closeMenu();
    controls.replaceChildren(...all.map((c) => {
      const b = el("button", `ac-ctl${c.choices ? " menu" : ""}`, c.label);
      b.title = c.title ?? "";
      b.dataset.id = c.id;
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!c.choices) { b.disabled = true; void Promise.resolve(c.run()).finally(() => (b.disabled = false)); return; }
        if (menu) { closeMenu(); return; }
        const m = el("div", "ac-menu");
        m.setAttribute("role", "menu");
        for (const ch of c.choices) {
          const item = el("button", ch.value === (c.value ?? c.label) || ch.label === c.label ? "on" : "");
          item.setAttribute("role", "menuitem");
          item.append(el("b", "", ch.label), ...(ch.hint ? [el("span", "", ch.hint)] : []));
          item.addEventListener("click", () => { closeMenu(); b.textContent = ch.label; void c.run(ch.value); });
          m.append(item);
        }
        const r = b.getBoundingClientRect(), h = root.getBoundingClientRect();
        m.style.top = `${r.bottom - h.top + 4}px`;
        root.append(m);
        m.style.left = `${Math.max(8, Math.min(r.left - h.left, h.width - m.offsetWidth - 8))}px`; // inside the view, by its own width
        menu = m;
      });
      return b;
    }));
  }
  root.addEventListener("click", (e) => { if (menu && !menu.contains(e.target as Node)) closeMenu(); });
  root.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu) { closeMenu(); e.stopPropagation(); } });

  // --- scrolling: stay at the end while there, else say what came ------------------------------------------------
  let newSince = 0;
  const nearEnd = () => scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 80;
  const toEnd = () => { scroller.scrollTop = scroller.scrollHeight; newSince = 0; jump.classList.remove("on"); };
  let stuck = true;
  scroller.addEventListener("scroll", () => { stuck = nearEnd(); if (stuck) { newSince = 0; jump.classList.remove("on"); } }, { passive: true });
  jump.addEventListener("click", toEnd);
  const sizeWatch = new ResizeObserver(() => { if (stuck) scroller.scrollTop = scroller.scrollHeight; });
  sizeWatch.observe(list);

  // --- reading -----------------------------------------------------------------------------------------------------
  let size = 0, whole = false, gone = false, id = "";
  const visible = () => root.isConnected && root.offsetParent !== null;
  function reset(): void { size = 0; closeTurn(); list.replaceChildren(); dropEchoes(); steps.clear(); lastPlan = null; lastRole = ""; lastBlock = ""; turnSaid = null; liveSaid = null; }
  async function readOnce(wait: number): Promise<void> {
    const first = size === 0;
    const p: Piece = await source.read(size, first && !whole ? TAIL_BYTES : 0, first ? 0 : wait);
    if (gone) return;
    // the tab moved to another conversation (Claude's /clear, Codex's /new): this piece was read at the old one's offset,
    // so it is dropped and the new one read from its start
    if (id && p.id && p.id !== id) { id = p.id; reset(); return readOnce(0); }
    id = p.id || id;
    if (p.restart) reset();
    if (first && p.skipped > 0) {
      const more = el("button", "ac-btn ac-earlier", `Show the earlier part (${(p.skipped / 1048576).toFixed(1)} MB)`);
      more.addEventListener("click", () => { whole = true; reset(); });
      list.append(more);
    }
    if (p.entries.length) {
      const was = stuck;
      for (const e of p.entries) add(e);
      if (!first) grewAt = Date.now();
      if (was || first) requestAnimationFrame(toEnd);
      else { newSince += p.entries.length; jump.textContent = `↓ ${newSince} new`; jump.classList.add("on"); }
    } else if (first) grewAt = p.length ? Date.now() - STALE_MS / 2 : 0;
    // a first read knows when the file last grew when the helper says (a turn left open an hour ago is over)
    if (first && p.modified) grewAt = p.modified;
    if (first) list.querySelector(".ac-empty")?.remove();
    if (!list.querySelector(".ac-turn, .ac-compact")) list.append(el("div", "ac-empty", `Nothing said in this conversation yet.${link ? " Write below to start." : ""}`));
    else list.querySelector(".ac-empty")?.remove();
    size = p.size;
    if (p.model) sub.textContent = p.model;
    if (p.title) { title.textContent = p.title; title.title = source.name; }
    if (typeof p.cost === "number" && p.cost > 0) {
      spend.hidden = false;
      spend.textContent = dollars(p.cost);
      spend.title = `What this conversation has cost so far: ${dollars(p.cost)}`;
    }
    if (p.live) { liveSaid = p.live; tick(); }
    if (source.controls) drawControls(source.controls(p));
    if (p.turn) turnSaid = p.turn;
    if (p.mode) drawMode(p.mode);
    if (typeof p.context === "number") {
      meter.hidden = false;
      const pc = Math.round(p.context * 100);
      meter.replaceChildren(el("span", "", `${pc}%`), Object.assign(el("i"), { style: `--w:${Math.min(100, pc)}%` }));
      meter.title = `Context used: ${pc}% of the window${pc >= 80 ? " — the agent will compact soon" : ""}`;
      meter.classList.toggle("high", pc >= 80);
    }
    if (!working && (liveSaid ? !liveSaid.working : !looksBusy(false))) { drawChanges(); drawSpent(); } // a finished turn read (an old conversation, a read-only tab)
    if (p.more) return readOnce(0);
  }
  async function loop(): Promise<void> {
    while (!gone) {
      if (!visible()) { await new Promise((r) => setTimeout(r, 500)); continue; }
      const asked = Date.now(), from = size;
      try {
        await readOnce(WAIT_MS);
        sub.classList.remove("error");
        // a reader that has nothing to wait on (no conversation yet) answers at once: asked again at once, the loop never
        // let go of the page and the whole window froze
        if (size === from && Date.now() - asked < WAIT_MS / 2) await new Promise((r) => setTimeout(r, WAIT_MS));
      }
      catch (e) { sub.textContent = `Not read: ${(e as Error).message ?? e}`; sub.classList.add("error"); await new Promise((r) => setTimeout(r, 2000)); }
    }
  }
  // the live part: the program's own status line and questions, off the screen, while the face shows
  let wasVisible = false;
  function tick(): void {
    if (gone || !visible()) return;
    const lines = link?.screen(40) ?? [];
    if (liveSaid) setWorking(liveSaid.working, liveSaid.text ?? "", liveSaid.since);
    else {
      const line = liveLine(lines.slice(-14));
      setWorking(looksBusy(!!line, lines.length > 0), line);
    }
    drawAsk(lines);
    drawHeld(lines);
    checkEchoes();
  }
  const live = setInterval(() => {
    if (gone) return;
    const vis = visible();
    // coming back to the tab: return to the latest if that is where the reader was (they had not scrolled up) — the
    // face stays mounted (terminals render always), so without this a switch could leave them mid-conversation
    if (vis && !wasVisible && stuck) requestAnimationFrame(toEnd);
    wasVisible = vis;
    if (vis) tick();
  }, 300);
  void loop();
  queueMicrotask(() => (link ? box : root).focus({ preventScroll: true }));

  return () => { gone = true; clearInterval(live); clearTimeout(idleTimer); sizeWatch.disconnect(); root.remove(); };
}
