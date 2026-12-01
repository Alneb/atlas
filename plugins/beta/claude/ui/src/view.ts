// The rendered conversation: a Claude Code conversation read from its own file by the helper (engine/src/transcript.rs)
// and drawn as a chat — your messages as bubbles, Claude's replies as text with their formulas drawn by the app's math
// (`atlas.editor.drawMath`), Claude's steps between two replies one pill that opens on each tool and its answer.
// Nothing is written anywhere. Opened from a Claude tab (its button, or Super+Alt+K in it) it shows that tab's
// conversation and "Terminal" goes back to it; opened elsewhere it follows the conversation Claude wrote to last.
import type { PluginApi } from "../../../../../ui/src/lib/plugin-api";
import { markdown } from "./md";
import { cleanUser, toolInput, toolResult } from "./tools";

type Block = { kind: "text"; text: string } | { kind: "thinking"; text: string }
  | { kind: "tool"; name: string; what: string; input?: Record<string, unknown>; id?: string }
  | { kind: "result"; text: string; error: boolean; for?: string };
type Entry = { role: "user" | "assistant" | "tool" | "summary"; time: string; id: string; blocks: Block[] };
type Piece = { id: string; size: number; length: number; skipped: number; restart: boolean; more: boolean; entries: Entry[] };
type Conversation = { id: string; modified: number; size: number; title: string };

/** Sent to a rendered view that has the keys (main.js's command): go back to the terminal, or close. */
export const BACK = "atlas-claude-conversation-back";
/** Sent on the window by a view opened from a tab: show that tab (main.js keeps each tab's `show`). */
export const SHOW_TAB = "atlas-claude-show-tab";
const EVERY_MS = 1000;
/** A long conversation opens on its last part (a day's session is tens of MB); the start is a click away. */
const TAIL_BYTES = 6 << 20;

