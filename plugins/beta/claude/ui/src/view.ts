// Claude's rendered conversation: the shared agent chat (ui/src/lib/agent-chat) over Claude Code's own transcript,
// read by this plugin's helper (engine/src/transcript.rs). Drawn as a Claude tab's face (`atlas.terminal.face`: the
// switch at the top of the tab), where its prompt types into the running `claude`; or in a tab of its own (Super+Alt+K
// outside a Claude tab), following the conversation Claude wrote to last, read-only.
import type { PluginApi } from "../../../../../ui/src/lib/plugin-api";
import { mountChat } from "../../../../../ui/src/lib/agent-chat/chat";
import type { ChatSource, Piece } from "../../../../../ui/src/lib/agent-chat/types";

/** Claude Code's own commands, offered after `/` (the vault's and the account's custom ones are added from the helper). */
const BUILT_IN: [string, string][] = [
  ["clear", "start a new conversation"], ["compact", "summarise the conversation to free context"], ["context", "what fills the context"],
  ["model", "choose the model"], ["resume", "go back to an earlier conversation"], ["rewind", "go back to an earlier point"],
  ["memory", "edit CLAUDE.md memory"], ["init", "write a CLAUDE.md for this folder"], ["review", "review a pull request"],
  ["agents", "manage sub-agents"], ["mcp", "MCP servers and their tools"], ["permissions", "what Claude may do unasked"],
  ["hooks", "manage hooks"], ["config", "settings"], ["status", "version, model, account"], ["usage", "plan usage"],
  ["cost", "this session's cost"], ["todos", "the current to-do list"], ["export", "save the conversation"],
  ["add-dir", "let Claude work in another folder"], ["doctor", "check the installation"], ["help", "every command"],
];

export default async function view(host: HTMLElement, atlas: PluginApi): Promise<() => void> {
  const link = atlas.pane?.terminal;
  let arg: { tab?: string; id?: string } = {};
  try { arg = JSON.parse(atlas.arg ?? "{}") ?? {}; } catch { /* "conversation": the latest */ }
  let id = arg.id ?? "";
  const tab = arg.tab || "";
  if (!tab && !id) {
    const found = (await atlas.helper.call("conversations", {}).catch(() => null)) as { list?: { id: string }[] } | null;
    id = found?.list?.[0]?.id ?? "";
  }
  const custom = (await atlas.helper.call("slash_commands", {}).catch(() => [])) as { name: string; hint?: string }[];
  const source: ChatSource = {
    name: "Claude",
    stopKeys: "\x1b",
    commands: [...(Array.isArray(custom) ? custom : []), ...BUILT_IN.map(([name, hint]) => ({ name, hint }))],
    read: async (from, tail, wait) => {
      if (!tab && !id) return { id: "", size: 0, length: 0, skipped: 0, restart: false, more: false, entries: [] };
      const p = (await atlas.helper.call("transcript", { ...(tab ? { tab } : { id }), from, tail, wait }, { timeout: 30 })) as Piece;
      return p;
    },
  };
  return mountChat(host, atlas, source, link);
}
