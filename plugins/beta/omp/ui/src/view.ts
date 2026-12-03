// omp's rendered conversation: the shared agent chat (ui/src/lib/agent-chat) over omp's own session file, read by this
// plugin's helper (engine/src/lib.rs). Drawn as an omp tab's face (`atlas.terminal.face`), where it talks to the bridge
// running inside that omp (extension/atlas.ts): the working bar follows what omp says it does, the header has the model
// and thinking menus and Compact, and a prompt goes to omp itself (queued by omp as a follow-up while it works). Without
// the bridge (an omp started outside Atlas) it falls back to typing into the terminal, as the Claude and Codex views do.
// In a tab of its own (Super+Alt+K outside an omp tab) it follows this vault's newest omp session, read-only.
import type { PluginApi } from "../../../../../ui/src/lib/plugin-api";
import { mountChat } from "../../../../../ui/src/lib/agent-chat/chat";
import type { ChatSource, Control, Piece } from "../../../../../ui/src/lib/agent-chat/types";
import { splitRef, withProfile } from "../../../../../ui/src/lib/agent-chat/profiles";
import { parseAskForm } from "./ask-form";

/** omp's `ask` tool carries its question as an HTML form (`arguments.html`); the shared chat renders a `questions`
 *  array, so each ask block is given one parsed from its form (ask-form.ts). The html is kept for anything else. */
function withAskQuestions(p: Piece): Piece {
  for (const e of p.entries ?? []) for (const b of e.blocks ?? []) {
    if (b.kind === "tool" && b.name === "ask" && b.input && typeof b.input.html === "string" && !Array.isArray(b.input.questions)) {
      const questions = parseAskForm(b.input.html);
      if (questions) b.input = { ...b.input, questions };
    }
  }
  return p;
}

/** omp's own commands, offered after `/` (typed into its terminal). */
const BUILT_IN: [string, string][] = [
  ["new", "start a new conversation"], ["resume", "go back to an earlier conversation"], ["compact", "summarise the conversation to free context"],
  ["model", "choose the model"], ["settings", "omp's settings"], ["tree", "the conversation's branches"], ["fork", "branch from an earlier message"],
  ["export", "save the conversation as HTML"], ["share", "share the conversation by link"], ["copy", "copy the last answer"],
  ["session", "this session's file, tokens and cost"], ["hotkeys", "omp's keys"], ["login", "sign in to a provider"], ["reload", "reload extensions and skills"],
];

/** What the bridge adds to a piece (the helper's `omp`). */
interface Bridge { bridge: boolean; model?: string; thinking?: string; levels?: string[]; models?: { value: string; label: string; hint?: string }[] }

export default async function view(host: HTMLElement, atlas: PluginApi): Promise<() => void> {
  const link = atlas.pane?.terminal;
  let arg: { tab?: string; id?: string } = {};
  try { arg = JSON.parse(atlas.arg ?? "{}") ?? {}; } catch { /* "conversation": the newest */ }
  // a profile's tab runs with that profile's settings (its agent folder: where its sessions are)
  const settings = withProfile(atlas.plugin.settings, "profiles", splitRef(link?.agent ?? "")[1]);
  let id = arg.id ?? "";
  const tab = arg.tab || "";
  if (!tab && !id) {
    const found = (await atlas.helper.call("conversations", { settings }).catch(() => null)) as { list?: { id: string }[] } | null;
    id = found?.list?.[0]?.id ?? "";
  }
  const control = async (cmd: string, more: Record<string, unknown> = {}): Promise<boolean> => {
    if (!tab) return false;
    const r = (await atlas.helper.call("control", { tab, cmd, ...more, settings }).catch(() => null)) as { ok?: boolean } | null;
    return !!r?.ok;
  };
  const short = (m: string) => m.split("/").pop() ?? m;
  const source: ChatSource = {
    name: "omp",
    stopKeys: "\x1b",
    commands: BUILT_IN.map(([name, hint]) => ({ name, hint })),
    read: async (from, tail, wait) => {
      if (!tab && !id) return { id: "", size: 0, length: 0, skipped: 0, restart: false, more: false, entries: [] };
      return withAskQuestions((await atlas.helper.call("transcript", { ...(tab ? { tab } : { id }), settings, from, tail, wait }, { timeout: 30 })) as Piece);
    },
    send: link && tab ? (text) => control("prompt", { text }) : undefined,
    controls: (p) => {
      const b = (p as Piece & { omp?: Bridge }).omp;
      if (!b?.bridge || !link) return [];
      const out: Control[] = [];
      if (b.models?.length) out.push({
        id: "model", label: short(b.model ?? "model"), value: b.model, title: `The model: ${b.model ?? "?"}\nClick: another of the models omp may use`,
        choices: b.models, run: (v) => void control("model", { value: v }),
      });
      if (b.levels?.length) out.push({
        id: "thinking", label: b.thinking || "thinking", value: b.thinking, title: "How hard the model thinks (omp's thinking level)",
        choices: b.levels.map((l) => ({ value: l, label: l })), run: (v) => void control("thinking", { value: v }),
      });
      out.push({ id: "compact", label: "Compact", title: "Compact the conversation now (omp's /compact): frees context, keeps the task", run: async () => { await control("compact"); } });
      return out;
    },
  };
  return mountChat(host, atlas, source, link);
}