const STYLE = `
  .cc { --cc-w: 60em; /* in em: a tab zoomed (Ctrl++, --ui-scale) grows the column with its text */ display: flex; flex-direction: column; height: 100%; min-height: 0; background: var(--bg); color: var(--text); outline: none;
    font-family: var(--font-ui); font-size: calc(14px * var(--ui-scale, 1)); line-height: 1.6; }
  .cc-bar { display: flex; align-items: center; gap: .7em; padding: .55em 1.15em; border-bottom: 1px solid var(--border); background: var(--bg-alt, var(--bg)); }
  .cc-title { flex: 1; min-width: 0; display: flex; flex-direction: column; line-height: 1.25; }
  .cc-title b { font-weight: 600; color: var(--heading, var(--text)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cc-title small { color: var(--text-faint); font-size: .8em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cc-bar select { max-width: 40%; background: var(--bg); color: var(--text); border: 1px solid var(--border); border-radius: 0.5em; padding: 0.29em 0.57em; font: inherit; font-size: .9em; }
  .cc-bar label { display: flex; gap: 0.36em; align-items: center; color: var(--text-muted); font-size: .88em; white-space: nowrap; cursor: pointer; }
  .cc-btn { display: inline-flex; align-items: center; gap: 0.43em; padding: 0.29em 0.86em; border-radius: 0.5em; border: 1px solid var(--border); background: var(--bg); color: var(--text); font: inherit; font-size: .88em; cursor: pointer; white-space: nowrap; }
  .cc-btn:hover { background: var(--bg-hover); }
  .cc-btn kbd { font-family: var(--font-mono); font-size: .85em; color: var(--text-faint); }
  .cc-scroll { flex: 1; min-height: 0; overflow: auto; position: relative; }
  /* the column: as wide as reads well, with room at the sides that grows with the pane (none lost on a narrow one) */
  .cc-list { max-width: var(--cc-w); margin: 0 auto; padding: 1.7em clamp(1em, 5%, 3.4em) 30vh; display: flex; flex-direction: column; gap: 1.4em; }
  .cc-msg { content-visibility: auto; contain-intrinsic-size: auto 120px; min-width: 0; }
  .cc-you { align-self: flex-end; max-width: min(82%, 44em); background: var(--accent-soft); border: 1px solid color-mix(in srgb, var(--accent) 22%, transparent);
    border-radius: 1.15em 1.15em .3em 1.15em; padding: .55em 1em; }
  .cc-you > :first-child { margin-top: 0; } .cc-you > :last-child { margin-bottom: 0; }
  .cc-claude { display: grid; grid-template-columns: 1.85em 1fr; gap: 0 .85em; }
  .cc-body > .cc-text + .cc-text, .cc-body > .cc-steps + .cc-text { margin-top: .4em; }
  .cc-avatar { width: 1.7em; height: 1.7em; border-radius: 50%; background: color-mix(in srgb, #d97757 85%, var(--bg)); color: #fff; display: grid; place-items: center;
    font-size: .85em; font-weight: 700; margin-top: .15em; }
  .cc-body { min-width: 0; }
  .cc-meta { color: var(--text-faint); font-size: .78em; margin-bottom: 2px; }
  .cc-body > .cc-text > :first-child { margin-top: 0; }
  .cc-text :is(p, ul, ol, table, blockquote) { margin: .5em 0; }
  .cc-text :is(h1, h2, h3, h4) { margin: .9em 0 .3em; line-height: 1.3; color: var(--heading, var(--text)); }
  .cc-text h1 { font-size: 1.3em; } .cc-text h2 { font-size: 1.15em; } .cc-text :is(h3, h4) { font-size: 1em; }
  .cc-text ul, .cc-text ol { padding-left: 1.4em; }
  .cc-text a { color: var(--accent); text-decoration: none; } .cc-text a:hover { text-decoration: underline; }
  /* [[links]] look as in a note (markdown.css .internal-link) */
  .cc-text a.internal-link { border-bottom: 1px solid color-mix(in srgb, var(--accent) 35%, transparent); cursor: pointer; }
  .cc-text a.internal-link:hover { color: var(--accent-strong, var(--accent)); border-bottom-color: var(--accent-strong, var(--accent)); text-decoration: none; }
  .cc-text a.internal-link.is-unresolved { color: var(--red, #c33); opacity: .85; }
  .cc-summary { align-self: stretch; margin: 0.43em 0; padding: 0.43em 0.86em; border: 1px dashed var(--border); border-radius: 0.71em; color: var(--text-muted); }
  .cc-summary > summary { cursor: pointer; font-size: .86em; }
  .cc-summary[open] { color: var(--text); }
  .cc-text :not(pre) > code { overflow-wrap: anywhere; font-family: var(--font-mono); font-size: .86em; background: var(--code-bg, var(--bg-hover)); border: 1px solid var(--border); border-radius: 0.36em; padding: .05em .35em; }
  .cc-text blockquote { border-left: 0.21em solid var(--accent); margin-left: 0; padding: 2px 0.86em; color: var(--text-muted); }
  .cc-text table { border-collapse: collapse; font-size: .92em; display: block; overflow-x: auto; max-width: 100%; }
  .cc-text th { background: var(--bg-hover); font-weight: 600; text-align: left; }
  .cc-text th, .cc-text td { border: 1px solid var(--border); padding: 0.29em 0.71em; }
  .cc-code { margin: .6em 0; border: 1px solid var(--border); border-radius: 0.64em; overflow: hidden; background: var(--code-bg, var(--bg-hover)); }
  .cc-code-head { display: flex; justify-content: space-between; align-items: center; padding: 0.21em 0.43em 0.21em 0.86em; font-size: .76em; color: var(--text-faint); border-bottom: 1px solid var(--border); }
  .cc-copy { border: 0; background: none; color: var(--text-muted); font: inherit; cursor: pointer; padding: 2px 0.43em; border-radius: 0.36em; }
  .cc-copy:hover { background: var(--bg-hover); color: var(--text); }
  .cc-code pre { margin: 0; padding: 0.71em 0.86em; overflow: auto; font-family: var(--font-mono); font-size: .84em; line-height: 1.5; }
  .cc-display { display: block; overflow-x: auto; overflow-y: hidden; margin: .7em 0; padding: 0.29em 0; text-align: center; }
  .cc-steps { margin: 0.43em 0; }
  .cc-steps > summary { display: inline-flex; align-items: center; gap: 0.43em; max-width: 100%; list-style: none; cursor: pointer; padding: 2px 0.71em; border-radius: 71.36em;
    background: var(--bg-hover); color: var(--text-muted); font-size: .8em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .cc-steps > summary::-webkit-details-marker { display: none; }
  .cc-steps > summary:hover { color: var(--text); background: var(--bg-active); }
  .cc-steps > summary::before { content: "›"; font-size: 1.2em; line-height: 1; transition: transform .12s; }
  .cc-steps[open] > summary::before { transform: rotate(90deg); }
  .cc-steps.failed > summary { color: var(--red, #c33); }
  .cc-step-list { margin: 0.43em 0 0.29em 0.43em; padding-left: 0.86em; border-left: 2px solid var(--border); display: flex; flex-direction: column; gap: 2px; }
  .cc-step > summary { list-style: none; cursor: pointer; display: flex; gap: 0.57em; align-items: baseline; padding: 2px 0.43em; border-radius: 0.43em; font-size: .84em; color: var(--text-muted); min-width: 0; }
  .cc-step > summary::-webkit-details-marker { display: none; }
  .cc-step > summary:hover { background: var(--bg-hover); color: var(--text); }
  .cc-tool { flex: none; font-family: var(--font-mono); font-size: .9em; color: var(--accent); }
  .cc-step.failed .cc-tool { color: var(--red, #c33); }
  .cc-what { min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  /* a tool's input and its answer, under its line */
  .cc-input, .cc-io { margin: 0.29em 0 0.43em 0.43em; min-width: 0; }
  .cc-io { border: 1px solid var(--border); border-radius: 0.5em; background: var(--code-bg, var(--bg-hover)); overflow: hidden; }
  .cc-io pre { margin: 0; max-height: 26em; overflow: auto; padding: 0.57em 0.71em; font-family: var(--font-mono); font-size: .8em; line-height: 1.45;
    white-space: pre-wrap; overflow-wrap: anywhere; }
  .cc-io.cc-cmd pre { color: var(--text); }
  .cc-io.cc-out { border-style: dashed; }
  .cc-io.failed { border-color: color-mix(in srgb, var(--red, #c33) 50%, var(--border)); }
  .cc-io.failed pre { color: var(--red, #c33); }
  .cc-more { display: block; width: 100%; border: 0; border-top: 1px solid var(--border); background: none; color: var(--accent); font: inherit; font-size: .78em; padding: 0.21em; cursor: pointer; }
  .cc-more:hover { background: var(--bg-hover); }
  .cc-diff .del { display: block; background: color-mix(in srgb, var(--red, #c33) 14%, transparent); }
  .cc-diff .add { display: block; background: color-mix(in srgb, var(--green, #2a2) 14%, transparent); }
  .cc-diff .ctx { display: block; color: var(--text-faint); }
  .cc-field { display: flex; gap: 0.57em; align-items: baseline; font-size: .82em; padding: 1px 0; min-width: 0; }
  .cc-key { flex: none; color: var(--text-faint); min-width: 4.5em; }
  .cc-key-block { font-size: .82em; margin-top: 0.29em; }
  .cc-val { min-width: 0; overflow-wrap: anywhere; }
  code.cc-val { font-family: var(--font-mono); font-size: .95em; }
  .cc-todos { list-style: none; margin: 2px 0; padding: 0; font-size: .86em; }
  .cc-todo { display: flex; gap: 0.57em; } .cc-todo.completed { color: var(--text-faint); text-decoration: line-through; }
  .cc-todo.in_progress { color: var(--accent); } .cc-box { flex: none; }
  .cc-thinking > summary .cc-tool { color: var(--text-faint); font-style: italic; font-family: inherit; }
  .cc-thinking .cc-text { margin: 2px 0 0.43em 0.43em; color: var(--text-muted); font-style: italic; font-size: .9em; }
  .cc-earlier { align-self: center; }
  .cc-empty { color: var(--text-muted); text-align: center; padding: 3.4em 1.15em; }
  .cc-state { display: inline-flex; align-items: center; gap: 0.43em; }
  .cc-state.working { color: var(--accent); }
  .cc-dot { width: 0.5em; height: 0.5em; border-radius: 50%; background: var(--text-faint); flex: none; }
  .cc-state.working .cc-dot { background: var(--accent); animation: cc-pulse 1.2s ease-in-out infinite; }
  @keyframes cc-pulse { 50% { opacity: .3; } }
  .cc-typing { display: none; gap: .3em; padding: .3em 0 0 2.7em; }
  .cc-typing.on { display: flex; }
  .cc-typing i { width: .43em; height: .43em; border-radius: 50%; background: var(--text-faint); animation: cc-pulse 1s ease-in-out infinite; }
  .cc-typing i:nth-child(2) { animation-delay: .15s; } .cc-typing i:nth-child(3) { animation-delay: .3s; }
  @media (prefers-reduced-motion: reduce) { .cc-state.working .cc-dot, .cc-typing i { animation: none; } }
  .cc-meta { display: flex; align-items: center; gap: 0.57em; }
  .cc-meta .cc-copy { visibility: hidden; font-size: .95em; padding: 0 0.43em; }
  .cc-claude:hover .cc-meta .cc-copy, .cc-meta .cc-copy:focus-visible { visibility: visible; }
  .cc-text code.cc-path { cursor: pointer; color: var(--accent); border-color: color-mix(in srgb, var(--accent) 35%, var(--border)); }
  .cc-text code.cc-path:hover { text-decoration: underline; }
  .cc-you.cc-here { outline: 2px solid var(--accent); outline-offset: 2px; }
  .cc-jump { position: absolute; right: 1.7em; bottom: 1.4em; box-shadow: var(--shadow-sm, 0 1px 0.29em rgba(0,0,0,.2)); display: none; }
  .cc-jump.on { display: inline-flex; }
`;

