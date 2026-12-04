// The spend report in a dialog (atlas.openDialog with view "spend.js", from the status bar's omp cell): the last 14
// days as bars (today last, a day past the daily budget in red), the totals, and the models that cost most over 31 days.
// @ts-check
/** @typedef {import("../../../ui/src/lib/plugin-api").PluginApi} Atlas */
import { byDay, today, usd } from "./main.js";

/** @param {HTMLElement} host @param {Atlas} atlas */
export default function mount(host, atlas) {
  /** @param {string} tag @param {Record<string, any>} [props] @param {(Node|string)[]} [kids] @returns {any} */
  const el = (tag, props = {}, kids = []) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...kids);
    return e;
  };
  host.classList.add("os");
  const style = el("style", { textContent: `
    .os { display: flex; flex-direction: column; gap: 12px; height: 100%; min-height: 0; padding: 16px; box-sizing: border-box; background: var(--bg); color: var(--text); }
    .os p { margin: 0; }
    .os .hint, .os small { color: var(--text-muted); font-size: .9em; }
    .os .err { color: var(--danger, var(--red, #c33)); overflow-wrap: anywhere; }
    .os-sum { display: flex; gap: 18px; flex-wrap: wrap; }
    .os-sum div { display: flex; flex-direction: column; }
    .os-sum b { font-size: 1.35em; font-variant-numeric: tabular-nums; }
    .os-bars { display: grid; grid-template-columns: repeat(14, 1fr); gap: 4px; align-items: end; height: 120px; padding-top: 8px; border-bottom: 1px solid var(--border); }
    .os-bars span { display: block; background: var(--accent); border-radius: 3px 3px 0 0; min-height: 1px; }
    .os-bars span.over { background: var(--danger, var(--red, #c33)); }
    .os-bars span.today { outline: 1px solid var(--text-faint); outline-offset: 1px; }
    .os-days { display: grid; grid-template-columns: repeat(14, 1fr); gap: 4px; font-size: .72em; color: var(--text-faint); text-align: center; }
    .os-models { flex: 1; min-height: 0; overflow: auto; display: flex; flex-direction: column; gap: 4px; }
    .os-model { display: grid; grid-template-columns: 1fr 5.5em; gap: 8px; font-size: .92em; }
    .os-model code { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .os-model span { text-align: right; font-variant-numeric: tabular-nums; }
    .os-go { display: flex; justify-content: flex-end; gap: 8px; }
    .os-go button { padding: 6px 14px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg); color: var(--text); cursor: pointer; }
  ` });
  const said = el("p", { className: "hint", textContent: "Reading omp's sessions…" });
  const sum = el("div", { className: "os-sum" });
  const bars = el("div", { className: "os-bars", role: "img" });
  const labels = el("div", { className: "os-days" });
  const models = el("div", { className: "os-models" });
  const again = el("button", { textContent: "Look again" });
  const close = el("button", { textContent: "Close" });
  close.addEventListener("click", () => atlas.pane.close());
  host.append(style, said, sum, bars, labels, el("small", { textContent: "By model, last 31 days" }), models, el("div", { className: "os-go" }, [again, close]));

  let gone = false;
  async function look() {
    again.disabled = true;
    try {
      const r = /** @type {any} */ (await atlas.helper.call("spend", { days: 31 }, { timeout: 30 }));
      if (gone) return;
      const days = byDay(r.hours);
      const budget = Number(atlas.plugin.settings.budget ?? 0);
      /** @type {{ d: Date; usd: number }[]} */
      const last = [];
      for (let i = 13; i >= 0; i--) { const d = new Date(Date.now() - i * 86_400_000); last.push({ d, usd: days.get(today(d)) ?? 0 }); }
      const top = Math.max(budget, ...last.map((x) => x.usd), 1e-9);
      const week = last.slice(7).reduce((s, x) => s + x.usd, 0);
      const month = [...days.values()].reduce((/** @type {number} */ s, /** @type {number} */ c) => s + c, 0);
      const stat = (/** @type {string} */ label, /** @type {number} */ v) => el("div", {}, [el("small", { textContent: label }), el("b", { textContent: usd(v) })]);
      sum.replaceChildren(stat("Today", last[13].usd), stat("Last 7 days", week), stat("Last 31 days", month), ...(budget > 0 ? [stat("Daily budget", budget)] : []));
      bars.ariaLabel = `What omp spent each of the last 14 days, up to ${usd(top)}`;
      bars.replaceChildren(...last.map((x, i) => el("span", {
        className: `${budget > 0 && x.usd >= budget ? "over" : ""}${i === 13 ? " today" : ""}`,
        title: `${x.d.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" })}: ${usd(x.usd)}`,
        style: `height: ${Math.round((x.usd / top) * 100)}%`,
      })));
      labels.replaceChildren(...last.map((x) => el("span", { textContent: String(x.d.getDate()) })));
      models.replaceChildren(...(r.models ?? []).map((/** @type {[string, number]} */ [m, c]) => el("div", { className: "os-model" }, [el("code", { textContent: m, title: m }), el("span", { textContent: usd(c) })])));
      said.className = "hint";
      said.textContent = month > 0 ? "From the cost omp writes with every request, sub-agents and side requests included." : "omp has written no cost in the last 31 days.";
    } catch (e) {
      if (!gone) { said.className = "err"; said.textContent = `Spend not read: ${e instanceof Error ? e.message : e}`; }
    } finally { again.disabled = false; }
  }
  again.addEventListener("click", () => void look());
  void look();
  return () => { gone = true; };
}
