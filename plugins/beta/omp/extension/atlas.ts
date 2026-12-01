/**
 * Atlas's bridge inside omp (the omp plugin's README.md). Atlas starts each omp tab with `--hook <this file>` and
 * `$ATLAS_SESSION_REPORT` (the tab's report, `.atlas/cache/agent-sessions/<tab>.json`). Without that variable it does
 * nothing, so an omp started elsewhere is untouched.
 *
 * Out, into the report (rewritten whole, at most every 120 ms): the session the tab holds (`session_id`, which Atlas
 * resumes after a restart, and its file), whether omp is in a turn and what it is doing (a tool's own intent, a
 * compaction, a retry), the model, the thinking level, the models it may switch to, the context used, the spend.
 * In, from `<report>.ctl` (JSON lines the plugin's helper appends): a prompt (queued by omp as a follow-up while a turn
 * runs), a model, a thinking level, compact, stop. So the rendered view needs neither the screen nor keystrokes.
 */
import { existsSync, openSync, readSync, closeSync, renameSync, statSync, writeFileSync } from "node:fs";

type Any = any; // omp's extension types are not installed beside the plugin: read by shape

const LEVELS = ["off", "minimal", "low", "medium", "high", "xhigh", "max", "auto"];

export default function (pi: Any) {
	const report: string | undefined = process.env.ATLAS_SESSION_REPORT;
	if (!report) return;
	const control = report.replace(/\.json$/, "") + ".ctl";
	pi.setLabel?.("atlas");

	let ctx: Any = null;
	let live: { working: boolean; text: string; since: number } = { working: false, text: "", since: 0 };
	let alive = true;
	let models: { value: string; label: string; hint?: string }[] = [];

	const tryDo = <T>(f: () => T, or: T): T => { try { return f() ?? or; } catch { return or; } };
	const modelOf = (m: Any) => (m ? `${m.provider}/${m.id}` : "");

	function state() {
		const sm = ctx?.sessionManager;
		const usage = tryDo(() => ctx.getContextUsage(), null as Any);
		const stats = tryDo(() => sm.getUsageStatistics(), null as Any);
		return {
			session_id: tryDo(() => sm.getSessionId(), ""),
			file: tryDo(() => sm.getSessionFile(), ""),
			pid: alive ? process.pid : 0,
			at: Date.now(),
			live,
			model: modelOf(ctx?.model),
			thinking: tryDo(() => pi.getThinkingLevel(), ""),
			levels: LEVELS,
			models,
			context: usage ? { tokens: usage.tokens ?? 0, window: usage.contextWindow ?? 0 } : null,
			cost: stats ? (stats.cost ?? 0) + (stats.subagentCost ?? 0) : null,
			title: tryDo(() => pi.getSessionName(), ""),
		};
	}

	let timer: ReturnType<typeof setTimeout> | null = null;
	function write(now = false) {
		const go = () => {
			timer = null;
			try {
				const tmp = `${report}.tmp`;
				writeFileSync(tmp, JSON.stringify(state()));
				renameSync(tmp, report!);
			} catch { /* the vault's cache gone: nothing to tell */ }
		};
		if (now) { if (timer) clearTimeout(timer); go(); }
		else if (!timer) timer = setTimeout(go, 120);
	}
	function set(working: boolean, text: string) {
		if (working && !live.working) live = { working, text, since: Date.now() };
		else live = { ...live, working, text };
		write();
	}
	const seen = (c: Any) => { if (c) ctx = c; };
	/** What tells two entries apart: the price per million tokens (in · cached · out; a router's varies), the window, a
	 *  batch queue. */
	function describe(m: Any): string {
		const c = m?.cost ?? {};
		const usd = (n: unknown) => (typeof n === "number" ? `$${n < 0.01 ? n.toFixed(4) : n < 1 ? n.toFixed(3) : n.toFixed(2)}` : "?");
		const win = typeof m?.contextWindow === "number" ? (m.contextWindow >= 1e6 ? `${+(m.contextWindow / 1048576).toFixed(1)}M` : `${Math.round(m.contextWindow / 1000)}k`) : "";
		const varies = [c.input, c.output].some((n) => typeof n === "number" && n < 0);
		const parts = [varies ? "price set per request" : `${usd(c.input)} in · ${usd(c.cacheRead)} cached · ${usd(c.output)} out /M`];
		if (win) parts.push(`${win} context`);
		if (/:batch$/.test(String(m?.id))) parts.push("batch queue: slow, answers when the provider gets to it");
		if (m?.reasoning === false) parts.push("no thinking");
		return parts.join(" · ");
	}
	function listModels() {
		const all = tryDo(() => ctx.models.list(), [] as Any[]);
		models = (Array.isArray(all) ? all : []).slice(0, 80).map((m: Any) => ({ value: modelOf(m), label: m.name || m.id, hint: describe(m) }));
	}

	pi.on("session_start", async (_e: Any, c: Any) => { seen(c); listModels(); write(true); });
	for (const ev of ["session_switch", "session_branch", "session_tree"]) pi.on(ev, async (_e: Any, c: Any) => { seen(c); live = { working: false, text: "", since: 0 }; write(true); });
	pi.on("agent_start", async (_e: Any, c: Any) => { seen(c); set(true, "Thinking…"); });
	pi.on("turn_start", async (_e: Any, c: Any) => { seen(c); set(true, "Thinking…"); });
	pi.on("message_start", async (e: Any, c: Any) => { seen(c); if (e?.message?.role === "assistant" && live.working) set(true, "Writing…"); });
	pi.on("tool_execution_start", async (e: Any, c: Any) => {
		seen(c);
		const intent = typeof e?.intent === "string" && e.intent ? e.intent : typeof e?.args?.i === "string" ? e.args.i : "";
		set(true, intent || `Running ${e?.toolName ?? "a tool"}`);
	});
	pi.on("tool_execution_end", async (_e: Any, c: Any) => { seen(c); if (live.working) set(true, "Thinking…"); });
	pi.on("turn_end", async (_e: Any, c: Any) => { seen(c); write(); });
	pi.on("agent_end", async (_e: Any, c: Any) => { seen(c); set(false, ""); });
	pi.on("auto_compaction_start", async (_e: Any, c: Any) => { seen(c); set(true, "Compacting the conversation…"); });
	pi.on("auto_compaction_end", async (_e: Any, c: Any) => { seen(c); set(tryDo(() => !c.isIdle(), false), live.working ? "Thinking…" : ""); });
	pi.on("auto_retry_start", async (e: Any, c: Any) => { seen(c); set(true, `Retrying${e?.attempt ? ` (${e.attempt})` : ""}…`); });
	pi.on("session_shutdown", async (_e: Any, c: Any) => { seen(c); alive = false; live = { working: false, text: "", since: 0 }; write(true); });

	// --- commands from Atlas ----------------------------------------------------------------------------------------
	try { writeFileSync(control, ""); } catch { /* no cache folder yet: made by the first command */ }
	let offset = 0;
	async function run(cmd: Any) {
		if (!ctx) return;
		switch (cmd?.cmd) {
			case "prompt": {
				const text = String(cmd.text ?? "").trim();
				if (!text) return;
				const busy = tryDo(() => !ctx.isIdle(), false);
				await pi.sendUserMessage(text, busy ? { deliverAs: "followUp" } : undefined);
				return;
			}
			case "model": {
				const all = tryDo(() => ctx.models.list(), [] as Any[]);
				const m = all.find((x: Any) => modelOf(x) === cmd.value) ?? tryDo(() => ctx.models.resolve(cmd.value), null);
				if (m) await pi.setModel(m);
				break;
			}
			case "thinking":
				if (LEVELS.includes(cmd.value)) pi.setThinkingLevel(cmd.value);
				break;
			case "compact":
				set(true, "Compacting the conversation…");
				try { await ctx.compact(); } finally { set(tryDo(() => !ctx.isIdle(), false), ""); }
				break;
			case "abort":
				ctx.abort();
				break;
		}
		write();
	}
	const poll = setInterval(() => {
		if (!existsSync(control)) return;
		const size = tryDo(() => statSync(control).size, 0);
		if (size < offset) offset = 0; // truncated: a new file
		if (size === offset) return;
		const fd = openSync(control, "r");
		const buf = Buffer.alloc(size - offset);
		try { readSync(fd, buf, 0, buf.length, offset); } finally { closeSync(fd); }
		const text = buf.toString("utf8");
		const end = text.lastIndexOf("\n");
		if (end < 0) return;
		offset += Buffer.byteLength(text.slice(0, end + 1));
		for (const line of text.slice(0, end).split("\n")) {
			let cmd: Any;
			try { cmd = JSON.parse(line); } catch { continue; }
			void run(cmd).catch((e) => ctx?.ui?.notify?.(`Atlas: ${cmd?.cmd} failed: ${e?.message ?? e}`, "warning"));
		}
	}, 200);
	(poll as Any).unref?.();
}
