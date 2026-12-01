// Codex in Atlas (README.md): its tabs' Rendered face (view.js, the shared agent chat; Super+Alt+K flips between it and
// the terminal) and the plan's limits in the status bar — "Codex 12 %", the 5-hour window — read from what Codex itself
// writes in its newest session (the helper's `limits`), so nothing is asked of OpenAI's servers.

/** When a limit's window ends, in words ("resets in 12 min", "resets at 14:30", "resets Mon 3 Nov"); "" if unknown. */
function resetText(ms) {
  if (!ms) return "";
  const d = new Date(ms), mins = Math.round((ms - Date.now()) / 60_000);
  if (mins < 0) return "reset since";
  if (mins < 60) return `resets in ${mins} min`;
  if (mins < 24 * 60) return `resets at ${d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
  return `resets ${d.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" })}`;
}
const ago = (ms) => { const m = Math.round((Date.now() - ms) / 60_000); return m < 1 ? "just now" : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} days ago`; };

export function register(atlas) {
  const settings = () => atlas.plugin.settings;
  // the rendered conversation: the tabs' other face (API 39); outside a Codex tab, in a tab of its own
  const rendered = (session) => atlas.openView(session ? JSON.stringify({ tab: session }) : "conversation", { title: "Codex, rendered", icon: "terminal" });
  if ((atlas.version ?? 0) >= 39 && typeof atlas.terminal?.face === "function") {
    atlas.terminal.face({ id: "rendered", title: "Rendered", icon: "file-text", view: "view.js" });
  }
  atlas.registerCommand({
    id: "conversation", title: "Codex: rendered conversation ⇄ terminal",
    run: () => {
      const pane = document.activeElement?.closest?.(".term-pane[data-agent]");
      const other = pane?.querySelector?.(".term-faces button[role=tab]:not(.on)");
      if (other) { other.click(); return; }
      rendered(pane?.dataset.agentSession);
    },
  });

  // the limits: one cell, its tooltip every window with when it resets, a notice once per window past `warn`
  const cell = atlas.shell.statusItem({ id: "limits", text: "", title: "Codex limits", run: () => void look(true) });
  const told = new Set();
  let looking = false;
  async function look(asked) {
    if (looking) return;
    looking = true;
    try {
      const r = await atlas.helper.call("limits", { settings: settings() }, { timeout: 20 });
      const limits = r?.limits ?? [];
      const warn = Number(settings().warn ?? 80);
      if (!limits.length) {
        cell.set(asked ? "Codex" : "", "Codex has not reported its limits yet: they come with its first answer in a session");
        if (asked) atlas.toast("Codex limits", "None reported yet: Codex writes them as it answers.");
        return;
      }
      const top = limits[0];
      const rows = limits.map((l) => `${l.label.padEnd(8)} ${String(Math.round(l.percent)).padStart(3)} %   ${resetText(l.resets_at)}`);
      const tip = [`Codex — the plan's limits`, ...rows, "", `As Codex reported them ${ago(r.as_of)}`, "Click: read them again"].join("\n");
      cell.set(`${top.percent >= warn ? "⚠ " : ""}Codex ${Math.round(top.percent)} %`, tip);
      for (const l of limits) {
        const key = `${l.label}:${l.resets_at ?? ""}`;
        if (l.percent >= warn && !told.has(key)) { told.add(key); atlas.toast(`Codex: ${Math.round(l.percent)} % of the ${l.label} limit used`, resetText(l.resets_at), "info"); }
      }
      if (asked) atlas.toast("Codex limits", rows.join("\n"));
    } catch (e) {
      cell.set("Codex ?", `Limits not read: ${e.message ?? e}`);
    } finally { looking = false; }
  }
  const every = Math.max(0, Number(settings().every ?? 2));
  const first = setTimeout(() => void look(false), 4000);
  const timer = every > 0 ? setInterval(() => void look(false), every * 60_000) : null;
  return () => { clearTimeout(first); if (timer) clearInterval(timer); };
}
