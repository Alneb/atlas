// The AI agents the plugins declare (`[[agent]]`, agent_terminals.rs; docs/refactor/REFACTOR-agents-as-plugins.md):
// the list the + menus offer, and what "send the selection" types into one.
import type { AgentDecl } from "./gen/AgentDecl";
import { plugins, pluginOn } from "./plugins.svelte";
import { profileNames, splitRef } from "./agent-chat/profiles";

export type Agent = AgentDecl & {
  plugin: string;
  /** `<plugin>/<id>`, or `<plugin>/<id>@<profile>` for one of its profiles: a terminal spec's `agent` */
  ref: string;
  /** the profile's name ("" for the plugin's own settings) */
  profile: string;
};

/** The agents of the plugins that are on, in plugin order: each with its plugin's settings, then one per profile
 *  ("Claude · work", agent_terminals.rs `with_profile`). */
export function agentsOn(): Agent[] {
  return plugins.list.filter(pluginOn).flatMap((p) => (p.agents ?? []).flatMap((a) => {
    const ref = `${p.id}/${a.id}`;
    const own: Agent = { ...a, plugin: p.id, ref, profile: "" };
    return [own, ...profileNames(p.settings ?? {}, a.profiles).map((name) => ({ ...own, ref: `${ref}@${name}`, profile: name, title: `${a.title} · ${name}` }))];
  }));
}

/** The agent a terminal tab runs: the one it names (a profile since renamed or removed: the agent with its plugin's
 *  settings, as the core starts it), else (a tab of the "claude" preset saved without one) what the core starts for it
 *  — the `claude` agent, else the first declared (agent_terminals.rs `for_tab`). `among`: the agents to look in
 *  (default: every one that is on). */
export function agentOfTab(t: { preset: string; agent?: string }, among: Agent[] = agentsOn()): Agent | undefined {
  if (t.agent) return among.find((a) => a.ref === t.agent) ?? among.find((a) => a.ref === splitRef(t.agent!)[0]);
  return t.preset === "claude" ? among.find((a) => a.id === "claude" && !a.profile) ?? among[0] : undefined;
}

/** The agent's `send_selection` pattern filled: `{path}`, `{from}`, `{to}`. Without lines (the whole file),
 *  what lies between `{path}` and the end of `{to}` is left out (`@{path}#L{from}-{to} ` → `@notes/a.md `). */
export function fillSelection(pattern: string, path: string, lines?: { from: number; to: number }): string {
  let p = pattern;
  if (!lines) {
    const at = p.indexOf("{path}"), end = p.lastIndexOf("{to}");
    if (at >= 0 && end > at) p = p.slice(0, at + "{path}".length) + p.slice(end + "{to}".length);
  }
  return p.replaceAll("{path}", path).replaceAll("{from}", String(lines?.from ?? "")).replaceAll("{to}", String(lines?.to ?? ""));
}