export default function (host: HTMLElement, atlas: PluginApi) {
  const md = markdown();
  const el = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, kids: (Node | string)[] = []): HTMLElementTagNameMap[K] => {
    const e = Object.assign(document.createElement(tag), props) as HTMLElementTagNameMap[K];
    e.append(...kids);
    return e;
  };
  // opened from a tab: `{ "tab": "<its session>" }`; else (the command elsewhere) the newest conversation
  const tab = (() => { try { const a = JSON.parse(atlas.arg ?? ""); return typeof a?.tab === "string" ? (a.tab as string) : null; } catch { return null; } })();

  host.style.height = "100%";
  const root = el("div", { className: "cc claude-conversation", tabIndex: -1 });
  const title = el("b", { textContent: "Claude" }), sub = el("small");
  const picker = el("select", { title: "Which conversation" });
  const follow = el("input", { type: "checkbox", checked: true });
  const back = el("button", { className: "cc-btn", title: "Back to the terminal (Super+Alt+K)" }, ["Terminal ", el("kbd", { textContent: "Super+Alt+K" })]);
  const bar = el("div", { className: "cc-bar" }, [el("div", { className: "cc-title" }, [title, sub])]);
  if (tab) bar.append(back);
  else bar.append(picker, el("label", { title: "Switch to the conversation Claude wrote to last" }, [follow, "Newest"]));
  const list = el("div", { className: "cc-list" });
  const typing = el("div", { className: "cc-typing", title: "Claude is working" }, [el("i"), el("i"), el("i")]);
  const jump = el("button", { className: "cc-btn cc-jump", textContent: "↓ Latest" });
  const scroller = el("div", { className: "cc-scroll" }, [list, jump]);
  root.append(el("style", { textContent: STYLE }), bar, scroller);
  host.append(root);
  queueMicrotask(() => root.focus({ preventScroll: true }));

  const draw = typeof atlas.editor?.drawMath === "function" ? atlas.editor.drawMath : null;
  function text(source: string): HTMLElement {
    const div = el("div", { className: "cc-text" });
    div.innerHTML = md.render(source);
    if (draw) for (const m of div.querySelectorAll<HTMLElement>(".cc-math")) {
      const tex = m.dataset.tex ?? "";
      m.textContent = "";
      try { draw(m, tex, m.classList.contains("cc-display")); } catch { m.textContent = tex; }
    }
    // [[links]] as in a note: drawn unresolved when no file has that name, followed as a click in a note follows them
    const links = (atlas as { links?: PluginApi["links"] }).links;
    for (const a of div.querySelectorAll<HTMLAnchorElement>("a.internal-link")) {
      const target = a.dataset.href ?? "";
      if (links && !target.startsWith("#") && !links.resolve(target)) a.classList.add("is-unresolved");
      a.addEventListener("click", (e) => { e.preventDefault(); void links?.open(target); });
      a.addEventListener("auxclick", (e) => { if (e.button === 1) { e.preventDefault(); void links?.open(target, { beside: true }); } });
    }
    for (const a of div.querySelectorAll<HTMLAnchorElement>("a[href]:not(.internal-link)")) a.addEventListener("click", (e) => { e.preventDefault(); atlas.openLink(a.href); });
    // a vault file named in `code` (docs/x.md, notes/y.md): opened as a click on a link would (middle click: beside)
    if (links) for (const c of div.querySelectorAll<HTMLElement>(":not(pre) > code")) {
      const t = (c.textContent ?? "").trim();
      if (!/^[\w.~-][^\s`]*\.[A-Za-z0-9]{1,8}$/.test(t) || /^https?:/.test(t)) continue;
      const path = links.resolve(t.replace(/^\.\//, ""));
      if (!path) continue;
      c.classList.add("cc-path");
      c.title = `Open ${path}`;
      c.addEventListener("click", () => atlas.open(path));
      c.addEventListener("auxclick", (e) => { if (e.button === 1) { e.preventDefault(); atlas.open(path, undefined, { beside: true }); } });
    }
    for (const b of div.querySelectorAll<HTMLButtonElement>(".cc-copy")) b.addEventListener("click", () => {
      void navigator.clipboard?.writeText(b.closest(".cc-code")?.querySelector("code")?.textContent ?? "").then(() => { b.textContent = "Copied"; setTimeout(() => (b.textContent = "Copy"), 1200); });
    });
    return div;
  }
  const clock = (iso: string) => { const d = new Date(iso); return isNaN(d.getTime()) ? "" : d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); };

  // --- the messages ----------------------------------------------------------------------------------------------
  // a reply of Claude's runs on across its lines (text, steps, text…) until the person speaks again
  let reply: HTMLElement | null = null;
  type Steps = { box: HTMLDetailsElement; head: HTMLElement; list: HTMLElement; names: Map<string, number>; waiting: HTMLDetailsElement[]; byId: Map<string, HTMLDetailsElement>; failed: boolean };
  let steps: Steps | null = null;

  /** What each reply said, as Markdown: its Copy button copies it (the steps left out). */
  const said = new WeakMap<HTMLElement, string[]>();
  function claudeReply(time: string): HTMLElement {
    if (reply) return reply;
    const copy = el("button", { className: "cc-copy", textContent: "Copy", title: "Copy this reply as Markdown" });
    const meta = el("div", { className: "cc-meta" }, [el("span", { textContent: `Claude${clock(time) ? ` · ${clock(time)}` : ""}` }), copy]);
    const body = el("div", { className: "cc-body" }, [meta]);
    said.set(body, []);
    copy.addEventListener("click", () => void navigator.clipboard?.writeText((said.get(body) ?? []).join("\n\n")).then(() => { copy.textContent = "Copied"; setTimeout(() => (copy.textContent = "Copy"), 1200); }));
    list.append(el("div", { className: "cc-msg cc-claude" }, [el("div", { className: "cc-avatar", textContent: "C", ariaHidden: "true" }), body]));
    return (reply = body);
  }
  function stepsHere(body: HTMLElement): Steps {
    if (steps) return steps;
    const box = el("details", { className: "cc-steps" }), head = el("summary"), inner = el("div", { className: "cc-step-list" });
    box.append(head, inner);
    body.append(box);
    return (steps = { box, head, list: inner, names: new Map(), waiting: [], byId: new Map(), failed: false });
  }
  function label(s: Steps) {
    const n = s.list.childElementCount;
    const names = [...s.names].map(([name, k]) => (k > 1 ? `${name} ×${k}` : name)).slice(0, 4).join(" · ");
    s.head.textContent = `${n} step${n === 1 ? "" : "s"}${names ? ` · ${names}` : ""}`;
    s.box.classList.toggle("failed", s.failed);
  }
  function step(cls: string, name: string, what: string, inside: Node | null): HTMLDetailsElement {
    const d = el("details", { className: `cc-step ${cls}` });
    d.append(el("summary", { title: what }, [el("span", { className: "cc-tool", textContent: name }), el("span", { className: "cc-what", textContent: what })]));
    if (inside) d.append(inside);
    return d;
  }

  function add(e: Entry) {
    // the summary Claude Code wrote when it compacted the conversation: folded, a line saying where the context restarted
    if (e.role === "summary") {
      reply = null; steps = null;
      const d = el("details", { className: "cc-summary", title: clock(e.time) });
      d.append(el("summary", { textContent: "Earlier conversation, summarised (the context was compacted here)" }));
      for (const b of e.blocks) if (b.kind === "text") d.append(text(b.text));
      list.append(d);
      return;
    }
    if (e.role === "user") {
      reply = null; steps = null;
      for (const b of e.blocks) {
        if (b.kind !== "text") continue;
        const said = cleanUser(b.text); // without Claude Code's reminders and command tags
        if (said) list.append(el("div", { className: "cc-msg cc-you", title: clock(e.time) }, [text(said)]));
      }
      return;
    }
    const body = claudeReply(e.time);
    for (const b of e.blocks) {
      if (b.kind === "text") { steps = null; body.append(text(b.text)); said.get(body)?.push(b.text); continue; }
      const s = stepsHere(body);
      if (b.kind === "thinking") s.list.append(step("cc-thinking", "Thinking", b.text.split("\n")[0], text(b.text)));
      else if (b.kind === "tool") {
        const d = step("", b.name, b.what, toolInput(b.name, b.input));
        s.list.append(d); s.waiting.push(d);
        if (b.id) s.byId.set(b.id, d);
        s.names.set(b.name, (s.names.get(b.name) ?? 0) + 1);
      } else {
        const answer = toolResult(b.text, b.error);
        // its own call by id (several tools run at once answer in any order), else the oldest waiting
        const to = (b.for && s.byId.get(b.for)) || s.waiting[0];
        if (to) s.waiting.splice(s.waiting.indexOf(to), 1);
        if (to) to.append(answer); else s.list.append(step("", "Answer", b.text.split("\n")[0], answer));
        if (b.error) { (to ?? s.list.lastElementChild)?.classList.add("failed"); s.failed = true; }
      }
      label(s);
    }
  }

  // --- reading ---------------------------------------------------------------------------------------------------
  let grewAt = 0;
  let id = "", size = 0, busy = false, stopped = false, timer: ReturnType<typeof setTimeout> | undefined, whole = false;
  const nearBottom = () => scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 160;
  const toEnd = () => { scroller.scrollTop = scroller.scrollHeight; requestAnimationFrame(() => requestAnimationFrame(() => { scroller.scrollTop = scroller.scrollHeight; })); };
  scroller.addEventListener("scroll", () => { if (nearBottom()) jump.classList.remove("on"); });
  jump.addEventListener("click", () => { jump.classList.remove("on"); toEnd(); });
  // the place kept when the text changes size (the tab zoomed, the window resized): at the end it stays at the end, else
  // the first message shown stays where it was — an anchor, not a pixel offset, so messages added below never move it
  let anchor: { end: boolean; at: Element | null; top: number } = { end: true, at: null, top: 0 };
  const note = () => {
    const top = scroller.getBoundingClientRect().top;
    const at = [...list.children].find((c) => c.getBoundingClientRect().bottom > top) ?? null;
    anchor = { end: nearBottom(), at, top: at ? at.getBoundingClientRect().top - top : 0 };
  };
  scroller.addEventListener("scroll", note, { passive: true });
  new ResizeObserver(() => {
    if (anchor.end) { scroller.scrollTop = scroller.scrollHeight; return; }
    if (anchor.at?.isConnected) scroller.scrollTop += anchor.at.getBoundingClientRect().top - scroller.getBoundingClientRect().top - anchor.top;
  }).observe(list);

  function reset() { size = 0; reply = null; steps = null; list.replaceChildren(); }
  async function read() {
    if (busy || stopped || (!id && !tab)) return;
    busy = true;
    try {
      for (;;) {
        const first = size === 0;
        const p = (await atlas.helper.call("transcript", { ...(tab ? { tab } : { id }), from: size, tail: first && !whole ? TAIL_BYTES : 0 })) as Piece;
        if (stopped) return;
        if (tab && p.id && id && p.id !== id) { id = p.id; reset(); continue; } // the tab moved to another conversation (/clear)
        id = p.id || id;
        if (p.restart) reset();
        if (first && p.skipped > 0) {
          const more = el("button", { className: "cc-btn cc-earlier", textContent: `Show the earlier part (${(p.skipped / 1048576).toFixed(p.skipped < 10 << 20 ? 1 : 0)} MB)` });
          more.addEventListener("click", () => { whole = true; reset(); void read(); });
          list.append(more);
        }
        const stick = first || nearBottom();
        for (const e of p.entries) add(e);
        if (p.size > size && !first) grewAt = Date.now();
        size = p.size;
        list.append(typing); // always last
        if (!list.querySelector(".cc-msg") && !list.querySelector(".cc-empty")) list.append(el("div", { className: "cc-empty", textContent: "Nothing said in this conversation yet." }));
        else if (list.querySelector(".cc-msg")) list.querySelector(".cc-empty")?.remove();
        if (stick) toEnd(); else if (p.entries.length) jump.classList.add("on");
        if (!p.more) break;
      }
    } catch (e) {
      sub.textContent = `Not read: ${(e as Error).message ?? e}`;
    } finally { busy = false; }
  }

  let known: Conversation[] = [];
  async function look() {
    try {
      const { folder, list: all } = (await atlas.helper.call("conversations", {})) as { folder: string; list: Conversation[] };
      if (stopped) return;
      known = all;
      const mine = all.find((c) => c.id === id);
      if (tab) { title.textContent = mine?.title || "Claude"; sub.textContent = mine ? `updated ${clock(new Date(mine.modified).toISOString())}` : ""; return; }
      const shown = picker.value;
      picker.replaceChildren(...all.map((c) => el("option", { value: c.id, textContent: `${c.title || "(untitled)"} · ${new Date(c.modified).toLocaleString([], { dateStyle: "short", timeStyle: "short" })}` })));
      if (!all.length) { title.textContent = "Claude"; sub.textContent = ""; list.replaceChildren(el("div", { className: "cc-empty", textContent: `No Claude conversation in this vault yet (${folder}).` })); return; }
      const next = follow.checked || !all.some((c) => c.id === shown) ? all[0].id : shown;
      picker.value = next;
      const c = all.find((x) => x.id === next)!;
      title.textContent = c.title || "Claude";
      sub.textContent = `updated ${clock(new Date(c.modified).toISOString())}`;
      if (next !== id) { id = next; whole = false; reset(); await read(); }
    } catch (e) {
      sub.textContent = `Not read: ${(e as Error).message ?? e}`;
    }
  }

  picker.addEventListener("change", () => { follow.checked = false; void look(); });
  follow.addEventListener("change", () => { if (follow.checked) void look(); });
  // shown in a pop-up (main.js): closing it is going back; from a tab, that tab is brought to the front too
  // [ and ]: your previous / next message; End: the latest
  root.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey || (e.target as HTMLElement).closest("input, select, textarea")) return;
    if (e.key === "End") { toEnd(); e.preventDefault(); return; }
    if (e.key !== "[" && e.key !== "]") return;
    const mine = [...list.querySelectorAll<HTMLElement>(".cc-you")];
    const top = scroller.getBoundingClientRect().top + 8;
    const next = e.key === "]" ? mine.find((m) => m.getBoundingClientRect().top > top + 4) : mine.reverse().find((m) => m.getBoundingClientRect().top < top - 4);
    if (!next) return;
    e.preventDefault();
    scroller.scrollTop += next.getBoundingClientRect().top - top;
    for (const m of list.querySelectorAll(".cc-here")) m.classList.remove("cc-here");
    next.classList.add("cc-here");
    setTimeout(() => next.classList.remove("cc-here"), 900);
  });
  const goBack = () => { atlas.pane?.close(); if (tab) window.dispatchEvent(new CustomEvent(SHOW_TAB, { detail: tab })); };
  back.addEventListener("click", goBack);
  root.addEventListener(BACK, goBack);
  void known;

  /** Working: the conversation's file grew a moment ago (Claude writes each step as it goes). */
  const state = el("span", { className: "cc-state" }, [el("span", { className: "cc-dot" }), el("span")]);
  sub.before(state); sub.remove(); state.append(sub);
  function showState(): void {
    const working = Date.now() - grewAt < 6000;
    state.classList.toggle("working", working);
    typing.classList.toggle("on", working);
    sub.hidden = working; // "updated 12:03" while idle
    (state.children[1] as HTMLElement).textContent = working ? "working…" : sub.textContent ? "idle ·" : "";
    if (working && nearBottom()) toEnd();
  }
  let n = 0;
  const tick = async () => {
    if (stopped) return;
    // the file every second; the list (titles, which is newest) every 5 s, and once the first read has named the
    // conversation (its title at once, not 5 s later)
    const named = !!id;
    if (n++ % 5 === 0) await look();
    if (tab || id) await read();
    if (!named && id) await look();
    showState();
    timer = setTimeout(tick, EVERY_MS);
  };
  void tick();
  return () => { stopped = true; clearTimeout(timer); };
}
