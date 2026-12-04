// omp in Atlas (README.md): its tabs' Rendered face (view.js, the shared agent chat, talking to the bridge inside omp;
// Super+Alt+K flips between it and the terminal) and what omp spends in the status bar — "omp $0.42", today's — summed
// by the helper from the cost omp writes with every request, so nothing is asked of any provider. A click opens the
// spend report (spend.js: the last two weeks as bars, the models that cost most).

// @ts-check
/** @typedef {{ hours?: [number, number][]; models?: [string, number][] }} Spend */

/** USD as a person reads it: $0.0042, $0.042, $4.20. @param {number} n */
export function usd(n) {
  return n >= 1 ? `$${n.toFixed(2)}` : n >= 0.01 ? `$${n.toFixed(3)}` : `$${n.toFixed(4)}`;
}

/** Today's key (local), as byDay writes it: "YYYY-MM-DD". @param {Date} [at] */
export function today(at = new Date()) {
  return `${at.getFullYear()}-${String(at.getMonth() + 1).padStart(2, "0")}-${String(at.getDate()).padStart(2, "0")}`;
}

/** The helper's hours ([[hour since 1970, USD]]) summed into local days: Map "YYYY-MM-DD" → USD.
 *  @param {[number, number][]} [hours] */
export function byDay(hours) {
  /** @type {Map<string, number>} */
  const days = new Map();
  for (const [h, c] of hours ?? []) {
    const key = today(new Date(h * 3_600_000));
    days.set(key, (days.get(key) ?? 0) + c);
  }
  return days;
}

/** @param {import("../../../ui/src/lib/plugin-api").PluginApi} atlas */
export function register(atlas) {
  const settings = () => atlas.plugin.settings;
  // the rendered conversation: the tabs' other face (API 39); outside an omp tab, in a tab of its own
  /** @param {string} [session] */
  const rendered = (session) => atlas.openView(session ? JSON.stringify({ tab: session }) : "conversation", { title: "omp, rendered", icon: "terminal" });
  if ((atlas.version ?? 0) >= 39 && typeof atlas.terminal?.face === "function") {
    atlas.terminal.face({ id: "rendered", title: "Rendered", icon: "file-text", view: "view.js", first: settings().open_on === "rendered" });
  }
  atlas.registerCommand({
    id: "conversation", title: "omp: rendered conversation ⇄ terminal",
    run: () => {
      const pane = /** @type {HTMLElement | null | undefined} */ (document.activeElement?.closest?.(".term-pane[data-agent]"));
      const other = /** @type {HTMLElement | null | undefined} */ (pane?.querySelector?.(".term-faces button[role=tab]:not(.on)"));
      if (other) { other.click(); return; }
      rendered(pane?.dataset.agentSession);
    },
  });

  // the spend: one cell (today's), its tooltip the week and the models, a notice once a day past the budget
  const cell = atlas.shell.statusItem({ id: "spend", text: "", title: "omp spend", run: () => void look(true) });
  const STORE = "atlas.omp.budget-told";
  let looking = false;
  /** @param {boolean} [asked] */
  async function look(asked) {
    if (looking) return;
    looking = true;
    try {
      const r = /** @type {Spend} */ (await atlas.helper.call("spend", { days: 31 }, { timeout: 30 }));
      const days = byDay(r.hours);
      const now = days.get(today()) ?? 0;
      let week = 0;
      for (let i = 0; i < 7; i++) week += days.get(today(new Date(Date.now() - i * 86_400_000))) ?? 0;
      const month = [...days.values()].reduce((s, c) => s + c, 0);
      const budget = Number(settings().budget ?? 0);
      const over = budget > 0 && now >= budget;
      const lines = [`omp — spent today ${usd(now)}`, `last 7 days ${usd(week)} · 31 days ${usd(month)}`];
      const top = (r.models ?? []).slice(0, 4);
      if (top.length) lines.push("", ...top.map(([m, c]) => `    ${usd(c).padStart(8)}  ${m}`));
      if (budget > 0) lines.push("", `daily budget ${usd(budget)}${over ? " — passed" : ""}`);
      lines.push("", "Click: the spend report");
      cell.set(month > 0 || asked ? `${over ? "⚠ " : ""}omp ${usd(now)}` : "", lines.join("\n"));
      if (over) {
        let told = "";
        try { told = localStorage.getItem(STORE) ?? ""; } catch { /* storage off: once per run */ }
        if (told !== today()) {
          try { localStorage.setItem(STORE, today()); } catch { /* as above */ }
          atlas.toast(`omp: ${usd(now)} spent today`, `past the daily budget of ${usd(budget)}`, "info");
        }
      }
      if (asked && (atlas.version ?? 0) >= 23) void atlas.openDialog(undefined, { title: "omp spend", width: 560, height: 520, view: "spend.js" });
      else if (asked) atlas.toast("omp spend", lines.slice(0, -2).join("\n"));
    } catch (e) {
      cell.set("omp ?", `Spend not read: ${e instanceof Error ? e.message : e}`);
    } finally { looking = false; }
  }
  const every = Math.max(0, Number(settings().every ?? 2));
  const first = setTimeout(() => void look(false), 5000);
  const timer = every > 0 ? setInterval(() => void look(false), every * 60_000) : null;
  return () => { clearTimeout(first); if (timer) clearInterval(timer); };
}
