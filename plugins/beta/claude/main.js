// Claude usage in the status bar (README.md); a Claude tab's Rendered face draws its conversation (view.js, from ui/src/view.ts): "Claude 42 %" — the session limit of the account Atlas's Claude runs
// as (the helper's `in_use`, engine/src/lib.rs) — and its limits on hover; a click looks again and shows the report
// (usage.js, a dialog: each account's limits as bars).

// @ts-check
/** @typedef {{ kind: string; label: string; percent: number; resets_at?: string; weekly?: boolean }} Limit */
/** @typedef {{ name: string; folder: string; limits: Limit[]; current?: boolean; credits?: boolean; stale?: number; error?: string }} Account */

/** When a limit's window ends, in words ("resets in 12 min", "resets at 14:30", "resets Mon 3 Nov"); "" if unknown.
 *  @param {string} [iso] */
export function resetText(iso) {
  if (!iso) return "";
  const d = new Date(iso), mins = Math.round((d.getTime() - Date.now()) / 60_000);
  if (mins < 0) return "";
  if (mins < 60) return `resets in ${mins} min`;
  if (mins < 24 * 60) return `resets at ${d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
  return `resets ${d.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" })}`;
}

/** @param {import("../../../ui/src/lib/plugin-api").PluginApi} atlas */
export function register(atlas) {
  const cell = atlas.shell.statusItem({ id: "usage", text: "Claude …", title: "Claude usage", run: () => void look(true) });
  // A limit is announced once per window, also across restarts. The key leaves out resets_at: the endpoint moves it
  // by a fraction of a second on every look, so a key holding it was new each time (a notice every 2 min).
  const STORE = "atlas.claude.warned";
  /** @type {Record<string, number>} "folder:kind" → the window's end (ms), 0 unknown */
  const warned = (() => { try { return JSON.parse(localStorage.getItem(STORE) ?? "{}") ?? {}; } catch { return {}; } })();
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(warned)); } catch { /* storage off: once per run */ } };
  /** @param {Account} a @param {Limit} l @param {number} warn */
  function announce(a, l, warn) {
    const key = `${a.folder}:${l.kind}`;
    if (l.percent < warn) { if (key in warned) { delete warned[key]; save(); } return; } // below again (a new window): re-armed
    if (a.stale || (key in warned && (!warned[key] || Date.now() < warned[key]))) return; // old numbers, or this window was announced
    warned[key] = Date.parse(l.resets_at ?? "") || 0;
    save();
    atlas.toast(`Claude: ${Math.round(l.percent)} % of the ${l.label} used`, `${a.name}${when(l.resets_at) ? ` — ${when(l.resets_at)}` : ""}`, "info");
  }
  const when = resetText;
  let looking = false;
  /** @param {boolean} [asked] */
  async function look(asked) {
    if (looking) return;
    looking = true;
    try {
      const { accounts } = /** @type {{ accounts: Account[] }} */ (await atlas.helper.call("usage", {}, { timeout: 30 }));
      const warn = Number(atlas.plugin.settings.warn ?? 80);
      const sessions = accounts.flatMap((a) => a.limits.filter((l) => !l.weekly).map((l) => ({ a, l })));
      sessions.sort((x, y) => y.l.percent - x.l.percent);
      const top = sessions.find((s) => s.a.current) ?? sessions[0];
      const many = accounts.length > 1;
      // per account: its name (the one Atlas's Claude runs as marked), then a row per limit with when it resets
      const lines = accounts.flatMap((a) => {
        const head = `${a.current && many ? "▸ " : ""}${a.name}${a.current && many ? " (Atlas's Claude)" : ""}${a.credits ? " · usage credits on" : ""}${a.stale ? ` · as of ${a.stale} min ago` : ""}`;
        if (a.error) return [head, `    ${a.error}`];
        const rows = a.limits.map((l) => `    ${l.label.padEnd(16)} ${String(Math.round(l.percent)).padStart(3)} %   ${when(l.resets_at)}`);
        return [head, ...(rows.length ? rows : ["    no limits reported"])];
      });
      lines.push("", "Click: every account's usage");
      if (!top) cell.set(accounts.some((a) => a.error) ? "Claude ?" : "Claude", lines.join("\n") || "No Claude account found on this computer");
      else cell.set(`${top.l.percent >= warn ? "⚠ " : ""}Claude ${Math.round(top.l.percent)} %${many ? ` · ${top.a.name}` : ""}`, lines.join("\n"));
      for (const { a, l } of sessions) if (a.current) announce(a, l, warn);
      // tall enough for every account's limits without a scrollbar: a header, then one row per limit
      if (asked && (atlas.version ?? 0) >= 23) void atlas.openDialog(undefined, { title: "Claude usage", width: 520, height: Math.min(640, 170 + accounts.reduce((h, a) => h + 64 + 46 * Math.max(1, a.limits.length), 0)), view: "usage.js" });
      else if (asked) atlas.toast("Claude usage", lines.join("\n"));
    } catch (e) {
      cell.set("Claude ?", `Usage not read: ${e instanceof Error ? e.message : e}`);
    } finally { looking = false; }
  }
  atlas.registerCommand({ id: "show", title: "Claude: show usage", run: () => void look(true) });
  // The conversation drawn as a chat (view.js, the shared agent chat): in a Claude tab it is the tab's other face (API
  // 39: the switch at the top of the tab, its prompt typing into the running `claude`); Super+Alt+K flips between the
  // two. Outside a Claude tab the key opens the conversation Claude wrote to last, in a tab of its own (read-only).
  // On an older app, the API 36 button opens that tab's conversation beside it.
  const faces = (atlas.version ?? 0) >= 39 && typeof atlas.terminal?.face === "function";
  /** @param {string} [session] */
  const rendered = (session) => atlas.openView(session ? JSON.stringify({ tab: session }) : "conversation", { title: "Claude, rendered", icon: "claude" });
  if (faces) atlas.terminal.face({ id: "rendered", title: "Rendered", icon: "file-text", view: "view.js", first: atlas.plugin.settings.open_on === "rendered" });
  else if ((atlas.version ?? 0) >= 36 && atlas.terminal?.button) {
    atlas.terminal.button({ id: "rendered", title: "Rendered conversation (Super+Alt+K)", icon: "file-text", run: (tab) => rendered(tab.session) });
  }
  atlas.registerCommand({
    id: "conversation", title: "Claude: rendered conversation ⇄ terminal", keys: "Super+Alt+K",
    run: () => {
      const at = document.activeElement;
      // in a Claude tab: the other face (its switch's button not on)
      const pane = /** @type {HTMLElement | null | undefined} */ (at?.closest?.(".term-pane[data-agent]"));
      const other = /** @type {HTMLElement | null | undefined} */ (pane?.querySelector?.(".term-faces button[role=tab]:not(.on)"));
      if (other) { other.click(); return; }
      rendered(pane?.dataset.agentSession);
    },
  });
  const every = Math.max(0, Number(atlas.plugin.settings.every ?? 2));
  const first = setTimeout(() => void look(false), 3000);
  const timer = every > 0 ? setInterval(() => void look(false), every * 60_000) : null;
  return () => { clearTimeout(first); if (timer) clearInterval(timer); };
}
