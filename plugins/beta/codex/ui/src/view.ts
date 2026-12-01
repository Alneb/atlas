// Codex's rendered conversation: the shared agent chat (ui/src/lib/agent-chat) over Codex's own session file (its
// rollout), read by this plugin's helper (engine/src/lib.rs). Drawn as a Codex tab's face (`atlas.terminal.face`: the
// switch at the top of the tab), where its prompt types into the running `codex`; or in a tab of its own (Super+Alt+K
// outside a Codex tab), following this vault's newest Codex session, read-only.
import type { PluginApi } from "../../../../../ui/src/lib/plugin-api";
import { mountChat } from "../../../../../ui/src/lib/agent-chat/chat";
import type { ChatSource, Piece } from "../../../../../ui/src/lib/agent-chat/types";
import { splitRef, withProfile } from "../../../../../ui/src/lib/agent-chat/profiles";

/** Codex's own commands, offered after `/`. */
const BUILT_IN: [string, string][] = [
  ["model", "choose the model and its reasoning effort"], ["approvals", "what Codex may do without asking"],
  ["new", "start a new conversation"], ["resume", "go back to an earlier conversation"], ["compact", "summarise the conversation to free context"],
  ["diff", "the changes made, as a git diff"], ["review", "review the changes"], ["init", "write an AGENTS.md for this folder"],
  ["mention", "mention a file"], ["status", "the session's settings and token use"], ["mcp", "the MCP tools Codex has"],
  ["undo", "take back Codex's last change"], ["quit", "end the session"],
];

export default async function view(host: HTMLElement, atlas: PluginApi): Promise<() => void> {
  const link = atlas.pane?.terminal;
  let arg: { tab?: string; id?: string } = {};
  try { arg = JSON.parse(atlas.arg ?? "{}") ?? {}; } catch { /* "conversation": the newest */ }
  // a profile's tab runs with that profile's settings (its Codex home: where its sessions are)
  const settings = withProfile(atlas.plugin.settings, "profiles", splitRef(link?.agent ?? "")[1]);
  let id = arg.id ?? "";
  const tab = arg.tab || "";
  if (!tab && !id) {
    const found = (await atlas.helper.call("conversations", { settings }).catch(() => null)) as { list?: { id: string }[] } | null;
    id = found?.list?.[0]?.id ?? "";
  }
  const source: ChatSource = {
    name: "Codex",
    stopKeys: "\x1b",
    commands: BUILT_IN.map(([name, hint]) => ({ name, hint })),
    read: async (from, tail, wait) => {
      if (!tab && !id) return { id: "", size: 0, length: 0, skipped: 0, restart: false, more: false, entries: [] };
      const at = tab ? { tab, started: link?.started() ?? 0 } : { id };
      return (await atlas.helper.call("transcript", { ...at, settings, from, tail, wait }, { timeout: 30 })) as Piece;
    },
  };
  return mountChat(host, atlas, source, link);
}
