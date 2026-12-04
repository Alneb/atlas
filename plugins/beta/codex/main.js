// Codex in Atlas (README.md): its tabs' Rendered face (view.js, the shared agent chat; Super+Alt+K flips between it and
// the terminal) and the plan's limits in the status bar — "Codex 12 %", the 5-hour window — read from what Codex itself
// writes in its newest session (the helper's `limits`), so nothing is asked of OpenAI's servers.

// @ts-check
/** @typedef {{ kind?: string; label: string; percent: number; resets_at?: number; weekly?: boolean }} CxLimit */
/** @typedef {{ limits?: CxLimit[]; plan?: string; credits?: { has?: boolean; unlimited?: boolean; balance?: number }; error?: string; as_of?: number }} Limits */

/** When a limit's window ends, in words ("resets in 12 min", "resets at 14:30", "resets Mon 3 Nov"); "" if unknown.
 *  @param {number} [ms] */
function resetText(ms) {
  if (!ms) return "";
  const d = new Date(ms), mins = Math.round((ms - Date.now()) / 60_000);
  if (mins < 0) return "reset since";
  if (mins < 60) return `resets in ${mins} min`;
  if (mins < 24 * 60) return `resets at ${d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
  return `resets ${d.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" })}`;
}
/** @param {number} ms */
const ago = (ms) => { const m = Math.round((Date.now() - ms) / 60_000); return m < 1 ? "just now" : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} days ago`; };

/** @param {import("../../../ui/src/lib/plugin-api").PluginApi} atlas */
export function register(atlas) {
  const settings = () => atlas.plugin.settings;
  // the rendered conversation: the tabs' other face (API 39); outside a Codex tab, in a tab of its own
  /** @param {string} [session] */
  const rendered = (session) => atlas.openView(session ? JSON.stringify({ tab: session }) : "conversation", { title: "Codex, rendered", icon: "terminal" });
  if ((atlas.version ?? 0) >= 39 && typeof atlas.terminal?.face === "function") {
    atlas.terminal.face({ id: "rendered", title: "Rendered", icon: "file-text", view: "view.js", first: atlas.plugin.settings.open_on === "rendered" });
  }
  atlas.registerCommand({
    id: "conversation", title: "Codex: rendered conversation ⇄ terminal",
    run: () => {
      const pane = /** @type {HTMLElement | null | undefined} */ (document.activeElement?.closest?.(".term-pane[data-agent]"));
      const other = /** @type {HTMLElement | null | undefined} */ (pane?.querySelector?.(".term-faces button[role=tab]:not(.on)"));
      if (other) { other.click(); return; }
      rendered(pane?.dataset.agentSession);
    },
  });

  // Each Codex home its limits are read from: the plugin's own, then each profile with an account of its own (the
  // `profiles` cards: a card's empty account keeps the plugin's), one per folder.
  function homes() {
    const s = settings();
    const out = [{ name: "", settings: s }];
    const seen = new Set([String(s.account ?? "").trim()]);
    for (const card of Array.isArray(s.profiles) ? s.profiles : []) {
      const account = String(card?.account ?? "").trim();
      const name = String(card?.name ?? "").trim();
      if (!name || !account || seen.has(account)) continue;
      seen.add(account);
      out.push({ name, settings: { ...s, account } });
    }
    return out;
  }

  // the limits: one cell (the fullest 5-hour window of any home), its tooltip each home's windows with when they
  // reset, a notice once per window past `warn`
  const cell = atlas.shell.statusItem({ id: "limits", text: "", title: "Codex limits", run: () => void look(true) });
  /** @type {Set<string>} */
  const told = new Set();
  let looking = false;
  /** @param {boolean} [asked] */
  async function look(asked) {
    if (looking) return;
    looking = true;
    try {
      const all = await Promise.all(homes().map(async (h) => ({ ...h, r: /** @type {Limits} */ (await atlas.helper.call("limits", { settings: h.settings }, { timeout: 20 }).catch((e) => ({ error: e.message ?? String(e) }))) })));
      const many = all.length > 1;
      const warn = Number(settings().warn ?? 80);
      const lines = [`Codex — the plan's limits`];
      /** @type {{ name: string; l: CxLimit } | null} */
      let top = null;
      for (const { name, r } of all) {
        const limits = r?.limits ?? [];
        const plan = r?.plan ? ` · ${r.plan}` : "";
        const credits = r?.credits?.has ? ` · credits${r.credits.unlimited ? " unlimited" : r.credits.balance ? ` ${r.credits.balance}` : ""}` : "";
        if (many) lines.push("", `${name || "Codex's own home"}${plan}${credits}`);
        else if (plan || credits) lines.push(`${plan}${credits}`.replace(/^ · /, ""));
        if (r?.error) { lines.push(`    not read: ${r.error}`); continue; }
        if (!limits.length) { lines.push("    none reported yet: they come with Codex's first answer"); continue; }
        for (const l of limits) {
          lines.push(`    ${l.label.padEnd(8)} ${String(Math.round(l.percent)).padStart(3)} %   ${resetText(l.resets_at)}`);
          if (!l.weekly && (!top || l.percent > top.l.percent)) top = { name, l };
          const key = `${name}:${l.label}:${l.resets_at ?? ""}`;
          if (l.percent >= warn && !told.has(key)) { told.add(key); atlas.toast(`Codex${name ? ` (${name})` : ""}: ${Math.round(l.percent)} % of the ${l.label} limit used`, resetText(l.resets_at), "info"); }
        }
        if (r?.as_of) lines.push(`    as Codex reported them ${ago(r.as_of)}`);
      }
      lines.push("", "Click: read them again");
      if (!top) {
        cell.set(asked ? "Codex" : "", lines.join("\n"));
        if (asked) atlas.toast("Codex limits", "None reported yet: Codex writes them as it answers.");
        return;
      }
      cell.set(`${top.l.percent >= warn ? "⚠ " : ""}Codex ${Math.round(top.l.percent)} %${many && top.name ? ` · ${top.name}` : ""}`, lines.join("\n"));
      if (asked) atlas.toast("Codex limits", lines.slice(1, -2).join("\n"));
    } catch (e) {
      cell.set("Codex ?", `Limits not read: ${e instanceof Error ? e.message : e}`);
    } finally { looking = false; }
  }
  const every = Math.max(0, Number(settings().every ?? 2));
  const first = setTimeout(() => void look(false), 4000);
  const timer = every > 0 ? setInterval(() => void look(false), every * 60_000) : null;
  return () => { clearTimeout(first); if (timer) clearInterval(timer); };
}
