import { $ as e, A as t, At as n, B as r, C as i, Ct as a, D as o, Dt as s, E as c, Et as l, F as u, H as d, I as f, J as p, K as m, L as h, M as g, Mt as _, N as v, Nt as ee, O as y, Ot as b, P as x, Q as S, R as C, S as w, St as T, T as E, U as D, V as O, W as k, X as A, Y as j, Z as te, _ as M, _t as ne, a as re, at as N, b as ie, bt as P, c as ae, ct as oe, d as se, dt as F, et as ce, f as le, ft as ue, g as I, gt as de, h as fe, ht as L, i as R, it as pe, j as z, jt as B, k as V, kt as me, l as H, lt as he, m as ge, mt as _e, n as ve, nt as ye, ot as be, p as U, pt as W, q as xe, r as G, rt as K, s as Se, st as q, t as Ce, tt as J, u as we, ut as Y, v as Te, vt as X, wt as Z, x as Ee, xt as Q, y as De, yt as $, z as Oe } from "./ui-lib/layout.js";
// ui/src/lib/pane-nav.ts
var ke = globalThis.atlasPaneNav ??= [];
function Ae(e, t, n) {
	let r = {
		el: e,
		step: t,
		can: n
	};
	return ke.push(r), () => {
		let e = ke.indexOf(r);
		e >= 0 && ke.splice(e, 1);
	};
}
var je = class {
	here;
	apply;
	same;
	max;
	back = [];
	fwd = [];
	#e = !1;
	constructor(e, t, n = (e, t) => JSON.stringify(e) === JSON.stringify(t), r = 100) {
		this.here = e, this.apply = t, this.same = n, this.max = r;
	}
	left(e) {
		this.#e || this.same(e, this.here()) || (this.back.length && this.same(this.back[this.back.length - 1], e) || (this.back = [...this.back, e].slice(-this.max)), this.fwd = []);
	}
	can(e) {
		return (e < 0 ? this.back : this.fwd).length > 0;
	}
	step(e) {
		let t = e < 0 ? this.back : this.fwd, n = t[t.length - 1];
		if (n === void 0) return !1;
		let r = this.here();
		return e < 0 ? (this.back = t.slice(0, -1), this.fwd = [...this.fwd, r]) : (this.fwd = t.slice(0, -1), this.back = [...this.back, r]), this.unrecorded(() => this.apply(n)), !0;
	}
	unrecorded(e) {
		let t = this.#e;
		this.#e = !0;
		try {
			e();
		} finally {
			this.#e = t;
		}
	}
	attach(e) {
		return Ae(e, (e) => this.step(e), (e) => this.can(e));
	}
}, Me = "notes", Ne = (e) => {
	try {
		return localStorage.getItem(`atlas-calendar-${e}`);
	} catch {
		return null;
	}
}, Pe = (e, t) => {
	try {
		localStorage.setItem(`atlas-calendar-${e}`, t);
	} catch {}
}, Fe = class {
	atlas;
	#e = Z(T([]));
	get sources() {
		return W(this.#e);
	}
	set sources(e) {
		a(this.#e, e, !0);
	}
	#t = Z(T([]));
	get accounts() {
		return W(this.#t);
	}
	set accounts(e) {
		a(this.#t, e, !0);
	}
	#n = Z(T([]));
	get events() {
		return W(this.#n);
	}
	set events(e) {
		a(this.#n, e, !0);
	}
	#r = Z("week");
	get view() {
		return W(this.#r);
	}
	set view(e) {
		a(this.#r, e, !0);
	}
	#i = Z(T(ie(Ne("span")) ? Ne("span") : "60days"));
	get span() {
		return W(this.#i);
	}
	set span(e) {
		a(this.#i, e, !0);
	}
	#a = Z(T(z(/* @__PURE__ */ new Date())));
	get cursor() {
		return W(this.#a);
	}
	set cursor(e) {
		a(this.#a, e, !0);
	}
	#o = Z(!0);
	get loading() {
		return W(this.#o);
	}
	set loading(e) {
		a(this.#o, e, !0);
	}
	#s = Z(!1);
	get syncing() {
		return W(this.#s);
	}
	set syncing(e) {
		a(this.#s, e, !0);
	}
	#c = Z("");
	get error() {
		return W(this.#c);
	}
	set error(e) {
		a(this.#c, e, !0);
	}
	#l = Z(!0);
	get configured() {
		return W(this.#l);
	}
	set configured(e) {
		a(this.#l, e, !0);
	}
	#u = Z(null);
	get write() {
		return W(this.#u);
	}
	set write(e) {
		a(this.#u, e, !0);
	}
	#d = Z(T(Ne("last")));
	get last() {
		return W(this.#d);
	}
	set last(e) {
		a(this.#d, e, !0);
	}
	#f = Z(T([]));
	get hidden() {
		return W(this.#f);
	}
	set hidden(e) {
		a(this.#f, e, !0);
	}
	#p = Z(T({}));
	get colors() {
		return W(this.#p);
	}
	set colors(e) {
		a(this.#p, e, !0);
	}
	#m = Z(null);
	get results() {
		return W(this.#m);
	}
	set results(e) {
		a(this.#m, e, !0);
	}
	#h = Z("");
	get query() {
		return W(this.#h);
	}
	set query(e) {
		a(this.#h, e, !0);
	}
	#g = Z(T(/* @__PURE__ */ new Date()));
	get now() {
		return W(this.#g);
	}
	set now(e) {
		a(this.#g, e, !0);
	}
	#_ = Z(T([]));
	get tasks() {
		return W(this.#_);
	}
	set tasks(e) {
		a(this.#_, e, !0);
	}
	#v = Z(T({}));
	get dayPaths() {
		return W(this.#v);
	}
	set dayPaths(e) {
		a(this.#v, e, !0);
	}
	#y = Z(T([]));
	get daySlots() {
		return W(this.#y);
	}
	set daySlots(e) {
		a(this.#y, e, !0);
	}
	#b = Z(null);
	get placing() {
		return W(this.#b);
	}
	set placing(e) {
		a(this.#b, e, !0);
	}
	#x = Z(!1);
	get narrow() {
		return W(this.#x);
	}
	set narrow(e) {
		a(this.#x, e, !0);
	}
	seq = 0;
	timer;
	constructor(e) {
		this.atlas = e;
		let t = e.plugin.settings;
		this.view = Ne("view") ?? String(t.default_view ?? "week"), this.hidden = (t.hidden ?? []).slice();
		for (let e of t.colors ?? []) {
			let t = e.lastIndexOf(":");
			t > 0 && (this.colors[e.slice(0, t).trim()] = e.slice(t + 1).trim());
		}
	}
	get settings() {
		return this.atlas.plugin.settings;
	}
	get first() {
		return u(this.settings.week_start);
	}
	get h12() {
		return Te(this.settings.time_format);
	}
	get showNotes() {
		return this.settings.show_notes === !0;
	}
	shown() {
		return this.narrow ? this.view === "week" || this.view === "workweek" ? "day" : this.view === "month" || this.view === "year" ? "agenda" : this.view : this.view;
	}
	range(e = this.shown(), t = this.cursor) {
		switch (e) {
			case "day": return {
				from: t,
				to: t
			};
			case "week": {
				let e = g(t, this.first);
				return {
					from: e,
					to: H(e, 6)
				};
			}
			case "workweek": {
				let e = g(t, 1);
				return {
					from: e,
					to: H(e, 4)
				};
			}
			case "month": {
				let e = g(new Date(t.getFullYear(), t.getMonth(), 1), this.first);
				return {
					from: e,
					to: H(e, 41)
				};
			}
			case "agenda": return se(this.span, t, this.first);
			case "year": return {
				from: new Date(t.getFullYear(), 0, 1),
				to: new Date(t.getFullYear(), 11, 31)
			};
		}
	}
	days() {
		let { from: e, to: t } = this.range(), n = [];
		for (let r = e; r <= t; r = H(r, 1)) n.push(r);
		return n;
	}
	colorOf(e) {
		if (e === "notes") return this.colors.notes ?? this.colors.Notes ?? "var(--accent)";
		if (e === "tasks") return this.colors.tasks ?? "#14b8a6";
		if (e === "days") return this.colors.days ?? "#a78bfa";
		let t = this.sources.find((t) => t.id === e);
		return this.colors[e] ?? this.colors[t?.name ?? ""] ?? t?.shown_color ?? t?.color ?? De(e);
	}
	isHidden(e, t = e) {
		return this.hidden.includes(e) || this.hidden.includes(t);
	}
	async loadSources() {
		try {
			let e = await U(this.atlas, "watch", {}, 30);
			this.sources = e.sources, this.accounts = e.accounts ?? [], this.write = e.write, this.configured = e.configured;
		} catch (e) {
			this.error = e.message;
		}
	}
	async load(e = !1) {
		let { from: t, to: n } = this.range(), r = ++this.seq;
		e || (this.loading = !0);
		try {
			let e = this.sources.filter((e) => !this.isHidden(e.id, e.name)).map((e) => e.id), [i, a, o] = await Promise.all([
				U(this.atlas, "range", {
					from: f(t),
					to: f(n),
					sources: e,
					notes: this.showNotes && !this.isHidden("notes", "Notes")
				}, 60),
				this.isHidden("tasks", "Tasks") ? Promise.resolve([]) : this.deadlines(f(t), f(n)),
				this.dayNotes(f(t), f(n))
			]);
			if (r !== this.seq) return;
			this.events = ge(i.events), this.tasks = a, this.dayPaths = Object.fromEntries(o.map((e) => [e.day, e.path])), this.daySlots = this.isHidden("days", "Daily notes") ? [] : o.flatMap((e) => e.slots.map((t) => ({
				uid: `day:${e.path}:${t.line}`,
				summary: t.title,
				start: `${e.day}T${t.start}`,
				end: `${e.day}T${t.end > t.start ? t.end : t.start}`,
				all_day: !1,
				recurring: !1,
				free: !0,
				calendar: re,
				calendar_name: "Daily note",
				writable: !1,
				day: {
					path: e.path,
					line: t.line
				}
			}))), this.error = "";
		} catch (e) {
			r === this.seq && (this.error = e.message);
		} finally {
			r === this.seq && (this.loading = !1);
		}
	}
	get canDays() {
		return typeof this.atlas.dayNotes == "function";
	}
	async dayNotes(e, t) {
		if (!this.canDays) return [];
		try {
			return await this.atlas.dayNotes(e, t);
		} catch {
			return [];
		}
	}
	async openDay(e) {
		try {
			let t = await this.atlas.dayNote(f(e));
			this.atlas.open(t.path), t.created && (this.dayPaths = {
				...this.dayPaths,
				[f(e)]: t.path
			});
		} catch (e) {
			this.toast(`The day's note did not open: ${e.message}`, "error");
		}
	}
	async deadlines(e, t) {
		try {
			return (await this.atlas.view("type: list\nfrom: deadlines\nscheduled: true\n")).rows.filter((n) => n.date && n.date >= e && n.date <= t && n.props.from !== "event" && !n.done && n.path).map((e) => {
				let t = /* @__PURE__ */ new Date(`${e.date}T12:00`);
				return {
					uid: `task:${e.path}:${e.line ?? 0}`,
					summary: e.title,
					start: e.date,
					end: f(H(t, 1)),
					all_day: !0,
					recurring: !1,
					free: !0,
					calendar: ae,
					calendar_name: e.props.from === "note" ? "Deadline (note)" : "Task",
					writable: !1,
					task: e
				};
			});
		} catch {
			return [];
		}
	}
	get canTick() {
		return typeof this.atlas.tickTask == "function";
	}
	async tick(e) {
		if (!this.canTick || e.line == null) return;
		let t = this.tasks;
		this.tasks = t.filter((t) => !(t.task && t.task.path === e.path && t.task.line === e.line));
		try {
			await this.atlas.tickTask(e.path, e.line, (this.atlas.version ?? 0) >= 42 ? e.title : void 0), this.toast(`Done: “${e.title}”`, "success", void 0, {
				label: "Open the note",
				run: () => this.atlas.open(e.path, e.line ?? void 0)
			}), this.load(!0);
		} catch (e) {
			this.tasks = t, this.toast(`Not ticked: ${e.message}`, "error");
		}
	}
	get canDeleteTask() {
		return typeof this.atlas.deleteTask == "function";
	}
	async deleteTask(e) {
		if (!this.canDeleteTask || e.line == null) return;
		let t = this.tasks;
		this.tasks = t.filter((t) => !(t.task && t.task.path === e.path && t.task.line === e.line));
		try {
			let t = await this.atlas.deleteTask(e.path, e.line, e.title);
			this.toast(`Deleted “${e.title}” from ${e.path.replace(/\.md$/, "")}`, void 0, async () => {
				await this.atlas.restoreTask(e.path, t.line, t.text), await this.load(!0);
			});
		} catch (e) {
			this.tasks = t, this.toast(`Not deleted: ${e.message}`, "error");
		}
	}
	shownEvents() {
		return this.tasks.length || this.daySlots.length ? [
			...this.events,
			...this.tasks,
			...this.daySlots
		] : this.events;
	}
	startPlacing(e) {
		this.placing = e, (this.shown() === "month" || this.shown() === "agenda" || this.shown() === "year") && this.setView("week");
	}
	async timeBlock(e, t) {
		let n = this.placing;
		if (this.placing = null, !n) return !1;
		let r = this.newCalendar() ?? void 0;
		try {
			let i = await U(this.atlas, "time_block", {
				summary: n.title,
				start: x(e),
				end: x(t),
				calendar: r,
				task: {
					path: n.path,
					line: n.line ?? 0,
					text: n.title
				}
			});
			return this.toast(`Time-blocked “${n.title}” · ${i.label}`, "success", void 0, {
				label: "Open the note",
				run: () => this.atlas.open(i.note)
			}), !0;
		} catch (e) {
			return this.toast(`Not time-blocked: ${e.message}`, "error"), !1;
		} finally {
			await this.load(!0);
		}
	}
	offerMove(e) {
		if (!e.links.some((e) => e.includes("#^"))) return;
		let t = new Date(e.to.length > 10 ? e.to : `${e.to}T12:00`).toLocaleDateString(void 0, {
			weekday: "short",
			day: "numeric",
			month: "short"
		});
		this.toast(`“${e.title}” moved to ${t}`, void 0, void 0, {
			label: "Move ⏳ too",
			run: async () => {
				try {
					let n = await U(this.atlas, "move_tasks", { note: e.note });
					this.toast(n.failed.length ? `Not moved: ${n.failed.join("; ")}` : `${n.moved === 1 ? "Its task is" : `${n.moved} tasks are`} now ⏳ ${t}`, n.failed.length ? "error" : "success");
				} catch (e) {
					this.toast(`Not moved: ${e.message}`, "error");
				}
			}
		});
	}
	later(e = 250) {
		clearTimeout(this.timer), this.timer = setTimeout(() => void this.load(!0), e);
	}
	async sync(e = !0) {
		this.syncing = !0;
		try {
			let t = await U(this.atlas, "refresh", { force: e }, 300);
			await this.loadSources(), t.changed && await this.load(!0), t.errors.length && this.toast(t.errors[0], "error");
		} catch (e) {
			this.error ||= e.message;
		} finally {
			this.syncing = !1;
		}
	}
	steps = new je(() => this.spot(), (e) => {
		this.cursor = new Date(e.day), this.view = e.view, Pe("view", e.view), this.results = null, this.load();
	});
	spot() {
		return {
			view: this.view,
			day: this.cursor.getTime()
		};
	}
	setView(e) {
		let t = this.spot();
		this.view = e, Pe("view", e), this.results = null, this.load(), this.steps.left(t);
	}
	setSpan(e) {
		this.span = e, Pe("span", e), this.load();
	}
	go(e, t) {
		let n = this.spot();
		this.cursor = z(e), t ? this.steps.unrecorded(() => this.setView(t)) : this.load(), this.steps.left(n);
	}
	today() {
		this.go(/* @__PURE__ */ new Date());
	}
	step(e) {
		let t = this.cursor, n = {
			day: () => H(t, e),
			week: () => H(t, 7 * e),
			workweek: () => H(t, 7 * e),
			month: () => we(new Date(t.getFullYear(), t.getMonth(), 1), e),
			agenda: () => H(t, le(this.span) * e),
			year: () => new Date(t.getFullYear() + e, t.getMonth(), 1)
		}[this.shown()]();
		this.go(n);
	}
	title(e = this.shown()) {
		let { from: t, to: n } = this.range(e), r = this.cursor;
		if (e === "day" || e === "agenda" && V(t, n)) return r.toLocaleDateString(void 0, {
			weekday: "long",
			day: "numeric",
			month: "long",
			year: "numeric"
		});
		if (e === "month") return r.toLocaleDateString(void 0, {
			month: "long",
			year: "numeric"
		});
		if (e === "year") return String(r.getFullYear());
		let i = t.getMonth() === n.getMonth();
		return `${t.toLocaleDateString(void 0, i ? { day: "numeric" } : {
			day: "numeric",
			month: "short"
		})} – ${n.toLocaleDateString(void 0, {
			day: "numeric",
			month: "short",
			year: "numeric"
		})}`;
	}
	toggle(e, t) {
		this.hidden = this.isHidden(e, t) ? this.hidden.filter((n) => n !== e && n !== t) : [...this.hidden, e], this.load(!0), this.atlas.plugin.saveSettings({ hidden: this.hidden }).catch(() => {});
	}
	setColor(e, t) {
		let n = this.sources.find((t) => t.id === e)?.name, r = Object.fromEntries(Object.entries(this.colors).filter(([e]) => e !== n));
		this.colors = {
			...r,
			[e]: t
		}, this.atlas.plugin.saveSettings({ colors: Object.entries(this.colors).map(([e, t]) => `${e}: ${t}`) }).catch(() => {});
	}
	writable() {
		return this.sources.filter((e) => e.kind === "caldav" && e.writable);
	}
	byAccount(e = !1) {
		let t = e ? this.writable() : this.sources.filter((e) => e.kind === "caldav"), n = this.accounts.map((e) => ({
			account: e,
			items: t.filter((t) => t.account === e.name)
		})), r = t.filter((e) => !this.accounts.some((t) => t.name === e.account));
		return [...n, ...r.length ? [{
			account: { name: "Other" },
			items: r
		}] : []].filter((t) => t.items.length || !e);
	}
	newCalendar() {
		let e = (e) => !!e && this.writable().some((t) => t.id === e);
		return e(this.last) ? this.last : e(this.write) ? this.write : this.writable()[0]?.id ?? null;
	}
	remember(e) {
		e && (this.last = e, Pe("last", e));
	}
	async addLocalCalendar(e, t) {
		try {
			let n = e ?? await w(this.atlas.plugin.settings, (e) => this.atlas.plugin.saveSettings(e)), r = await U(this.atlas, "new_calendar", {
				account: n,
				name: t
			});
			await this.loadSources(), await this.load(!0), this.toast(`New calendar “${t}” · ${r.path}`, "success", void 0, {
				label: "Open the file",
				run: () => this.atlas.open(r.path)
			});
		} catch (e) {
			this.toast(`No new calendar: ${e.message}`, "error");
		}
	}
	async exportCalendar(e, t) {
		try {
			let n = await U(this.atlas, "export_calendar", { source: e }), r = `${n.events} ${n.events === 1 ? "entry" : "entries"}${n.skipped ? `, ${n.skipped} unreadable left out` : ""}`;
			this.toast(`“${t}” exported (${r}) · ${n.path}`, "success", void 0, {
				label: "Open the file",
				run: () => this.atlas.open(n.path)
			});
		} catch (e) {
			this.toast(`Not exported: ${e.message}`, "error");
		}
	}
	toast(e, t, n, r) {
		let i = n ? {
			label: "Undo",
			run: () => void n()
		} : r && {
			label: r.label,
			run: () => void r.run()
		};
		this.atlas.toast(e, void 0, t ?? "info", {
			...i,
			passing: t !== "error"
		});
	}
	undoer(e, t) {
		if (e !== void 0) return async () => {
			try {
				await U(this.atlas, "undo", { id: e }), this.toast(`${t} undone`);
			} catch (e) {
				this.toast(`Not undone: ${e.message}`, "error");
			}
			this.later(0);
		};
	}
	askScope(e, t) {
		return !e.recurring || !e.rid ? Promise.resolve("this") : new Promise((e) => {
			let n = !1;
			this.atlas.pick({
				placeholder: `${t} a repeating event: which ones?`,
				tag: "Repeating",
				items: [
					{
						value: "this",
						title: "This event"
					},
					{
						value: "following",
						title: "This and following events"
					},
					{
						value: "all",
						title: "All events"
					}
				],
				onpick: (t) => {
					n = !0, e(t);
				}
			});
			let r = () => {
				!n && !document.querySelector("[data-testid=palette]") ? e(null) : n || setTimeout(r, 300);
			};
			setTimeout(r, 600);
		});
	}
	async create(e) {
		let t = e.calendar ?? this.newCalendar() ?? void 0, n = {
			uid: `pending-${Date.now()}`,
			summary: e.summary || "(no title)",
			start: e.all_day ? e.start.slice(0, 10) : new Date(e.start).toISOString(),
			end: e.all_day ? e.end.slice(0, 10) : new Date(e.end).toISOString(),
			all_day: !!e.all_day,
			recurring: !!e.rrule,
			free: !1,
			calendar: t ?? "",
			calendar_name: "",
			writable: !0,
			location: e.location
		};
		this.events = [...this.events, n], this.remember(t);
		try {
			let r = await U(this.atlas, "create", {
				...e,
				calendar: t
			});
			return this.toast(`Added “${n.summary}”`, void 0, this.undoer(r.undo, "Adding")), !0;
		} catch (t) {
			return this.toast(`“${n.summary}” was not added: ${t.message}`, "error", void 0, {
				label: "Try again",
				run: () => this.create(e)
			}), !1;
		} finally {
			await this.load(!0);
		}
	}
	async change(e, t, n, r = "Changed") {
		if (t.start && t.end) {
			let r = this.events.indexOf(e), i = {
				...e,
				start: t.all_day ?? e.all_day ? t.start.slice(0, 10) : new Date(t.start).toISOString(),
				end: t.all_day ?? e.all_day ? t.end.slice(0, 10) : new Date(t.end).toISOString()
			};
			r >= 0 && n === "this" && (this.events = [
				...this.events.slice(0, r),
				i,
				...this.events.slice(r + 1)
			]);
		}
		try {
			t.move_to && this.remember(t.move_to);
			let i = await U(this.atlas, "update", {
				...t,
				calendar: e.calendar,
				href: e.href,
				uid: e.uid,
				rid: e.rid,
				scope: n,
				from_start: t.from_start ?? e.start
			});
			this.toast(`${r} “${t.summary ?? e.summary}”`, void 0, this.undoer(i.undo, r));
		} catch (i) {
			this.toast(`“${t.summary ?? e.summary}” was not saved: ${i.message}`, "error", void 0, {
				label: "Try again",
				run: () => this.change(e, t, n, r)
			});
		} finally {
			await this.load(!0);
		}
	}
	async respond(e, t) {
		let n = {
			ACCEPTED: "Going to",
			TENTATIVE: "Maybe going to",
			DECLINED: "Declined"
		}[t], r = this.events;
		this.events = this.events.map((n) => n.uid === e.uid && n.calendar === e.calendar ? {
			...n,
			answer: t
		} : n);
		try {
			return await U(this.atlas, "respond", {
				calendar: e.calendar,
				href: e.href,
				partstat: t
			}), this.toast(`${n} “${e.summary}” — the organiser is told`), !0;
		} catch (e) {
			return this.events = r, this.toast(`Not answered: ${e.message}`, "error"), !1;
		} finally {
			await this.load(!0);
		}
	}
	async remove(e) {
		let t = await this.askScope(e, "Delete");
		if (t) {
			this.events = this.events.filter((n) => n.uid !== e.uid || t === "this" && n.rid !== e.rid);
			try {
				let n = await U(this.atlas, "delete", {
					calendar: e.calendar,
					href: e.href,
					uid: e.uid,
					rid: e.rid,
					scope: t
				});
				this.toast(`Deleted “${e.summary}”`, void 0, this.undoer(n.undo, "Deleting"));
			} catch (e) {
				this.toast(`Not deleted: ${e.message}`, "error");
			} finally {
				await this.load(!0);
			}
		}
	}
	duplicate(e) {
		let t = M(e), n = fe(e), r = e.all_day ? {
			start: f(t),
			end: f(n)
		} : {
			start: x(t),
			end: x(n)
		};
		return this.create({
			summary: e.summary,
			...r,
			all_day: e.all_day,
			location: e.location,
			description: e.description,
			rrule: e.rrule,
			calendar: e.writable ? e.calendar : void 0
		});
	}
	async search(e) {
		if (this.query = e, !e.trim()) this.results = null;
		else try {
			this.results = (await U(this.atlas, "search", { q: e })).events;
		} catch (e) {
			this.toast(e.message, "error");
		}
	}
	static fields(e) {
		let t = M(e), n = fe(e);
		return e.all_day ? {
			start: f(t),
			end: f(H(n, -1))
		} : {
			start: x(t),
			end: x(n)
		};
	}
}, Ie = q("<span class=\"h svelte-1jq00cd\"> </span>"), Le = q("<button> </button>"), Re = q("<button class=\"link svelte-1jq00cd\">Set it up…</button>"), ze = q("<h3 class=\"svelte-1jq00cd\">Calendars</h3> <ul class=\"svelte-1jq00cd\"><li class=\"none svelte-1jq00cd\"> <!></li></ul>", 1), Be = q("<span class=\"err svelte-1jq00cd\">!</span>"), Ve = q("<button class=\"icon-btn hadd svelte-1jq00cd\" title=\"New calendar (a .ics file in the vault)\"><!></button>"), He = q("<input class=\"newcal svelte-1jq00cd\" placeholder=\"Calendar name, Enter\"/>"), Ue = oe("<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 6.5l2.2 2.2L9.5 3.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>"), We = q("<span class=\"ro svelte-1jq00cd\" title=\"A subscription: read-only\"><!></span>"), Ge = q("<span class=\"ro svelte-1jq00cd\" title=\"Read-only\">ro</span>"), Ke = q("<button class=\"pc svelte-1jq00cd\" role=\"option\"></button>"), qe = q("<div class=\"palette svelte-1jq00cd\" role=\"listbox\" aria-label=\"Colours\"></div>"), Je = q("<li class=\"svelte-1jq00cd\"><button class=\"cal svelte-1jq00cd\" role=\"checkbox\"><span><!></span> <span class=\"name svelte-1jq00cd\"> </span> <!> <!></button> <button class=\"icon-btn small-btn svelte-1jq00cd\" title=\"Export as a .ics file (exports/calendars/ in the vault), for another calendar app\"><!></button> <button class=\"icon-btn small-btn svelte-1jq00cd\" title=\"Colour\"><span class=\"swatch svelte-1jq00cd\"></span></button> <!></li>"), Ye = q("<li class=\"none svelte-1jq00cd\"> </li>"), Xe = q("<h3 class=\"svelte-1jq00cd\"> <!><!></h3> <!> <ul class=\"svelte-1jq00cd\"></ul>", 1), Ze = q("<li class=\"svelte-1jq00cd\"><button class=\"cal svelte-1jq00cd\" role=\"checkbox\" title=\"The timed lines of your day notes (- 10:00–11:00 Seminar) as events; a click opens the note there. The note button on each day opens or makes that day's note.\"><span><!></span> <span class=\"name svelte-1jq00cd\">Daily notes</span></button></li>"), Qe = q("<li class=\"svelte-1jq00cd\"><button class=\"cal svelte-1jq00cd\" role=\"checkbox\" title=\"Event notes (event:, or type: event with date: and start: / end:) and notes marked important: true with due: / event:\"><span><!></span> <span class=\"name svelte-1jq00cd\">Event notes</span></button></li>"), $e = q("<input class=\"newcal svelte-1jq00cd\" placeholder=\"New calendar's name, Enter\" aria-label=\"New calendar's name\"/>"), et = q("<button class=\"link add svelte-1jq00cd\" title=\"A calendar kept in the vault (calendars/&lt;name>.ics), readable by any calendar app\"><!>New calendar</button>"), tt = q("<div class=\"side svelte-1jq00cd\"><button class=\"create atlas-btn primary svelte-1jq00cd\"><!>Create</button> <div class=\"mini svelte-1jq00cd\" aria-label=\"Pick a day\"><div class=\"mhead svelte-1jq00cd\"><span class=\"mtitle svelte-1jq00cd\"> </span> <button class=\"icon-btn\" aria-label=\"Previous month\"><!></button> <button class=\"icon-btn\" aria-label=\"Next month\"><!></button></div> <div class=\"mgrid svelte-1jq00cd\"><!> <!></div></div> <!> <!> <h3 class=\"svelte-1jq00cd\">In the vault</h3> <ul class=\"svelte-1jq00cd\"><li class=\"svelte-1jq00cd\"><button class=\"cal svelte-1jq00cd\" role=\"checkbox\" title=\"Open tasks with a 📅 or ⏳ date and notes with due:, on their day (click one to time-block it)\"><span><!></span> <span class=\"name svelte-1jq00cd\">Tasks &amp; deadlines</span></button></li> <!> <!></ul> <!> <button class=\"link add svelte-1jq00cd\"><!>Connect an account or subscribe…</button></div>"), nt = {
	hash: "svelte-1jq00cd",
	code: ".side.svelte-1jq00cd {height:100%;overflow-y:auto;padding:12px 10px 24px;display:flex;flex-direction:column;gap:4px;box-sizing:border-box;}.create.svelte-1jq00cd {display:inline-flex;align-items:center;gap:6px;align-self:flex-start;margin:0 0 10px 4px;padding:7px 16px;}.mini.svelte-1jq00cd {padding:0 2px 10px;}.mhead.svelte-1jq00cd {display:flex;align-items:center;gap:2px;padding:0 0 4px 6px;}.mtitle.svelte-1jq00cd {flex:1;font-weight:600;font-size:0.9em;color:var(--heading);}.mgrid.svelte-1jq00cd {display:grid;grid-template-columns:repeat(7, 1fr);gap:1px;}.h.svelte-1jq00cd {font-size:0.68em;color:var(--text-faint);text-align:center;padding:2px 0;}.d.svelte-1jq00cd {all:unset;cursor:pointer;text-align:center;font-size:0.76em;line-height:24px;border-radius:999px;font-variant-numeric:tabular-nums;color:var(--text-muted);position:relative;}.d.svelte-1jq00cd:hover {background:var(--bg-hover);color:var(--text);}.d.other.svelte-1jq00cd {color:var(--text-faint);}.d.on.svelte-1jq00cd {background:var(--accent-soft);color:var(--accent-strong);border-radius:0;}.d.busy.svelte-1jq00cd::after {content:\"\";position:absolute;left:50%;bottom:2px;width:3px;height:3px;border-radius:50%;background:currentColor;transform:translateX(-50%);opacity:0.6;}.d.today.svelte-1jq00cd {background:var(--accent);color:var(--accent-fg);font-weight:700;border-radius:999px;}.d.svelte-1jq00cd:focus-visible, .cal.svelte-1jq00cd:focus-visible, .pc.svelte-1jq00cd:focus-visible, .link.svelte-1jq00cd:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}h3.svelte-1jq00cd {margin:10px 6px 2px;font-size:0.72em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);font-weight:600;}ul.svelte-1jq00cd {list-style:none;margin:0;padding:0;display:grid;gap:1px;}li.svelte-1jq00cd {position:relative;display:flex;align-items:center;}.cal.svelte-1jq00cd {all:unset;flex:1;min-width:0;cursor:pointer;display:flex;align-items:center;gap:9px;padding:5px 6px;border-radius:var(--radius-sm);color:var(--text);font-size:0.9em;}.cal.svelte-1jq00cd:hover {background:var(--bg-hover);}.box.svelte-1jq00cd {width:14px;height:14px;border-radius:4px;background:var(--c);border:2px solid var(--c);box-sizing:border-box;display:grid;place-items:center;color:#fff;flex:none;}.box.off.svelte-1jq00cd {background:transparent;}.name.svelte-1jq00cd {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.err.svelte-1jq00cd {color:var(--red);font-weight:700;}.ro.svelte-1jq00cd {color:var(--text-faint);font-size:0.75em;}.small-btn.svelte-1jq00cd {opacity:0;}li.svelte-1jq00cd:hover .small-btn:where(.svelte-1jq00cd), .small-btn.svelte-1jq00cd:focus-visible {opacity:1;}.swatch.svelte-1jq00cd {width:10px;height:10px;border-radius:50%;background:var(--c);}.palette.svelte-1jq00cd {position:absolute;right:0;top:100%;z-index:20;display:grid;grid-template-columns:repeat(6, 22px);gap:6px;padding:8px;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, 0 8px 24px rgba(0,0,0,.25));}.pc.svelte-1jq00cd {all:unset;cursor:pointer;width:22px;height:22px;border-radius:50%;background:var(--c);}.pc[aria-selected=\"true\"].svelte-1jq00cd {box-shadow:0 0 0 2px var(--bg-elev), 0 0 0 4px var(--c);}.none.svelte-1jq00cd {color:var(--text-faint);font-size:0.85em;padding:4px 6px;gap:6px;flex-wrap:wrap;}.link.svelte-1jq00cd {all:unset;cursor:pointer;color:var(--accent);font-size:0.85em;display:inline-flex;align-items:center;gap:4px;}.add.svelte-1jq00cd {margin:10px 6px 0;}h3.svelte-1jq00cd {display:flex;align-items:center;gap:4px;}.hadd.svelte-1jq00cd {margin-left:auto;min-width:20px;min-height:20px;padding:2px;text-transform:none;}.newcal.svelte-1jq00cd {margin:2px 6px 4px;padding:4px 8px;font:inherit;font-size:0.88em;background:var(--bg);color:var(--text);border:1px solid var(--accent);border-radius:var(--radius-sm);outline:none;}"
};
function rt(t, r) {
	n(r, !0), te(t, nt);
	let i = Z(T(/* @__PURE__ */ new Date()));
	de(() => {
		a(i, new Date(r.cal.cursor.getFullYear(), r.cal.cursor.getMonth(), 1), !0);
	});
	let o = l(() => {
		let e = g(W(i), r.cal.first);
		return Array.from({ length: 42 }, (t, n) => H(e, n));
	}), c = l(() => W(o).slice(0, 7).map((e) => e.toLocaleDateString(void 0, { weekday: "narrow" }))), u = (e) => {
		let t = r.cal.range();
		return e >= t.from && e <= t.to;
	}, f = l(() => new Set(r.cal.events.map((e) => e.start.slice(0, 10)))), p = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`, m = [
		"#3b82f6",
		"#0ea5e9",
		"#14b8a6",
		"#22c55e",
		"#84cc16",
		"#eab308",
		"#f97316",
		"#ef4444",
		"#ec4899",
		"#a855f7",
		"#6366f1",
		"#64748b"
	], h = Z(null), v = l(() => [...r.cal.byAccount().map((e) => ({
		title: e.account.name,
		error: e.account.error ?? void 0,
		items: e.items,
		local: !!e.account.local
	})), {
		title: "Subscriptions",
		error: void 0,
		items: r.cal.sources.filter((e) => e.kind === "ics"),
		local: !1
	}]), ee = l(() => !r.cal.accounts.length), y = l(() => r.cal.showNotes), b = Z(null), x = Z("");
	async function C(e) {
		let t = W(x).trim();
		a(b, null), a(x, ""), t && await r.cal.addLocalCalendar(e || null, t);
	}
	function w(e) {
		return e.error ? `${e.name} — ${e.error}` : e.writable ? e.name : `${e.name} (read-only)`;
	}
	var E = tt(), O = X(E), M = X(O);
	R(M, {
		name: "plus",
		size: 15
	}), B(), _(O);
	var ne = Q(O, 2), ie = X(ne), oe = X(ie), se = P(oe, !0), ce = Q(oe, 2), le = X(ce);
	R(le, {
		name: "back",
		size: 14
	}), _(ce);
	var I = Q(ce, 2), fe = X(I);
	R(fe, {
		name: "right",
		size: 14
	}), _(I), _(ie);
	var pe = Q(ie, 2), z = X(pe);
	S(z, 17, () => W(c), e, (e, t) => {
		var n = Ie(), r = P(n, !0);
		L(() => K(r, W(t))), N(e, n);
	});
	var he = Q(z, 2);
	S(he, 17, () => W(o), (e) => e.getTime(), (e, t) => {
		var n = Le();
		let a;
		var o = P(n, !0);
		L((e, t, r, i, s) => {
			a = A(n, 1, "d svelte-1jq00cd", null, a, {
				other: e,
				today: t,
				on: r,
				busy: i
			}), K(o, s);
		}, [
			() => W(t).getMonth() !== W(i).getMonth(),
			() => V(W(t), r.cal.now),
			() => u(W(t)),
			() => W(f).has(p(W(t))),
			() => W(t).getDate()
		]), F("click", n, () => r.cal.go(W(t))), N(e, n);
	}), _(pe), _(ne);
	var ge = Q(ne, 2), _e = (e) => {
		var t = ze(), n = Q($(t), 2), i = X(n), a = X(i, !0), o = Q(a), s = (e) => {
			var t = Re();
			F("click", t, () => r.cal.atlas.plugin.openSettings()), N(e, t);
		};
		J(o, (e) => {
			r.cal.configured || e(s);
		}), _(i), _(n), L(() => K(a, r.cal.configured ? r.cal.error ? "Not read: see the message beside." : "Reading the server…" : "No account yet.")), N(e, t);
	};
	J(ge, (e) => {
		W(ee) && e(_e);
	});
	var ve = Q(ge, 2);
	S(ve, 17, () => W(v), (e) => e.title, (e, t) => {
		var n = be(), i = $(n), o = (e) => {
			var n = Xe(), i = $(n), o = X(i, !0), c = Q(o), u = (e) => {
				var n = Be();
				L(() => k(n, "title", W(t).error)), N(e, n);
			};
			J(c, (e) => {
				W(t).error && e(u);
			});
			var f = Q(c), p = (e) => {
				var n = Ve(), r = X(n);
				R(r, {
					name: "plus",
					size: 12
				}), _(n), L(() => k(n, "aria-label", `New calendar in ${W(t).title ?? ""}`)), F("click", n, () => {
					a(b, W(t).title, !0), a(x, "");
				}), N(e, n);
			};
			J(f, (e) => {
				W(t).local && e(p);
			}), _(i);
			var g = Q(i, 2), v = (e) => {
				var n = He();
				D(n), s(n, !0), F("keydown", n, (e) => {
					e.key === "Enter" ? C(W(t).title) : e.key === "Escape" && a(b, null);
				}), ue("blur", n, () => a(b, null)), d(n, () => W(x), (e) => a(x, e)), N(e, n);
			};
			J(g, (e) => {
				W(b) === W(t).title && e(v);
			});
			var ee = Q(g, 2);
			S(ee, 21, () => W(t).items, (e) => e.id, (e, t) => {
				var n = Je(), i = X(n), o = X(i);
				let s, c;
				var u = X(o), d = (e) => {
					var t = Ue();
					N(e, t);
				}, f = l(() => !r.cal.isHidden(W(t).id, W(t).name));
				J(u, (e) => {
					W(f) && e(d);
				}), _(o);
				var p = Q(o, 2), g = P(p, !0), v = Q(p, 2), ee = (e) => {
					var n = Be();
					L(() => k(n, "title", W(t).error)), N(e, n);
				};
				J(v, (e) => {
					W(t).error && e(ee);
				});
				var y = Q(v, 2), b = (e) => {
					var t = We(), n = X(t);
					R(n, {
						name: "rss",
						size: 12
					}), _(t), N(e, t);
				}, x = (e) => {
					var t = Ge();
					N(e, t);
				};
				J(y, (e) => {
					W(t).kind === "ics" ? e(b) : W(t).writable || e(x, 1);
				}), _(i);
				var C = Q(i, 2), T = X(C);
				R(T, {
					name: "download",
					size: 12
				}), _(C);
				var E = Q(C, 2), D = X(E);
				let O;
				_(E);
				var te = Q(E, 2), M = (e) => {
					var n = qe();
					S(n, 20, () => m, (e) => e, (e, n) => {
						var i = Ke();
						let o;
						L((e) => {
							k(i, "aria-selected", e), k(i, "aria-label", n), o = j(i, "", o, { "--c": n });
						}, [() => r.cal.colorOf(W(t).id) === n]), F("click", i, () => {
							r.cal.setColor(W(t).id, n), a(h, null);
						}), N(e, i);
					}), _(n), N(e, n);
				};
				J(te, (e) => {
					W(h) === W(t).id && e(M);
				}), _(n), L((e, n, r, a, l) => {
					k(i, "aria-checked", e), k(i, "title", n), s = A(o, 1, "box svelte-1jq00cd", null, s, { off: r }), c = j(o, "", c, { "--c": a }), K(g, W(t).name), k(C, "aria-label", `Export ${W(t).name ?? ""} as .ics`), k(E, "aria-label", `Colour of ${W(t).name ?? ""}`), O = j(D, "", O, { "--c": l });
				}, [
					() => !r.cal.isHidden(W(t).id, W(t).name),
					() => w(W(t)),
					() => r.cal.isHidden(W(t).id, W(t).name),
					() => r.cal.colorOf(W(t).id),
					() => r.cal.colorOf(W(t).id)
				]), F("click", i, () => r.cal.toggle(W(t).id, W(t).name)), F("click", C, () => void r.cal.exportCalendar(W(t).id, W(t).name)), F("click", E, () => a(h, W(h) === W(t).id ? null : W(t).id, !0)), N(e, n);
			}, (e) => {
				var n = Ye(), r = P(n, !0);
				L(() => K(r, W(t).error ?? "Reading the server…")), N(e, n);
			}), _(ee), L(() => {
				k(i, "title", W(t).error ?? W(t).title), K(o, W(t).title);
			}), N(e, n);
		};
		J(i, (e) => {
			(W(t).items.length || W(t).title !== "Subscriptions") && e(o);
		}), N(e, n);
	});
	var ye = Q(ve, 4), U = X(ye), xe = X(U), G = X(xe);
	let Se, q;
	var Ce = X(G), Y = (e) => {
		var t = Ue();
		N(e, t);
	}, Te = l(() => !r.cal.isHidden(ae, "Tasks"));
	J(Ce, (e) => {
		W(Te) && e(Y);
	}), _(G), B(2), _(xe), _(U);
	var Ee = Q(U, 2), De = (e) => {
		var t = Ze(), n = X(t), i = X(n);
		let a, o;
		var s = X(i), c = (e) => {
			var t = Ue();
			N(e, t);
		}, u = l(() => !r.cal.isHidden(re, "Daily notes"));
		J(s, (e) => {
			W(u) && e(c);
		}), _(i), B(2), _(n), _(t), L((e, t, r) => {
			k(n, "aria-checked", e), a = A(i, 1, "box svelte-1jq00cd", null, a, { off: t }), o = j(i, "", o, { "--c": r });
		}, [
			() => !r.cal.isHidden(re, "Daily notes"),
			() => r.cal.isHidden(re, "Daily notes"),
			() => r.cal.colorOf(re)
		]), F("click", n, () => r.cal.toggle(re, "Daily notes")), N(e, t);
	};
	J(Ee, (e) => {
		r.cal.canDays && e(De);
	});
	var Oe = Q(Ee, 2), ke = (e) => {
		var t = Qe(), n = X(t), i = X(n);
		let a, o;
		var s = X(i), c = (e) => {
			var t = Ue();
			N(e, t);
		}, u = l(() => !r.cal.isHidden(Me, "Notes"));
		J(s, (e) => {
			W(u) && e(c);
		}), _(i), B(2), _(n), _(t), L((e, t, r) => {
			k(n, "aria-checked", e), a = A(i, 1, "box svelte-1jq00cd", null, a, { off: t }), o = j(i, "", o, { "--c": r });
		}, [
			() => !r.cal.isHidden(Me, "Notes"),
			() => r.cal.isHidden(Me, "Notes"),
			() => r.cal.colorOf(Me)
		]), F("click", n, () => r.cal.toggle(Me, "Notes")), N(e, t);
	};
	J(Oe, (e) => {
		W(y) && e(ke);
	}), _(ye);
	var Ae = Q(ye, 2), je = (e) => {
		var t = $e();
		D(t), s(t, !0), F("keydown", t, (e) => {
			e.key === "Enter" ? C("") : e.key === "Escape" && a(b, null);
		}), ue("blur", t, () => a(b, null)), d(t, () => W(x), (e) => a(x, e)), N(e, t);
	}, Ne = (e) => {
		var t = et(), n = X(t);
		R(n, {
			name: "plus",
			size: 13
		}), B(), _(t), F("click", t, () => {
			a(b, "\0new"), a(x, "");
		}), N(e, t);
	};
	J(Ae, (e) => {
		W(b) === "\0new" ? e(je) : e(Ne, -1);
	});
	var Pe = Q(Ae, 2), Fe = X(Pe);
	R(Fe, {
		name: "gear",
		size: 13
	}), B(), _(Pe), _(E), L((e, t, n, r) => {
		K(se, e), k(xe, "aria-checked", t), Se = A(G, 1, "box svelte-1jq00cd", null, Se, { off: n }), q = j(G, "", q, { "--c": r });
	}, [
		() => W(i).toLocaleDateString(void 0, {
			month: "long",
			year: "numeric"
		}),
		() => !r.cal.isHidden(ae, "Tasks"),
		() => r.cal.isHidden(ae, "Tasks"),
		() => r.cal.colorOf(ae)
	]), F("click", O, function(...e) {
		r.oncreate?.apply(this, e);
	}), F("click", ce, () => a(i, we(W(i), -1), !0)), F("click", I, () => a(i, we(W(i), 1), !0)), F("click", xe, () => r.cal.toggle(ae, "Tasks")), F("click", Pe, () => r.cal.atlas.plugin.openSettings()), N(t, E), me();
}
Y(["click", "keydown"]);
// plugins/stable/dav/ui/src/DayNote.svelte
var it = q("<button><!></button>"), at = {
	hash: "svelte-lrcyv3",
	code: ".daynote.svelte-lrcyv3 {all:unset;cursor:pointer;display:inline-grid;place-items:center;width:20px;height:20px;border-radius:5px;color:var(--text-faint);opacity:0;transition:opacity .12s;}.daynote.has.svelte-lrcyv3 {color:var(--c);opacity:1;}.dh:hover > .daynote.svelte-lrcyv3, .cell:hover > .daynote.svelte-lrcyv3, .daynote.svelte-lrcyv3:focus-visible {opacity:1;}\n  @media (hover: none) {.daynote.svelte-lrcyv3 {opacity:.55;} } /* a touch screen has no hover to reveal it */.daynote.svelte-lrcyv3:hover {background:var(--bg-hover);color:var(--text);}.daynote.svelte-lrcyv3:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}"
};
function ot(e, t) {
	n(t, !0), te(e, at);
	let r = l(() => !!t.cal.dayPaths[f(t.d)]);
	var i = be(), a = $(i), o = (e) => {
		var n = it();
		let i, a;
		var o = X(n);
		R(o, {
			name: "note",
			size: 13
		}), _(n), L((e) => {
			i = A(n, 1, "daynote svelte-lrcyv3", null, i, { has: W(r) }), k(n, "title", W(r) ? "Open this day's note" : "Make this day's note"), k(n, "aria-label", W(r) ? "Open this day's note" : "Make this day's note"), a = j(n, "", a, { "--c": e });
		}, [() => t.cal.colorOf(re)]), F("click", n, (e) => {
			e.stopPropagation(), t.cal.openDay(t.d);
		}), N(e, n);
	};
	J(a, (e) => {
		t.cal.canDays && e(o);
	}), N(e, i), me();
}
Y(["click"]);
// plugins/stable/dav/ui/src/TimeGrid.svelte
var st = q("<div class=\"dh svelte-16enfn0\"><button title=\"Open this day\"><span class=\"wd svelte-16enfn0\"> </span> <span class=\"num svelte-16enfn0\"> </span></button> <!></div>"), ct = q("<div class=\"lanecell svelte-16enfn0\" role=\"button\" tabindex=\"-1\" aria-label=\"New all-day event\"></div>"), lt = q("<span class=\"tbox svelte-16enfn0\" aria-hidden=\"true\"></span>"), ut = q("<span class=\"dot svelte-16enfn0\" aria-hidden=\"true\"></span>"), dt = q("<button><!><span class=\"bar-t svelte-16enfn0\"> </span></button>"), ft = q("<div class=\"hl svelte-16enfn0\"> </div>"), pt = q("<span class=\"loc svelte-16enfn0\"> </span>"), mt = q("<div class=\"grip svelte-16enfn0\" role=\"separator\" aria-label=\"Change the end\"></div>"), ht = q("<div role=\"button\" tabindex=\"0\"><span class=\"t svelte-16enfn0\"> </span> <span class=\"when svelte-16enfn0\"> </span> <!> <!></div>"), gt = q("<div class=\"ev slot-ghost svelte-16enfn0\"><span class=\"t svelte-16enfn0\"> </span> <span class=\"when svelte-16enfn0\"> </span></div>"), _t = q("<div class=\"now svelte-16enfn0\" aria-hidden=\"true\"></div>"), vt = q("<div role=\"gridcell\" tabindex=\"-1\"><!> <!> <!></div>"), yt = q("<div class=\"tg svelte-16enfn0\"><div class=\"head svelte-16enfn0\"><div class=\"gutter tz svelte-16enfn0\" title=\"Times in your zone\"></div> <!></div> <div class=\"lane svelte-16enfn0\"><div class=\"gutter label svelte-16enfn0\">all-day</div> <div class=\"lanecols svelte-16enfn0\"><!> <!></div></div> <div class=\"scroll svelte-16enfn0\"><div class=\"body svelte-16enfn0\"><div class=\"gutter hours svelte-16enfn0\"></div> <div class=\"cols svelte-16enfn0\" role=\"grid\" tabindex=\"-1\" aria-label=\"Hours\"></div></div></div></div>"), bt = {
	hash: "svelte-16enfn0",
	code: ".tg.svelte-16enfn0 {display:grid;grid-template-rows:auto auto 1fr;height:100%;min-height:0;--gutter: 56px;}.head.svelte-16enfn0, .lane.svelte-16enfn0 {display:grid;grid-template-columns:var(--gutter) 1fr;border-bottom:1px solid var(--border);}.head.svelte-16enfn0 {grid-template-columns:var(--gutter) repeat(var(--n), 1fr);}.gutter.svelte-16enfn0 {color:var(--text-faint);font-size:0.75em;}.tz.svelte-16enfn0 {align-self:end;padding:0 6px 6px;font-size:0.68em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.dh.svelte-16enfn0 {position:relative;display:grid;min-width:0;}.dh.svelte-16enfn0 .dayhead:where(.svelte-16enfn0) {padding-right:22px;} /* room for the note button beside the day's number */.dh.svelte-16enfn0 .daynote {position:absolute;right:3px;top:50%;transform:translateY(-50%);}.dayhead.svelte-16enfn0 {all:unset;cursor:pointer;display:flex;align-items:baseline;justify-content:center;gap:6px;padding:6px 2px;color:var(--text-muted);border-left:1px solid var(--border);min-width:0;}.dayhead.svelte-16enfn0:hover {background:var(--bg-hover);}.dayhead.svelte-16enfn0:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}.wd.svelte-16enfn0 {font-size:0.78em;text-transform:uppercase;letter-spacing:0.04em;}.num.svelte-16enfn0 {font-size:1.25em;font-weight:600;color:var(--heading);font-variant-numeric:tabular-nums;min-width:1.8em;text-align:center;border-radius:999px;}.dayhead.today.svelte-16enfn0 .wd:where(.svelte-16enfn0) {color:var(--accent-strong);}.dayhead.today.svelte-16enfn0 .num:where(.svelte-16enfn0) {background:var(--accent);color:var(--accent-fg);}.label.svelte-16enfn0 {align-self:center;padding:0 6px;text-align:right;}.lanecols.svelte-16enfn0 {display:grid;grid-template-columns:repeat(var(--n), 1fr);grid-auto-rows:22px;row-gap:2px;padding:3px 0;min-height:26px;max-height:120px;overflow-y:auto;}.lanecell.svelte-16enfn0 {grid-row:1 / span var(--rows);border-left:1px solid var(--border);cursor:cell;}.bar.svelte-16enfn0 {all:unset;box-sizing:border-box;cursor:pointer;z-index:1;margin:0 3px;padding:0 8px;border-radius:var(--radius-sm);background:color-mix(in srgb, var(--c) 26%, var(--bg));color:var(--text);font-size:0.82em;line-height:22px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:6px;border-left:3px solid var(--c);}\n  /* the title in its own box: a flex container's bare text is cut with no ellipsis (\"Reply to Mar\") */.bar-t.svelte-16enfn0 {min-width:0;overflow:hidden;text-overflow:ellipsis;}.bar.clipl.svelte-16enfn0 {border-top-left-radius:0;border-bottom-left-radius:0;margin-left:0;}.bar.clipr.svelte-16enfn0 {border-top-right-radius:0;border-bottom-right-radius:0;margin-right:0;}.dot.svelte-16enfn0 {width:6px;height:6px;border-radius:50%;background:var(--c);flex:none;}\n  /* a task of the Tasks & deadlines layer: its box, not an event's colour block */\n  /* a task of the Tasks & deadlines layer: an event's block in the layer's colour, with a box in front (it is a real\n     item of the day, not a placeholder: same tint and contrast as an event, even though it takes no time) */.bar.task.svelte-16enfn0 {background:color-mix(in srgb, var(--c) 26%, var(--bg));color:var(--text);}.bar.task.svelte-16enfn0:hover {background:color-mix(in srgb, var(--c) 34%, var(--bg));}.tbox.svelte-16enfn0 {width:10px;height:10px;border:1.5px solid var(--c);border-radius:3px;flex:none;box-sizing:border-box;background:var(--bg);}.scroll.svelte-16enfn0 {overflow-y:auto;min-height:0;position:relative;}.body.svelte-16enfn0 {position:relative;display:grid;grid-template-columns:var(--gutter) 1fr;height:calc(24 * var(--hour));}.hours.svelte-16enfn0 {position:relative;}.hl.svelte-16enfn0 {position:absolute;right:8px;transform:translateY(-50%);font-variant-numeric:tabular-nums;white-space:nowrap;}.cols.svelte-16enfn0 {display:grid;grid-template-columns:repeat(var(--n), 1fr);position:relative;touch-action:pan-y;}.col.svelte-16enfn0 {position:relative;border-left:1px solid var(--border);cursor:cell;min-width:0;background-image:repeating-linear-gradient(to bottom, var(--border) 0 1px, transparent 1px var(--hour)), repeating-linear-gradient(to bottom, transparent 0 calc(var(--hour) / 2), color-mix(in srgb, var(--border) 45%, transparent) calc(var(--hour) / 2) calc(var(--hour) / 2 + 1px), transparent calc(var(--hour) / 2 + 1px) var(--hour));}.col.weekend.svelte-16enfn0 {background-color:color-mix(in srgb, var(--bg-alt) 70%, transparent);}.ev.svelte-16enfn0 {position:absolute;box-sizing:border-box;container-type:inline-size;cursor:pointer;border-radius:var(--radius-sm);padding:2px 6px;overflow:hidden;display:flex;flex-direction:column;gap:0;font-size:0.8em;line-height:1.25;background:color-mix(in srgb, var(--c) 24%, var(--bg));border-left:3px solid var(--c);color:var(--text);box-shadow:0 0 0 1px var(--bg);touch-action:none;z-index:calc(1 + var(--depth, 0));}\n  /* drawn over a running event: opaque, with a ring of the page and a shadow so the one under it reads as a separate block */.ev.over.svelte-16enfn0 {box-shadow:0 0 0 1px var(--bg), var(--shadow-sm);}\n  /* a bar is an .ev too (selection, colours) but a grid item in a row: absolute dropped its grid-column (every bar on Monday), a column centred its words */.bar.ev.svelte-16enfn0 {position:relative;flex-direction:row;}.ev.svelte-16enfn0:hover {background:color-mix(in srgb, var(--c) 34%, var(--bg));}.ev.svelte-16enfn0:focus-visible, .ev.sel.svelte-16enfn0, .bar.sel.svelte-16enfn0, .bar.svelte-16enfn0:focus-visible {outline:2px solid var(--c);outline-offset:1px;z-index:40;}.ev.short.svelte-16enfn0 {flex-direction:row;gap:6px;align-items:baseline;}.ev.short.svelte-16enfn0 .t:where(.svelte-16enfn0) {flex:0 1 auto;min-width:2.5em;}.ev.short.svelte-16enfn0 .when:where(.svelte-16enfn0) {flex:0 100 auto;min-width:0;}.ev.ro.svelte-16enfn0 {cursor:default;}\n  /* a timed line of a day's note: the note's, not a calendar's — a dashed edge, and it opens the note on a click */.ev.dayline.svelte-16enfn0 {cursor:pointer;border-left-style:dashed;}.ev.free.svelte-16enfn0 {background:color-mix(in srgb, var(--c) 10%, var(--bg));}.ev.cancel.svelte-16enfn0 .t:where(.svelte-16enfn0), .bar.cancel.svelte-16enfn0 {text-decoration:line-through;opacity:0.7;}.ev.ghosted.svelte-16enfn0 {opacity:0.35;}.t.svelte-16enfn0 {font-weight:600;overflow:hidden;text-overflow:ellipsis;min-width:0;overflow-wrap:anywhere;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;flex:none;}.ev.short.svelte-16enfn0 .t:where(.svelte-16enfn0) {display:block;white-space:nowrap;}.when.svelte-16enfn0, .loc.svelte-16enfn0 {color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums;}.grip.svelte-16enfn0 {position:absolute;left:0;right:0;bottom:0;height:7px;cursor:ns-resize;}.slot-ghost.svelte-16enfn0 {z-index:41;pointer-events:none;box-shadow:var(--shadow-md, 0 4px 16px rgba(0,0,0,.25));background:color-mix(in srgb, var(--c) 40%, var(--bg));}.now.svelte-16enfn0 {position:absolute;left:-1px;right:0;height:2px;background:var(--red);z-index:42;pointer-events:none;}.now.svelte-16enfn0::before {content:\"\";position:absolute;left:-5px;top:-4px;width:10px;height:10px;border-radius:50%;background:var(--red);}\n  /* narrow: the title alone (two lines when tall enough) rather than both cut — the rest is in the tooltip */\n  @container (max-width: 72px) {.when.svelte-16enfn0, .loc.svelte-16enfn0 {display:none;}\n  }\n  @media (prefers-reduced-motion: no-preference) {.ev.svelte-16enfn0 {transition:opacity 120ms var(--ease);} }"
};
function xt(t, r) {
	n(r, !0), te(t, bt);
	let i = C(r, "cal", 7), o = Z(void 0), s = Z(void 0), u = l(() => r.days.map((e) => Ce(i().daySlots.length ? [...i().events, ...i().daySlots] : i().events, e))), d = l(() => ve(i().shownEvents(), r.days)), f = l(() => Math.max(1, ...W(d).map((e) => e.row + 1))), p = Array.from({ length: 24 }, (e, t) => t), m = (e) => e === 0 ? "" : i().h12 ? new Date(2e3, 0, 1, e).toLocaleTimeString(void 0, {
		hour: "numeric",
		hour12: !0
	}) : String(e).padStart(2, "0"), g = l(() => i().now.getHours() * 60 + i().now.getMinutes()), ee = (e) => r.selected !== null && r.selected.uid === e.uid && r.selected.rid === e.rid && r.selected.calendar === e.calendar, y = (e) => e.color ?? i().colorOf(e.calendar), b = (e, t) => `calc(${e * 100}% + ${t}px)`, x = (e) => [
		e.summary || "(no title)",
		`${v(M(e), i().h12)} – ${v(fe(e), i().h12)}`,
		e.location,
		e.calendar_name
	].filter(Boolean).join("\n");
	h(() => {
		let e = Number(i().settings.day_start ?? 8), t = r.days.some((e) => V(e, i().now)) ? Math.max(0, W(g) / 60 - 2) : e;
		W(o) && (W(o).scrollTop = Math.max(0, t * 48 - 8));
	});
	let w = Z(null), T = (e) => Math.round(e / 15) * 15;
	function E(e) {
		let t = W(s).getBoundingClientRect();
		return {
			day: Math.min(r.days.length - 1, Math.max(0, Math.floor((e.clientX - t.left) / t.width * r.days.length))),
			min: Math.min(1440, Math.max(0, (e.clientY - t.top) / 48 * 60))
		};
	}
	function D(e, t, n, r = 0, i = 0) {
		if (e.button !== 0) return;
		e.stopPropagation();
		let o = E(e);
		if (t === "create") {
			let n = Math.floor(o.min / 15) * 15;
			a(w, {
				kind: t,
				day: o.day,
				from: n,
				to: n + 60,
				grab: n,
				x0: e.clientX,
				y0: e.clientY,
				moved: !1,
				len: 60
			}, !0);
		} else a(w, {
			kind: t,
			e: n,
			day: o.day,
			from: r,
			to: i,
			grab: o.min - r,
			x0: e.clientX,
			y0: e.clientY,
			moved: !1,
			len: i - r
		}, !0);
		e.currentTarget.setPointerCapture?.(e.pointerId), document.body.style.userSelect = "none";
	}
	function O(e) {
		if (!W(w) || !W(w).moved && Math.hypot(e.clientX - W(w).x0, e.clientY - W(w).y0) < 4) return;
		let t = E(e), n = W(w);
		if (n.moved = !0, n.kind === "create") {
			let e = T(t.min);
			[n.from, n.to] = e >= n.grab ? [n.grab, Math.max(n.grab + 15, e)] : [e, n.grab + 15];
		} else if (n.kind === "move") {
			let e = T(t.min - n.grab);
			n.day = t.day, n.from = Math.max(0, Math.min(1425, e)), n.to = n.from + n.len;
		} else n.to = Math.max(n.from + 15, T(t.min));
		a(w, { ...n }, !0);
	}
	async function re(e) {
		if (W(ie)) return;
		let t = W(w);
		if (a(w, null), document.body.style.userSelect = "", !t) return;
		let n = (e, t) => new Date(r.days[e].getFullYear(), r.days[e].getMonth(), r.days[e].getDate(), 0, t);
		if (t.kind === "create") {
			if (i().placing) {
				i().timeBlock(n(t.day, t.from), n(t.day, t.to));
				return;
			}
			let e = W(s).getBoundingClientRect(), a = e.width / r.days.length;
			r.oncreate(n(t.day, t.from), n(t.day, t.to), !1, new DOMRect(e.left + t.day * a, e.top + t.from / 60 * 48, a, (t.to - t.from) / 60 * 48));
			return;
		}
		let o = (e.target.closest(".ev") ?? e.target).getBoundingClientRect(), c = t.e;
		if (!t.moved) {
			r.onselect(c, o);
			return;
		}
		if (!c.writable) {
			i().toast(`${c.calendar_name || "This calendar"} is read-only`, "error");
			return;
		}
		let l = n(t.day, t.from), u = n(t.day, t.to), d = await i().askScope(c, t.kind === "move" ? "Move" : "Change");
		if (!d) return;
		let f = (e) => String(e).padStart(2, "0"), p = (e) => `${e.getFullYear()}-${f(e.getMonth() + 1)}-${f(e.getDate())}T${f(e.getHours())}:${f(e.getMinutes())}`;
		await i().change(c, {
			start: p(l),
			end: p(u),
			from_start: c.start
		}, d, t.kind === "move" ? "Moved" : "Resized");
	}
	let ie = Z(null), ae = !1, oe = (e) => !!e.task && e.task.done !== !0 && e.task.props.from !== "note" && e.task.line !== null;
	function se(e, t) {
		e.button === 0 && oe(t) && (a(ie, {
			t: t.task,
			x0: e.clientX,
			y0: e.clientY,
			moved: !1
		}, !0), window.addEventListener("pointermove", le), window.addEventListener("pointerup", de, { once: !0 }));
	}
	let ce = (e) => {
		let t = W(s)?.getBoundingClientRect(), n = W(o)?.getBoundingClientRect();
		return !!t && !!n && e.clientX >= t.left && e.clientX <= t.right && e.clientY >= n.top && e.clientY <= n.bottom;
	};
	function le(e) {
		let t = W(ie);
		if (!t || !t.moved && Math.hypot(e.clientX - t.x0, e.clientY - t.y0) < 4) return;
		if (t.moved = !0, document.body.style.userSelect = "none", !ce(e)) {
			a(w, null);
			return;
		}
		let n = E(e), r = Math.min(1380, T(n.min));
		a(w, {
			kind: "create",
			day: n.day,
			from: r,
			to: r + 60,
			grab: r,
			x0: t.x0,
			y0: t.y0,
			moved: !0,
			len: 60
		}, !0);
	}
	function de(e) {
		window.removeEventListener("pointermove", le);
		let t = W(ie), n = W(w);
		if (a(ie, null), !t?.moved || (ae = !0, setTimeout(() => ae = !1, 0), a(w, null), document.body.style.userSelect = "", !n || !ce(e))) return;
		let o = (e) => new Date(r.days[n.day].getFullYear(), r.days[n.day].getMonth(), r.days[n.day].getDate(), 0, e);
		i().placing = t.t, i().timeBlock(o(n.from), o(n.to));
	}
	function R(e) {
		W(w) && e.key === "Escape" && (a(w, null), document.body.style.userSelect = "", e.stopPropagation());
	}
	function pe(e, t) {
		if (e.target.closest(".bar") || i().placing) return;
		let n = r.days[t];
		r.oncreate(z(n), H(z(n), 1), !0, e.currentTarget.getBoundingClientRect());
	}
	var B = yt();
	ue("keydown", ne, R);
	let he;
	var ge = X(B), _e = X(ge);
	_e.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone.split("/").pop()?.replace("_", " ");
	var ye = Q(_e, 2);
	S(ye, 17, () => r.days, e, (e, t) => {
		var n = st(), r = X(n);
		let a;
		var o = X(r), s = P(o, !0), c = Q(o, 2), l = P(c, !0);
		_(r), ot(Q(r, 2), {
			get cal() {
				return i();
			},
			get d() {
				return W(t);
			}
		}), _(n), L((e, t, n) => {
			a = A(r, 1, "dayhead svelte-16enfn0", null, a, { today: e }), K(s, t), K(l, n);
		}, [
			() => V(W(t), i().now),
			() => W(t).toLocaleDateString(void 0, { weekday: "short" }),
			() => W(t).getDate()
		]), F("click", r, () => i().go(W(t), "day")), N(e, n);
	}), _(ge);
	var be = Q(ge, 2);
	let U;
	var xe = Q(X(be), 2), G = X(xe);
	S(G, 17, () => r.days, e, (e, t, n) => {
		var r = ct();
		j(r, "", {}, { "grid-column": n + 1 }), F("click", r, (e) => pe(e, n)), F("keydown", r, () => {}), N(e, r);
	});
	var Se = Q(G, 2);
	S(Se, 17, () => W(d), (e) => I(e.e) + e.from, (e, t) => {
		var n = dt();
		let i, a;
		var o = X(n), s = (e) => {
			var t = lt();
			N(e, t);
		}, u = (e) => {
			var t = ut();
			N(e, t);
		}, d = l(() => c(W(t).e));
		J(o, (e) => {
			W(t).e.task ? e(s) : W(d) && e(u, 1);
		});
		var f = Q(o), p = P(f, !0);
		_(n), L((e, r, o) => {
			i = A(n, 1, "bar ev svelte-16enfn0", null, i, {
				task: !!W(t).e.task,
				sel: e,
				clipl: W(t).clippedStart,
				clipr: W(t).clippedEnd,
				cancel: W(t).e.status === "CANCELLED"
			}), k(n, "title", r), a = j(n, "", a, {
				"--c": o,
				"grid-column": `${W(t).from + 1} / ${W(t).to + 2}`,
				"grid-row": W(t).row + 1
			}), K(p, W(t).e.summary || "(no title)");
		}, [
			() => ee(W(t).e),
			() => oe(W(t).e) ? `${W(t).e.summary} — drag it onto the hours to time-block it` : W(t).e.summary,
			() => y(W(t).e)
		]), F("pointerdown", n, (e) => se(e, W(t).e)), F("contextmenu", n, (e) => r.onmenu(W(t).e, e)), F("click", n, (e) => {
			ae ? ae = !1 : r.onselect(W(t).e, e.currentTarget.getBoundingClientRect());
		}), N(e, n);
	}), _(xe), _(be);
	var q = Q(be, 2), we = X(q), Y = X(we);
	S(Y, 20, () => p, (e) => e, (e, t) => {
		var n = ft();
		let r;
		var i = P(n, !0);
		L((e) => {
			r = j(n, "", r, { top: `${t * 48}px` }), K(i, e);
		}, [() => m(t)]), N(e, n);
	}), _(Y);
	var Te = Q(Y, 2);
	S(Te, 21, () => r.days, e, (e, t, n) => {
		var a = vt();
		let o;
		var s = X(a);
		S(s, 17, () => W(u)[n], (e) => I(e.e), (e, t) => {
			let n = l(() => W(t).bottom - W(t).top < 40);
			var a = ht();
			let o, s;
			var c = X(a), u = P(c, !0), d = Q(c, 2), f = P(d), p = Q(d, 2), m = (e) => {
				var n = pt(), r = P(n, !0);
				L(() => K(r, W(t).e.location)), N(e, n);
			};
			J(p, (e) => {
				!W(n) && W(t).e.location && e(m);
			});
			var h = Q(p, 2), g = (e) => {
				var n = mt();
				F("pointerdown", n, (e) => D(e, "resize", W(t).e, W(t).top, W(t).bottom)), N(e, n);
			};
			J(h, (e) => {
				W(t).e.writable && !W(t).endsAfter && e(g);
			}), _(a), L((e, r, i, c, l, d, p, m, h) => {
				o = A(a, 1, "ev svelte-16enfn0", null, o, {
					sel: e,
					short: W(n),
					over: W(t).depth > 0,
					ro: !W(t).e.writable,
					cancel: W(t).e.status === "CANCELLED",
					free: W(t).e.free,
					dayline: !!W(t).e.day,
					ghosted: W(w)?.e === W(t).e && W(w).moved
				}), k(a, "title", r), k(a, "aria-label", `${W(t).e.summary ?? ""}, ${i ?? ""}`), s = j(a, "", s, {
					"--c": c,
					top: `${W(t).top / 60 * 48}px`,
					height: l,
					left: d,
					width: p,
					"--depth": W(t).depth
				}), K(u, W(t).e.summary || "(no title)"), K(f, `${m ?? ""}${h ?? ""}`);
			}, [
				() => ee(W(t).e),
				() => x(W(t).e),
				() => v(M(W(t).e), i().h12),
				() => y(W(t).e),
				() => `${Math.max(14, (W(t).bottom - W(t).top) / 60 * 48 - 2)}px`,
				() => b(W(t).box.x, W(t).box.xpx + 1),
				() => b(W(t).box.w, W(t).box.wpx - 3),
				() => v(M(W(t).e), i().h12),
				() => W(n) ? "" : ` – ${v(fe(W(t).e), i().h12)}`
			]), F("contextmenu", a, (e) => r.onmenu(W(t).e, e)), F("pointerdown", a, (e) => W(t).startsBefore || W(t).endsAfter ? e.stopPropagation() : D(e, "move", W(t).e, W(t).top, W(t).bottom)), F("click", a, (e) => {
				(W(t).startsBefore || W(t).endsAfter) && r.onselect(W(t).e, e.currentTarget.getBoundingClientRect());
			}), F("keydown", a, (e) => {
				e.key === "Enter" && r.onselect(W(t).e, e.currentTarget.getBoundingClientRect());
			}), N(e, a);
		});
		var c = Q(s, 2), d = (e) => {
			var t = gt();
			let n;
			var r = X(t), a = P(r, !0), o = Q(r, 2), s = P(o);
			_(t), L((e, r, o) => {
				n = j(t, "", n, {
					"--c": e,
					top: `${W(w).from / 60 * 48}px`,
					height: `${(W(w).to - W(w).from) / 60 * 48 - 2}px`,
					left: "1px",
					width: "calc(100% - 3px)"
				}), K(a, W(w).e?.summary ?? W(ie)?.t.title ?? i().placing?.title ?? "New event"), K(s, `${r ?? ""} – ${o ?? ""}`);
			}, [
				() => W(w).e ? y(W(w).e) : "var(--accent)",
				() => v(new Date(2e3, 0, 1, 0, W(w).from), i().h12),
				() => v(new Date(2e3, 0, 1, 0, W(w).to), i().h12)
			]), N(e, t);
		};
		J(c, (e) => {
			W(w) && W(w).moved && W(w).day === n && e(d);
		});
		var f = Q(c, 2), p = (e) => {
			var t = _t();
			let n;
			L(() => n = j(t, "", n, { top: `${W(g) / 60 * 48}px` })), N(e, t);
		}, m = l(() => V(W(t), i().now));
		J(f, (e) => {
			W(m) && e(p);
		}), _(a), L((e, t) => o = A(a, 1, "col svelte-16enfn0", null, o, {
			today: e,
			weekend: t
		}), [() => V(W(t), i().now), () => W(t).getDay() === 0 || W(t).getDay() === 6]), F("pointerdown", a, (e) => D(e, "create")), N(e, a);
	}), _(Te), Oe(Te, (e) => a(s, e), () => W(s)), _(we), _(q), Oe(q, (e) => a(o, e), () => W(o)), _(B), L(() => {
		he = j(B, "", he, {
			"--n": r.days.length,
			"--hour": "48px"
		}), U = j(be, "", U, { "--rows": W(f) });
	}), F("pointermove", Te, O), F("pointerup", Te, re), ue("pointercancel", Te, () => a(w, null)), N(t, B), me();
}
Y([
	"click",
	"keydown",
	"pointerdown",
	"contextmenu",
	"pointermove",
	"pointerup"
]);
// plugins/stable/dav/ui/src/MonthView.svelte
var St = q("<div class=\"wd svelte-13jyj5s\"> </div>"), Ct = q("<div role=\"button\" tabindex=\"-1\"><button class=\"num svelte-13jyj5s\" title=\"Open this day\"> </button> <!></div>"), wt = q("<span class=\"tbox svelte-13jyj5s\" aria-hidden=\"true\"></span>"), Tt = q("<button><!> </button>"), Et = q("<button><span class=\"dot svelte-13jyj5s\" aria-hidden=\"true\"></span><span class=\"tm svelte-13jyj5s\"> </span><span class=\"tt svelte-13jyj5s\"> </span></button>"), Dt = q("<button class=\"more svelte-13jyj5s\"> </button>"), Ot = q("<!> <!>", 1), kt = q("<div class=\"week svelte-13jyj5s\"><!> <!> <!></div>"), At = q("<div class=\"month svelte-13jyj5s\"><div class=\"wds svelte-13jyj5s\"></div> <div class=\"weeks svelte-13jyj5s\"></div></div>"), jt = {
	hash: "svelte-13jyj5s",
	code: ".month.svelte-13jyj5s {display:grid;grid-template-rows:auto 1fr;height:100%;min-height:0;}.wds.svelte-13jyj5s {display:grid;grid-template-columns:repeat(7, 1fr);border-bottom:1px solid var(--border);}.wd.svelte-13jyj5s {padding:6px 8px;font-size:0.75em;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-faint);}.weeks.svelte-13jyj5s {display:grid;grid-template-rows:repeat(var(--rows), minmax(96px, 1fr));min-height:0;overflow-y:auto;}.week.svelte-13jyj5s {display:grid;grid-template-columns:repeat(7, minmax(0, 1fr));grid-template-rows:26px repeat(4, 21px) 1fr;row-gap:1px;border-bottom:1px solid var(--border);position:relative;min-height:0;}.cell.svelte-13jyj5s .daynote {float:right;}.cell.svelte-13jyj5s {grid-row:1 / -1;border-left:1px solid var(--border);padding:2px 4px;cursor:cell;min-width:0;}.cell.svelte-13jyj5s:first-child {border-left:0;}.cell.weekend.svelte-13jyj5s {background:color-mix(in srgb, var(--bg-alt) 70%, transparent);}.cell.other.svelte-13jyj5s {background:color-mix(in srgb, var(--bg-alt) 90%, transparent);}.cell.other.svelte-13jyj5s .num:where(.svelte-13jyj5s) {color:var(--text-faint);}.num.svelte-13jyj5s {all:unset;cursor:pointer;font-size:0.82em;font-weight:600;color:var(--text-muted);padding:1px 6px;border-radius:999px;font-variant-numeric:tabular-nums;}.num.svelte-13jyj5s:hover {background:var(--bg-hover);color:var(--text);}.today.svelte-13jyj5s .num:where(.svelte-13jyj5s) {background:var(--accent);color:var(--accent-fg);}.num.svelte-13jyj5s:focus-visible, .bar.svelte-13jyj5s:focus-visible, .line.svelte-13jyj5s:focus-visible, .more.svelte-13jyj5s:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}.bar.svelte-13jyj5s, .line.svelte-13jyj5s, .more.svelte-13jyj5s {all:unset;box-sizing:border-box;cursor:pointer;z-index:1;min-width:0;font-size:0.8em;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.bar.svelte-13jyj5s {margin:0 3px;padding:0 7px;border-radius:var(--radius-sm);background:color-mix(in srgb, var(--c) 26%, var(--bg));border-left:3px solid var(--c);color:var(--text);}.bar.clipl.svelte-13jyj5s {margin-left:0;border-top-left-radius:0;border-bottom-left-radius:0;}.bar.clipr.svelte-13jyj5s {margin-right:0;border-top-right-radius:0;border-bottom-right-radius:0;}.line.svelte-13jyj5s {display:flex;align-items:center;gap:5px;margin:0 3px;padding:0 4px;border-radius:var(--radius-sm);color:var(--text);}.line.svelte-13jyj5s:hover, .bar.svelte-13jyj5s:hover {background:color-mix(in srgb, var(--c) 18%, var(--bg-hover));}.sel.svelte-13jyj5s {outline:2px solid var(--c);outline-offset:-1px;}.cancel.svelte-13jyj5s .tt:where(.svelte-13jyj5s) {text-decoration:line-through;opacity:0.7;}.dot.svelte-13jyj5s {width:7px;height:7px;border-radius:50%;background:var(--c);flex:none;}.tm.svelte-13jyj5s {color:var(--text-muted);font-variant-numeric:tabular-nums;flex:none;}.tt.svelte-13jyj5s {overflow:hidden;text-overflow:ellipsis;min-width:0;}.more.svelte-13jyj5s {margin:0 3px;padding:0 6px;color:var(--text-muted);font-weight:600;border-radius:var(--radius-sm);}.more.svelte-13jyj5s:hover {background:var(--bg-hover);color:var(--text);}\n  @container (max-width: 760px) {.tm.svelte-13jyj5s {display:none;} }\n  /* a task of the Tasks & deadlines layer: an event's bar with a box in front */.bar.task.svelte-13jyj5s {display:flex;align-items:center;gap:5px;}.tbox.svelte-13jyj5s {width:10px;height:10px;border:1.5px solid var(--c);border-radius:3px;flex:none;box-sizing:border-box;background:var(--bg);}"
};
function Mt(t, r) {
	n(r, !0), te(t, jt);
	let i = l(() => Array.from({ length: Math.ceil(r.days.length / 7) }, (e, t) => r.days.slice(t * 7, t * 7 + 7))), a = l(() => r.cal.cursor.getMonth()), o = (e) => e.color ?? r.cal.colorOf(e.calendar), s = (e) => r.selected !== null && r.selected.uid === e.uid && r.selected.rid === e.rid && r.selected.calendar === e.calendar;
	function c(e) {
		let t = ve(r.cal.shownEvents(), e), n = Math.min(4, Math.max(0, ...t.map((e) => e.row + 1))), i = t.filter((e) => e.row < 4 - !!t.some((e) => e.row >= 4));
		return {
			bars: i,
			used: n,
			cells: e.map((e, a) => {
				let o = G(r.cal.shownEvents(), e).filter((e) => !Ee(e)).sort((e, t) => M(e).getTime() - M(t).getTime()), s = t.filter((e) => e.from <= a && e.to >= a), c = s.filter((e) => !i.includes(e)).length, l = Math.max(0, 4 - n - 1), u = o.length + c <= l + 1 ? o.slice(0, l + 1) : o.slice(0, l);
				return {
					timed: u,
					more: o.length - u.length + c,
					total: o.length + s.length
				};
			})
		};
	}
	function u(e, t) {
		e.target.closest("button") || r.oncreate(z(t), H(z(t), 1), !0, e.currentTarget.getBoundingClientRect());
	}
	var d = At();
	let f;
	var p = X(d);
	S(p, 21, () => W(i)[0] ?? [], (e) => e.getDay(), (e, t) => {
		var n = St(), r = P(n, !0);
		L((e) => K(r, e), [() => W(t).toLocaleDateString(void 0, { weekday: "short" })]), N(e, n);
	}), _(p);
	var m = Q(p, 2);
	S(m, 21, () => W(i), e, (t, n) => {
		let i = l(() => c(W(n)));
		var d = kt(), f = X(d);
		S(f, 17, () => W(n), e, (e, t, n) => {
			var i = Ct();
			let o;
			j(i, "", {}, { "grid-column": n + 1 });
			var s = X(i), c = P(s, !0);
			ot(Q(s, 2), {
				get cal() {
					return r.cal;
				},
				get d() {
					return W(t);
				}
			}), _(i), L((e, t, n, r, a) => {
				o = A(i, 1, "cell svelte-13jyj5s", null, o, {
					other: e,
					today: t,
					weekend: n
				}), k(i, "aria-label", `New event on ${r ?? ""}`), K(c, a);
			}, [
				() => W(t).getMonth() !== W(a),
				() => V(W(t), r.cal.now),
				() => W(t).getDay() === 0 || W(t).getDay() === 6,
				() => W(t).toLocaleDateString(),
				() => W(t).getDate() === 1 ? W(t).toLocaleDateString(void 0, {
					day: "numeric",
					month: "short"
				}) : W(t).getDate()
			]), F("click", i, (e) => u(e, W(t))), F("keydown", i, () => {}), F("click", s, () => r.cal.go(W(t), "day")), N(e, i);
		});
		var p = Q(f, 2);
		S(p, 17, () => W(i).bars, (e) => I(e.e) + e.from, (e, t) => {
			var n = Tt();
			let i, a;
			var c = X(n), l = (e) => {
				var t = wt();
				N(e, t);
			};
			J(c, (e) => {
				W(t).e.task && e(l);
			});
			var u = Q(c, 1, !0);
			_(n), L((e, r) => {
				i = A(n, 1, "bar svelte-13jyj5s", null, i, {
					task: !!W(t).e.task,
					sel: e,
					clipl: W(t).clippedStart,
					clipr: W(t).clippedEnd
				}), k(n, "title", W(t).e.summary), a = j(n, "", a, {
					"--c": r,
					"grid-column": `${W(t).from + 1} / ${W(t).to + 2}`,
					"grid-row": W(t).row + 2
				}), K(u, W(t).e.summary || "(no title)");
			}, [() => s(W(t).e), () => o(W(t).e)]), F("click", n, (e) => r.onselect(W(t).e, e.currentTarget.getBoundingClientRect())), F("contextmenu", n, (e) => r.onmenu(W(t).e, e)), N(e, n);
		});
		var m = Q(p, 2);
		S(m, 17, () => W(i).cells, e, (e, t, a) => {
			var c = Ot(), l = $(c);
			S(l, 19, () => W(t).timed, (e) => I(e), (e, t, n) => {
				var c = Et();
				let l, u;
				var d = Q(X(c)), f = P(d, !0), p = Q(d), m = P(p, !0);
				_(c), L((e, r, o, s) => {
					l = A(c, 1, "line svelte-13jyj5s", null, l, {
						sel: e,
						cancel: W(t).status === "CANCELLED"
					}), k(c, "title", `${r ?? ""} ${W(t).summary ?? ""}`), u = j(c, "", u, {
						"--c": o,
						"grid-column": a + 1,
						"grid-row": W(i).used + 2 + W(n)
					}), K(f, s), K(m, W(t).summary || "(no title)");
				}, [
					() => s(W(t)),
					() => v(M(W(t)), r.cal.h12),
					() => o(W(t)),
					() => v(M(W(t)), r.cal.h12)
				]), F("click", c, (e) => r.onselect(W(t), e.currentTarget.getBoundingClientRect())), F("contextmenu", c, (e) => r.onmenu(W(t), e)), N(e, c);
			});
			var u = Q(l, 2), d = (e) => {
				var o = Dt();
				let s;
				var c = P(o);
				L(() => {
					s = j(o, "", s, {
						"grid-column": a + 1,
						"grid-row": W(i).used + 2 + W(t).timed.length
					}), K(c, `+${W(t).more ?? ""} more`);
				}), F("click", o, () => r.cal.go(W(n)[a], "day")), N(e, o);
			};
			J(u, (e) => {
				W(t).more > 0 && e(d);
			}), N(e, c);
		}), _(d), N(t, d);
	}), _(m), _(d), L(() => f = j(d, "", f, { "--rows": W(i).length })), N(t, d), me();
}
Y([
	"click",
	"keydown",
	"contextmenu"
]);
// plugins/stable/dav/ui/src/AgendaView.svelte
var Nt = q("<button> </button>"), Pt = q("<div class=\"spans svelte-zo3qq8\"><div class=\"atlas-seg\" role=\"group\" aria-label=\"How many days\"></div></div>"), Ft = q("<div class=\"empty svelte-zo3qq8\"> </div>"), It = q("<li class=\"free svelte-zo3qq8\">Nothing planned</li>"), Lt = q("<button class=\"tick svelte-zo3qq8\" title=\"Mark as done\"></button>"), Rt = q("<span class=\"loc svelte-zo3qq8\"> </span>"), zt = q("<span class=\"ic svelte-zo3qq8\" title=\"Repeats\"><!></span>"), Bt = q("<span class=\"ic svelte-zo3qq8\" title=\"From a note\"><!></span>"), Vt = q("<li><!> <button><span class=\"dot svelte-zo3qq8\" aria-hidden=\"true\"></span> <span class=\"time svelte-zo3qq8\"> </span> <span class=\"what svelte-zo3qq8\"> <!></span> <!> <!> <span class=\"cal svelte-zo3qq8\"> </span></button></li>"), Ht = q("<section><button class=\"date svelte-zo3qq8\" title=\"Open this day\"><span class=\"n svelte-zo3qq8\"> </span> <span class=\"w svelte-zo3qq8\"> <br/> </span></button> <ul class=\"svelte-zo3qq8\"><!> <!></ul></section>"), Ut = q("<div class=\"agenda svelte-zo3qq8\"><!> <!> <!></div>"), Wt = {
	hash: "svelte-zo3qq8",
	code: ".agenda.svelte-zo3qq8 {height:100%;overflow-y:auto;padding:6px 0 40px;}.spans.svelte-zo3qq8 {padding:4px 14px 8px;}.tick.svelte-zo3qq8:focus-visible {outline:2px solid var(--accent);outline-offset:1px;}.free.svelte-zo3qq8 {padding:6px 8px;color:var(--text-faint);font-size:0.9em;}li.task.svelte-zo3qq8 {display:flex;align-items:center;gap:2px;}.tick.svelte-zo3qq8 {all:unset;box-sizing:border-box;cursor:pointer;flex:none;width:16px;height:16px;margin-left:6px;border:1.5px solid var(--text-muted);border-radius:4px;}.tick.svelte-zo3qq8:hover {border-color:var(--accent);background:color-mix(in srgb, var(--accent) 14%, transparent);}.empty.svelte-zo3qq8 {padding:40px;text-align:center;color:var(--text-faint);}.day.svelte-zo3qq8 {display:grid;grid-template-columns:92px 1fr;gap:8px;padding:6px 14px;border-bottom:1px solid var(--border);}.date.svelte-zo3qq8 {all:unset;cursor:pointer;display:flex;gap:8px;align-items:flex-start;padding:4px 0;color:var(--text-muted);}.n.svelte-zo3qq8 {font-size:1.5em;font-weight:650;color:var(--heading);min-width:1.6em;text-align:right;font-variant-numeric:tabular-nums;line-height:1.1;}.w.svelte-zo3qq8 {font-size:0.75em;text-transform:uppercase;letter-spacing:0.04em;line-height:1.35;}.today.svelte-zo3qq8 .n:where(.svelte-zo3qq8) {color:var(--accent-strong);}.date.svelte-zo3qq8:focus-visible, .row.svelte-zo3qq8:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}ul.svelte-zo3qq8 {list-style:none;margin:0;padding:0;display:grid;gap:1px;min-width:0;}.row.svelte-zo3qq8 {all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;width:100%;padding:6px 8px;border-radius:var(--radius-sm);min-width:0;}.row.svelte-zo3qq8:hover {background:var(--bg-hover);}.row.sel.svelte-zo3qq8 {background:color-mix(in srgb, var(--c) 16%, var(--bg));}.dot.svelte-zo3qq8 {width:9px;height:9px;border-radius:50%;background:var(--c);flex:none;}.time.svelte-zo3qq8 {flex:none;width:11.5em;white-space:nowrap;color:var(--text-muted);font-variant-numeric:tabular-nums;font-size:0.9em;}.what.svelte-zo3qq8 {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text);}.loc.svelte-zo3qq8 {color:var(--text-muted);}.cancel.svelte-zo3qq8 .what:where(.svelte-zo3qq8) {text-decoration:line-through;opacity:0.7;}.ic.svelte-zo3qq8 {color:var(--text-faint);flex:none;}.cal.svelte-zo3qq8 {flex:none;color:var(--text-faint);font-size:0.8em;max-width:12em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}\n  @container (max-width: 560px) {.day.svelte-zo3qq8 {grid-template-columns:1fr;gap:0;padding:6px 10px;}.date.svelte-zo3qq8 {padding-bottom:0;}.time.svelte-zo3qq8 {width:auto;min-width:5.5em;}.cal.svelte-zo3qq8 {display:none;}\n  }"
};
function Gt(e, t) {
	n(t, !0), te(e, Wt);
	let r = C(t, "search", 3, !1), i = l(() => {
		if (r()) {
			let e = /* @__PURE__ */ new Map();
			for (let n of t.events) {
				let t = z(M(n)).getTime();
				e.set(t, [...e.get(t) ?? [], n]);
			}
			return [...e.entries()].map(([e, t]) => ({
				day: new Date(e),
				evs: t
			}));
		}
		let e = [], n = t.cal.span !== "60days";
		for (let r = t.from; r <= t.to; r = H(r, 1)) {
			let i = G(t.events, r).sort((e, t) => Number(!e.all_day) - Number(!t.all_day) || M(e).getTime() - M(t).getTime());
			(i.length || n) && e.push({
				day: r,
				evs: i
			});
		}
		return e;
	}), a = (e) => e.color ?? t.cal.colorOf(e.calendar), o = (e) => t.selected !== null && t.selected.uid === e.uid && t.selected.rid === e.rid && t.selected.calendar === e.calendar;
	function s(e, n) {
		if (e.all_day) return "All day";
		let r = M(e), i = fe(e);
		return `${V(r, n) ? v(r, t.cal.h12) : "…"} – ${V(i, n) || i.getTime() - z(n).getTime() <= 864e5 && i.getHours() === 0 && i.getMinutes() === 0 ? v(i, t.cal.h12) : "…"}`;
	}
	var u = Ut(), d = X(u), f = (e) => {
		var n = Pt(), r = X(n);
		S(r, 21, () => Se, ([e, t]) => e, (e, n) => {
			var r = l(() => ee(W(n), 2));
			let i = () => W(r)[0], a = () => W(r)[1];
			var o = Nt();
			let s;
			var c = P(o, !0);
			L(() => {
				k(o, "aria-pressed", t.cal.span === i()), s = A(o, 1, "", null, s, { on: t.cal.span === i() }), K(c, a());
			}), F("click", o, () => t.cal.setSpan(i())), N(e, o);
		}), _(r), _(n), N(e, n);
	};
	J(d, (e) => {
		r() || e(f);
	});
	var p = Q(d, 2), m = (e) => {
		var t = Ft(), n = P(t, !0);
		L(() => K(n, r() ? "No event matches." : "Nothing in the coming days.")), N(e, t);
	};
	J(p, (e) => {
		W(i).length || e(m);
	});
	var h = Q(p, 2);
	S(h, 17, () => W(i), (e) => e.day.getTime(), (e, n) => {
		var r = Ht();
		let i;
		var u = X(r), d = X(u), f = P(d, !0), p = Q(d, 2), m = X(p, !0), h = Q(m, 2, !0);
		_(p), _(u);
		var g = Q(u, 2), v = X(g), ee = (e) => {
			var t = It();
			N(e, t);
		};
		J(v, (e) => {
			W(n).evs.length || e(ee);
		});
		var y = Q(v, 2);
		S(y, 17, () => W(n).evs, (e) => I(e), (e, r) => {
			var i = Vt();
			let u;
			var d = X(i), f = (e) => {
				let n = l(() => W(r).task);
				var i = Lt();
				L(() => k(i, "aria-label", `Mark “${W(r).summary ?? ""}” as done`)), F("click", i, () => t.cal.tick(W(n))), N(e, i);
			};
			J(d, (e) => {
				W(r).task && t.cal.canTick && W(r).task.line != null && e(f);
			});
			var p = Q(d, 2);
			let m, h;
			var g = Q(X(p), 2), v = P(g, !0), ee = Q(g, 2), y = X(ee, !0), b = Q(y), x = (e) => {
				var t = Rt(), n = P(t);
				L(() => K(n, ` · ${W(r).location ?? ""}`)), N(e, t);
			};
			J(b, (e) => {
				W(r).location && e(x);
			}), _(ee);
			var S = Q(ee, 2), C = (e) => {
				var t = zt(), n = X(t);
				R(n, {
					name: "repeat",
					size: 13
				}), _(t), N(e, t);
			};
			J(S, (e) => {
				W(r).recurring && e(C);
			});
			var w = Q(S, 2), T = (e) => {
				var t = Bt(), n = X(t);
				R(n, {
					name: "note",
					size: 13
				}), _(t), N(e, t);
			}, E = l(() => c(W(r)));
			J(w, (e) => {
				W(E) && e(T);
			});
			var D = Q(w, 2), O = P(D, !0);
			_(p), _(i), L((e, t, n) => {
				u = A(i, 1, "svelte-zo3qq8", null, u, { task: !!W(r).task }), m = A(p, 1, "row svelte-zo3qq8", null, m, {
					sel: e,
					cancel: W(r).status === "CANCELLED"
				}), h = j(p, "", h, { "--c": t }), K(v, n), K(y, W(r).summary || "(no title)"), K(O, W(r).calendar_name);
			}, [
				() => o(W(r)),
				() => a(W(r)),
				() => s(W(r), W(n).day)
			]), F("click", p, (e) => t.onselect(W(r), e.currentTarget.getBoundingClientRect())), F("contextmenu", p, (e) => t.onmenu(W(r), e)), N(e, i);
		}), _(g), _(r), L((e, t, n, a) => {
			i = A(r, 1, "day svelte-zo3qq8", null, i, { today: e }), K(f, t), K(m, n), K(h, a);
		}, [
			() => V(W(n).day, t.cal.now),
			() => W(n).day.getDate(),
			() => W(n).day.toLocaleDateString(void 0, { weekday: "short" }),
			() => W(n).day.toLocaleDateString(void 0, {
				month: "short",
				year: W(n).day.getFullYear() === t.cal.now.getFullYear() ? void 0 : "numeric"
			})
		]), F("click", u, () => t.cal.go(W(n).day, "day")), N(e, r);
	}), _(u), N(e, u), me();
}
Y(["click", "contextmenu"]);
// plugins/stable/dav/ui/src/YearView.svelte
var Kt = q("<span class=\"h svelte-18a11kl\"> </span>"), qt = q("<button> </button>"), Jt = q("<span></span>"), Yt = q("<section><button class=\"mname svelte-18a11kl\"> </button> <div class=\"days svelte-18a11kl\"><!> <!></div></section>"), Xt = q("<div class=\"year svelte-18a11kl\"></div>"), Zt = {
	hash: "svelte-18a11kl",
	code: ".year.svelte-18a11kl {height:100%;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill, minmax(210px, 1fr));gap:18px 24px;padding:16px 20px 40px;align-content:start;}.mname.svelte-18a11kl {all:unset;cursor:pointer;font-weight:650;color:var(--heading);margin-bottom:6px;display:block;}.mname.svelte-18a11kl:hover {color:var(--accent-strong);}.days.svelte-18a11kl {display:grid;grid-template-columns:repeat(7, 1fr);gap:2px;}.h.svelte-18a11kl {font-size:0.7em;color:var(--text-faint);text-align:center;}.d.svelte-18a11kl {all:unset;cursor:pointer;text-align:center;font-size:0.78em;padding:3px 0;border-radius:var(--radius-sm);font-variant-numeric:tabular-nums;color:var(--text-muted);background:color-mix(in srgb, var(--accent) calc(var(--k) * 55%), transparent);}.d.svelte-18a11kl:hover {outline:1px solid var(--accent);}.d.svelte-18a11kl:focus-visible {outline:2px solid var(--accent);}.d.today.svelte-18a11kl {background:var(--accent);color:var(--accent-fg);font-weight:700;}"
};
function Qt(t, r) {
	n(r, !0), te(t, Zt);
	let i = l(() => r.cal.cursor.getFullYear()), a = l(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = new Date(W(i), 0, 1); t.getFullYear() === W(i); t = H(t, 1)) e.set(t.toDateString(), G(r.cal.events, t).length);
		return e;
	}), o = l(() => Math.max(1, ...W(a).values()));
	function s(e) {
		let t = g(new Date(W(i), e, 1), r.cal.first);
		return Array.from({ length: 42 }, (e, n) => H(t, n));
	}
	let c = l(() => Array.from({ length: 7 }, (e, t) => H(g(/* @__PURE__ */ new Date(), r.cal.first), t).toLocaleDateString(void 0, { weekday: "narrow" })));
	var u = Xt();
	S(u, 20, () => Array.from({ length: 12 }, (e, t) => t), (e) => e, (t, n) => {
		var u = Yt(), d = X(u), f = P(d, !0), p = Q(d, 2), m = X(p);
		S(m, 17, () => W(c), e, (e, t) => {
			var n = Kt(), r = P(n, !0);
			L(() => K(r, W(t))), N(e, n);
		});
		var h = Q(m, 2);
		S(h, 17, () => s(n), (e) => e.getTime(), (e, t) => {
			let i = l(() => W(t).getMonth() === n ? W(a).get(W(t).toDateString()) ?? 0 : 0);
			var s = be(), c = $(s), u = (e) => {
				var n = qt();
				let a, s;
				var c = P(n, !0);
				L((e, t, r) => {
					a = A(n, 1, "d svelte-18a11kl", null, a, { today: e }), k(n, "title", `${t ?? ""}: ${W(i) ?? ""} event${W(i) === 1 ? "" : "s"}`), s = j(n, "", s, { "--k": W(i) / W(o) }), K(c, r);
				}, [
					() => V(W(t), r.cal.now),
					() => W(t).toLocaleDateString(),
					() => W(t).getDate()
				]), F("click", n, () => r.cal.go(W(t), "day")), N(e, n);
			}, d = l(() => W(t).getMonth() === n), f = (e) => {
				var t = Jt();
				N(e, t);
			};
			J(c, (e) => {
				W(d) ? e(u) : e(f, -1);
			}), N(e, s);
		}), _(p), _(u), L((e) => K(f, e), [() => new Date(W(i), n, 1).toLocaleDateString(void 0, { month: "long" })]), F("click", d, () => r.cal.go(new Date(W(i), n, 1), "month")), N(t, u);
	}), _(u), N(t, u), me();
}
Y(["click"]);
// plugins/stable/dav/ui/src/CalendarPicker.svelte
var $t = q("<option> </option>"), en = q("<optgroup></optgroup>"), tn = q("<span><span class=\"dot svelte-zssqw9\" aria-hidden=\"true\"></span> <select aria-label=\"Calendar\" class=\"svelte-zssqw9\"><!><!></select></span>"), nn = {
	hash: "svelte-zssqw9",
	code: ".pick.svelte-zssqw9 {display:inline-flex;align-items:center;gap:8px;min-width:0;flex:1;}.pick.compact.svelte-zssqw9 {flex:0 1 auto;}.dot.svelte-zssqw9 {width:12px;height:12px;border-radius:4px;background:var(--c);flex:none;}select.svelte-zssqw9 {font:inherit;color:var(--text);background-color:var(--bg);border:1px solid var(--border-strong);border-radius:var(--radius-sm);padding:5px 28px 5px 8px;min-width:0;flex:1;color-scheme:light dark;appearance:none;-webkit-appearance:none;background-image:linear-gradient(45deg, transparent 50%, var(--text-muted) 50%), linear-gradient(135deg, var(--text-muted) 50%, transparent 50%);background-position:calc(100% - 15px) 50%, calc(100% - 10px) 50%;background-size:5px 5px;background-repeat:no-repeat;}.compact.svelte-zssqw9 select:where(.svelte-zssqw9) {flex:0 1 auto;max-width:16em;}select.svelte-zssqw9:disabled {opacity:0.6;}select.svelte-zssqw9:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}"
};
function rn(e, t) {
	n(t, !0), te(e, nn);
	let r = C(t, "value", 15), i = C(t, "disabled", 3, !1), a = C(t, "compact", 3, !1), o = l(() => t.cal.byAccount(!0)), s = l(() => W(o).length > 1), c = (e) => t.cal.sources.find((t) => t.id === e)?.name ?? e;
	var u = tn();
	let d;
	var f = X(u);
	let p;
	var h = Q(f, 2), g = X(h), v = (e) => {
		var t = $t(), n = P(t, !0), i = {};
		L((e) => {
			K(n, e), i !== (i = r()) && (t.value = (t.__value = i) ?? "");
		}, [() => c(r())]), N(e, t);
	}, ee = l(() => r() && !W(o).some((e) => e.items.some((e) => e.id === r())));
	J(g, (e) => {
		W(ee) && e(v);
	});
	var y = Q(g);
	S(y, 17, () => W(o), (e) => e.account.name, (e, t) => {
		var n = be(), r = $(n), i = (e) => {
			var n = en();
			S(n, 21, () => W(t).items, (e) => e.id, (e, t) => {
				var n = $t(), r = P(n, !0), i = {};
				L(() => {
					K(r, W(t).name), i !== (i = W(t).id) && (n.value = (n.__value = i) ?? "");
				}), N(e, n);
			}), _(n), L(() => k(n, "label", W(t).account.name)), N(e, n);
		}, a = (e) => {
			var n = be(), r = $(n);
			S(r, 17, () => W(t).items, (e) => e.id, (e, t) => {
				var n = $t(), r = P(n, !0), i = {};
				L(() => {
					K(r, W(t).name), i !== (i = W(t).id) && (n.value = (n.__value = i) ?? "");
				}), N(e, n);
			}), N(e, n);
		};
		J(r, (e) => {
			W(s) ? e(i) : e(a, -1);
		}), N(e, n);
	}), _(h), xe(h), _(u), L((e) => {
		d = A(u, 1, "pick svelte-zssqw9", null, d, { compact: a() }), p = j(f, "", p, { "--c": e }), h.disabled = i(), k(h, "title", r());
	}, [() => r() ? t.cal.colorOf(r()) : "transparent"]), m(h, r), N(e, u), me();
}
// plugins/stable/dav/ui/src/Popover.svelte
var an = q("<button class=\"icon-btn\" title=\"Delete the task: its line goes from the note (Del; Undo puts it back)\"><!></button>"), on = q("<button class=\"tsq tick svelte-id2g6u\" title=\"Done\"></button>"), sn = q("<span class=\"tsq svelte-id2g6u\" aria-hidden=\"true\"></span>"), cn = q("<button class=\"atlas-btn primary svelte-id2g6u\"><!>Time-block…</button>"), ln = q("<div class=\"bar svelte-id2g6u\"><!> <button class=\"icon-btn\" title=\"Close (Esc)\"><!></button></div> <div class=\"head svelte-id2g6u\"><!> <div><h2 class=\"svelte-id2g6u\"> </h2> <p class=\"when svelte-id2g6u\"> </p></div></div> <p class=\"line faint svelte-id2g6u\"><!> </p> <div class=\"acts start svelte-id2g6u\"><!> <button class=\"atlas-btn svelte-id2g6u\"><!>Open the note</button></div>", 1), un = q("<button class=\"icon-btn\" title=\"Edit (e)\"><!></button> <button class=\"icon-btn\" title=\"Delete (Del)\"><!></button>", 1), dn = q("<p class=\"sub svelte-id2g6u\"><!> </p>"), fn = q("<p class=\"sub warn svelte-id2g6u\">Cancelled</p>"), pn = q("<button> </button>"), mn = q("<div class=\"answer svelte-id2g6u\" role=\"group\" aria-label=\"Going?\"><span class=\"svelte-id2g6u\">Going?</span> <!></div>"), hn = q("<a class=\"atlas-btn join svelte-id2g6u\" target=\"_blank\" rel=\"noreferrer\" data-outside=\"\" title=\"Opens in your browser (Teams, Zoom… take it from there)\"><!>Join the meeting</a>"), gn = q("<a target=\"_blank\" rel=\"noreferrer\" class=\"svelte-id2g6u\"> </a>"), _n = q("<p class=\"line svelte-id2g6u\"><!><!></p>"), vn = q("<li> <span class=\"faint svelte-id2g6u\">organiser</span></li>"), yn = q("<li> <span> </span></li>"), bn = q("<li class=\"faint svelte-id2g6u\"> </li>"), xn = q("<div class=\"line people svelte-id2g6u\"><!> <ul class=\"svelte-id2g6u\"><!> <!> <!></ul></div>"), Sn = q("<p class=\"line desc svelte-id2g6u\"><!><span class=\"svelte-id2g6u\"> </span></p>"), Cn = q("<span aria-hidden=\"true\"></span>"), wn = q("<li><button><!> </button></li>"), Tn = q("<div class=\"line linked svelte-id2g6u\"><!> <ul aria-label=\"Linked\" class=\"svelte-id2g6u\"></ul></div>"), En = q("<li><button class=\"lk svelte-id2g6u\"> </button></li>"), Dn = q("<div class=\"line linked svelte-id2g6u\"><!> <ul aria-label=\"Linked from\" class=\"svelte-id2g6u\"></ul></div>"), On = q("<div class=\"acts start svelte-id2g6u\"><button class=\"atlas-btn svelte-id2g6u\" title=\"Link a note (or a mail saved as a note) to this event\"><!>Link a note…</button> <button class=\"atlas-btn svelte-id2g6u\" title=\"Search your mail and link a conversation to this event (it is saved as a note)\"><!>Link a mail…</button></div>"), kn = q("<button class=\"atlas-btn svelte-id2g6u\"><!>Open the note</button>"), An = q("<button class=\"atlas-btn svelte-id2g6u\" title=\"A note of its own for this event: its time and place as properties, your writing below\"><!>Make a note</button>"), jn = q("<p class=\"line svelte-id2g6u\"><!><a target=\"_blank\" rel=\"noreferrer\" class=\"svelte-id2g6u\"> </a></p>"), Mn = q("<div class=\"bar svelte-id2g6u\"><!> <button class=\"icon-btn\" title=\"Close (Esc)\"><!></button></div> <div class=\"head svelte-id2g6u\"><span class=\"sq svelte-id2g6u\"></span> <div><h2> </h2> <p class=\"when svelte-id2g6u\"> </p> <!> <!></div></div> <!> <!> <!> <!> <!> <p class=\"line faint svelte-id2g6u\"><!> </p> <!> <!> <!> <!> <!>", 1), Nn = q("<div class=\"bar svelte-id2g6u\"><button class=\"icon-btn\" title=\"Close (Esc)\"><!></button></div> <input class=\"title svelte-id2g6u\" placeholder=\"Add a title\" aria-label=\"Title\"/> <p class=\"when svelte-id2g6u\"> </p> <div class=\"line faint svelte-id2g6u\"><!><!></div> <div class=\"acts svelte-id2g6u\"><button class=\"atlas-btn svelte-id2g6u\">More options</button> <button class=\"atlas-btn primary svelte-id2g6u\">Save</button></div>", 1), Pn = q("<div class=\"pop svelte-id2g6u\" role=\"dialog\"><!></div>"), Fn = {
	hash: "svelte-id2g6u",
	code: ".pop.svelte-id2g6u {position:absolute;z-index:50;width:min(360px, calc(100% - 16px));max-height:calc(100% - 16px);overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, 0 10px 30px rgba(0,0,0,.3));padding:8px 14px 14px;display:grid;gap:8px; animation: svelte-id2g6u-in 120ms var(--ease);}\n  @keyframes svelte-id2g6u-in { from { opacity: 0; transform: translateY(4px); } }\n  @media (prefers-reduced-motion: reduce) {.pop.svelte-id2g6u { animation: none;} }\n  /* Edit, Delete and Close stay in reach while a long card (many guests, a long invitation) is scrolled */.bar.svelte-id2g6u {position:sticky;top:-8px;z-index:1;display:flex;justify-content:flex-end;gap:2px;margin:0 -8px -4px 0;background:var(--bg-elev);}.head.svelte-id2g6u {display:flex;gap:12px;align-items:flex-start;}.sq.svelte-id2g6u {width:14px;height:14px;border-radius:4px;background:var(--c);flex:none;margin-top:5px;}h2.svelte-id2g6u {margin:0;font-size:1.15em;font-weight:600;color:var(--heading);overflow-wrap:anywhere;}.cancel.svelte-id2g6u {text-decoration:line-through;}.when.svelte-id2g6u {margin:2px 0 0;color:var(--text-muted);font-size:0.92em;}.sub.svelte-id2g6u {margin:2px 0 0;color:var(--text-faint);font-size:0.85em;display:flex;align-items:center;gap:4px;}.warn.svelte-id2g6u {color:var(--red);}.line.svelte-id2g6u {margin:0;display:flex;gap:10px;align-items:flex-start;color:var(--text);font-size:0.9em;min-width:0;overflow-wrap:anywhere;}.line.svelte-id2g6u .icon {margin-top:2px;color:var(--text-faint);}.desc.svelte-id2g6u span:where(.svelte-id2g6u) {white-space:pre-wrap;max-height:9em;overflow:auto;}.people.svelte-id2g6u ul:where(.svelte-id2g6u) {list-style:none;margin:0;padding:0;display:grid;gap:2px;}.faint.svelte-id2g6u {color:var(--text-faint);}.ps.svelte-id2g6u {font-size:0.8em;color:var(--text-faint);}.ps-accepted.svelte-id2g6u {color:var(--green);}.ps-declined.svelte-id2g6u {color:var(--red);}.ps-tentative.svelte-id2g6u {color:var(--yellow);}a.svelte-id2g6u {color:var(--accent);}.atlas-btn.svelte-id2g6u {display:inline-flex;align-items:center;gap:6px;justify-self:start;}.title.svelte-id2g6u {all:unset;font-size:1.15em;font-weight:600;color:var(--heading);border-bottom:2px solid var(--accent);padding:4px 0;}.title.svelte-id2g6u::placeholder {color:var(--text-faint);font-weight:400;}.join.svelte-id2g6u {text-decoration:none;}.answer.svelte-id2g6u {display:flex;align-items:center;gap:6px;padding:6px 0;font-size:0.9em;}.answer.svelte-id2g6u span:where(.svelte-id2g6u) {color:var(--text-muted);margin-right:auto;}.acts.svelte-id2g6u {display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;}.acts.start.svelte-id2g6u {justify-content:flex-start;}.tsq.svelte-id2g6u {width:13px;height:13px;border:1.5px solid var(--text-muted);border-radius:4px;flex:none;margin-top:5px;box-sizing:border-box;}button.tsq.tick.svelte-id2g6u {all:unset;cursor:pointer;width:15px;height:15px;border:1.5px solid var(--c, var(--text-muted));border-radius:4px;flex:none;margin-top:5px;box-sizing:border-box;}button.tsq.tick.svelte-id2g6u:hover {background:color-mix(in srgb, var(--accent) 25%, transparent);}.tsq.small.svelte-id2g6u {width:10px;height:10px;margin:0;border-radius:3px;}.tsq.checked.svelte-id2g6u {background:var(--text-faint);border-color:var(--text-faint);}.linked.svelte-id2g6u ul:where(.svelte-id2g6u) {list-style:none;margin:0;padding:0;display:grid;gap:2px;min-width:0;}.lk.svelte-id2g6u {all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;color:var(--accent);overflow-wrap:anywhere;border-radius:var(--radius-sm);}.lk.svelte-id2g6u:hover {text-decoration:underline;}.lk.svelte-id2g6u:focus-visible {outline:2px solid var(--accent);}.lk.done.svelte-id2g6u {color:var(--text-muted);text-decoration:line-through;}"
};
function In(r, o) {
	n(o, !0), te(r, Fn);
	let s = C(o, "e", 3, null), u = C(o, "draft", 3, null), f = Z(void 0), p = Z(""), m = Z(T(o.cal.newCalendar() ?? "")), g = Z(void 0), b = Z(T({
		left: 0,
		top: 0
	}));
	function x() {
		let e = W(f)?.offsetWidth ?? 340, t = W(f)?.offsetHeight ?? 200, n = o.at.right - o.box.left + 8;
		n + e > o.box.width - 8 && (n = o.at.left - o.box.left - e - 8), n < 8 && (n = Math.max(8, Math.min(o.box.width - e - 8, o.at.left - o.box.left)));
		let r = o.at.top - o.box.top;
		r + t > o.box.height - 8 && (r = Math.max(8, o.box.height - t - 8)), a(b, {
			left: n,
			top: Math.max(8, r)
		}, !0);
	}
	h(() => {
		x(), W(g)?.focus();
	});
	async function w() {
		if (!u() || !W(m)) return;
		let e = (e) => String(e).padStart(2, "0"), t = (t) => `${t.getFullYear()}-${e(t.getMonth() + 1)}-${e(t.getDate())}T${e(t.getHours())}:${e(t.getMinutes())}`, n = (e) => t(e).slice(0, 10), r = {
			summary: W(p).trim() || "(no title)",
			start: u().all_day ? n(u().start) : t(u().start),
			end: u().all_day ? n(u().end) : t(u().end),
			all_day: u().all_day,
			calendar: W(m) || void 0
		};
		o.onclose(), await o.cal.create(r);
	}
	let E = Z(null), O = Z(!1);
	h(() => {
		!s() || s().task || s().uid.startsWith("pending-") || s().calendar === "notes" || U(o.cal.atlas, "event", {
			uid: s().uid,
			rid: s().rid,
			start: s().start
		}).then((e) => {
			a(E, e, !0), setTimeout(x, 0);
		}, () => {});
	});
	let M = l(() => W(E)?.note?.path ?? (s() ? c(s()) : null)), ne = l(() => (W(E)?.backlinks?.links ?? []).filter((e) => e.source !== W(M) && !(W(E)?.note?.links ?? []).some((t) => t.path === e.source)));
	async function re(e, t) {
		let n = await o.cal.atlas.noteProps(e).catch(() => ({})), r = (n.type === "email-thread" || n.type === "email") && typeof n.message_id == "string", i = !1;
		if (r) {
			let t = () => i = !0;
			window.addEventListener("atlas-email:heard", t, { once: !0 }), window.dispatchEvent(new CustomEvent("atlas-email:open-note", { detail: { path: e } })), window.removeEventListener("atlas-email:heard", t);
		}
		i || o.cal.atlas.open(e, t), o.onclose();
	}
	let ie = (e) => void re(e.path, e.line), ae = Z(!1);
	async function oe(e) {
		if (s() && e) {
			a(ae, !0);
			try {
				await U(o.cal.atlas, "link_event", {
					uid: s().uid,
					rid: s().rid,
					start: s().start,
					link: e
				}, 60), a(E, await U(o.cal.atlas, "event", {
					uid: s().uid,
					rid: s().rid,
					start: s().start
				}), !0), setTimeout(x, 0);
			} catch (e) {
				o.cal.toast(`Not linked: ${e.message}`, "error");
			} finally {
				a(ae, !1);
			}
		}
	}
	async function se() {
		o.cal.atlas.pickNote ? oe(await o.cal.atlas.pickNote({
			placeholder: `Link which note or mail to “${s()?.summary ?? "this event"}”?`,
			tag: "Link to the event"
		})) : o.cal.toast("Linking from here needs a newer Atlas: use “Calendar: link this note to an event…” in the note.", "error");
	}
	function ce() {
		let e = !1, t = () => e = !0;
		window.addEventListener("atlas-email:heard", t, { once: !0 }), window.dispatchEvent(new CustomEvent("atlas-email:pick", { detail: {
			seed: s()?.summary ?? "",
			reply: (e) => void oe(e)
		} })), window.removeEventListener("atlas-email:heard", t), e || o.cal.toast("No Email plugin to choose a mail from: turn it on in Settings → Plugins.", "error");
	}
	async function le() {
		if (s() && !W(O)) {
			a(O, !0);
			try {
				let e = await U(o.cal.atlas, "event_note", {
					uid: s().uid,
					rid: s().rid,
					start: s().start
				});
				o.cal.atlas.open(e.note), o.onclose();
			} catch (e) {
				o.cal.toast(`No note made: ${e.message}`, "error");
			} finally {
				a(O, !1);
			}
		}
	}
	let ue = l(() => s() ? i(s()) : null), I = [
		["ACCEPTED", "Yes"],
		["TENTATIVE", "Maybe"],
		["DECLINED", "No"]
	], de = Z(T(s()?.answer));
	async function fe(e) {
		if (!s() || W(de) === e) return;
		let t = W(de);
		a(de, e, !0), await o.cal.respond(s(), e) || a(de, t, !0);
	}
	let pe = l(() => u() ? u().all_day ? `${u().start.toLocaleDateString(void 0, {
		weekday: "long",
		day: "numeric",
		month: "long"
	})} · all day` : `${u().start.toLocaleDateString(void 0, {
		weekday: "long",
		day: "numeric",
		month: "long"
	})} · ${v(u().start, o.cal.h12)} – ${v(u().end, o.cal.h12)}` : "");
	var z = Pn();
	let V;
	var H = X(z), ge = (e) => {
		let n = l(() => s().task);
		var r = ln(), i = $(r), a = X(i), c = (e) => {
			var t = an(), r = X(t);
			R(r, {
				name: "trash",
				size: 15
			}), _(t), F("click", t, () => {
				o.onclose(), o.cal.deleteTask(W(n));
			}), N(e, t);
		};
		J(a, (e) => {
			o.cal.canDeleteTask && W(n).line != null && W(n).props.from !== "note" && e(c);
		});
		var u = Q(a, 2), d = X(u);
		R(d, {
			name: "x",
			size: 15
		}), _(u), _(i);
		var f = Q(i, 2), p = X(f), m = (e) => {
			var t = on();
			L(() => k(t, "aria-label", `Mark “${W(n).title ?? ""}” done`)), F("click", t, () => {
				o.onclose(), o.cal.tick(W(n));
			}), N(e, t);
		}, h = (e) => {
			var t = sn();
			N(e, t);
		};
		J(p, (e) => {
			o.cal.canTick && W(n).line != null && W(n).props.from !== "note" ? e(m) : e(h, -1);
		});
		var g = Q(p, 2), v = X(g), ee = P(v, !0), y = Q(v, 2), b = P(y);
		_(g), _(f);
		var x = Q(f, 2), S = X(x);
		R(S, {
			name: "note",
			size: 14
		});
		var C = Q(S, 1, !0);
		_(x);
		var w = Q(x, 2), T = X(w), E = (e) => {
			var t = cn(), r = X(t);
			R(r, {
				name: "clock",
				size: 14
			}), B(), _(t), F("click", t, () => {
				o.cal.startPlacing(W(n)), o.onclose();
			}), N(e, t);
		};
		J(T, (e) => {
			W(n).props.from !== "note" && e(E);
		});
		var D = Q(T, 2), O = X(D);
		R(O, {
			name: "note",
			size: 14
		}), B(), _(D), _(w), L((e, t) => {
			K(ee, s().summary || "(no title)"), K(b, `${W(n).props.from === "note" ? "Due" : "Task"} · ${e ?? ""}`), K(C, t);
		}, [() => t(s(), o.cal.h12).replace(" · all day", ""), () => W(n).path.replace(/\.md$/, "")]), F("click", u, function(...e) {
			o.onclose?.apply(this, e);
		}), F("click", D, () => {
			o.cal.atlas.open(W(n).path, W(n).line ?? void 0), o.onclose();
		}), N(e, r);
	}, _e = (n) => {
		var r = Mn(), i = $(r), a = X(i), c = (e) => {
			var t = un(), n = $(t), r = X(n);
			R(r, {
				name: "pen",
				size: 15
			}), _(n);
			var i = Q(n, 2), a = X(i);
			R(a, {
				name: "trash",
				size: 15
			}), _(i), F("click", n, function(...e) {
				o.onedit?.apply(this, e);
			}), F("click", i, () => {
				let e = s();
				o.onclose(), e && o.cal.remove(e);
			}), N(e, t);
		};
		J(a, (e) => {
			s().writable && e(c);
		});
		var u = Q(a, 2), d = X(u);
		R(d, {
			name: "x",
			size: 15
		}), _(u), _(i);
		var f = Q(i, 2), p = X(f);
		let m;
		var h = Q(p, 2), g = X(h);
		let v;
		var b = P(g, !0), x = Q(g, 2), C = P(x, !0), w = Q(x, 2), T = (e) => {
			var t = dn(), n = X(t);
			R(n, {
				name: "repeat",
				size: 12
			});
			var r = Q(n);
			_(t), L((e) => K(r, ` ${e ?? ""}`), [() => y(s().rrule) || "Repeats"]), N(e, t);
		};
		J(w, (e) => {
			s().recurring && e(T);
		});
		var D = Q(w, 2), te = (e) => {
			var t = fn();
			N(e, t);
		};
		J(D, (e) => {
			s().status === "CANCELLED" && e(te);
		}), _(h), _(f);
		var oe = Q(f, 2), pe = (e) => {
			var t = mn(), n = Q(X(t), 2);
			S(n, 17, () => I, ([e, t]) => e, (e, t) => {
				var n = l(() => ee(W(t), 2));
				let r = () => W(n)[0], i = () => W(n)[1];
				var a = pn();
				let o;
				var s = P(a, !0);
				L(() => {
					o = A(a, 1, "atlas-btn svelte-id2g6u", null, o, { primary: W(de) === r() }), k(a, "aria-pressed", W(de) === r()), K(s, i());
				}), F("click", a, () => void fe(r())), N(e, a);
			}), _(t), N(e, t);
		};
		J(oe, (e) => {
			W(de) && e(pe);
		});
		var z = Q(oe, 2), V = (e) => {
			var t = hn(), n = X(t);
			R(n, {
				name: "video",
				size: 14
			}), B(), _(t), L(() => k(t, "href", W(ue))), N(e, t);
		};
		J(z, (e) => {
			W(ue) && e(V);
		});
		var me = Q(z, 2), H = (e) => {
			var t = _n(), n = X(t);
			R(n, {
				name: "pin",
				size: 14
			});
			var r = Q(n), i = (e) => {
				var t = gn(), n = P(t, !0);
				L(() => {
					k(t, "href", s().location), K(n, s().location);
				}), N(e, t);
			}, a = l(() => /^https?:\/\//.test(s().location)), o = (e) => {
				var t = he();
				L(() => K(t, s().location)), N(e, t);
			};
			J(r, (e) => {
				W(a) ? e(i) : e(o, -1);
			}), _(t), N(e, t);
		};
		J(me, (e) => {
			s().location && e(H);
		});
		var ge = Q(me, 2), _e = (t) => {
			var n = xn(), r = X(n);
			R(r, {
				name: "people",
				size: 14
			});
			var i = Q(r, 2), a = X(i), o = (e) => {
				var t = vn(), n = X(t);
				B(), _(t), L(() => K(n, `${s().organizer.name ?? s().organizer.email ?? ""} `)), N(e, t);
			};
			J(a, (e) => {
				s().organizer && e(o);
			});
			var c = Q(a, 2);
			S(c, 17, () => (s().attendees ?? []).slice(0, 8), e, (e, t) => {
				var n = yn(), r = X(n), i = Q(r), a = P(i, !0);
				_(n), L((e, n) => {
					K(r, `${W(t).name ?? W(t).email ?? ""} `), A(i, 1, `ps ps-${e ?? ""}`, "svelte-id2g6u"), K(a, n);
				}, [() => (W(t).partstat ?? "needs-action").toLowerCase(), () => (W(t).partstat ?? "NEEDS-ACTION").toLowerCase().replace("needs-action", "no answer")]), N(e, n);
			});
			var l = Q(c, 2), u = (e) => {
				var t = bn(), n = P(t);
				L(() => K(n, `and ${(s().attendees?.length ?? 0) - 8} more`)), N(e, t);
			};
			J(l, (e) => {
				(s().attendees?.length ?? 0) > 8 && e(u);
			}), _(i), _(n), N(t, n);
		};
		J(ge, (e) => {
			(s().organizer || s().attendees?.length) && e(_e);
		});
		var ve = Q(ge, 2), ye = (e) => {
			var t = Sn(), n = X(t);
			R(n, {
				name: "text",
				size: 14
			});
			var r = Q(n), i = P(r, !0);
			_(t), L(() => K(i, s().description)), N(e, t);
		};
		J(ve, (e) => {
			s().description && e(ye);
		});
		var be = Q(ve, 2), U = X(be);
		R(U, {
			name: "calendar",
			size: 14
		});
		var xe = Q(U);
		_(be);
		var G = Q(be, 2), Se = (e) => {
			var t = Tn(), n = X(t);
			R(n, {
				name: "link",
				size: 14
			});
			var r = Q(n, 2);
			S(r, 23, () => W(E).note.links, (e, t) => e.link + ":" + t, (e, t) => {
				var n = wn(), r = X(n);
				let i;
				var a = X(r), o = (e) => {
					var n = Cn();
					let r;
					L(() => r = A(n, 1, "tsq small svelte-id2g6u", null, r, { checked: W(t).task === "x" })), N(e, n);
				};
				J(a, (e) => {
					W(t).task !== void 0 && e(o);
				});
				var s = Q(a, 1, !0);
				_(r), _(n), L(() => {
					i = A(r, 1, "lk svelte-id2g6u", null, i, { done: W(t).task === "x" }), k(r, "title", W(t).path), K(s, W(t).title);
				}), F("click", r, () => ie(W(t))), N(e, n);
			}), _(r), _(t), N(e, t);
		};
		J(G, (e) => {
			W(E)?.note?.links.length && e(Se);
		});
		var q = Q(G, 2), Ce = (e) => {
			var t = Dn(), n = X(t);
			R(n, {
				name: "backlink",
				size: 14
			});
			var r = Q(n, 2);
			S(r, 23, () => W(ne).slice(0, 6), (e, t) => e.source + ":" + e.line + ":" + t, (e, t) => {
				var n = En(), r = X(n), i = P(r, !0);
				_(n), L((e) => {
					k(r, "title", W(t).context), K(i, e);
				}, [() => W(t).source.split("/").pop()?.replace(/\.md$/, "")]), F("click", r, () => void re(W(t).source, W(t).line)), N(e, n);
			}), _(r), _(t), N(e, t);
		};
		J(q, (e) => {
			W(ne).length && e(Ce);
		});
		var we = Q(q, 2), Y = (e) => {
			var t = On(), n = X(t), r = X(n);
			R(r, {
				name: "link",
				size: 14
			}), B(), _(n);
			var i = Q(n, 2), a = X(i);
			R(a, {
				name: "mail",
				size: 14
			}), B(), _(i), _(t), L(() => {
				n.disabled = W(ae), i.disabled = W(ae);
			}), F("click", n, se), F("click", i, ce), N(e, t);
		}, Te = l(() => s().calendar !== "notes" && !s().uid.startsWith("pending-") && !s().task);
		J(we, (e) => {
			W(Te) && e(Y);
		});
		var Z = Q(we, 2), Ee = (e) => {
			var t = kn(), n = X(t);
			R(n, {
				name: "note",
				size: 14
			}), B(), _(t), F("click", t, () => {
				o.cal.atlas.open(W(M)), o.onclose();
			}), N(e, t);
		}, De = (e) => {
			var t = An(), n = X(t);
			R(n, {
				name: "note",
				size: 14
			}), B(), _(t), L(() => t.disabled = W(O)), F("click", t, le), N(e, t);
		}, Oe = l(() => s().calendar !== "notes" && !s().uid.startsWith("pending-"));
		J(Z, (e) => {
			W(M) ? e(Ee) : W(Oe) && e(De, 1);
		});
		var ke = Q(Z, 2), Ae = (e) => {
			var t = jn(), n = X(t);
			R(n, {
				name: "link",
				size: 14
			});
			var r = Q(n), i = P(r, !0);
			_(t), L(() => {
				k(r, "href", s().url), K(i, s().url);
			}), N(e, t);
		};
		J(ke, (e) => {
			s().url && e(Ae);
		}), L((e, t) => {
			m = j(p, "", m, { "--c": e }), v = A(g, 1, "svelte-id2g6u", null, v, { cancel: s().status === "CANCELLED" }), K(b, s().summary || "(no title)"), K(C, t), K(xe, `${s().calendar_name ?? ""}${s().writable ? "" : " · read-only"}`);
		}, [() => s().color ?? o.cal.colorOf(s().calendar), () => t(s(), o.cal.h12)]), F("click", u, function(...e) {
			o.onclose?.apply(this, e);
		}), N(n, r);
	}, ve = (e) => {
		var t = Nn(), n = $(t), r = X(n), i = X(r);
		R(i, {
			name: "x",
			size: 15
		}), _(r), _(n);
		var s = Q(n, 2);
		D(s), Oe(s, (e) => a(g, e), () => W(g));
		var c = Q(s, 2), l = P(c, !0), u = Q(c, 2), f = X(u);
		R(f, {
			name: "calendar",
			size: 14
		});
		var h = Q(f), v = (e) => {
			rn(e, {
				get cal() {
					return o.cal;
				},
				get value() {
					return W(m);
				},
				set value(e) {
					a(m, e, !0);
				}
			});
		}, ee = (e) => {
			var t = he("No calendar to write to");
			N(e, t);
		};
		J(h, (e) => {
			W(m) ? e(v) : e(ee, -1);
		}), _(u);
		var y = Q(u, 2), b = X(y), x = Q(b, 2);
		_(y), L(() => {
			K(l, W(pe)), x.disabled = !W(m);
		}), F("click", r, function(...e) {
			o.onclose?.apply(this, e);
		}), F("keydown", s, (e) => {
			e.key === "Enter" ? (e.preventDefault(), w()) : e.key === "Escape" && (e.stopPropagation(), o.onclose());
		}), d(s, () => W(p), (e) => a(p, e)), F("click", b, () => o.onmore(W(p), W(m))), F("click", x, w), N(e, t);
	};
	J(H, (e) => {
		s()?.task ? e(ge) : s() ? e(_e, 1) : u() && e(ve, 2);
	}), _(z), Oe(z, (e) => a(f, e), () => W(f)), L(() => {
		k(z, "aria-label", s() ? s().summary : "New event"), V = j(z, "", V, {
			left: `${W(b).left ?? ""}px`,
			top: `${W(b).top ?? ""}px`
		});
	}), N(r, z), me();
}
Y(["click", "keydown"]);
// plugins/stable/dav/ui/src/Editor.svelte
var Ln = q("<div class=\"scrim svelte-aeatm8\" role=\"presentation\"></div>"), Rn = q("<header class=\"svelte-aeatm8\"><h2 class=\"svelte-aeatm8\"> </h2> <button class=\"icon-btn\" aria-label=\"Close\"><!></button></header>"), zn = q("<input class=\"hm svelte-aeatm8\" inputmode=\"numeric\" placeholder=\"HH:MM\" aria-label=\"Starts at\"/>"), Bn = q("<input class=\"hm svelte-aeatm8\" inputmode=\"numeric\" placeholder=\"HH:MM\" aria-label=\"Ends at\"/>"), Vn = q("<option> </option>"), Hn = q("<div class=\"row svelte-aeatm8\"><!><span class=\"guests svelte-aeatm8\"> <span class=\"faint svelte-aeatm8\"> </span></span></div>"), Un = q("<div class=\"row svelte-aeatm8\"><!><input placeholder=\"Add guests (addresses, comma-separated): it becomes a meeting\" aria-label=\"Guests\" class=\"svelte-aeatm8\"/></div>"), Wn = q("<div class=\"atlas-notice error\"> </div>"), Gn = q("<!> <div tabindex=\"-1\"><!> <input class=\"title svelte-aeatm8\" placeholder=\"Add a title\" aria-label=\"Title\"/> <div class=\"row when svelte-aeatm8\"><!> <div class=\"times svelte-aeatm8\"><input type=\"date\" aria-label=\"Starts on\" class=\"svelte-aeatm8\"/> <!> <span class=\"to svelte-aeatm8\">to</span> <!> <input type=\"date\" aria-label=\"Ends on\" class=\"svelte-aeatm8\"/> <label class=\"check svelte-aeatm8\"><input type=\"checkbox\" class=\"svelte-aeatm8\"/> All day</label></div></div> <div class=\"row svelte-aeatm8\"><!> <select aria-label=\"Repeat\" class=\"svelte-aeatm8\"></select></div> <div class=\"row svelte-aeatm8\"><!><input placeholder=\"Add a place\" aria-label=\"Place\" class=\"svelte-aeatm8\"/></div> <div class=\"row svelte-aeatm8\"><!> <!></div> <!> <div class=\"row top svelte-aeatm8\"><!><textarea rows=\"5\" placeholder=\"Add a description\" aria-label=\"Description\" class=\"svelte-aeatm8\"></textarea></div> <p class=\"zone svelte-aeatm8\"> </p> <!> <footer class=\"svelte-aeatm8\"><span class=\"hint svelte-aeatm8\">Ctrl+Enter saves</span> <button class=\"atlas-btn\">Cancel</button> <button class=\"atlas-btn primary\">Save</button></footer></div>", 1), Kn = {
	hash: "svelte-aeatm8",
	code: ".scrim.svelte-aeatm8 {position:absolute;inset:0;background:color-mix(in srgb, var(--bg) 55%, transparent);z-index:70;}.ed.svelte-aeatm8 {position:absolute;z-index:71;left:50%;top:50%;transform:translate(-50%, -50%);width:min(620px, calc(100% - 24px));max-height:calc(100% - 24px);overflow:auto;box-sizing:border-box;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, 0 10px 30px rgba(0,0,0,.3));padding:12px 18px 16px;display:grid;gap:12px;}.ed.bare.svelte-aeatm8 {position:static;transform:none;width:auto;height:100%;max-height:none;border:0;border-radius:0;box-shadow:none;background:var(--bg);padding:16px;align-content:start;}header.svelte-aeatm8 {display:flex;align-items:center;}h2.svelte-aeatm8 {flex:1;margin:0;font-size:0.85em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);}.title.svelte-aeatm8 {all:unset;font-size:1.35em;font-weight:600;color:var(--heading);border-bottom:2px solid var(--border-strong);padding:4px 0;}.title.svelte-aeatm8:focus {border-bottom-color:var(--accent);}.title.svelte-aeatm8:focus-visible {outline:none;}.ed.svelte-aeatm8 select:where(.svelte-aeatm8) {appearance:none;-webkit-appearance:none;padding-right:28px;background-image:linear-gradient(45deg, transparent 50%, var(--text-muted) 50%), linear-gradient(135deg, var(--text-muted) 50%, transparent 50%);background-position:calc(100% - 15px) 50%, calc(100% - 10px) 50%;background-size:5px 5px;background-repeat:no-repeat;}.ed.svelte-aeatm8 select:where(.svelte-aeatm8):disabled {opacity:0.6;}.row.svelte-aeatm8 {display:flex;gap:12px;align-items:center;color:var(--text-faint);min-width:0;}.row.top.svelte-aeatm8 {align-items:flex-start;}.times.svelte-aeatm8 {display:flex;flex-wrap:wrap;gap:6px;align-items:center;}.to.svelte-aeatm8 {color:var(--text-muted);}input.svelte-aeatm8:not(.title):not([type=checkbox]), select.svelte-aeatm8, textarea.svelte-aeatm8 {font:inherit;color:var(--text);background-color:var(--bg);border:1px solid var(--border-strong);border-radius:var(--radius-sm);padding:5px 8px;min-width:0;color-scheme:light dark;}.row.svelte-aeatm8 > input:where(.svelte-aeatm8), .row.svelte-aeatm8 > select:where(.svelte-aeatm8), textarea.svelte-aeatm8 {flex:1;}textarea.svelte-aeatm8 {resize:vertical;}input.svelte-aeatm8:focus-visible, select.svelte-aeatm8:focus-visible, textarea.svelte-aeatm8:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}.hm.svelte-aeatm8 {width:5.5em;font-variant-numeric:tabular-nums;text-align:center;}.check.svelte-aeatm8 {display:flex;gap:6px;align-items:center;color:var(--text);margin-left:6px;}.guests.svelte-aeatm8 {color:var(--text);}.faint.svelte-aeatm8 {color:var(--text-faint);}.zone.svelte-aeatm8 {margin:0;color:var(--text-faint);font-size:0.82em;}footer.svelte-aeatm8 {display:flex;gap:8px;align-items:center;justify-content:flex-end;}.hint.svelte-aeatm8 {flex:1;color:var(--text-faint);font-size:0.82em;}"
};
function qn(e, t) {
	n(t, !0), te(e, Kn);
	let r = C(t, "e", 3, null), i = C(t, "title", 3, ""), s = C(t, "guests", 19, () => []), c = C(t, "description", 3, ""), u = C(t, "calendar", 3, ""), f = C(t, "frame", 3, "sheet"), p = T({
		summary: r()?.summary ?? i(),
		all_day: t.allDay,
		sday: t.start.slice(0, 10),
		stime: t.start.slice(11, 16) || "09:00",
		eday: t.end.slice(0, 10),
		etime: t.end.slice(11, 16) || "10:00",
		location: r()?.location ?? "",
		description: r()?.description ?? c(),
		rrule: r()?.rrule ?? "",
		calendar: r()?.calendar ?? (u() || t.cal.newCalendar()) ?? ""
	}), g = (r()?.attendees ?? []).map((e) => e.email).join(", "), v = Z(T(r() ? g : s().join(", "))), ee = l(() => new Set(t.cal.accounts.map((e) => (e.user ?? "").toLowerCase()).filter((e) => e.includes("@")))), x = l(() => !!r()?.organizer?.email && !W(ee).has(r().organizer.email.toLowerCase())), w = () => W(v).split(/[,;\s]+/).map((e) => e.trim()).filter((e) => e.includes("@")), E = Z(void 0), j = Z("");
	h(() => W(E)?.focus());
	let M = l(() => {
		let e = o(/* @__PURE__ */ new Date(`${p.sday}T12:00`));
		return p.rrule && !e.some((e) => e.value === p.rrule) && e.push({
			value: p.rrule,
			label: y(p.rrule) || p.rrule
		}), e;
	}), ne = l(() => t.cal.writable());
	function re() {
		return {
			start: p.all_day ? p.sday : `${p.sday}T${p.stime}`,
			end: p.all_day ? (() => {
				let e = H(/* @__PURE__ */ new Date(`${p.eday}T12:00`), 1);
				return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
			})() : `${p.eday}T${p.etime}`
		};
	}
	async function ie() {
		let { start: e, end: n } = re();
		if (n <= e && !(p.all_day && n > e)) {
			a(j, "The end is before the start.");
			return;
		}
		let i = W(v).split(/[,;\s]+/).map((e) => e.trim()).filter((e) => e && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e));
		if (i.length) {
			a(j, `Not an address: ${i.join(", ")}`);
			return;
		}
		let o = !W(x) && W(v) !== g ? w() : void 0, s = {
			summary: p.summary,
			start: e,
			end: n,
			all_day: p.all_day,
			location: p.location,
			description: p.description,
			rrule: p.rrule,
			attendees: o
		};
		if (!r()) {
			t.onclose(), await t.cal.create({
				...s,
				calendar: p.calendar || void 0
			});
			return;
		}
		let c = await t.cal.askScope(r(), "Change");
		c && (t.onclose(), await t.cal.change(r(), {
			...s,
			move_to: p.calendar && p.calendar !== r().calendar ? p.calendar : void 0,
			from_start: r().start
		}, c, "Saved"));
	}
	function ae(e) {
		e.key === "Escape" ? (e.stopPropagation(), t.onclose()) : e.key === "Enter" && (e.ctrlKey || e.metaKey) && (e.preventDefault(), ie());
	}
	function oe(e, t) {
		let n = e.trim().toLowerCase().match(/^(\d{1,2})(?:[:h.]?(\d{2}))?\s*(am|pm|h)?$/);
		if (!n) return t;
		let r = Number(n[1]), i = Number(n[2] ?? 0);
		return n[3] === "pm" && r < 12 && (r += 12), n[3] === "am" && r === 12 && (r = 0), r > 23 || i > 59 ? t : `${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
	}
	function se() {
		if (`${p.eday}T${p.etime}` <= `${p.sday}T${p.stime}` && (p.eday = p.sday, !p.all_day)) {
			let [e, t] = p.stime.split(":").map(Number);
			p.etime = `${String(Math.min(23, e + 1)).padStart(2, "0")}:${String(t).padStart(2, "0")}`;
		}
	}
	var ce = Gn(), le = $(ce), ue = (e) => {
		var n = Ln();
		F("click", n, function(...e) {
			t.onclose?.apply(this, e);
		}), N(e, n);
	};
	J(le, (e) => {
		f() === "sheet" && e(ue);
	});
	var I = Q(le, 2);
	let de;
	var fe = X(I), pe = (e) => {
		var n = Rn(), i = X(n), a = P(i, !0), o = Q(i, 2), s = X(o);
		R(s, { name: "x" }), _(o), _(n), L(() => K(a, r() ? "Edit event" : "New event")), F("click", o, function(...e) {
			t.onclose?.apply(this, e);
		}), N(e, n);
	};
	J(fe, (e) => {
		f() === "sheet" && e(pe);
	});
	var z = Q(fe, 2);
	D(z), Oe(z, (e) => a(E, e), () => W(E));
	var V = Q(z, 2), he = X(V);
	R(he, { name: "clock" });
	var ge = Q(he, 2), _e = X(ge);
	D(_e);
	var ve = Q(_e, 2), ye = (e) => {
		var t = zn();
		D(t), F("change", t, () => {
			p.stime = oe(p.stime, "09:00"), se();
		}), d(t, () => p.stime, (e) => p.stime = e), N(e, t);
	};
	J(ve, (e) => {
		p.all_day || e(ye);
	});
	var be = Q(ve, 4), U = (e) => {
		var t = Bn();
		D(t), F("change", t, () => p.etime = oe(p.etime, "10:00")), d(t, () => p.etime, (e) => p.etime = e), N(e, t);
	};
	J(be, (e) => {
		p.all_day || e(U);
	});
	var G = Q(be, 2);
	D(G);
	var Se = Q(G, 2), q = X(Se);
	D(q), B(), _(Se), _(ge), _(V);
	var Ce = Q(V, 2), we = X(Ce);
	R(we, { name: "repeat" });
	var Y = Q(we, 2);
	S(Y, 21, () => W(M), (e) => e.value, (e, t) => {
		var n = Vn(), r = P(n, !0), i = {};
		L(() => {
			K(r, W(t).label), i !== (i = W(t).value) && (n.value = (n.__value = i) ?? "");
		}), N(e, n);
	}), _(Y), xe(Y), _(Ce);
	var Te = Q(Ce, 2), Ee = X(Te);
	R(Ee, { name: "pin" });
	var De = Q(Ee);
	D(De), _(Te);
	var ke = Q(Te, 2), Ae = X(ke);
	R(Ae, { name: "calendar" });
	var je = Q(Ae, 2);
	{
		let e = l(() => !!r() && r().recurring);
		rn(je, {
			get cal() {
				return t.cal;
			},
			get disabled() {
				return W(e);
			},
			get value() {
				return p.calendar;
			},
			set value(e) {
				p.calendar = e;
			}
		});
	}
	_(ke);
	var Me = Q(ke, 2), Ne = (e) => {
		var t = Hn(), n = X(t);
		R(n, { name: "people" });
		var i = Q(n), a = X(i), o = Q(a), s = P(o);
		_(i), _(t), L((e) => {
			K(a, `${e ?? ""} `), K(s, `· organised by ${r()?.organizer?.name ?? r()?.organizer?.email ?? ""}`);
		}, [() => (r()?.attendees ?? []).map((e) => e.name ?? e.email).join(", ")]), N(e, t);
	}, Pe = (e) => {
		var t = Un(), n = X(t);
		R(n, { name: "people" });
		var r = Q(n);
		D(r), _(t), d(r, () => W(v), (e) => a(v, e)), N(e, t);
	};
	J(Me, (e) => {
		W(x) ? e(Ne) : e(Pe, -1);
	});
	var Fe = Q(Me, 2), Ie = X(Fe);
	R(Ie, { name: "text" });
	var Le = Q(Ie);
	b(Le), _(Fe);
	var Re = Q(Fe, 2), ze = P(Re), Be = Q(Re, 2), Ve = (e) => {
		var t = Wn(), n = P(t, !0);
		L(() => K(n, W(j))), N(e, t);
	};
	J(Be, (e) => {
		W(j) && e(Ve);
	});
	var He = Q(Be, 2), Ue = Q(X(He), 2), We = Q(Ue, 2);
	_(He), _(I), L((e) => {
		de = A(I, 1, "ed svelte-aeatm8", null, de, { bare: f() === "dialog" }), k(I, "role", f() === "sheet" ? "dialog" : "form"), k(I, "aria-label", r() ? "Edit event" : "New event"), k(I, "aria-modal", f() === "sheet" ? "true" : void 0), K(ze, `Times in your zone: ${Intl.DateTimeFormat().resolvedOptions().timeZone ?? ""}${e ?? ""}`), We.disabled = !W(ne).length;
	}, [() => r()?.tzid && r().tzid !== Intl.DateTimeFormat().resolvedOptions().timeZone ? ` · written in ${r().tzid}` : ""]), F("keydown", I, ae), d(z, () => p.summary, (e) => p.summary = e), F("change", _e, se), d(_e, () => p.sday, (e) => p.sday = e), d(G, () => p.eday, (e) => p.eday = e), O(q, () => p.all_day, (e) => p.all_day = e), m(Y, () => p.rrule, (e) => p.rrule = e), d(De, () => p.location, (e) => p.location = e), d(Le, () => p.description, (e) => p.description = e), F("click", Ue, function(...e) {
		t.onclose?.apply(this, e);
	}), F("click", We, ie), N(e, ce), me();
}
Y([
	"click",
	"keydown",
	"change"
]);
// plugins/stable/dav/ui/src/keys.ts
var Jn = (e) => (t) => t.setView(e), Yn = [
	{
		id: "day",
		title: "Day",
		group: "Views",
		keys: "d, 1",
		run: Jn("day")
	},
	{
		id: "week",
		title: "Week",
		group: "Views",
		keys: "w, 2",
		run: Jn("week")
	},
	{
		id: "workweek",
		title: "Work week",
		group: "Views",
		keys: "x, 3",
		run: Jn("workweek")
	},
	{
		id: "month",
		title: "Month",
		group: "Views",
		keys: "m, 4",
		run: Jn("month")
	},
	{
		id: "agenda",
		title: "Agenda (schedule)",
		group: "Views",
		keys: "a, 5",
		run: Jn("agenda")
	},
	{
		id: "year",
		title: "Year",
		group: "Views",
		keys: "y, 6",
		run: Jn("year")
	},
	{
		id: "today",
		title: "Today",
		group: "Move around",
		keys: "t",
		run: (e) => e.today()
	},
	{
		id: "next",
		title: "Next period",
		group: "Move around",
		keys: "j, n, arrowright",
		run: (e) => e.step(1)
	},
	{
		id: "prev",
		title: "Previous period",
		group: "Move around",
		keys: "k, p, arrowleft",
		run: (e) => e.step(-1)
	},
	{
		id: "goto",
		title: "Go to a date…",
		group: "Move around",
		keys: "g",
		run: (e, t) => t.goto()
	},
	{
		id: "search",
		title: "Search events",
		group: "Move around",
		keys: "/",
		run: (e, t) => t.focusSearch()
	},
	{
		id: "back",
		title: "Close / back",
		group: "Move around",
		keys: "escape",
		run: (e, t) => t.back()
	},
	{
		id: "create",
		title: "New event",
		group: "Events",
		keys: "c",
		run: (e, t) => t.create()
	},
	{
		id: "quick",
		title: "Quick add (in words)",
		group: "Events",
		keys: "q, shift+c",
		run: (e, t) => t.quick()
	},
	{
		id: "edit",
		title: "Edit the selected event",
		group: "Events",
		keys: "e, enter",
		run: (e, t) => t.edit()
	},
	{
		id: "delete",
		title: "Delete the selected event",
		group: "Events",
		keys: "delete, backspace, #",
		run: (e, t) => t.remove()
	},
	{
		id: "refresh",
		title: "Sync with the server now",
		group: "Pane",
		keys: "r",
		run: (e) => e.sync(!0)
	},
	{
		id: "sidebar",
		title: "Show / hide the side panel",
		group: "Pane",
		keys: "s",
		run: (e, t) => t.sidebar()
	},
	{
		id: "palette",
		title: "All commands…",
		group: "Pane",
		keys: "ctrl+k",
		run: (e, t) => t.palette()
	},
	{
		id: "help",
		title: "Keyboard shortcuts",
		group: "Pane",
		keys: "?",
		run: (e, t) => t.help()
	},
	{
		id: "settings",
		title: "Calendar settings…",
		group: "Pane",
		run: (e) => e.atlas.plugin.openSettings()
	}
];
function Xn(e) {
	let t = e.key.toLowerCase(), n = e.key.length === 1 && !/[a-z0-9]/i.test(e.key);
	return [...[
		e.ctrlKey || e.metaKey ? "ctrl" : "",
		e.altKey ? "alt" : "",
		e.shiftKey && !n ? "shift" : ""
	].filter(Boolean), t].join("+");
}
var Zn = new Map(Yn.flatMap((e) => (e.keys ?? "").split(",").map((e) => e.trim()).filter(Boolean).map((t) => [t, e])));
function Qn(e) {
	return e ? e.split(",").map((e) => e.trim()).filter(Boolean).slice(0, 2).map((e) => e.replace("ctrl+", "Ctrl+").replace("shift+", "⇧").replace("arrowright", "→").replace("arrowleft", "←").replace("escape", "Esc").replace("enter", "Enter").replace("delete", "Del").replace("backspace", "⌫").replace(/^(⇧)?([a-z])$/, (e, t, n) => t ? `⇧${n.toUpperCase()}` : n)) : [];
}
// plugins/stable/dav/ui/src/Shortcuts.svelte
var $n = q("<kbd class=\"svelte-17nm084\"> </kbd>"), er = q("<div class=\"row svelte-17nm084\"><span> </span><span class=\"keys svelte-17nm084\"></span></div>"), tr = q("<section><h3 class=\"svelte-17nm084\"> </h3> <!></section>"), nr = q("<div class=\"scrim svelte-17nm084\" role=\"presentation\"></div> <div class=\"sheet svelte-17nm084\" role=\"dialog\" aria-label=\"Keyboard shortcuts\" aria-modal=\"true\"><header class=\"svelte-17nm084\"><h2 class=\"svelte-17nm084\">Keyboard shortcuts</h2><button class=\"x svelte-17nm084\" aria-label=\"Close\">×</button></header> <div class=\"cols svelte-17nm084\"></div> <p class=\"hint svelte-17nm084\">Drag on the grid to make an event, drag one to move it, its lower edge to resize (15-minute steps). Esc cancels a drag.</p></div>", 1), rr = {
	hash: "svelte-17nm084",
	code: ".scrim.svelte-17nm084 {position:absolute;inset:0;background:color-mix(in srgb, var(--bg) 50%, transparent);z-index:70;}.sheet.svelte-17nm084 {position:absolute;z-index:71;left:50%;top:50%;transform:translate(-50%, -50%);width:min(760px, calc(100% - 32px));max-height:calc(100% - 40px);overflow:auto;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, 0 8px 30px rgba(0,0,0,.3));padding:14px 18px;}header.svelte-17nm084 {display:flex;align-items:center;}h2.svelte-17nm084 {margin:0;flex:1;font-size:1.1em;color:var(--heading);}h3.svelte-17nm084 {margin:10px 0 4px;font-size:0.75em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);}.cols.svelte-17nm084 {display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:4px 24px;}.row.svelte-17nm084 {display:flex;justify-content:space-between;gap:8px;padding:3px 0;color:var(--text-muted);}.keys.svelte-17nm084 {display:flex;gap:4px;}kbd.svelte-17nm084 {font:600 0.85em var(--font-mono);padding:1px 6px;border-radius:var(--radius-sm);border:1px solid var(--border-strong);background:var(--bg);color:var(--text);}.hint.svelte-17nm084 {color:var(--text-faint);font-size:0.86em;margin:12px 0 0;}.x.svelte-17nm084 {all:unset;cursor:pointer;font-size:1.3em;padding:0 6px;color:var(--text-muted);}"
};
function ir(e, t) {
	n(t, !0), te(e, rr);
	let r = [...new Set(Yn.map((e) => e.group))];
	var i = nr(), a = $(i), o = Q(a, 2), s = X(o), c = Q(X(s));
	_(s);
	var l = Q(s, 2);
	S(l, 20, () => r, (e) => e, (e, t) => {
		var n = tr(), r = X(n), i = P(r, !0), a = Q(r, 2);
		S(a, 17, () => Yn.filter((e) => e.group === t && e.keys), (e) => e.id, (e, t) => {
			var n = er(), r = X(n), i = P(r, !0), a = Q(r);
			S(a, 20, () => Qn(W(t).keys), (e) => e, (e, t) => {
				var n = $n(), r = P(n, !0);
				L(() => K(r, t)), N(e, n);
			}), _(a), _(n), L(() => K(i, W(t).title)), N(e, n);
		}), _(n), L(() => K(i, t)), N(e, n);
	}), _(l), B(2), _(o), F("click", a, function(...e) {
		t.onclose?.apply(this, e);
	}), F("click", c, function(...e) {
		t.onclose?.apply(this, e);
	}), N(e, i), me();
}
Y(["click"]);
// plugins/stable/dav/ui/src/App.svelte
var ar = q("<button class=\"icon-btn\" title=\"Side panel (s)\" aria-label=\"Side panel\"><!></button>"), or = q("<span class=\"spin svelte-1i74804\" aria-label=\"Working\"></span>"), sr = q("<option> </option>"), cr = q("<select class=\"vsel svelte-1i74804\" aria-label=\"View\"></select>"), lr = q("<button> </button>"), ur = q("<div class=\"atlas-seg seg svelte-1i74804\" role=\"group\" aria-label=\"View\"></div>"), dr = q("<button class=\"icon-btn\" title=\"Sync now (r)\" aria-label=\"Sync\"><!></button> <button class=\"icon-btn\" title=\"All commands (Ctrl+K)\" aria-label=\"All commands\"><!></button>", 1), fr = q("<span class=\"qprev svelte-1i74804\"><b class=\"svelte-1i74804\"> </b> </span>"), pr = q("<div class=\"quick svelte-1i74804\"><!> <input placeholder=\"lunch with Ana tomorrow 13:00 · examen 15 nov · réunion lundi à 10h @ D3\" aria-label=\"Quick add\" class=\"svelte-1i74804\"/> <!> <!> <button class=\"atlas-btn primary\">Add</button> <button class=\"icon-btn qclose svelte-1i74804\" title=\"Hide quick add (Esc)\" aria-label=\"Hide quick add\"><!></button></div>"), mr = q("<div class=\"placing svelte-1i74804\" role=\"status\"><span class=\"tbox svelte-1i74804\" aria-hidden=\"true\"></span> <span class=\"ptext svelte-1i74804\">Time-block <b> </b>: drag over the hours it takes, or click where it starts</span> <button class=\"atlas-btn\">Cancel</button></div>"), hr = q("<aside class=\"side svelte-1i74804\" aria-label=\"Calendars\"><!></aside>"), gr = q("<div class=\"atlas-notice error\"> <div class=\"actions\"><button class=\"atlas-btn\">Try again</button><button class=\"atlas-btn\">Settings…</button></div></div>"), _r = q("<div class=\"atlas-notice\">No calendar account yet: add one in Settings (its server address, user name and app password; as many as you have) — or subscribe to a public calendar there.<div class=\"actions\"><button class=\"atlas-btn primary\">Settings…</button></div></div>"), vr = q("<button class=\"fab svelte-1i74804\" aria-label=\"New event\" title=\"New event (c)\"><!></button>"), yr = q("<div class=\"popscrim svelte-1i74804\" role=\"presentation\"></div> <!>", 1), br = q("<div tabindex=\"-1\" role=\"application\" aria-label=\"Calendar\"><header class=\"top svelte-1i74804\"><!> <button class=\"atlas-btn today svelte-1i74804\" title=\"Today (t)\">Today</button> <div class=\"nav svelte-1i74804\"><button class=\"icon-btn\" title=\"Previous (k)\" aria-label=\"Previous\"><!></button> <button class=\"icon-btn\" title=\"Next (j)\" aria-label=\"Next\"><!></button></div> <h1 class=\"svelte-1i74804\"> </h1> <!> <span class=\"grow svelte-1i74804\"></span> <div><!> <input aria-label=\"Search events\" class=\"svelte-1i74804\"/></div> <!> <button aria-label=\"Quick add\"><!></button> <!></header> <!> <!> <div class=\"body svelte-1i74804\"><!> <main class=\"view svelte-1i74804\"><!> <!></main></div> <!> <!> <!> <!></div>"), xr = {
	hash: "svelte-1i74804",
	code: ".calendar.svelte-1i74804:focus {outline:none;}.calendar.svelte-1i74804 {position:relative;height:100%;display:grid;grid-template-rows:auto auto 1fr;color:var(--text);background:var(--bg);font-size:calc(14px * var(--ui-scale, 1));container-type:inline-size;overflow:hidden;}.top.svelte-1i74804 {grid-row:1;display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--border);min-width:0;}h1.svelte-1i74804 {margin:0 0 0 4px;font-size:1.2em;font-weight:600;color:var(--heading);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:6em;flex:0 1 auto;}.nav.svelte-1i74804 {display:flex;}.grow.svelte-1i74804 {flex:1;}.today.svelte-1i74804 {flex:none;}.qclose.svelte-1i74804 {margin-left:-4px;}.fab.svelte-1i74804:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}.search.svelte-1i74804 {display:flex;align-items:center;gap:6px;background:var(--bg-hover);border:1px solid transparent;border-radius:var(--radius);padding:0 8px;color:var(--text-faint);width:200px;flex:0 1 auto;min-width:70px;}.search.svelte-1i74804:focus-within, .search.on.svelte-1i74804 {border-color:var(--accent);background:var(--bg);color:var(--text);}.search.svelte-1i74804 input:where(.svelte-1i74804) {all:unset;flex:1;min-width:0;padding:6px 0;color:var(--text);}.search.svelte-1i74804 input:where(.svelte-1i74804)::placeholder {color:var(--text-faint);}.seg.svelte-1i74804 {flex:none;}.vsel.svelte-1i74804 {appearance:none;-webkit-appearance:none;font:inherit;color:var(--text);background-color:var(--bg);border:1px solid var(--border-strong);border-radius:var(--radius-sm);padding:4px 26px 4px 8px;flex:none;background-image:linear-gradient(45deg, transparent 50%, var(--text-muted) 50%), linear-gradient(135deg, var(--text-muted) 50%, transparent 50%);background-position:calc(100% - 14px) 50%, calc(100% - 9px) 50%;background-size:5px 5px;background-repeat:no-repeat;}.spin.svelte-1i74804 {width:12px;height:12px;border-radius:50%;border:2px solid var(--border-strong);border-top-color:var(--accent); animation: svelte-1i74804-spin 0.8s linear infinite;flex:none;}\n  @keyframes svelte-1i74804-spin { to { transform: rotate(360deg); } }\n  @media (prefers-reduced-motion: reduce) {.spin.svelte-1i74804 { animation: none;} }.quick.svelte-1i74804 {grid-row:2;display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--border);background:var(--bg-alt);color:var(--accent-strong);min-width:0;flex-wrap:wrap;}.quick.svelte-1i74804 input:where(.svelte-1i74804) {all:unset;flex:1 1 260px;min-width:0;color:var(--text);font-size:1.02em;padding:4px 0;}.quick.svelte-1i74804 input:where(.svelte-1i74804)::placeholder {color:var(--text-faint);}.qprev.svelte-1i74804 {color:var(--text-muted);font-size:0.9em;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.qprev.svelte-1i74804 b:where(.svelte-1i74804) {color:var(--text);}.body.svelte-1i74804 {grid-row:3;display:flex;min-height:0;}.placing.svelte-1i74804 {grid-row:2;display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--border);background:var(--accent-soft);color:var(--text);min-width:0;flex-wrap:wrap;}.ptext.svelte-1i74804 {flex:1 1 240px;min-width:0;overflow-wrap:anywhere;}.placing.svelte-1i74804 .tbox:where(.svelte-1i74804) {width:11px;height:11px;border:1.5px solid var(--accent-strong);border-radius:3px;flex:none;box-sizing:border-box;}.side.svelte-1i74804 {flex:none;width:248px;border-right:1px solid var(--border);background:var(--bg-alt);min-height:0;}.view.svelte-1i74804 {flex:1;min-width:0;min-height:0;position:relative;display:flex;flex-direction:column;}.view.svelte-1i74804 > * {flex:1;min-height:0;}.view.svelte-1i74804 > .atlas-notice {flex:none;margin:10px 14px;}.popscrim.svelte-1i74804 {position:absolute;inset:0;z-index:49;}.fab.svelte-1i74804 {all:unset;cursor:pointer;position:absolute;right:18px;bottom:22px;z-index:40;width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:var(--accent);color:var(--accent-fg);box-shadow:var(--shadow-md, 0 6px 18px rgba(0,0,0,.3));}.narrow.svelte-1i74804 .top:where(.svelte-1i74804) {flex-wrap:wrap;row-gap:6px;padding:8px;}.narrow.svelte-1i74804 h1:where(.svelte-1i74804) {order:10;flex-basis:100%;margin:0;font-size:1.05em;}.narrow.svelte-1i74804 .search:where(.svelte-1i74804) {width:auto;flex:1 1 60px;min-width:60px;}\n  @container (max-width: 1100px) {.seg.svelte-1i74804 button:where(.svelte-1i74804) {padding:4px 7px;} }"
};
function Sr(e, t) {
	n(t, !0), te(e, xr);
	let i = new Fe(t.atlas), o = Z(1200), s = Z(void 0);
	de(() => W(s) ? i.steps.attach(W(s)) : void 0);
	let u = Z(!0), m = Z(!1), g = Z(void 0), y = Z(""), b = Z(!1), C = Z(""), w = Z(void 0), T = Z(null), E = Z(""), O = Z(null), j = Z(null), M = l(() => W(o) < 700), re = l(() => !W(M) && W(o) >= 900 && W(u)), ie = l(() => i.shown());
	de(() => {
		i.narrow !== W(M) && (i.narrow = W(M), i.load());
	});
	let ae = [
		["day", "Day"],
		["week", "Week"],
		["workweek", "Work week"],
		["month", "Month"],
		["agenda", "Agenda"],
		["year", "Year"]
	], oe = l(() => W(O)?.e ?? null), se = () => W(s)?.getBoundingClientRect() ?? new DOMRect(0, 0, W(o), 800);
	function le(e, n) {
		e.day ? t.atlas.open(e.day.path, e.day.line) : (a(O, {
			e,
			at: n
		}, !0), a(j, null));
	}
	function I(e, n) {
		if (typeof t.atlas.shell.popMenu != "function") return;
		let r = n.currentTarget.getBoundingClientRect();
		if (e.day) {
			t.atlas.shell.popMenu(n, [], {
				path: e.day.path,
				openLabel: "Open the day's note"
			});
			return;
		}
		let a = e.task?.path ?? c(e) ?? void 0, o = e.task, s = o && o.line != null && o.props.from !== "note" ? [
			...i.canTick ? [{
				label: "Done",
				icon: "check",
				run: () => void i.tick(o)
			}] : [],
			{
				label: "Time-block…",
				icon: "clock",
				run: () => i.startPlacing(o)
			},
			...i.canDeleteTask ? [null, {
				label: "Delete the task",
				icon: "trash",
				danger: !0,
				run: () => void i.deleteTask(o)
			}] : []
		] : [], l = o ? s : [
			{
				label: "Show",
				icon: "calendar",
				run: () => le(e, r)
			},
			{
				label: "Edit…",
				icon: "pen",
				disabled: !e.writable,
				run: () => V(e)
			},
			{
				label: "Duplicate",
				icon: "copy",
				run: () => void i.duplicate(e)
			},
			null,
			{
				label: "Delete",
				icon: "trash",
				danger: !0,
				disabled: !e.writable,
				run: () => void i.remove(e)
			}
		];
		t.atlas.shell.popMenu(n, l, {
			path: a,
			openLabel: "Open its note"
		});
	}
	function fe(e, t, n, r) {
		i.newCalendar() ? a(O, {
			draft: {
				start: e,
				end: t,
				all_day: n
			},
			at: r
		}, !0) : i.toast(i.configured ? "No calendar of your accounts takes new events (all read-only?)" : "Add a calendar account in Settings first", "error");
	}
	function pe() {
		let e = new Date(i.cursor), t = /* @__PURE__ */ new Date(), n = new Date(e.getFullYear(), e.getMonth(), e.getDate(), t.getHours() + 1, 0);
		a(j, {
			start: x(n),
			end: x(new Date(n.getTime() + 36e5)),
			allDay: !1
		}, !0), a(O, null);
	}
	function V(e = W(O)?.e) {
		if (!e) return;
		if (!e.writable) {
			i.toast(`${e.calendar_name || "This calendar"} is read-only`, "error");
			return;
		}
		let t = Fe.fields(e);
		a(j, {
			e,
			start: t.start,
			end: t.end,
			allDay: e.all_day
		}, !0), a(O, null);
	}
	function he(e, t) {
		let n = W(O)?.draft;
		n && (a(j, n.all_day ? {
			start: f(n.start),
			end: f(H(n.end, -1)),
			allDay: !0,
			title: e,
			calendar: t
		} : {
			start: x(n.start),
			end: x(n.end),
			allDay: !1,
			title: e,
			calendar: t
		}, !0), a(O, null));
	}
	function ge() {
		W(m) ? a(m, !1) : i.placing ? i.placing = null : W(j) ? a(j, null) : W(O) ? a(O, null) : W(b) ? a(b, !1) : i.results && (a(y, ""), i.search(""));
	}
	function _e() {
		t.atlas.pick({
			placeholder: "Go to a date… (2026-12-01, 15 nov, next monday)",
			tag: "Calendar",
			items: [{
				value: f(/* @__PURE__ */ new Date()),
				title: "Today"
			}, {
				value: f(H(/* @__PURE__ */ new Date(), 7)),
				title: "In a week"
			}],
			typed: (e) => `Go to “${e}”`,
			onpick: async (e, n) => {
				if (!n) i.go(/* @__PURE__ */ new Date(`${e}T12:00`));
				else try {
					let n = await U(t.atlas, "quick", { text: e });
					i.go(/* @__PURE__ */ new Date(`${n.start.slice(0, 10)}T12:00`));
				} catch (e) {
					i.toast(e.message, "error");
				}
			}
		});
	}
	function ve() {
		t.atlas.pick({
			placeholder: "Do what? (every command of the Calendar pane)",
			tag: "Calendar",
			items: Yn.filter((e) => e.id !== "palette").map((e) => ({
				value: e.id,
				title: e.title,
				detail: Qn(e.keys).join("  ·  ") || void 0,
				section: e.group
			})),
			onpick: (e) => Yn.find((t) => t.id === e)?.run(i, q)
		});
	}
	function ye() {
		a(b, !0), a(E, i.newCalendar() ?? "", !0), a(O, null), setTimeout(() => W(w)?.focus(), 0);
	}
	function G() {
		a(b, !1), a(C, ""), a(T, null), W(s)?.focus({ preventScroll: !0 });
	}
	function Se() {
		W(b) ? G() : ye();
	}
	let q = {
		create: pe,
		quick: Se,
		edit: () => V(),
		remove: () => {
			let e = W(O)?.e;
			e?.task ? (a(O, null), i.deleteTask(e.task)) : e?.writable && (a(O, null), i.remove(e));
		},
		focusSearch: () => {
			W(g)?.focus(), W(g)?.select();
		},
		help: () => a(m, !W(m)),
		palette: ve,
		goto: _e,
		back: ge,
		sidebar: () => a(u, !W(u))
	};
	function Ce(e) {
		let t = e.target;
		if (t.closest("input, textarea, select, [contenteditable=true]")) return;
		if (e.key === "Escape" && W(b) && W(s)?.contains(t)) {
			e.preventDefault(), e.stopPropagation(), G();
			return;
		}
		if (!W(s) || !(W(s).contains(t) || t === document.body || t.classList.contains("dv-content-container") && t.contains(W(s))) || [
			"shift",
			"control",
			"alt",
			"meta"
		].includes(e.key.toLowerCase())) return;
		let n = Zn.get(Xn(e));
		n && (n.id !== "delete" && n.id !== "edit" || W(O)?.e) && (e.preventDefault(), e.stopPropagation(), n.run(i, q));
	}
	let we;
	function Y() {
		clearTimeout(we), we = setTimeout(async () => {
			if (!W(C).trim()) a(T, null);
			else try {
				a(T, await U(t.atlas, "quick", { text: W(C) }), !0);
			} catch {
				a(T, null);
			}
		}, 120);
	}
	async function Te() {
		if (!W(C).trim()) return;
		let e = W(T) ?? await U(t.atlas, "quick", { text: W(C) });
		a(b, !1), a(C, ""), a(T, null), await i.create({
			summary: e.title || "(no title)",
			start: e.start,
			end: e.end,
			all_day: e.all_day,
			rrule: e.rrule,
			location: e.location,
			calendar: W(E) || void 0
		}) && i.go(/* @__PURE__ */ new Date(`${e.start.slice(0, 10)}T12:00`));
	}
	let Ee = l(() => {
		let e = W(T);
		if (!e) return "";
		let t = new Date(e.all_day ? `${e.start}T00:00` : e.start), n = new Date(e.all_day ? `${e.end}T00:00` : e.end), r = t.toLocaleDateString(void 0, {
			weekday: "short",
			day: "numeric",
			month: "short"
		}), a = (e) => v(e, i.h12);
		return e.all_day ? `${r} · all day` : `${r} · ${a(t)} – ${a(n)}`;
	}), De;
	function ke() {
		clearTimeout(De), De = setTimeout(() => void i.search(W(y)), 160);
	}
	h(() => {
		W(s)?.focus({ preventScroll: !0 }), (async () => {
			await i.loadSources(), await i.load(), i.sync(!1);
		})();
		let e = [t.atlas.helper.on("changed", () => {
			i.loadSources(), i.later();
		}), t.atlas.helper.on("moved", (e) => {
			for (let t of e.moved ?? []) i.offerMove(t);
		})], n = setInterval(() => i.now = /* @__PURE__ */ new Date(), 3e4), r = (e) => {
			let t = e.detail ?? {};
			t.date ? i.go(/* @__PURE__ */ new Date(`${t.date}T12:00`), t.view) : t.view && i.setView(t.view), t.quick && ye(), t.create && pe(), t.place && i.startPlacing(t.place);
		};
		window.addEventListener("atlas-calendar:show", r);
		let a = window.__atlasCalendarShow;
		return a && (r(new CustomEvent("x", { detail: a })), window.__atlasCalendarShow = void 0), () => {
			e.forEach((e) => e()), clearInterval(n), window.removeEventListener("atlas-calendar:show", r);
		};
	});
	var Ae = br();
	ue("keydown", ne, Ce);
	let je;
	var Me = X(Ae), Ne = X(Me), Pe = (e) => {
		var t = ar(), n = X(t);
		R(n, { name: "menu" }), _(t), F("click", t, () => a(u, !W(u))), N(e, t);
	};
	J(Ne, (e) => {
		W(M) || e(Pe);
	});
	var Ie = Q(Ne, 2), Le = Q(Ie, 2), Re = X(Le), ze = X(Re);
	R(ze, { name: "back" }), _(Re);
	var Be = Q(Re, 2), Ve = X(Be);
	R(Ve, { name: "right" }), _(Be), _(Le);
	var He = Q(Le, 2), Ue = P(He, !0), We = Q(He, 2), Ge = (e) => {
		var t = or();
		L(() => k(t, "title", i.syncing ? "Syncing with the server" : "Reading")), N(e, t);
	};
	J(We, (e) => {
		(i.loading || i.syncing) && e(Ge);
	});
	var Ke = Q(We, 4);
	let qe;
	var Je = X(Ke);
	R(Je, {
		name: "search",
		size: 15
	});
	var Ye = Q(Je, 2);
	D(Ye), Oe(Ye, (e) => a(g, e), () => W(g)), _(Ke);
	var Xe = Q(Ke, 2), Ze = (e) => {
		var t = cr();
		S(t, 21, () => ae, ([e, t]) => e, (e, t) => {
			var n = l(() => ee(W(t), 2));
			let r = () => W(n)[0], i = () => W(n)[1];
			var a = sr(), o = P(a, !0), s = {};
			L(() => {
				K(o, i()), s !== (s = r()) && (a.value = (a.__value = s) ?? "");
			}), N(e, a);
		}), _(t);
		var n;
		xe(t), L(() => {
			n !== (n = i.view) && (t.value = (t.__value = n) ?? "", p(t, n));
		}), F("change", t, (e) => i.setView(e.currentTarget.value)), N(e, t);
	}, Qe = (e) => {
		var t = ur();
		S(t, 21, () => ae, ([e, t]) => e, (e, t) => {
			var n = l(() => ee(W(t), 2));
			let r = () => W(n)[0], a = () => W(n)[1];
			var o = lr();
			let s;
			var c = P(o, !0);
			L((e) => {
				k(o, "title", `${a() ?? ""} (${e ?? ""})`), s = A(o, 1, "svelte-1i74804", null, s, { on: i.view === r() }), K(c, a());
			}, [() => Yn.find((e) => e.id === r())?.keys?.split(",")[0]]), F("click", o, () => i.setView(r())), N(e, o);
		}), _(t), N(e, t);
	};
	J(Xe, (e) => {
		W(o) < 980 ? e(Ze) : e(Qe, -1);
	});
	var $e = Q(Xe, 2);
	let et;
	var tt = X($e);
	R(tt, { name: "sparkle" }), _($e);
	var nt = Q($e, 2), it = (e) => {
		var t = dr(), n = $(t), r = X(n);
		R(r, { name: "refresh" }), _(n);
		var a = Q(n, 2), o = X(a);
		R(o, { name: "keyboard" }), _(a), F("click", n, () => i.sync(!0)), F("click", a, ve), N(e, t);
	};
	J(nt, (e) => {
		W(M) || e(it);
	}), _(Me);
	var at = Q(Me, 2), ot = (e) => {
		var t = pr(), n = X(t);
		R(n, {
			name: "sparkle",
			size: 15
		});
		var r = Q(n, 2);
		D(r), Oe(r, (e) => a(w, e), () => W(w));
		var o = Q(r, 2), s = (e) => {
			var t = fr(), n = X(t), r = P(n, !0), i = Q(n);
			_(t), L(() => {
				K(r, W(T).title || "(no title)"), K(i, ` · ${W(Ee) ?? ""}${W(T).rrule ? " · repeats" : ""}${W(T).location ? ` · ${W(T).location}` : ""}`);
			}), N(e, t);
		};
		J(o, (e) => {
			W(T) && e(s);
		});
		var c = Q(o, 2), l = (e) => {
			rn(e, {
				get cal() {
					return i;
				},
				compact: !0,
				get value() {
					return W(E);
				},
				set value(e) {
					a(E, e, !0);
				}
			});
		};
		J(c, (e) => {
			W(E) && e(l);
		});
		var u = Q(c, 2), f = Q(u, 2), p = X(f);
		R(p, {
			name: "x",
			size: 14
		}), _(f), _(t), L((e) => u.disabled = e, [() => !W(C).trim()]), F("input", r, Y), F("keydown", r, (e) => {
			e.key === "Enter" ? (e.preventDefault(), Te()) : e.key === "Escape" && (e.stopPropagation(), G());
		}), d(r, () => W(C), (e) => a(C, e)), F("click", u, Te), F("click", f, G), N(e, t);
	};
	J(at, (e) => {
		W(b) && e(ot);
	});
	var st = Q(at, 2), ct = (e) => {
		var t = mr(), n = Q(X(t), 2), r = Q(X(n)), a = P(r, !0);
		B(), _(n);
		var o = Q(n, 2);
		_(t), L(() => K(a, i.placing.title)), F("click", o, () => i.placing = null), N(e, t);
	};
	J(st, (e) => {
		i.placing && e(ct);
	});
	var lt = Q(st, 2), ut = X(lt), dt = (e) => {
		var t = hr();
		rt(X(t), {
			get cal() {
				return i;
			},
			oncreate: pe
		}), _(t), N(e, t);
	};
	J(ut, (e) => {
		W(re) && e(dt);
	});
	var ft = Q(ut, 2), pt = X(ft), mt = (e) => {
		var n = gr(), r = X(n, !0), a = Q(r), o = X(a), s = Q(o);
		_(a), _(n), L(() => K(r, i.error)), F("click", o, () => i.load()), F("click", s, () => t.atlas.plugin.openSettings()), N(e, n);
	}, ht = (e) => {
		var n = _r(), r = Q(X(n)), i = P(r);
		_(n), F("click", i, () => t.atlas.plugin.openSettings()), N(e, n);
	};
	J(pt, (e) => {
		i.error ? e(mt) : !i.configured && !i.sources.length && e(ht, 1);
	});
	var gt = Q(pt, 2), _t = (e) => {
		{
			let t = l(() => z(/* @__PURE__ */ new Date())), n = l(() => z(/* @__PURE__ */ new Date()));
			Gt(e, {
				get cal() {
					return i;
				},
				get events() {
					return i.results;
				},
				get from() {
					return W(t);
				},
				get to() {
					return W(n);
				},
				get selected() {
					return W(oe);
				},
				onselect: le,
				onmenu: I,
				search: !0
			});
		}
	}, vt = (e) => {
		{
			let t = l(() => i.days());
			Mt(e, {
				get cal() {
					return i;
				},
				get days() {
					return W(t);
				},
				get selected() {
					return W(oe);
				},
				onselect: le,
				onmenu: I,
				oncreate: fe
			});
		}
	}, yt = (e) => {
		{
			let t = l(() => i.shownEvents()), n = l(() => i.range().from), r = l(() => i.range().to);
			Gt(e, {
				get cal() {
					return i;
				},
				get events() {
					return W(t);
				},
				get from() {
					return W(n);
				},
				get to() {
					return W(r);
				},
				get selected() {
					return W(oe);
				},
				onselect: le,
				onmenu: I
			});
		}
	}, bt = (e) => {
		Qt(e, { get cal() {
			return i;
		} });
	}, St = (e) => {
		var t = be(), n = $(t);
		ce(n, () => W(ie) + i.range().from.getTime(), (e) => {
			{
				let t = l(() => i.days());
				xt(e, {
					get cal() {
						return i;
					},
					get days() {
						return W(t);
					},
					get selected() {
						return W(oe);
					},
					onselect: le,
					onmenu: I,
					oncreate: fe
				});
			}
		}), N(e, t);
	};
	J(gt, (e) => {
		i.results ? e(_t) : W(ie) === "month" ? e(vt, 1) : W(ie) === "agenda" ? e(yt, 2) : W(ie) === "year" ? e(bt, 3) : e(St, -1);
	}), _(ft), _(lt);
	var Ct = Q(lt, 2), wt = (e) => {
		var t = vr(), n = X(t);
		R(n, {
			name: "plus",
			size: 22
		}), _(t), F("click", t, pe), N(e, t);
	};
	J(Ct, (e) => {
		W(M) && e(wt);
	});
	var Tt = Q(Ct, 2), Et = (e) => {
		var t = yr(), n = $(t), r = Q(n, 2);
		ce(r, () => W(O), (e) => {
			{
				let t = l(() => W(O)?.e ?? null), n = l(() => W(O)?.draft ?? null), r = l(() => W(O)?.at ?? new DOMRect()), o = l(se);
				In(e, {
					get cal() {
						return i;
					},
					get e() {
						return W(t);
					},
					get draft() {
						return W(n);
					},
					get at() {
						return W(r);
					},
					get box() {
						return W(o);
					},
					onedit: () => V(),
					onmore: he,
					onclose: () => a(O, null)
				});
			}
		}), F("click", n, () => a(O, null)), N(e, t);
	};
	J(Tt, (e) => {
		W(O) && e(Et);
	});
	var Dt = Q(Tt, 2), Ot = (e) => {
		{
			let t = l(() => W(j)?.e ?? null), n = l(() => W(j)?.start ?? ""), r = l(() => W(j)?.end ?? ""), o = l(() => W(j)?.allDay ?? !1), s = l(() => W(j)?.title ?? ""), c = l(() => W(j)?.calendar ?? "");
			qn(e, {
				get cal() {
					return i;
				},
				get e() {
					return W(t);
				},
				get start() {
					return W(n);
				},
				get end() {
					return W(r);
				},
				get allDay() {
					return W(o);
				},
				get title() {
					return W(s);
				},
				get calendar() {
					return W(c);
				},
				onclose: () => a(j, null)
			});
		}
	};
	J(Dt, (e) => {
		W(j) && e(Ot);
	});
	var kt = Q(Dt, 2), At = (e) => {
		ir(e, { onclose: () => a(m, !1) });
	};
	J(kt, (e) => {
		W(m) && e(At);
	}), _(Ae), Oe(Ae, (e) => a(s, e), () => W(s)), L((e, t) => {
		je = A(Ae, 1, "calendar svelte-1i74804", null, je, { narrow: W(M) }), k(He, "title", e), K(Ue, t), qe = A(Ke, 1, "search svelte-1i74804", null, qe, { on: !!W(y) }), k(Ye, "placeholder", W(M) ? "" : "Search events"), et = A($e, 1, "icon-btn", null, et, { on: W(b) }), k($e, "title", W(b) ? "Hide quick add (Esc)" : "Quick add in words (q)"), k($e, "aria-pressed", W(b));
	}, [() => i.title(), () => i.title()]), F("pointerdown", Ae, (e) => {
		e.target.closest("input, textarea, select, button, [tabindex='0']") || W(s)?.focus({ preventScroll: !0 });
	}), F("click", Ie, () => i.today()), F("click", Re, () => i.step(-1)), F("click", Be, () => i.step(1)), F("input", Ye, ke), F("keydown", Ye, (e) => {
		e.key === "Escape" && (a(y, ""), i.search(""), W(g)?.blur());
	}), d(Ye, () => W(y), (e) => a(y, e)), F("click", $e, Se), r(Ae, "clientWidth", (e) => a(o, e)), N(e, Ae), me();
}
Y([
	"pointerdown",
	"click",
	"input",
	"keydown",
	"change"
]);
// plugins/stable/dav/ui/src/NewEvent.svelte
var Cr = q("<div class=\"none svelte-19uhe47\"><p class=\"svelte-19uhe47\">No calendar to write to: add an account (CalDAV, or Outlook / Microsoft 365) in the Calendar's settings.</p> <button class=\"atlas-btn\">Open its settings</button></div>"), wr = q("<p class=\"none svelte-19uhe47\">Loading the calendars…</p>"), Tr = {
	hash: "svelte-19uhe47",
	code: ".none.svelte-19uhe47 {padding:16px;display:grid;gap:10px;justify-items:start;color:var(--text-muted);margin:0;}.none.svelte-19uhe47 p:where(.svelte-19uhe47) {margin:0;}"
};
function Er(e, t) {
	n(t, !0), te(e, Tr);
	let r = C(t, "seed", 19, () => ({})), i = _e(() => new Fe(t.atlas)), o = Z(!1);
	i.loadSources().then(() => a(o, !0));
	let s = /* @__PURE__ */ new Date(), c = new Date(s.getFullYear(), s.getMonth(), s.getDate(), s.getHours() + 1, 0);
	var u = be(), d = $(u), f = (e) => {
		var n = be(), a = $(n), o = (e) => {
			{
				let n = l(() => x(c)), a = l(() => x(new Date(c.getTime() + 36e5))), o = l(() => r().title ?? ""), s = l(() => r().guests ?? []), u = l(() => r().description ?? "");
				qn(e, {
					get cal() {
						return i;
					},
					get start() {
						return W(n);
					},
					get end() {
						return W(a);
					},
					allDay: !1,
					get title() {
						return W(o);
					},
					get guests() {
						return W(s);
					},
					get description() {
						return W(u);
					},
					frame: "dialog",
					get onclose() {
						return t.onclose;
					}
				});
			}
		}, s = l(() => i.writable().length), u = (e) => {
			var n = Cr(), r = Q(X(n), 2);
			_(n), F("click", r, () => t.atlas.plugin.openSettings()), N(e, n);
		};
		J(a, (e) => {
			W(s) ? e(o) : e(u, -1);
		}), N(e, n);
	}, p = (e) => {
		var t = wr();
		N(e, t);
	};
	J(d, (e) => {
		W(o) ? e(f) : e(p, -1);
	}), N(e, u), me();
}
Y(["click"]);
// plugins/stable/dav/ui/src/view.ts
function Dr(e, t) {
	let n = E(t.arg);
	if (n) {
		let r = ye(Er, {
			target: e,
			props: {
				atlas: t,
				seed: n,
				onclose: () => t.pane?.close?.()
			}
		});
		return () => pe(r);
	}
	e.style.height = "100%";
	let r = ye(Sr, {
		target: e,
		props: { atlas: t }
	});
	return () => pe(r);
}
export { Dr as default };
