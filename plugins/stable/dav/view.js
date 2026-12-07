import { $ as e, A as t, At as n, B as r, C as i, D as a, Dt as o, E as s, Et as c, F as l, G as u, H as d, I as f, J as p, K as m, L as h, M as g, N as _, O as v, Ot as y, P as b, Q as x, R as S, St as C, T as w, Tt as T, V as E, W as D, X as O, Y as k, Z as ee, _ as A, _t as j, a as te, at as M, b as N, bt as P, c as ne, ct as F, d as re, dt as I, et as ie, f as ae, ft as L, g as oe, gt as R, h as z, ht as se, i as B, it as ce, j as V, jt as le, k as ue, kt as H, l as U, lt as W, m as de, mt as fe, n as pe, nt as me, ot as he, p as G, pt as K, q, r as ge, rt as J, s as _e, st as ve, t as ye, tt as Y, u as be, ut as xe, v as Se, vt as X, w as Ce, wt as Z, x as we, xt as Q, y as Te, yt as $, z as Ee } from "./ui-lib/layout.js";
// ui/src/lib/pane-nav.ts
var De = globalThis.atlasPaneNav ??= [];
function Oe(e, t, n) {
	let r = {
		el: e,
		step: t,
		can: n
	};
	return De.push(r), () => {
		let e = De.indexOf(r);
		e >= 0 && De.splice(e, 1);
	};
}
var ke = class {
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
		return Oe(e, (e) => this.step(e), (e) => this.can(e));
	}
}, Ae = "notes", je = (e) => {
	try {
		return localStorage.getItem(`atlas-calendar-${e}`);
	} catch {
		return null;
	}
}, Me = (e, t) => {
	try {
		localStorage.setItem(`atlas-calendar-${e}`, t);
	} catch {}
}, Ne = class {
	atlas;
	#e = C(P([]));
	get sources() {
		return I(this.#e);
	}
	set sources(e) {
		Q(this.#e, e, !0);
	}
	#t = C(P([]));
	get accounts() {
		return I(this.#t);
	}
	set accounts(e) {
		Q(this.#t, e, !0);
	}
	#n = C(P([]));
	get events() {
		return I(this.#n);
	}
	set events(e) {
		Q(this.#n, e, !0);
	}
	#r = C("week");
	get view() {
		return I(this.#r);
	}
	set view(e) {
		Q(this.#r, e, !0);
	}
	#i = C(P(Se(je("span")) ? je("span") : "60days"));
	get span() {
		return I(this.#i);
	}
	set span(e) {
		Q(this.#i, e, !0);
	}
	#a = C(P(ue(/* @__PURE__ */ new Date())));
	get cursor() {
		return I(this.#a);
	}
	set cursor(e) {
		Q(this.#a, e, !0);
	}
	#o = C(!0);
	get loading() {
		return I(this.#o);
	}
	set loading(e) {
		Q(this.#o, e, !0);
	}
	#s = C(!1);
	get syncing() {
		return I(this.#s);
	}
	set syncing(e) {
		Q(this.#s, e, !0);
	}
	#c = C("");
	get error() {
		return I(this.#c);
	}
	set error(e) {
		Q(this.#c, e, !0);
	}
	#l = C(!0);
	get configured() {
		return I(this.#l);
	}
	set configured(e) {
		Q(this.#l, e, !0);
	}
	#u = C(null);
	get write() {
		return I(this.#u);
	}
	set write(e) {
		Q(this.#u, e, !0);
	}
	#d = C(P(je("last")));
	get last() {
		return I(this.#d);
	}
	set last(e) {
		Q(this.#d, e, !0);
	}
	#f = C(P([]));
	get hidden() {
		return I(this.#f);
	}
	set hidden(e) {
		Q(this.#f, e, !0);
	}
	#p = C(P({}));
	get colors() {
		return I(this.#p);
	}
	set colors(e) {
		Q(this.#p, e, !0);
	}
	#m = C(P([]));
	get toasts() {
		return I(this.#m);
	}
	set toasts(e) {
		Q(this.#m, e, !0);
	}
	#h = C(null);
	get results() {
		return I(this.#h);
	}
	set results(e) {
		Q(this.#h, e, !0);
	}
	#g = C("");
	get query() {
		return I(this.#g);
	}
	set query(e) {
		Q(this.#g, e, !0);
	}
	#_ = C(P(/* @__PURE__ */ new Date()));
	get now() {
		return I(this.#_);
	}
	set now(e) {
		Q(this.#_, e, !0);
	}
	#v = C(P([]));
	get tasks() {
		return I(this.#v);
	}
	set tasks(e) {
		Q(this.#v, e, !0);
	}
	#y = C(P({}));
	get dayPaths() {
		return I(this.#y);
	}
	set dayPaths(e) {
		Q(this.#y, e, !0);
	}
	#b = C(P([]));
	get daySlots() {
		return I(this.#b);
	}
	set daySlots(e) {
		Q(this.#b, e, !0);
	}
	#x = C(null);
	get placing() {
		return I(this.#x);
	}
	set placing(e) {
		Q(this.#x, e, !0);
	}
	#S = C(!1);
	get narrow() {
		return I(this.#S);
	}
	set narrow(e) {
		Q(this.#S, e, !0);
	}
	seq = 0;
	timer;
	constructor(e) {
		this.atlas = e;
		let t = e.plugin.settings;
		this.view = je("view") ?? String(t.default_view ?? "week"), this.hidden = (t.hidden ?? []).slice();
		for (let e of t.colors ?? []) {
			let t = e.lastIndexOf(":");
			t > 0 && (this.colors[e.slice(0, t).trim()] = e.slice(t + 1).trim());
		}
	}
	get settings() {
		return this.atlas.plugin.settings;
	}
	get first() {
		return _(this.settings.week_start);
	}
	get h12() {
		return oe(this.settings.time_format);
	}
	get showNotes() {
		return this.settings.show_notes === !0;
	}
	shown() {
		return this.narrow ? this.view === "week" || this.view === "workweek" ? "day" : this.view === "month" || this.view === "year" ? "agenda" : this.view : this.view;
	}
	range(e = this.shown(), n = this.cursor) {
		switch (e) {
			case "day": return {
				from: n,
				to: n
			};
			case "week": {
				let e = t(n, this.first);
				return {
					from: e,
					to: U(e, 6)
				};
			}
			case "workweek": {
				let e = t(n, 1);
				return {
					from: e,
					to: U(e, 4)
				};
			}
			case "month": {
				let e = t(new Date(n.getFullYear(), n.getMonth(), 1), this.first);
				return {
					from: e,
					to: U(e, 41)
				};
			}
			case "agenda": return re(this.span, n, this.first);
			case "year": return {
				from: new Date(n.getFullYear(), 0, 1),
				to: new Date(n.getFullYear(), 11, 31)
			};
		}
	}
	days() {
		let { from: e, to: t } = this.range(), n = [];
		for (let r = e; r <= t; r = U(r, 1)) n.push(r);
		return n;
	}
	colorOf(e) {
		if (e === "notes") return this.colors.notes ?? this.colors.Notes ?? "var(--accent)";
		if (e === "tasks") return this.colors.tasks ?? "#14b8a6";
		if (e === "days") return this.colors.days ?? "#a78bfa";
		let t = this.sources.find((t) => t.id === e);
		return this.colors[e] ?? this.colors[t?.name ?? ""] ?? t?.shown_color ?? t?.color ?? A(e);
	}
	isHidden(e, t = e) {
		return this.hidden.includes(e) || this.hidden.includes(t);
	}
	async loadSources() {
		try {
			let e = await G(this.atlas, "watch", {}, 30);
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
				G(this.atlas, "range", {
					from: b(t),
					to: b(n),
					sources: e,
					notes: this.showNotes && !this.isHidden("notes", "Notes")
				}, 60),
				this.isHidden("tasks", "Tasks") ? Promise.resolve([]) : this.deadlines(b(t), b(n)),
				this.dayNotes(b(t), b(n))
			]);
			if (r !== this.seq) return;
			this.events = i.events, this.tasks = a, this.dayPaths = Object.fromEntries(o.map((e) => [e.day, e.path])), this.daySlots = this.isHidden("days", "Daily notes") ? [] : o.flatMap((e) => e.slots.map((t) => ({
				uid: `day:${e.path}:${t.line}`,
				summary: t.title,
				start: `${e.day}T${t.start}`,
				end: `${e.day}T${t.end > t.start ? t.end : t.start}`,
				all_day: !1,
				recurring: !1,
				free: !0,
				calendar: te,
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
			let t = await this.atlas.dayNote(b(e));
			this.atlas.open(t.path), t.created && (this.dayPaths = {
				...this.dayPaths,
				[b(e)]: t.path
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
					end: b(U(t, 1)),
					all_day: !0,
					recurring: !1,
					free: !0,
					calendar: ne,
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
			await this.atlas.tickTask(e.path, e.line), this.toast(`Done: “${e.title}”`, "success", void 0, {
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
			let i = await G(this.atlas, "time_block", {
				summary: n.title,
				start: g(e),
				end: g(t),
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
					let n = await G(this.atlas, "move_tasks", { note: e.note });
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
			let t = await G(this.atlas, "refresh", { force: e }, 300);
			await this.loadSources(), t.changed && await this.load(!0), t.errors.length && this.toast(t.errors[0], "error");
		} catch (e) {
			this.error ||= e.message;
		} finally {
			this.syncing = !1;
		}
	}
	steps = new ke(() => this.spot(), (e) => {
		this.cursor = new Date(e.day), this.view = e.view, Me("view", e.view), this.results = null, this.load();
	});
	spot() {
		return {
			view: this.view,
			day: this.cursor.getTime()
		};
	}
	setView(e) {
		let t = this.spot();
		this.view = e, Me("view", e), this.results = null, this.load(), this.steps.left(t);
	}
	setSpan(e) {
		this.span = e, Me("span", e), this.load();
	}
	go(e, t) {
		let n = this.spot();
		this.cursor = ue(e), t ? this.steps.unrecorded(() => this.setView(t)) : this.load(), this.steps.left(n);
	}
	today() {
		this.go(/* @__PURE__ */ new Date());
	}
	step(e) {
		let t = this.cursor, n = {
			day: () => U(t, e),
			week: () => U(t, 7 * e),
			workweek: () => U(t, 7 * e),
			month: () => be(new Date(t.getFullYear(), t.getMonth(), 1), e),
			agenda: () => U(t, ae(this.span) * e),
			year: () => new Date(t.getFullYear() + e, t.getMonth(), 1)
		}[this.shown()]();
		this.go(n);
	}
	title(e = this.shown()) {
		let { from: t, to: n } = this.range(e), r = this.cursor;
		if (e === "day" || e === "agenda" && a(t, n)) return r.toLocaleDateString(void 0, {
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
		e && (this.last = e, Me("last", e));
	}
	async addLocalCalendar(e, t) {
		try {
			let n = e ?? await N(this.atlas.plugin.settings, (e) => this.atlas.plugin.saveSettings(e)), r = await G(this.atlas, "new_calendar", {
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
			let n = await G(this.atlas, "export_calendar", { source: e }), r = `${n.events} ${n.events === 1 ? "entry" : "entries"}${n.skipped ? `, ${n.skipped} unreadable left out` : ""}`;
			this.toast(`“${t}” exported (${r}) · ${n.path}`, "success", void 0, {
				label: "Open the file",
				run: () => this.atlas.open(n.path)
			});
		} catch (e) {
			this.toast(`Not exported: ${e.message}`, "error");
		}
	}
	toast(e, t, n, r) {
		let i = Date.now() + Math.random();
		this.toasts = [...this.toasts.slice(-2), {
			id: i,
			text: e,
			kind: t,
			undo: n,
			action: r
		}], setTimeout(() => this.dismiss(i), n || r ? 9e3 : t === "error" ? 12e3 : 4e3);
	}
	dismiss(e) {
		this.toasts = this.toasts.filter((t) => t.id !== e);
	}
	undoer(e, t) {
		if (e !== void 0) return async () => {
			try {
				await G(this.atlas, "undo", { id: e }), this.toast(`${t} undone`);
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
			let r = await G(this.atlas, "create", {
				...e,
				calendar: t
			});
			return this.toast(`Added “${n.summary}”`, void 0, this.undoer(r.undo, "Adding")), !0;
		} catch (e) {
			return this.toast(`Not added: ${e.message}`, "error"), !1;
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
			let i = await G(this.atlas, "update", {
				...t,
				calendar: e.calendar,
				href: e.href,
				uid: e.uid,
				rid: e.rid,
				scope: n,
				from_start: t.from_start ?? e.start
			});
			this.toast(`${r} “${t.summary ?? e.summary}”`, void 0, this.undoer(i.undo, r));
		} catch (e) {
			this.toast(`Not saved: ${e.message}`, "error");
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
			return await G(this.atlas, "respond", {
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
				let n = await G(this.atlas, "delete", {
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
		let t = z(e), n = de(e), r = e.all_day ? {
			start: b(t),
			end: b(n)
		} : {
			start: g(t),
			end: g(n)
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
			this.results = (await G(this.atlas, "search", { q: e })).events;
		} catch (e) {
			this.toast(e.message, "error");
		}
	}
	static fields(e) {
		let t = z(e), n = de(e);
		return e.all_day ? {
			start: b(t),
			end: b(U(n, -1))
		} : {
			start: g(t),
			end: g(n)
		};
	}
}, Pe = M("<span class=\"h svelte-1jq00cd\"> </span>"), Fe = M("<button> </button>"), Ie = M("<button class=\"link svelte-1jq00cd\">Set it up…</button>"), Le = M("<h3 class=\"svelte-1jq00cd\">Calendars</h3> <ul class=\"svelte-1jq00cd\"><li class=\"none svelte-1jq00cd\"> <!></li></ul>", 1), Re = M("<span class=\"err svelte-1jq00cd\">!</span>"), ze = M("<button class=\"tool hadd svelte-1jq00cd\" title=\"New calendar (a .ics file in the vault)\"><!></button>"), Be = M("<input class=\"newcal svelte-1jq00cd\" placeholder=\"Calendar name, Enter\"/>"), Ve = he("<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 6.5l2.2 2.2L9.5 3.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>"), He = M("<span class=\"ro svelte-1jq00cd\" title=\"A subscription: read-only\"><!></span>"), Ue = M("<span class=\"ro svelte-1jq00cd\" title=\"Read-only\">ro</span>"), We = M("<button class=\"pc svelte-1jq00cd\" role=\"option\"></button>"), Ge = M("<div class=\"palette svelte-1jq00cd\" role=\"listbox\" aria-label=\"Colours\"></div>"), Ke = M("<li class=\"svelte-1jq00cd\"><button class=\"cal svelte-1jq00cd\" role=\"checkbox\"><span><!></span> <span class=\"name svelte-1jq00cd\"> </span> <!> <!></button> <button class=\"tool small svelte-1jq00cd\" title=\"Export as a .ics file (exports/calendars/ in the vault), for another calendar app\"><!></button> <button class=\"tool small svelte-1jq00cd\" title=\"Colour\"><span class=\"swatch svelte-1jq00cd\"></span></button> <!></li>"), qe = M("<li class=\"none svelte-1jq00cd\"> </li>"), Je = M("<h3 class=\"svelte-1jq00cd\"> <!><!></h3> <!> <ul class=\"svelte-1jq00cd\"></ul>", 1), Ye = M("<li class=\"svelte-1jq00cd\"><button class=\"cal svelte-1jq00cd\" role=\"checkbox\" title=\"The timed lines of your day notes (- 10:00–11:00 Seminar) as events; a click opens the note there. The note button on each day opens or makes that day's note.\"><span><!></span> <span class=\"name svelte-1jq00cd\">Daily notes</span></button></li>"), Xe = M("<li class=\"svelte-1jq00cd\"><button class=\"cal svelte-1jq00cd\" role=\"checkbox\" title=\"Event notes (event:, or type: event with date: and start: / end:) and notes marked important: true with due: / event:\"><span><!></span> <span class=\"name svelte-1jq00cd\">Event notes</span></button></li>"), Ze = M("<input class=\"newcal svelte-1jq00cd\" placeholder=\"New calendar's name, Enter\" aria-label=\"New calendar's name\"/>"), Qe = M("<button class=\"link add svelte-1jq00cd\" title=\"A calendar kept in the vault (calendars/&lt;name>.ics), readable by any calendar app\"><!>New calendar</button>"), $e = M("<div class=\"side svelte-1jq00cd\"><button class=\"create atlas-btn primary svelte-1jq00cd\"><!>Create</button> <div class=\"mini svelte-1jq00cd\" aria-label=\"Pick a day\"><div class=\"mhead svelte-1jq00cd\"><span class=\"mtitle svelte-1jq00cd\"> </span> <button class=\"tool svelte-1jq00cd\" aria-label=\"Previous month\"><!></button> <button class=\"tool svelte-1jq00cd\" aria-label=\"Next month\"><!></button></div> <div class=\"mgrid svelte-1jq00cd\"><!> <!></div></div> <!> <!> <h3 class=\"svelte-1jq00cd\">In the vault</h3> <ul class=\"svelte-1jq00cd\"><li class=\"svelte-1jq00cd\"><button class=\"cal svelte-1jq00cd\" role=\"checkbox\" title=\"Open tasks with a 📅 or ⏳ date and notes with due:, on their day (click one to time-block it)\"><span><!></span> <span class=\"name svelte-1jq00cd\">Tasks &amp; deadlines</span></button></li> <!> <!></ul> <!> <button class=\"link add svelte-1jq00cd\"><!>Connect an account or subscribe…</button></div>"), et = {
	hash: "svelte-1jq00cd",
	code: ".side.svelte-1jq00cd {height:100%;overflow-y:auto;padding:12px 10px 24px;display:flex;flex-direction:column;gap:4px;box-sizing:border-box;}.create.svelte-1jq00cd {display:inline-flex;align-items:center;gap:6px;align-self:flex-start;margin:0 0 10px 4px;padding:7px 16px;}.mini.svelte-1jq00cd {padding:0 2px 10px;}.mhead.svelte-1jq00cd {display:flex;align-items:center;gap:2px;padding:0 0 4px 6px;}.mtitle.svelte-1jq00cd {flex:1;font-weight:600;font-size:0.9em;color:var(--heading);}.mgrid.svelte-1jq00cd {display:grid;grid-template-columns:repeat(7, 1fr);gap:1px;}.h.svelte-1jq00cd {font-size:0.68em;color:var(--text-faint);text-align:center;padding:2px 0;}.d.svelte-1jq00cd {all:unset;cursor:pointer;text-align:center;font-size:0.76em;line-height:24px;border-radius:999px;font-variant-numeric:tabular-nums;color:var(--text-muted);position:relative;}.d.svelte-1jq00cd:hover {background:var(--bg-hover);color:var(--text);}.d.other.svelte-1jq00cd {color:var(--text-faint);}.d.on.svelte-1jq00cd {background:var(--accent-soft);color:var(--accent-strong);border-radius:0;}.d.busy.svelte-1jq00cd::after {content:\"\";position:absolute;left:50%;bottom:2px;width:3px;height:3px;border-radius:50%;background:currentColor;transform:translateX(-50%);opacity:0.6;}.d.today.svelte-1jq00cd {background:var(--accent);color:var(--accent-fg);font-weight:700;border-radius:999px;}.d.svelte-1jq00cd:focus-visible, .cal.svelte-1jq00cd:focus-visible, .tool.svelte-1jq00cd:focus-visible, .pc.svelte-1jq00cd:focus-visible, .link.svelte-1jq00cd:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}h3.svelte-1jq00cd {margin:10px 6px 2px;font-size:0.72em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);font-weight:600;}ul.svelte-1jq00cd {list-style:none;margin:0;padding:0;display:grid;gap:1px;}li.svelte-1jq00cd {position:relative;display:flex;align-items:center;}.cal.svelte-1jq00cd {all:unset;flex:1;min-width:0;cursor:pointer;display:flex;align-items:center;gap:9px;padding:5px 6px;border-radius:var(--radius-sm);color:var(--text);font-size:0.9em;}.cal.svelte-1jq00cd:hover {background:var(--bg-hover);}.box.svelte-1jq00cd {width:14px;height:14px;border-radius:4px;background:var(--c);border:2px solid var(--c);box-sizing:border-box;display:grid;place-items:center;color:#fff;flex:none;}.box.off.svelte-1jq00cd {background:transparent;}.name.svelte-1jq00cd {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.err.svelte-1jq00cd {color:var(--red);font-weight:700;}.ro.svelte-1jq00cd {color:var(--text-faint);font-size:0.75em;}.tool.svelte-1jq00cd {all:unset;cursor:pointer;padding:5px;border-radius:var(--radius-sm);color:var(--text-muted);display:grid;place-items:center;min-width:24px;min-height:24px;box-sizing:border-box;}.tool.svelte-1jq00cd:hover {background:var(--bg-hover);color:var(--text);}.small.svelte-1jq00cd {opacity:0;}li.svelte-1jq00cd:hover .small:where(.svelte-1jq00cd), .small.svelte-1jq00cd:focus-visible {opacity:1;}.swatch.svelte-1jq00cd {width:10px;height:10px;border-radius:50%;background:var(--c);}.palette.svelte-1jq00cd {position:absolute;right:0;top:100%;z-index:20;display:grid;grid-template-columns:repeat(6, 22px);gap:6px;padding:8px;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, 0 8px 24px rgba(0,0,0,.25));}.pc.svelte-1jq00cd {all:unset;cursor:pointer;width:22px;height:22px;border-radius:50%;background:var(--c);}.pc[aria-selected=\"true\"].svelte-1jq00cd {box-shadow:0 0 0 2px var(--bg-elev), 0 0 0 4px var(--c);}.none.svelte-1jq00cd {color:var(--text-faint);font-size:0.85em;padding:4px 6px;gap:6px;flex-wrap:wrap;}.link.svelte-1jq00cd {all:unset;cursor:pointer;color:var(--accent);font-size:0.85em;display:inline-flex;align-items:center;gap:4px;}.add.svelte-1jq00cd {margin:10px 6px 0;}h3.svelte-1jq00cd {display:flex;align-items:center;gap:4px;}.hadd.svelte-1jq00cd {margin-left:auto;min-width:20px;min-height:20px;padding:2px;text-transform:none;}.newcal.svelte-1jq00cd {margin:2px 6px 4px;padding:4px 8px;font:inherit;font-size:0.88em;background:var(--bg);color:var(--text);border:1px solid var(--accent);border-radius:var(--radius-sm);outline:none;}"
};
function tt(i, s) {
	y(s, !0), k(i, et);
	let c = C(P(/* @__PURE__ */ new Date()));
	fe(() => {
		Q(c, new Date(s.cal.cursor.getFullYear(), s.cal.cursor.getMonth(), 1), !0);
	});
	let l = Z(() => {
		let e = t(I(c), s.cal.first);
		return Array.from({ length: 42 }, (t, n) => U(e, n));
	}), u = Z(() => I(l).slice(0, 7).map((e) => e.toLocaleDateString(void 0, { weekday: "narrow" }))), f = (e) => {
		let t = s.cal.range();
		return e >= t.from && e <= t.to;
	}, m = Z(() => new Set(s.cal.events.map((e) => e.start.slice(0, 10)))), h = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`, g = [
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
	], _ = C(null), v = Z(() => [...s.cal.byAccount().map((e) => ({
		title: e.account.name,
		error: e.account.error ?? void 0,
		items: e.items,
		local: !!e.account.local
	})), {
		title: "Subscriptions",
		error: void 0,
		items: s.cal.sources.filter((e) => e.kind === "ics"),
		local: !1
	}]), b = Z(() => !s.cal.accounts.length), x = Z(() => s.cal.showNotes), S = C(null), w = C("");
	async function D(e) {
		let t = I(w).trim();
		Q(S, null), Q(w, ""), t && await s.cal.addLocalCalendar(e || null, t);
	}
	function A(e) {
		return e.error ? `${e.name} — ${e.error}` : e.writable ? e.name : `${e.name} (read-only)`;
	}
	var M = $e(), N = R(M), F = R(N);
	B(F, {
		name: "plus",
		size: 15
	}), H(), n(N);
	var re = $(N, 2), ie = R(re), ae = R(ie), L = X(ae, !0), oe = $(ae, 2), z = R(oe);
	B(z, {
		name: "back",
		size: 14
	}), n(oe);
	var se = $(oe, 2), V = R(se);
	B(V, {
		name: "right",
		size: 14
	}), n(se), n(ie);
	var le = $(ie, 2), ue = R(le);
	O(ue, 17, () => I(u), ee, (e, t) => {
		var n = Pe(), r = X(n, !0);
		K(() => Y(r, I(t))), J(e, n);
	});
	var de = $(ue, 2);
	O(de, 17, () => I(l), (e) => e.getTime(), (e, t) => {
		var n = Fe();
		let r;
		var i = X(n, !0);
		K((e, t, a, o, s) => {
			r = p(n, 1, "d svelte-1jq00cd", null, r, {
				other: e,
				today: t,
				on: a,
				busy: o
			}), Y(i, s);
		}, [
			() => I(t).getMonth() !== I(c).getMonth(),
			() => a(I(t), s.cal.now),
			() => f(I(t)),
			() => I(m).has(h(I(t))),
			() => I(t).getDate()
		]), W("click", n, () => s.cal.go(I(t))), J(e, n);
	}), n(le), n(re);
	var pe = $(re, 2), me = (t) => {
		var r = Le(), i = $(j(r), 2), a = R(i), o = R(a, !0), c = $(o), l = (e) => {
			var t = Ie();
			W("click", t, () => s.cal.atlas.plugin.openSettings()), J(e, t);
		};
		e(c, (e) => {
			s.cal.configured || e(l);
		}), n(a), n(i), K(() => Y(o, s.cal.configured ? s.cal.error ? "Not read: see the message beside." : "Reading the server…" : "No account yet.")), J(t, r);
	};
	e(pe, (e) => {
		I(b) && e(me);
	});
	var he = $(pe, 2);
	O(he, 17, () => I(v), (e) => e.title, (t, i) => {
		var a = ce(), o = j(a), c = (t) => {
			var a = Je(), o = j(a), c = R(o, !0), l = $(c), u = (e) => {
				var t = Re();
				K(() => d(t, "title", I(i).error)), J(e, t);
			};
			e(l, (e) => {
				I(i).error && e(u);
			});
			var f = $(l), m = (e) => {
				var t = ze(), r = R(t);
				B(r, {
					name: "plus",
					size: 12
				}), n(t), K(() => d(t, "aria-label", `New calendar in ${I(i).title ?? ""}`)), W("click", t, () => {
					Q(S, I(i).title, !0), Q(w, "");
				}), J(e, t);
			};
			e(f, (e) => {
				I(i).local && e(m);
			}), n(o);
			var h = $(o, 2), v = (e) => {
				var t = Be();
				E(t), T(t, !0), W("keydown", t, (e) => {
					e.key === "Enter" ? D(I(i).title) : e.key === "Escape" && Q(S, null);
				}), xe("blur", t, () => Q(S, null)), r(t, () => I(w), (e) => Q(w, e)), J(e, t);
			};
			e(h, (e) => {
				I(S) === I(i).title && e(v);
			});
			var y = $(h, 2);
			O(y, 21, () => I(i).items, (e) => e.id, (t, r) => {
				var i = Ke(), a = R(i), o = R(a);
				let c, l;
				var u = R(o), f = (e) => {
					var t = Ve();
					J(e, t);
				}, m = Z(() => !s.cal.isHidden(I(r).id, I(r).name));
				e(u, (e) => {
					I(m) && e(f);
				}), n(o);
				var h = $(o, 2), v = X(h, !0), y = $(h, 2), b = (e) => {
					var t = Re();
					K(() => d(t, "title", I(r).error)), J(e, t);
				};
				e(y, (e) => {
					I(r).error && e(b);
				});
				var x = $(y, 2), S = (e) => {
					var t = He(), r = R(t);
					B(r, {
						name: "rss",
						size: 12
					}), n(t), J(e, t);
				}, C = (e) => {
					var t = Ue();
					J(e, t);
				};
				e(x, (e) => {
					I(r).kind === "ics" ? e(S) : I(r).writable || e(C, 1);
				}), n(a);
				var w = $(a, 2), T = R(w);
				B(T, {
					name: "download",
					size: 12
				}), n(w);
				var E = $(w, 2), D = R(E);
				let k;
				n(E);
				var ee = $(E, 2), j = (e) => {
					var t = Ge();
					O(t, 20, () => g, (e) => e, (e, t) => {
						var n = We();
						let i;
						K((e) => {
							d(n, "aria-selected", e), d(n, "aria-label", t), i = q(n, "", i, { "--c": t });
						}, [() => s.cal.colorOf(I(r).id) === t]), W("click", n, () => {
							s.cal.setColor(I(r).id, t), Q(_, null);
						}), J(e, n);
					}), n(t), J(e, t);
				};
				e(ee, (e) => {
					I(_) === I(r).id && e(j);
				}), n(i), K((e, t, n, i, s) => {
					d(a, "aria-checked", e), d(a, "title", t), c = p(o, 1, "box svelte-1jq00cd", null, c, { off: n }), l = q(o, "", l, { "--c": i }), Y(v, I(r).name), d(w, "aria-label", `Export ${I(r).name ?? ""} as .ics`), d(E, "aria-label", `Colour of ${I(r).name ?? ""}`), k = q(D, "", k, { "--c": s });
				}, [
					() => !s.cal.isHidden(I(r).id, I(r).name),
					() => A(I(r)),
					() => s.cal.isHidden(I(r).id, I(r).name),
					() => s.cal.colorOf(I(r).id),
					() => s.cal.colorOf(I(r).id)
				]), W("click", a, () => s.cal.toggle(I(r).id, I(r).name)), W("click", w, () => void s.cal.exportCalendar(I(r).id, I(r).name)), W("click", E, () => Q(_, I(_) === I(r).id ? null : I(r).id, !0)), J(t, i);
			}, (e) => {
				var t = qe(), n = X(t, !0);
				K(() => Y(n, I(i).error ?? "Reading the server…")), J(e, t);
			}), n(y), K(() => {
				d(o, "title", I(i).error ?? I(i).title), Y(c, I(i).title);
			}), J(t, a);
		};
		e(o, (e) => {
			(I(i).items.length || I(i).title !== "Subscriptions") && e(c);
		}), J(t, a);
	});
	var G = $(he, 4), ge = R(G), _e = R(ge), ve = R(_e);
	let ye, Se;
	var Ce = R(ve), we = (e) => {
		var t = Ve();
		J(e, t);
	}, Te = Z(() => !s.cal.isHidden(ne, "Tasks"));
	e(Ce, (e) => {
		I(Te) && e(we);
	}), n(ve), H(2), n(_e), n(ge);
	var Ee = $(ge, 2), De = (t) => {
		var r = Ye(), i = R(r), a = R(i);
		let o, c;
		var l = R(a), u = (e) => {
			var t = Ve();
			J(e, t);
		}, f = Z(() => !s.cal.isHidden(te, "Daily notes"));
		e(l, (e) => {
			I(f) && e(u);
		}), n(a), H(2), n(i), n(r), K((e, t, n) => {
			d(i, "aria-checked", e), o = p(a, 1, "box svelte-1jq00cd", null, o, { off: t }), c = q(a, "", c, { "--c": n });
		}, [
			() => !s.cal.isHidden(te, "Daily notes"),
			() => s.cal.isHidden(te, "Daily notes"),
			() => s.cal.colorOf(te)
		]), W("click", i, () => s.cal.toggle(te, "Daily notes")), J(t, r);
	};
	e(Ee, (e) => {
		s.cal.canDays && e(De);
	});
	var Oe = $(Ee, 2), ke = (t) => {
		var r = Xe(), i = R(r), a = R(i);
		let o, c;
		var l = R(a), u = (e) => {
			var t = Ve();
			J(e, t);
		}, f = Z(() => !s.cal.isHidden(Ae, "Notes"));
		e(l, (e) => {
			I(f) && e(u);
		}), n(a), H(2), n(i), n(r), K((e, t, n) => {
			d(i, "aria-checked", e), o = p(a, 1, "box svelte-1jq00cd", null, o, { off: t }), c = q(a, "", c, { "--c": n });
		}, [
			() => !s.cal.isHidden(Ae, "Notes"),
			() => s.cal.isHidden(Ae, "Notes"),
			() => s.cal.colorOf(Ae)
		]), W("click", i, () => s.cal.toggle(Ae, "Notes")), J(t, r);
	};
	e(Oe, (e) => {
		I(x) && e(ke);
	}), n(G);
	var je = $(G, 2), Me = (e) => {
		var t = Ze();
		E(t), T(t, !0), W("keydown", t, (e) => {
			e.key === "Enter" ? D("") : e.key === "Escape" && Q(S, null);
		}), xe("blur", t, () => Q(S, null)), r(t, () => I(w), (e) => Q(w, e)), J(e, t);
	}, Ne = (e) => {
		var t = Qe(), r = R(t);
		B(r, {
			name: "plus",
			size: 13
		}), H(), n(t), W("click", t, () => {
			Q(S, "\0new"), Q(w, "");
		}), J(e, t);
	};
	e(je, (e) => {
		I(S) === "\0new" ? e(Me) : e(Ne, -1);
	});
	var tt = $(je, 2), nt = R(tt);
	B(nt, {
		name: "gear",
		size: 13
	}), H(), n(tt), n(M), K((e, t, n, r) => {
		Y(L, e), d(_e, "aria-checked", t), ye = p(ve, 1, "box svelte-1jq00cd", null, ye, { off: n }), Se = q(ve, "", Se, { "--c": r });
	}, [
		() => I(c).toLocaleDateString(void 0, {
			month: "long",
			year: "numeric"
		}),
		() => !s.cal.isHidden(ne, "Tasks"),
		() => s.cal.isHidden(ne, "Tasks"),
		() => s.cal.colorOf(ne)
	]), W("click", N, function(...e) {
		s.oncreate?.apply(this, e);
	}), W("click", oe, () => Q(c, be(I(c), -1), !0)), W("click", se, () => Q(c, be(I(c), 1), !0)), W("click", _e, () => s.cal.toggle(ne, "Tasks")), W("click", tt, () => s.cal.atlas.plugin.openSettings()), J(i, M), o();
}
F(["click", "keydown"]);
// plugins/stable/dav/ui/src/DayNote.svelte
var nt = M("<button><!></button>"), rt = {
	hash: "svelte-lrcyv3",
	code: ".daynote.svelte-lrcyv3 {all:unset;cursor:pointer;display:inline-grid;place-items:center;width:20px;height:20px;border-radius:5px;color:var(--text-faint);opacity:0;transition:opacity .12s;}.daynote.has.svelte-lrcyv3 {color:var(--c);opacity:1;}.dh:hover > .daynote.svelte-lrcyv3, .cell:hover > .daynote.svelte-lrcyv3, .daynote.svelte-lrcyv3:focus-visible {opacity:1;}\n  @media (hover: none) {.daynote.svelte-lrcyv3 {opacity:.55;} } /* a touch screen has no hover to reveal it */.daynote.svelte-lrcyv3:hover {background:var(--bg-hover);color:var(--text);}.daynote.svelte-lrcyv3:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}"
};
function it(t, r) {
	y(r, !0), k(t, rt);
	let i = Z(() => !!r.cal.dayPaths[b(r.d)]);
	var a = ce(), s = j(a), c = (e) => {
		var t = nt();
		let a, o;
		var s = R(t);
		B(s, {
			name: "note",
			size: 13
		}), n(t), K((e) => {
			a = p(t, 1, "daynote svelte-lrcyv3", null, a, { has: I(i) }), d(t, "title", I(i) ? "Open this day's note" : "Make this day's note"), d(t, "aria-label", I(i) ? "Open this day's note" : "Make this day's note"), o = q(t, "", o, { "--c": e });
		}, [() => r.cal.colorOf(te)]), W("click", t, (e) => {
			e.stopPropagation(), r.cal.openDay(r.d);
		}), J(e, t);
	};
	e(s, (e) => {
		r.cal.canDays && e(c);
	}), J(t, a), o();
}
F(["click"]);
// plugins/stable/dav/ui/src/TimeGrid.svelte
var at = M("<div class=\"dh svelte-16enfn0\"><button title=\"Open this day\"><span class=\"wd svelte-16enfn0\"> </span> <span class=\"num svelte-16enfn0\"> </span></button> <!></div>"), ot = M("<div class=\"lanecell svelte-16enfn0\" role=\"button\" tabindex=\"-1\" aria-label=\"New all-day event\"></div>"), st = M("<span class=\"tbox svelte-16enfn0\" aria-hidden=\"true\"></span>"), ct = M("<span class=\"dot svelte-16enfn0\" aria-hidden=\"true\"></span>"), lt = M("<button><!><span class=\"bar-t svelte-16enfn0\"> </span></button>"), ut = M("<div class=\"hl svelte-16enfn0\"> </div>"), dt = M("<span class=\"loc svelte-16enfn0\"> </span>"), ft = M("<div class=\"grip svelte-16enfn0\" role=\"separator\" aria-label=\"Change the end\"></div>"), pt = M("<div role=\"button\" tabindex=\"0\"><span class=\"t svelte-16enfn0\"> </span> <span class=\"when svelte-16enfn0\"> </span> <!> <!></div>"), mt = M("<div class=\"ev slot-ghost svelte-16enfn0\"><span class=\"t svelte-16enfn0\"> </span> <span class=\"when svelte-16enfn0\"> </span></div>"), ht = M("<div class=\"now svelte-16enfn0\" aria-hidden=\"true\"></div>"), gt = M("<div role=\"gridcell\" tabindex=\"-1\"><!> <!> <!></div>"), _t = M("<div class=\"tg svelte-16enfn0\"><div class=\"head svelte-16enfn0\"><div class=\"gutter tz svelte-16enfn0\" title=\"Times in your zone\"></div> <!></div> <div class=\"lane svelte-16enfn0\"><div class=\"gutter label svelte-16enfn0\">all-day</div> <div class=\"lanecols svelte-16enfn0\"><!> <!></div></div> <div class=\"scroll svelte-16enfn0\"><div class=\"body svelte-16enfn0\"><div class=\"gutter hours svelte-16enfn0\"></div> <div class=\"cols svelte-16enfn0\" role=\"grid\" tabindex=\"-1\" aria-label=\"Hours\"></div></div></div></div>"), vt = {
	hash: "svelte-16enfn0",
	code: ".tg.svelte-16enfn0 {display:grid;grid-template-rows:auto auto 1fr;height:100%;min-height:0;--gutter: 56px;}.head.svelte-16enfn0, .lane.svelte-16enfn0 {display:grid;grid-template-columns:var(--gutter) 1fr;border-bottom:1px solid var(--border);}.head.svelte-16enfn0 {grid-template-columns:var(--gutter) repeat(var(--n), 1fr);}.gutter.svelte-16enfn0 {color:var(--text-faint);font-size:0.75em;}.tz.svelte-16enfn0 {align-self:end;padding:0 6px 6px;font-size:0.68em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.dh.svelte-16enfn0 {position:relative;display:grid;min-width:0;}.dh.svelte-16enfn0 .dayhead:where(.svelte-16enfn0) {padding-right:22px;} /* room for the note button beside the day's number */.dh.svelte-16enfn0 .daynote {position:absolute;right:3px;top:50%;transform:translateY(-50%);}.dayhead.svelte-16enfn0 {all:unset;cursor:pointer;display:flex;align-items:baseline;justify-content:center;gap:6px;padding:6px 2px;color:var(--text-muted);border-left:1px solid var(--border);min-width:0;}.dayhead.svelte-16enfn0:hover {background:var(--bg-hover);}.dayhead.svelte-16enfn0:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}.wd.svelte-16enfn0 {font-size:0.78em;text-transform:uppercase;letter-spacing:0.04em;}.num.svelte-16enfn0 {font-size:1.25em;font-weight:600;color:var(--heading);font-variant-numeric:tabular-nums;min-width:1.8em;text-align:center;border-radius:999px;}.dayhead.today.svelte-16enfn0 .wd:where(.svelte-16enfn0) {color:var(--accent-strong);}.dayhead.today.svelte-16enfn0 .num:where(.svelte-16enfn0) {background:var(--accent);color:var(--accent-fg);}.label.svelte-16enfn0 {align-self:center;padding:0 6px;text-align:right;}.lanecols.svelte-16enfn0 {display:grid;grid-template-columns:repeat(var(--n), 1fr);grid-auto-rows:22px;row-gap:2px;padding:3px 0;min-height:26px;max-height:120px;overflow-y:auto;}.lanecell.svelte-16enfn0 {grid-row:1 / span var(--rows);border-left:1px solid var(--border);cursor:cell;}.bar.svelte-16enfn0 {all:unset;box-sizing:border-box;cursor:pointer;z-index:1;margin:0 3px;padding:0 8px;border-radius:var(--radius-sm);background:color-mix(in srgb, var(--c) 26%, var(--bg));color:var(--text);font-size:0.82em;line-height:22px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:6px;border-left:3px solid var(--c);}\n  /* the title in its own box: a flex container's bare text is cut with no ellipsis (\"Reply to Mar\") */.bar-t.svelte-16enfn0 {min-width:0;overflow:hidden;text-overflow:ellipsis;}.bar.clipl.svelte-16enfn0 {border-top-left-radius:0;border-bottom-left-radius:0;margin-left:0;}.bar.clipr.svelte-16enfn0 {border-top-right-radius:0;border-bottom-right-radius:0;margin-right:0;}.dot.svelte-16enfn0 {width:6px;height:6px;border-radius:50%;background:var(--c);flex:none;}\n  /* a task of the Tasks & deadlines layer: its box, not an event's colour block */\n  /* a task of the Tasks & deadlines layer: an event's block in the layer's colour, with a box in front (it is a real\n     item of the day, not a placeholder: same tint and contrast as an event, even though it takes no time) */.bar.task.svelte-16enfn0 {background:color-mix(in srgb, var(--c) 26%, var(--bg));color:var(--text);}.bar.task.svelte-16enfn0:hover {background:color-mix(in srgb, var(--c) 34%, var(--bg));}.tbox.svelte-16enfn0 {width:10px;height:10px;border:1.5px solid var(--c);border-radius:3px;flex:none;box-sizing:border-box;background:var(--bg);}.scroll.svelte-16enfn0 {overflow-y:auto;min-height:0;position:relative;}.body.svelte-16enfn0 {position:relative;display:grid;grid-template-columns:var(--gutter) 1fr;height:calc(24 * var(--hour));}.hours.svelte-16enfn0 {position:relative;}.hl.svelte-16enfn0 {position:absolute;right:8px;transform:translateY(-50%);font-variant-numeric:tabular-nums;white-space:nowrap;}.cols.svelte-16enfn0 {display:grid;grid-template-columns:repeat(var(--n), 1fr);position:relative;touch-action:pan-y;}.col.svelte-16enfn0 {position:relative;border-left:1px solid var(--border);cursor:cell;min-width:0;background-image:repeating-linear-gradient(to bottom, var(--border) 0 1px, transparent 1px var(--hour)), repeating-linear-gradient(to bottom, transparent 0 calc(var(--hour) / 2), color-mix(in srgb, var(--border) 45%, transparent) calc(var(--hour) / 2) calc(var(--hour) / 2 + 1px), transparent calc(var(--hour) / 2 + 1px) var(--hour));}.col.weekend.svelte-16enfn0 {background-color:color-mix(in srgb, var(--bg-alt) 70%, transparent);}.ev.svelte-16enfn0 {position:absolute;box-sizing:border-box;container-type:inline-size;cursor:pointer;border-radius:var(--radius-sm);padding:2px 6px;overflow:hidden;display:flex;flex-direction:column;gap:0;font-size:0.8em;line-height:1.25;background:color-mix(in srgb, var(--c) 24%, var(--bg));border-left:3px solid var(--c);color:var(--text);box-shadow:0 0 0 1px var(--bg);touch-action:none;z-index:calc(1 + var(--depth, 0));}\n  /* drawn over a running event: opaque, with a ring of the page and a shadow so the one under it reads as a separate block */.ev.over.svelte-16enfn0 {box-shadow:0 0 0 1px var(--bg), var(--shadow-sm);}\n  /* a bar is an .ev too (selection, colours) but a grid item in a row: absolute dropped its grid-column (every bar on Monday), a column centred its words */.bar.ev.svelte-16enfn0 {position:relative;flex-direction:row;}.ev.svelte-16enfn0:hover {background:color-mix(in srgb, var(--c) 34%, var(--bg));}.ev.svelte-16enfn0:focus-visible, .ev.sel.svelte-16enfn0, .bar.sel.svelte-16enfn0, .bar.svelte-16enfn0:focus-visible {outline:2px solid var(--c);outline-offset:1px;z-index:40;}.ev.short.svelte-16enfn0 {flex-direction:row;gap:6px;align-items:baseline;}.ev.short.svelte-16enfn0 .t:where(.svelte-16enfn0) {flex:0 1 auto;min-width:2.5em;}.ev.short.svelte-16enfn0 .when:where(.svelte-16enfn0) {flex:0 100 auto;min-width:0;}.ev.ro.svelte-16enfn0 {cursor:default;}\n  /* a timed line of a day's note: the note's, not a calendar's — a dashed edge, and it opens the note on a click */.ev.dayline.svelte-16enfn0 {cursor:pointer;border-left-style:dashed;}.ev.free.svelte-16enfn0 {background:color-mix(in srgb, var(--c) 10%, var(--bg));}.ev.cancel.svelte-16enfn0 .t:where(.svelte-16enfn0), .bar.cancel.svelte-16enfn0 {text-decoration:line-through;opacity:0.7;}.ev.ghosted.svelte-16enfn0 {opacity:0.35;}.t.svelte-16enfn0 {font-weight:600;overflow:hidden;text-overflow:ellipsis;min-width:0;overflow-wrap:anywhere;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;flex:none;}.ev.short.svelte-16enfn0 .t:where(.svelte-16enfn0) {display:block;white-space:nowrap;}.when.svelte-16enfn0, .loc.svelte-16enfn0 {color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums;}.grip.svelte-16enfn0 {position:absolute;left:0;right:0;bottom:0;height:7px;cursor:ns-resize;}.slot-ghost.svelte-16enfn0 {z-index:41;pointer-events:none;box-shadow:var(--shadow-md, 0 4px 16px rgba(0,0,0,.25));background:color-mix(in srgb, var(--c) 40%, var(--bg));}.now.svelte-16enfn0 {position:absolute;left:-1px;right:0;height:2px;background:var(--red);z-index:42;pointer-events:none;}.now.svelte-16enfn0::before {content:\"\";position:absolute;left:-5px;top:-4px;width:10px;height:10px;border-radius:50%;background:var(--red);}\n  /* narrow: the title alone (two lines when tall enough) rather than both cut — the rest is in the tooltip */\n  @container (max-width: 72px) {.when.svelte-16enfn0, .loc.svelte-16enfn0 {display:none;}\n  }\n  @media (prefers-reduced-motion: no-preference) {.ev.svelte-16enfn0 {transition:opacity 120ms var(--ease);} }"
};
function yt(t, r) {
	y(r, !0), k(t, vt);
	let i = f(r, "cal", 7), s = C(void 0), c = C(void 0), u = Z(() => r.days.map((e) => ye(i().daySlots.length ? [...i().events, ...i().daySlots] : i().events, e))), m = Z(() => pe(i().shownEvents(), r.days)), g = Z(() => Math.max(1, ...I(m).map((e) => e.row + 1))), _ = Array.from({ length: 24 }, (e, t) => t), v = (e) => e === 0 ? "" : i().h12 ? new Date(2e3, 0, 1, e).toLocaleTimeString(void 0, {
		hour: "numeric",
		hour12: !0
	}) : String(e).padStart(2, "0"), b = Z(() => i().now.getHours() * 60 + i().now.getMinutes()), x = (e) => r.selected !== null && r.selected.uid === e.uid && r.selected.rid === e.rid && r.selected.calendar === e.calendar, S = (e) => e.color ?? i().colorOf(e.calendar), w = (e, t) => `calc(${e * 100}% + ${t}px)`, T = (e) => [
		e.summary || "(no title)",
		`${V(z(e), i().h12)} – ${V(de(e), i().h12)}`,
		e.location,
		e.calendar_name
	].filter(Boolean).join("\n");
	l(() => {
		let e = Number(i().settings.day_start ?? 8), t = r.days.some((e) => a(e, i().now)) ? Math.max(0, I(b) / 60 - 2) : e;
		I(s) && (I(s).scrollTop = Math.max(0, t * 48 - 8));
	});
	let E = C(null), D = (e) => Math.round(e / 15) * 15;
	function A(e) {
		let t = I(c).getBoundingClientRect();
		return {
			day: Math.min(r.days.length - 1, Math.max(0, Math.floor((e.clientX - t.left) / t.width * r.days.length))),
			min: Math.min(1440, Math.max(0, (e.clientY - t.top) / 48 * 60))
		};
	}
	function j(e, t, n, r = 0, i = 0) {
		if (e.button !== 0) return;
		e.stopPropagation();
		let a = A(e);
		if (t === "create") {
			let n = Math.floor(a.min / 15) * 15;
			Q(E, {
				kind: t,
				day: a.day,
				from: n,
				to: n + 60,
				grab: n,
				x0: e.clientX,
				y0: e.clientY,
				moved: !1,
				len: 60
			}, !0);
		} else Q(E, {
			kind: t,
			e: n,
			day: a.day,
			from: r,
			to: i,
			grab: a.min - r,
			x0: e.clientX,
			y0: e.clientY,
			moved: !1,
			len: i - r
		}, !0);
		e.currentTarget.setPointerCapture?.(e.pointerId), document.body.style.userSelect = "none";
	}
	function te(e) {
		if (!I(E) || !I(E).moved && Math.hypot(e.clientX - I(E).x0, e.clientY - I(E).y0) < 4) return;
		let t = A(e), n = I(E);
		if (n.moved = !0, n.kind === "create") {
			let e = D(t.min);
			[n.from, n.to] = e >= n.grab ? [n.grab, Math.max(n.grab + 15, e)] : [e, n.grab + 15];
		} else if (n.kind === "move") {
			let e = D(t.min - n.grab);
			n.day = t.day, n.from = Math.max(0, Math.min(1425, e)), n.to = n.from + n.len;
		} else n.to = Math.max(n.from + 15, D(t.min));
		Q(E, { ...n }, !0);
	}
	async function M(e) {
		if (I(N)) return;
		let t = I(E);
		if (Q(E, null), document.body.style.userSelect = "", !t) return;
		let n = (e, t) => new Date(r.days[e].getFullYear(), r.days[e].getMonth(), r.days[e].getDate(), 0, t);
		if (t.kind === "create") {
			if (i().placing) {
				i().timeBlock(n(t.day, t.from), n(t.day, t.to));
				return;
			}
			let e = I(c).getBoundingClientRect(), a = e.width / r.days.length;
			r.oncreate(n(t.day, t.from), n(t.day, t.to), !1, new DOMRect(e.left + t.day * a, e.top + t.from / 60 * 48, a, (t.to - t.from) / 60 * 48));
			return;
		}
		let a = (e.target.closest(".ev") ?? e.target).getBoundingClientRect(), o = t.e;
		if (!t.moved) {
			r.onselect(o, a);
			return;
		}
		if (!o.writable) {
			i().toast(`${o.calendar_name || "This calendar"} is read-only`, "error");
			return;
		}
		let s = n(t.day, t.from), l = n(t.day, t.to), u = await i().askScope(o, t.kind === "move" ? "Move" : "Change");
		if (!u) return;
		let d = (e) => String(e).padStart(2, "0"), f = (e) => `${e.getFullYear()}-${d(e.getMonth() + 1)}-${d(e.getDate())}T${d(e.getHours())}:${d(e.getMinutes())}`;
		await i().change(o, {
			start: f(s),
			end: f(l),
			from_start: o.start
		}, u, t.kind === "move" ? "Moved" : "Resized");
	}
	let N = C(null), P = !1, ne = (e) => !!e.task && e.task.done !== !0 && e.task.props.from !== "note" && e.task.line !== null;
	function F(e, t) {
		e.button === 0 && ne(t) && (Q(N, {
			t: t.task,
			x0: e.clientX,
			y0: e.clientY,
			moved: !1
		}, !0), window.addEventListener("pointermove", ie), window.addEventListener("pointerup", ae, { once: !0 }));
	}
	let re = (e) => {
		let t = I(c)?.getBoundingClientRect(), n = I(s)?.getBoundingClientRect();
		return !!t && !!n && e.clientX >= t.left && e.clientX <= t.right && e.clientY >= n.top && e.clientY <= n.bottom;
	};
	function ie(e) {
		let t = I(N);
		if (!t || !t.moved && Math.hypot(e.clientX - t.x0, e.clientY - t.y0) < 4) return;
		if (t.moved = !0, document.body.style.userSelect = "none", !re(e)) {
			Q(E, null);
			return;
		}
		let n = A(e), r = Math.min(1380, D(n.min));
		Q(E, {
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
	function ae(e) {
		window.removeEventListener("pointermove", ie);
		let t = I(N), n = I(E);
		if (Q(N, null), !t?.moved || (P = !0, setTimeout(() => P = !1, 0), Q(E, null), document.body.style.userSelect = "", !n || !re(e))) return;
		let a = (e) => new Date(r.days[n.day].getFullYear(), r.days[n.day].getMonth(), r.days[n.day].getDate(), 0, e);
		i().placing = t.t, i().timeBlock(a(n.from), a(n.to));
	}
	function L(e) {
		I(E) && e.key === "Escape" && (Q(E, null), document.body.style.userSelect = "", e.stopPropagation());
	}
	function oe(e, t) {
		if (e.target.closest(".bar") || i().placing) return;
		let n = r.days[t];
		r.oncreate(ue(n), U(ue(n), 1), !0, e.currentTarget.getBoundingClientRect());
	}
	var B = _t();
	xe("keydown", se, L);
	let ce;
	var le = R(B), H = R(le);
	H.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone.split("/").pop()?.replace("_", " ");
	var fe = $(H, 2);
	O(fe, 17, () => r.days, ee, (e, t) => {
		var r = at(), o = R(r);
		let s;
		var c = R(o), l = X(c, !0), u = $(c, 2), d = X(u, !0);
		n(o), it($(o, 2), {
			get cal() {
				return i();
			},
			get d() {
				return I(t);
			}
		}), n(r), K((e, t, n) => {
			s = p(o, 1, "dayhead svelte-16enfn0", null, s, { today: e }), Y(l, t), Y(d, n);
		}, [
			() => a(I(t), i().now),
			() => I(t).toLocaleDateString(void 0, { weekday: "short" }),
			() => I(t).getDate()
		]), W("click", o, () => i().go(I(t), "day")), J(e, r);
	}), n(le);
	var me = $(le, 2);
	let he;
	var G = $(R(me), 2), ge = R(G);
	O(ge, 17, () => r.days, ee, (e, t, n) => {
		var r = ot();
		q(r, "", {}, { "grid-column": n + 1 }), W("click", r, (e) => oe(e, n)), W("keydown", r, () => {}), J(e, r);
	});
	var _e = $(ge, 2);
	O(_e, 17, () => I(m), (e) => e.e.calendar + e.e.uid + (e.e.rid ?? "") + e.from, (t, i) => {
		var a = lt();
		let o, s;
		var c = R(a), l = (e) => {
			var t = st();
			J(e, t);
		}, u = (e) => {
			var t = ct();
			J(e, t);
		}, f = Z(() => Ce(I(i).e));
		e(c, (e) => {
			I(i).e.task ? e(l) : I(f) && e(u, 1);
		});
		var m = $(c), h = X(m, !0);
		n(a), K((e, t, n) => {
			o = p(a, 1, "bar ev svelte-16enfn0", null, o, {
				task: !!I(i).e.task,
				sel: e,
				clipl: I(i).clippedStart,
				clipr: I(i).clippedEnd,
				cancel: I(i).e.status === "CANCELLED"
			}), d(a, "title", t), s = q(a, "", s, {
				"--c": n,
				"grid-column": `${I(i).from + 1} / ${I(i).to + 2}`,
				"grid-row": I(i).row + 1
			}), Y(h, I(i).e.summary || "(no title)");
		}, [
			() => x(I(i).e),
			() => ne(I(i).e) ? `${I(i).e.summary} — drag it onto the hours to time-block it` : I(i).e.summary,
			() => S(I(i).e)
		]), W("pointerdown", a, (e) => F(e, I(i).e)), W("contextmenu", a, (e) => r.onmenu(I(i).e, e)), W("click", a, (e) => {
			P ? P = !1 : r.onselect(I(i).e, e.currentTarget.getBoundingClientRect());
		}), J(t, a);
	}), n(G), n(me);
	var ve = $(me, 2), be = R(ve), Se = R(be);
	O(Se, 20, () => _, (e) => e, (e, t) => {
		var n = ut();
		let r;
		var i = X(n, !0);
		K((e) => {
			r = q(n, "", r, { top: `${t * 48}px` }), Y(i, e);
		}, [() => v(t)]), J(e, n);
	}), n(Se);
	var we = $(Se, 2);
	O(we, 21, () => r.days, ee, (t, o, s) => {
		var c = gt();
		let l;
		var f = R(c);
		O(f, 17, () => I(u)[s], (e) => e.e.calendar + e.e.uid + (e.e.rid ?? ""), (t, a) => {
			let o = Z(() => I(a).bottom - I(a).top < 40);
			var s = pt();
			let c, l;
			var u = R(s), f = X(u, !0), m = $(u, 2), h = X(m), g = $(m, 2), _ = (e) => {
				var t = dt(), n = X(t, !0);
				K(() => Y(n, I(a).e.location)), J(e, t);
			};
			e(g, (e) => {
				!I(o) && I(a).e.location && e(_);
			});
			var v = $(g, 2), y = (e) => {
				var t = ft();
				W("pointerdown", t, (e) => j(e, "resize", I(a).e, I(a).top, I(a).bottom)), J(e, t);
			};
			e(v, (e) => {
				I(a).e.writable && !I(a).endsAfter && e(y);
			}), n(s), K((e, t, n, r, i, u, m, g, _) => {
				c = p(s, 1, "ev svelte-16enfn0", null, c, {
					sel: e,
					short: I(o),
					over: I(a).depth > 0,
					ro: !I(a).e.writable,
					cancel: I(a).e.status === "CANCELLED",
					free: I(a).e.free,
					dayline: !!I(a).e.day,
					ghosted: I(E)?.e === I(a).e && I(E).moved
				}), d(s, "title", t), d(s, "aria-label", `${I(a).e.summary ?? ""}, ${n ?? ""}`), l = q(s, "", l, {
					"--c": r,
					top: `${I(a).top / 60 * 48}px`,
					height: i,
					left: u,
					width: m,
					"--depth": I(a).depth
				}), Y(f, I(a).e.summary || "(no title)"), Y(h, `${g ?? ""}${_ ?? ""}`);
			}, [
				() => x(I(a).e),
				() => T(I(a).e),
				() => V(z(I(a).e), i().h12),
				() => S(I(a).e),
				() => `${Math.max(14, (I(a).bottom - I(a).top) / 60 * 48 - 2)}px`,
				() => w(I(a).box.x, I(a).box.xpx + 1),
				() => w(I(a).box.w, I(a).box.wpx - 3),
				() => V(z(I(a).e), i().h12),
				() => I(o) ? "" : ` – ${V(de(I(a).e), i().h12)}`
			]), W("contextmenu", s, (e) => r.onmenu(I(a).e, e)), W("pointerdown", s, (e) => I(a).startsBefore || I(a).endsAfter ? e.stopPropagation() : j(e, "move", I(a).e, I(a).top, I(a).bottom)), W("click", s, (e) => {
				(I(a).startsBefore || I(a).endsAfter) && r.onselect(I(a).e, e.currentTarget.getBoundingClientRect());
			}), W("keydown", s, (e) => {
				e.key === "Enter" && r.onselect(I(a).e, e.currentTarget.getBoundingClientRect());
			}), J(t, s);
		});
		var m = $(f, 2), h = (e) => {
			var t = mt();
			let r;
			var a = R(t), o = X(a, !0), s = $(a, 2), c = X(s);
			n(t), K((e, n, a) => {
				r = q(t, "", r, {
					"--c": e,
					top: `${I(E).from / 60 * 48}px`,
					height: `${(I(E).to - I(E).from) / 60 * 48 - 2}px`,
					left: "1px",
					width: "calc(100% - 3px)"
				}), Y(o, I(E).e?.summary ?? I(N)?.t.title ?? i().placing?.title ?? "New event"), Y(c, `${n ?? ""} – ${a ?? ""}`);
			}, [
				() => I(E).e ? S(I(E).e) : "var(--accent)",
				() => V(new Date(2e3, 0, 1, 0, I(E).from), i().h12),
				() => V(new Date(2e3, 0, 1, 0, I(E).to), i().h12)
			]), J(e, t);
		};
		e(m, (e) => {
			I(E) && I(E).moved && I(E).day === s && e(h);
		});
		var g = $(m, 2), _ = (e) => {
			var t = ht();
			let n;
			K(() => n = q(t, "", n, { top: `${I(b) / 60 * 48}px` })), J(e, t);
		}, v = Z(() => a(I(o), i().now));
		e(g, (e) => {
			I(v) && e(_);
		}), n(c), K((e, t) => l = p(c, 1, "col svelte-16enfn0", null, l, {
			today: e,
			weekend: t
		}), [() => a(I(o), i().now), () => I(o).getDay() === 0 || I(o).getDay() === 6]), W("pointerdown", c, (e) => j(e, "create")), J(t, c);
	}), n(we), h(we, (e) => Q(c, e), () => I(c)), n(be), n(ve), h(ve, (e) => Q(s, e), () => I(s)), n(B), K(() => {
		ce = q(B, "", ce, {
			"--n": r.days.length,
			"--hour": "48px"
		}), he = q(me, "", he, { "--rows": I(g) });
	}), W("pointermove", we, te), W("pointerup", we, M), xe("pointercancel", we, () => Q(E, null)), J(t, B), o();
}
F([
	"click",
	"keydown",
	"pointerdown",
	"contextmenu",
	"pointermove",
	"pointerup"
]);
// plugins/stable/dav/ui/src/MonthView.svelte
var bt = M("<div class=\"wd svelte-13jyj5s\"> </div>"), xt = M("<div role=\"button\" tabindex=\"-1\"><button class=\"num svelte-13jyj5s\" title=\"Open this day\"> </button> <!></div>"), St = M("<span class=\"tbox svelte-13jyj5s\" aria-hidden=\"true\"></span>"), Ct = M("<button><!> </button>"), wt = M("<button><span class=\"dot svelte-13jyj5s\" aria-hidden=\"true\"></span><span class=\"tm svelte-13jyj5s\"> </span><span class=\"tt svelte-13jyj5s\"> </span></button>"), Tt = M("<button class=\"more svelte-13jyj5s\"> </button>"), Et = M("<!> <!>", 1), Dt = M("<div class=\"week svelte-13jyj5s\"><!> <!> <!></div>"), Ot = M("<div class=\"month svelte-13jyj5s\"><div class=\"wds svelte-13jyj5s\"></div> <div class=\"weeks svelte-13jyj5s\"></div></div>"), kt = {
	hash: "svelte-13jyj5s",
	code: ".month.svelte-13jyj5s {display:grid;grid-template-rows:auto 1fr;height:100%;min-height:0;}.wds.svelte-13jyj5s {display:grid;grid-template-columns:repeat(7, 1fr);border-bottom:1px solid var(--border);}.wd.svelte-13jyj5s {padding:6px 8px;font-size:0.75em;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-faint);}.weeks.svelte-13jyj5s {display:grid;grid-template-rows:repeat(var(--rows), minmax(96px, 1fr));min-height:0;overflow-y:auto;}.week.svelte-13jyj5s {display:grid;grid-template-columns:repeat(7, minmax(0, 1fr));grid-template-rows:26px repeat(4, 21px) 1fr;row-gap:1px;border-bottom:1px solid var(--border);position:relative;min-height:0;}.cell.svelte-13jyj5s .daynote {float:right;}.cell.svelte-13jyj5s {grid-row:1 / -1;border-left:1px solid var(--border);padding:2px 4px;cursor:cell;min-width:0;}.cell.svelte-13jyj5s:first-child {border-left:0;}.cell.weekend.svelte-13jyj5s {background:color-mix(in srgb, var(--bg-alt) 70%, transparent);}.cell.other.svelte-13jyj5s {background:color-mix(in srgb, var(--bg-alt) 90%, transparent);}.cell.other.svelte-13jyj5s .num:where(.svelte-13jyj5s) {color:var(--text-faint);}.num.svelte-13jyj5s {all:unset;cursor:pointer;font-size:0.82em;font-weight:600;color:var(--text-muted);padding:1px 6px;border-radius:999px;font-variant-numeric:tabular-nums;}.num.svelte-13jyj5s:hover {background:var(--bg-hover);color:var(--text);}.today.svelte-13jyj5s .num:where(.svelte-13jyj5s) {background:var(--accent);color:var(--accent-fg);}.num.svelte-13jyj5s:focus-visible, .bar.svelte-13jyj5s:focus-visible, .line.svelte-13jyj5s:focus-visible, .more.svelte-13jyj5s:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}.bar.svelte-13jyj5s, .line.svelte-13jyj5s, .more.svelte-13jyj5s {all:unset;box-sizing:border-box;cursor:pointer;z-index:1;min-width:0;font-size:0.8em;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.bar.svelte-13jyj5s {margin:0 3px;padding:0 7px;border-radius:var(--radius-sm);background:color-mix(in srgb, var(--c) 26%, var(--bg));border-left:3px solid var(--c);color:var(--text);}.bar.clipl.svelte-13jyj5s {margin-left:0;border-top-left-radius:0;border-bottom-left-radius:0;}.bar.clipr.svelte-13jyj5s {margin-right:0;border-top-right-radius:0;border-bottom-right-radius:0;}.line.svelte-13jyj5s {display:flex;align-items:center;gap:5px;margin:0 3px;padding:0 4px;border-radius:var(--radius-sm);color:var(--text);}.line.svelte-13jyj5s:hover, .bar.svelte-13jyj5s:hover {background:color-mix(in srgb, var(--c) 18%, var(--bg-hover));}.sel.svelte-13jyj5s {outline:2px solid var(--c);outline-offset:-1px;}.cancel.svelte-13jyj5s .tt:where(.svelte-13jyj5s) {text-decoration:line-through;opacity:0.7;}.dot.svelte-13jyj5s {width:7px;height:7px;border-radius:50%;background:var(--c);flex:none;}.tm.svelte-13jyj5s {color:var(--text-muted);font-variant-numeric:tabular-nums;flex:none;}.tt.svelte-13jyj5s {overflow:hidden;text-overflow:ellipsis;min-width:0;}.more.svelte-13jyj5s {margin:0 3px;padding:0 6px;color:var(--text-muted);font-weight:600;border-radius:var(--radius-sm);}.more.svelte-13jyj5s:hover {background:var(--bg-hover);color:var(--text);}\n  @container (max-width: 760px) {.tm.svelte-13jyj5s {display:none;} }\n  /* a task of the Tasks & deadlines layer: an event's bar with a box in front */.bar.task.svelte-13jyj5s {display:flex;align-items:center;gap:5px;}.tbox.svelte-13jyj5s {width:10px;height:10px;border:1.5px solid var(--c);border-radius:3px;flex:none;box-sizing:border-box;background:var(--bg);}"
};
function At(t, r) {
	y(r, !0), k(t, kt);
	let i = Z(() => Array.from({ length: Math.ceil(r.days.length / 7) }, (e, t) => r.days.slice(t * 7, t * 7 + 7))), s = Z(() => r.cal.cursor.getMonth()), c = (e) => e.color ?? r.cal.colorOf(e.calendar), l = (e) => r.selected !== null && r.selected.uid === e.uid && r.selected.rid === e.rid && r.selected.calendar === e.calendar, u = (e) => e.calendar + e.uid + (e.rid ?? "");
	function f(e) {
		let t = pe(r.cal.shownEvents(), e), n = Math.min(4, Math.max(0, ...t.map((e) => e.row + 1))), i = t.filter((e) => e.row < 4 - !!t.some((e) => e.row >= 4));
		return {
			bars: i,
			used: n,
			cells: e.map((e, a) => {
				let o = ge(r.cal.shownEvents(), e).filter((e) => !Te(e)).sort((e, t) => z(e).getTime() - z(t).getTime()), s = t.filter((e) => e.from <= a && e.to >= a), c = s.filter((e) => !i.includes(e)).length, l = Math.max(0, 4 - n - 1), u = o.length + c <= l + 1 ? o.slice(0, l + 1) : o.slice(0, l);
				return {
					timed: u,
					more: o.length - u.length + c,
					total: o.length + s.length
				};
			})
		};
	}
	function m(e, t) {
		e.target.closest("button") || r.oncreate(ue(t), U(ue(t), 1), !0, e.currentTarget.getBoundingClientRect());
	}
	var h = Ot();
	let g;
	var _ = R(h);
	O(_, 21, () => I(i)[0] ?? [], (e) => e.getDay(), (e, t) => {
		var n = bt(), r = X(n, !0);
		K((e) => Y(r, e), [() => I(t).toLocaleDateString(void 0, { weekday: "short" })]), J(e, n);
	}), n(_);
	var v = $(_, 2);
	O(v, 21, () => I(i), ee, (t, i) => {
		let o = Z(() => f(I(i)));
		var h = Dt(), g = R(h);
		O(g, 17, () => I(i), ee, (e, t, i) => {
			var o = xt();
			let c;
			q(o, "", {}, { "grid-column": i + 1 });
			var l = R(o), u = X(l, !0);
			it($(l, 2), {
				get cal() {
					return r.cal;
				},
				get d() {
					return I(t);
				}
			}), n(o), K((e, t, n, r, i) => {
				c = p(o, 1, "cell svelte-13jyj5s", null, c, {
					other: e,
					today: t,
					weekend: n
				}), d(o, "aria-label", `New event on ${r ?? ""}`), Y(u, i);
			}, [
				() => I(t).getMonth() !== I(s),
				() => a(I(t), r.cal.now),
				() => I(t).getDay() === 0 || I(t).getDay() === 6,
				() => I(t).toLocaleDateString(),
				() => I(t).getDate() === 1 ? I(t).toLocaleDateString(void 0, {
					day: "numeric",
					month: "short"
				}) : I(t).getDate()
			]), W("click", o, (e) => m(e, I(t))), W("keydown", o, () => {}), W("click", l, () => r.cal.go(I(t), "day")), J(e, o);
		});
		var _ = $(g, 2);
		O(_, 17, () => I(o).bars, (e) => u(e.e) + e.from, (t, i) => {
			var a = Ct();
			let o, s;
			var u = R(a), f = (e) => {
				var t = St();
				J(e, t);
			};
			e(u, (e) => {
				I(i).e.task && e(f);
			});
			var m = $(u, 1, !0);
			n(a), K((e, t) => {
				o = p(a, 1, "bar svelte-13jyj5s", null, o, {
					task: !!I(i).e.task,
					sel: e,
					clipl: I(i).clippedStart,
					clipr: I(i).clippedEnd
				}), d(a, "title", I(i).e.summary), s = q(a, "", s, {
					"--c": t,
					"grid-column": `${I(i).from + 1} / ${I(i).to + 2}`,
					"grid-row": I(i).row + 2
				}), Y(m, I(i).e.summary || "(no title)");
			}, [() => l(I(i).e), () => c(I(i).e)]), W("click", a, (e) => r.onselect(I(i).e, e.currentTarget.getBoundingClientRect())), W("contextmenu", a, (e) => r.onmenu(I(i).e, e)), J(t, a);
		});
		var v = $(_, 2);
		O(v, 17, () => I(o).cells, ee, (t, a, s) => {
			var f = Et(), m = j(f);
			O(m, 19, () => I(a).timed, (e) => u(e), (e, t, i) => {
				var a = wt();
				let u, f;
				var m = $(R(a)), h = X(m, !0), g = $(m), _ = X(g, !0);
				n(a), K((e, n, r, c) => {
					u = p(a, 1, "line svelte-13jyj5s", null, u, {
						sel: e,
						cancel: I(t).status === "CANCELLED"
					}), d(a, "title", `${n ?? ""} ${I(t).summary ?? ""}`), f = q(a, "", f, {
						"--c": r,
						"grid-column": s + 1,
						"grid-row": I(o).used + 2 + I(i)
					}), Y(h, c), Y(_, I(t).summary || "(no title)");
				}, [
					() => l(I(t)),
					() => V(z(I(t)), r.cal.h12),
					() => c(I(t)),
					() => V(z(I(t)), r.cal.h12)
				]), W("click", a, (e) => r.onselect(I(t), e.currentTarget.getBoundingClientRect())), W("contextmenu", a, (e) => r.onmenu(I(t), e)), J(e, a);
			});
			var h = $(m, 2), g = (e) => {
				var t = Tt();
				let n;
				var c = X(t);
				K(() => {
					n = q(t, "", n, {
						"grid-column": s + 1,
						"grid-row": I(o).used + 2 + I(a).timed.length
					}), Y(c, `+${I(a).more ?? ""} more`);
				}), W("click", t, () => r.cal.go(I(i)[s], "day")), J(e, t);
			};
			e(h, (e) => {
				I(a).more > 0 && e(g);
			}), J(t, f);
		}), n(h), J(t, h);
	}), n(v), n(h), K(() => g = q(h, "", g, { "--rows": I(i).length })), J(t, h), o();
}
F([
	"click",
	"keydown",
	"contextmenu"
]);
// plugins/stable/dav/ui/src/AgendaView.svelte
var jt = M("<button> </button>"), Mt = M("<div class=\"spans svelte-zo3qq8\" role=\"group\" aria-label=\"How many days\"></div>"), Nt = M("<div class=\"empty svelte-zo3qq8\"> </div>"), Pt = M("<li class=\"free svelte-zo3qq8\">Nothing planned</li>"), Ft = M("<button class=\"tick svelte-zo3qq8\" title=\"Mark as done\"></button>"), It = M("<span class=\"loc svelte-zo3qq8\"> </span>"), Lt = M("<span class=\"ic svelte-zo3qq8\" title=\"Repeats\"><!></span>"), Rt = M("<span class=\"ic svelte-zo3qq8\" title=\"From a note\"><!></span>"), zt = M("<li><!> <button><span class=\"dot svelte-zo3qq8\" aria-hidden=\"true\"></span> <span class=\"time svelte-zo3qq8\"> </span> <span class=\"what svelte-zo3qq8\"> <!></span> <!> <!> <span class=\"cal svelte-zo3qq8\"> </span></button></li>"), Bt = M("<section><button class=\"date svelte-zo3qq8\" title=\"Open this day\"><span class=\"n svelte-zo3qq8\"> </span> <span class=\"w svelte-zo3qq8\"> <br/> </span></button> <ul class=\"svelte-zo3qq8\"><!> <!></ul></section>"), Vt = M("<div class=\"agenda svelte-zo3qq8\"><!> <!> <!></div>"), Ht = {
	hash: "svelte-zo3qq8",
	code: ".agenda.svelte-zo3qq8 {height:100%;overflow-y:auto;padding:6px 0 40px;}.spans.svelte-zo3qq8 {display:flex;gap:6px;padding:4px 14px 8px;flex-wrap:wrap;}.spans.svelte-zo3qq8 button:where(.svelte-zo3qq8) {all:unset;cursor:pointer;padding:3px 12px;border-radius:999px;border:1px solid var(--border);color:var(--text-muted);font-size:0.85em;}.spans.svelte-zo3qq8 button:where(.svelte-zo3qq8):hover {background:var(--bg-hover);}.spans.svelte-zo3qq8 button.on:where(.svelte-zo3qq8) {background:var(--accent-soft, color-mix(in srgb, var(--accent) 16%, var(--bg)));border-color:transparent;color:var(--text);font-weight:600;}.spans.svelte-zo3qq8 button:where(.svelte-zo3qq8):focus-visible, .tick.svelte-zo3qq8:focus-visible {outline:2px solid var(--accent);outline-offset:1px;}.free.svelte-zo3qq8 {padding:6px 8px;color:var(--text-faint);font-size:0.9em;}li.task.svelte-zo3qq8 {display:flex;align-items:center;gap:2px;}.tick.svelte-zo3qq8 {all:unset;box-sizing:border-box;cursor:pointer;flex:none;width:16px;height:16px;margin-left:6px;border:1.5px solid var(--text-muted);border-radius:4px;}.tick.svelte-zo3qq8:hover {border-color:var(--accent);background:color-mix(in srgb, var(--accent) 14%, transparent);}.empty.svelte-zo3qq8 {padding:40px;text-align:center;color:var(--text-faint);}.day.svelte-zo3qq8 {display:grid;grid-template-columns:92px 1fr;gap:8px;padding:6px 14px;border-bottom:1px solid var(--border);}.date.svelte-zo3qq8 {all:unset;cursor:pointer;display:flex;gap:8px;align-items:flex-start;padding:4px 0;color:var(--text-muted);}.n.svelte-zo3qq8 {font-size:1.5em;font-weight:650;color:var(--heading);min-width:1.6em;text-align:right;font-variant-numeric:tabular-nums;line-height:1.1;}.w.svelte-zo3qq8 {font-size:0.75em;text-transform:uppercase;letter-spacing:0.04em;line-height:1.35;}.today.svelte-zo3qq8 .n:where(.svelte-zo3qq8) {color:var(--accent-strong);}.date.svelte-zo3qq8:focus-visible, .row.svelte-zo3qq8:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}ul.svelte-zo3qq8 {list-style:none;margin:0;padding:0;display:grid;gap:1px;min-width:0;}.row.svelte-zo3qq8 {all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;width:100%;padding:6px 8px;border-radius:var(--radius-sm);min-width:0;}.row.svelte-zo3qq8:hover {background:var(--bg-hover);}.row.sel.svelte-zo3qq8 {background:color-mix(in srgb, var(--c) 16%, var(--bg));}.dot.svelte-zo3qq8 {width:9px;height:9px;border-radius:50%;background:var(--c);flex:none;}.time.svelte-zo3qq8 {flex:none;width:11.5em;white-space:nowrap;color:var(--text-muted);font-variant-numeric:tabular-nums;font-size:0.9em;}.what.svelte-zo3qq8 {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text);}.loc.svelte-zo3qq8 {color:var(--text-muted);}.cancel.svelte-zo3qq8 .what:where(.svelte-zo3qq8) {text-decoration:line-through;opacity:0.7;}.ic.svelte-zo3qq8 {color:var(--text-faint);flex:none;}.cal.svelte-zo3qq8 {flex:none;color:var(--text-faint);font-size:0.8em;max-width:12em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}\n  @container (max-width: 560px) {.day.svelte-zo3qq8 {grid-template-columns:1fr;gap:0;padding:6px 10px;}.date.svelte-zo3qq8 {padding-bottom:0;}.time.svelte-zo3qq8 {width:auto;min-width:5.5em;}.cal.svelte-zo3qq8 {display:none;}\n  }"
};
function Ut(t, r) {
	y(r, !0), k(t, Ht);
	let i = f(r, "search", 3, !1), s = Z(() => {
		if (i()) {
			let e = /* @__PURE__ */ new Map();
			for (let t of r.events) {
				let n = ue(z(t)).getTime();
				e.set(n, [...e.get(n) ?? [], t]);
			}
			return [...e.entries()].map(([e, t]) => ({
				day: new Date(e),
				evs: t
			}));
		}
		let e = [], t = r.cal.span !== "60days";
		for (let n = r.from; n <= r.to; n = U(n, 1)) {
			let i = ge(r.events, n).sort((e, t) => Number(!e.all_day) - Number(!t.all_day) || z(e).getTime() - z(t).getTime());
			(i.length || t) && e.push({
				day: n,
				evs: i
			});
		}
		return e;
	}), c = (e) => e.color ?? r.cal.colorOf(e.calendar), l = (e) => r.selected !== null && r.selected.uid === e.uid && r.selected.rid === e.rid && r.selected.calendar === e.calendar;
	function u(e, t) {
		if (e.all_day) return "All day";
		let n = z(e), i = de(e);
		return `${a(n, t) ? V(n, r.cal.h12) : "…"} – ${a(i, t) || i.getTime() - ue(t).getTime() <= 864e5 && i.getHours() === 0 && i.getMinutes() === 0 ? V(i, r.cal.h12) : "…"}`;
	}
	var m = Vt(), h = R(m), g = (e) => {
		var t = Mt();
		O(t, 21, () => _e, ([e, t]) => e, (e, t) => {
			var n = Z(() => le(I(t), 2));
			let i = () => I(n)[0], a = () => I(n)[1];
			var o = jt();
			let s;
			var c = X(o, !0);
			K(() => {
				d(o, "aria-pressed", r.cal.span === i()), s = p(o, 1, "svelte-zo3qq8", null, s, { on: r.cal.span === i() }), Y(c, a());
			}), W("click", o, () => r.cal.setSpan(i())), J(e, o);
		}), n(t), J(e, t);
	};
	e(h, (e) => {
		i() || e(g);
	});
	var _ = $(h, 2), v = (e) => {
		var t = Nt(), n = X(t, !0);
		K(() => Y(n, i() ? "No event matches." : "Nothing in the coming days.")), J(e, t);
	};
	e(_, (e) => {
		I(s).length || e(v);
	});
	var b = $(_, 2);
	O(b, 17, () => I(s), (e) => e.day.getTime(), (t, i) => {
		var o = Bt();
		let s;
		var f = R(o), m = R(f), h = X(m, !0), g = $(m, 2), _ = R(g, !0), v = $(_, 2, !0);
		n(g), n(f);
		var y = $(f, 2), b = R(y), x = (e) => {
			var t = Pt();
			J(e, t);
		};
		e(b, (e) => {
			I(i).evs.length || e(x);
		});
		var S = $(b, 2);
		O(S, 17, () => I(i).evs, (e) => e.calendar + e.uid + (e.rid ?? ""), (t, a) => {
			var o = zt();
			let s;
			var f = R(o), m = (e) => {
				let t = Z(() => I(a).task);
				var n = Ft();
				K(() => d(n, "aria-label", `Mark “${I(a).summary ?? ""}” as done`)), W("click", n, () => r.cal.tick(I(t))), J(e, n);
			};
			e(f, (e) => {
				I(a).task && r.cal.canTick && I(a).task.line != null && e(m);
			});
			var h = $(f, 2);
			let g, _;
			var v = $(R(h), 2), y = X(v, !0), b = $(v, 2), x = R(b, !0), S = $(x), C = (e) => {
				var t = It(), n = X(t);
				K(() => Y(n, ` · ${I(a).location ?? ""}`)), J(e, t);
			};
			e(S, (e) => {
				I(a).location && e(C);
			}), n(b);
			var w = $(b, 2), T = (e) => {
				var t = Lt(), r = R(t);
				B(r, {
					name: "repeat",
					size: 13
				}), n(t), J(e, t);
			};
			e(w, (e) => {
				I(a).recurring && e(T);
			});
			var E = $(w, 2), D = (e) => {
				var t = Rt(), r = R(t);
				B(r, {
					name: "note",
					size: 13
				}), n(t), J(e, t);
			}, O = Z(() => Ce(I(a)));
			e(E, (e) => {
				I(O) && e(D);
			});
			var k = $(E, 2), ee = X(k, !0);
			n(h), n(o), K((e, t, n) => {
				s = p(o, 1, "svelte-zo3qq8", null, s, { task: !!I(a).task }), g = p(h, 1, "row svelte-zo3qq8", null, g, {
					sel: e,
					cancel: I(a).status === "CANCELLED"
				}), _ = q(h, "", _, { "--c": t }), Y(y, n), Y(x, I(a).summary || "(no title)"), Y(ee, I(a).calendar_name);
			}, [
				() => l(I(a)),
				() => c(I(a)),
				() => u(I(a), I(i).day)
			]), W("click", h, (e) => r.onselect(I(a), e.currentTarget.getBoundingClientRect())), W("contextmenu", h, (e) => r.onmenu(I(a), e)), J(t, o);
		}), n(y), n(o), K((e, t, n, r) => {
			s = p(o, 1, "day svelte-zo3qq8", null, s, { today: e }), Y(h, t), Y(_, n), Y(v, r);
		}, [
			() => a(I(i).day, r.cal.now),
			() => I(i).day.getDate(),
			() => I(i).day.toLocaleDateString(void 0, { weekday: "short" }),
			() => I(i).day.toLocaleDateString(void 0, {
				month: "short",
				year: I(i).day.getFullYear() === r.cal.now.getFullYear() ? void 0 : "numeric"
			})
		]), W("click", f, () => r.cal.go(I(i).day, "day")), J(t, o);
	}), n(m), J(t, m), o();
}
F(["click", "contextmenu"]);
// plugins/stable/dav/ui/src/YearView.svelte
var Wt = M("<span class=\"h svelte-18a11kl\"> </span>"), Gt = M("<button> </button>"), Kt = M("<span></span>"), qt = M("<section><button class=\"mname svelte-18a11kl\"> </button> <div class=\"days svelte-18a11kl\"><!> <!></div></section>"), Jt = M("<div class=\"year svelte-18a11kl\"></div>"), Yt = {
	hash: "svelte-18a11kl",
	code: ".year.svelte-18a11kl {height:100%;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill, minmax(210px, 1fr));gap:18px 24px;padding:16px 20px 40px;align-content:start;}.mname.svelte-18a11kl {all:unset;cursor:pointer;font-weight:650;color:var(--heading);margin-bottom:6px;display:block;}.mname.svelte-18a11kl:hover {color:var(--accent-strong);}.days.svelte-18a11kl {display:grid;grid-template-columns:repeat(7, 1fr);gap:2px;}.h.svelte-18a11kl {font-size:0.7em;color:var(--text-faint);text-align:center;}.d.svelte-18a11kl {all:unset;cursor:pointer;text-align:center;font-size:0.78em;padding:3px 0;border-radius:var(--radius-sm);font-variant-numeric:tabular-nums;color:var(--text-muted);background:color-mix(in srgb, var(--accent) calc(var(--k) * 55%), transparent);}.d.svelte-18a11kl:hover {outline:1px solid var(--accent);}.d.svelte-18a11kl:focus-visible {outline:2px solid var(--accent);}.d.today.svelte-18a11kl {background:var(--accent);color:var(--accent-fg);font-weight:700;}"
};
function Xt(r, i) {
	y(i, !0), k(r, Yt);
	let s = Z(() => i.cal.cursor.getFullYear()), c = Z(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = new Date(I(s), 0, 1); t.getFullYear() === I(s); t = U(t, 1)) e.set(t.toDateString(), ge(i.cal.events, t).length);
		return e;
	}), l = Z(() => Math.max(1, ...I(c).values()));
	function u(e) {
		let n = t(new Date(I(s), e, 1), i.cal.first);
		return Array.from({ length: 42 }, (e, t) => U(n, t));
	}
	let f = Z(() => Array.from({ length: 7 }, (e, n) => U(t(/* @__PURE__ */ new Date(), i.cal.first), n).toLocaleDateString(void 0, { weekday: "narrow" })));
	var m = Jt();
	O(m, 20, () => Array.from({ length: 12 }, (e, t) => t), (e) => e, (t, r) => {
		var o = qt(), m = R(o), h = X(m, !0), g = $(m, 2), _ = R(g);
		O(_, 17, () => I(f), ee, (e, t) => {
			var n = Wt(), r = X(n, !0);
			K(() => Y(r, I(t))), J(e, n);
		});
		var v = $(_, 2);
		O(v, 17, () => u(r), (e) => e.getTime(), (t, n) => {
			let o = Z(() => I(n).getMonth() === r ? I(c).get(I(n).toDateString()) ?? 0 : 0);
			var s = ce(), u = j(s), f = (e) => {
				var t = Gt();
				let r, s;
				var c = X(t, !0);
				K((e, n, i) => {
					r = p(t, 1, "d svelte-18a11kl", null, r, { today: e }), d(t, "title", `${n ?? ""}: ${I(o) ?? ""} event${I(o) === 1 ? "" : "s"}`), s = q(t, "", s, { "--k": I(o) / I(l) }), Y(c, i);
				}, [
					() => a(I(n), i.cal.now),
					() => I(n).toLocaleDateString(),
					() => I(n).getDate()
				]), W("click", t, () => i.cal.go(I(n), "day")), J(e, t);
			}, m = Z(() => I(n).getMonth() === r), h = (e) => {
				var t = Kt();
				J(e, t);
			};
			e(u, (e) => {
				I(m) ? e(f) : e(h, -1);
			}), J(t, s);
		}), n(g), n(o), K((e) => Y(h, e), [() => new Date(I(s), r, 1).toLocaleDateString(void 0, { month: "long" })]), W("click", m, () => i.cal.go(new Date(I(s), r, 1), "month")), J(t, o);
	}), n(m), J(r, m), o();
}
F(["click"]);
// plugins/stable/dav/ui/src/CalendarPicker.svelte
var Zt = M("<option> </option>"), Qt = M("<optgroup></optgroup>"), $t = M("<span><span class=\"dot svelte-zssqw9\" aria-hidden=\"true\"></span> <select aria-label=\"Calendar\" class=\"svelte-zssqw9\"><!><!></select></span>"), en = {
	hash: "svelte-zssqw9",
	code: ".pick.svelte-zssqw9 {display:inline-flex;align-items:center;gap:8px;min-width:0;flex:1;}.pick.compact.svelte-zssqw9 {flex:0 1 auto;}.dot.svelte-zssqw9 {width:12px;height:12px;border-radius:4px;background:var(--c);flex:none;}select.svelte-zssqw9 {font:inherit;color:var(--text);background-color:var(--bg);border:1px solid var(--border-strong);border-radius:var(--radius-sm);padding:5px 28px 5px 8px;min-width:0;flex:1;color-scheme:light dark;appearance:none;-webkit-appearance:none;background-image:linear-gradient(45deg, transparent 50%, var(--text-muted) 50%), linear-gradient(135deg, var(--text-muted) 50%, transparent 50%);background-position:calc(100% - 15px) 50%, calc(100% - 10px) 50%;background-size:5px 5px;background-repeat:no-repeat;}.compact.svelte-zssqw9 select:where(.svelte-zssqw9) {flex:0 1 auto;max-width:16em;}select.svelte-zssqw9:disabled {opacity:0.6;}select.svelte-zssqw9:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}"
};
function tn(t, r) {
	y(r, !0), k(t, en);
	let i = f(r, "value", 15), a = f(r, "disabled", 3, !1), s = f(r, "compact", 3, !1), c = Z(() => r.cal.byAccount(!0)), l = Z(() => I(c).length > 1), m = (e) => r.cal.sources.find((t) => t.id === e)?.name ?? e;
	var h = $t();
	let g;
	var _ = R(h);
	let v;
	var b = $(_, 2), x = R(b), S = (e) => {
		var t = Zt(), n = X(t, !0), r = {};
		K((e) => {
			Y(n, e), r !== (r = i()) && (t.value = (t.__value = r) ?? "");
		}, [() => m(i())]), J(e, t);
	}, C = Z(() => i() && !I(c).some((e) => e.items.some((e) => e.id === i())));
	e(x, (e) => {
		I(C) && e(S);
	});
	var w = $(x);
	O(w, 17, () => I(c), (e) => e.account.name, (t, r) => {
		var i = ce(), a = j(i), o = (e) => {
			var t = Qt();
			O(t, 21, () => I(r).items, (e) => e.id, (e, t) => {
				var n = Zt(), r = X(n, !0), i = {};
				K(() => {
					Y(r, I(t).name), i !== (i = I(t).id) && (n.value = (n.__value = i) ?? "");
				}), J(e, n);
			}), n(t), K(() => d(t, "label", I(r).account.name)), J(e, t);
		}, s = (e) => {
			var t = ce(), n = j(t);
			O(n, 17, () => I(r).items, (e) => e.id, (e, t) => {
				var n = Zt(), r = X(n, !0), i = {};
				K(() => {
					Y(r, I(t).name), i !== (i = I(t).id) && (n.value = (n.__value = i) ?? "");
				}), J(e, n);
			}), J(e, t);
		};
		e(a, (e) => {
			I(l) ? e(o) : e(s, -1);
		}), J(t, i);
	}), n(b), u(b), n(h), K((e) => {
		g = p(h, 1, "pick svelte-zssqw9", null, g, { compact: s() }), v = q(_, "", v, { "--c": e }), b.disabled = a(), d(b, "title", i());
	}, [() => i() ? r.cal.colorOf(i()) : "transparent"]), D(b, i), J(t, h), o();
}
// plugins/stable/dav/ui/src/Popover.svelte
var nn = M("<button class=\"tool svelte-id2g6u\" title=\"Delete the task: its line goes from the note (Del; Undo puts it back)\"><!></button>"), rn = M("<button class=\"tsq tick svelte-id2g6u\" title=\"Done\"></button>"), an = M("<span class=\"tsq svelte-id2g6u\" aria-hidden=\"true\"></span>"), on = M("<button class=\"atlas-btn primary svelte-id2g6u\"><!>Time-block…</button>"), sn = M("<div class=\"bar svelte-id2g6u\"><!> <button class=\"tool svelte-id2g6u\" title=\"Close (Esc)\"><!></button></div> <div class=\"head svelte-id2g6u\"><!> <div><h2 class=\"svelte-id2g6u\"> </h2> <p class=\"when svelte-id2g6u\"> </p></div></div> <p class=\"line faint svelte-id2g6u\"><!> </p> <div class=\"acts start svelte-id2g6u\"><!> <button class=\"atlas-btn svelte-id2g6u\"><!>Open the note</button></div>", 1), cn = M("<button class=\"tool svelte-id2g6u\" title=\"Edit (e)\"><!></button> <button class=\"tool svelte-id2g6u\" title=\"Delete (Del)\"><!></button>", 1), ln = M("<p class=\"sub svelte-id2g6u\"><!> </p>"), un = M("<p class=\"sub warn svelte-id2g6u\">Cancelled</p>"), dn = M("<button> </button>"), fn = M("<div class=\"answer svelte-id2g6u\" role=\"group\" aria-label=\"Going?\"><span class=\"svelte-id2g6u\">Going?</span> <!></div>"), pn = M("<a class=\"atlas-btn join svelte-id2g6u\" target=\"_blank\" rel=\"noreferrer\" data-outside=\"\" title=\"Opens in your browser (Teams, Zoom… take it from there)\"><!>Join the meeting</a>"), mn = M("<a target=\"_blank\" rel=\"noreferrer\" class=\"svelte-id2g6u\"> </a>"), hn = M("<p class=\"line svelte-id2g6u\"><!><!></p>"), gn = M("<li> <span class=\"faint svelte-id2g6u\">organiser</span></li>"), _n = M("<li> <span> </span></li>"), vn = M("<li class=\"faint svelte-id2g6u\"> </li>"), yn = M("<div class=\"line people svelte-id2g6u\"><!> <ul class=\"svelte-id2g6u\"><!> <!> <!></ul></div>"), bn = M("<p class=\"line desc svelte-id2g6u\"><!><span class=\"svelte-id2g6u\"> </span></p>"), xn = M("<span aria-hidden=\"true\"></span>"), Sn = M("<li><button><!> </button></li>"), Cn = M("<div class=\"line linked svelte-id2g6u\"><!> <ul aria-label=\"Linked\" class=\"svelte-id2g6u\"></ul></div>"), wn = M("<li><button class=\"lk svelte-id2g6u\"> </button></li>"), Tn = M("<div class=\"line linked svelte-id2g6u\"><!> <ul aria-label=\"Linked from\" class=\"svelte-id2g6u\"></ul></div>"), En = M("<div class=\"acts start svelte-id2g6u\"><button class=\"atlas-btn svelte-id2g6u\" title=\"Link a note (or a mail saved as a note) to this event\"><!>Link a note…</button> <button class=\"atlas-btn svelte-id2g6u\" title=\"Search your mail and link a conversation to this event (it is saved as a note)\"><!>Link a mail…</button></div>"), Dn = M("<button class=\"atlas-btn svelte-id2g6u\"><!>Open the note</button>"), On = M("<button class=\"atlas-btn svelte-id2g6u\" title=\"A note of its own for this event: its time and place as properties, your writing below\"><!>Make a note</button>"), kn = M("<p class=\"line svelte-id2g6u\"><!><a target=\"_blank\" rel=\"noreferrer\" class=\"svelte-id2g6u\"> </a></p>"), An = M("<div class=\"bar svelte-id2g6u\"><!> <button class=\"tool svelte-id2g6u\" title=\"Close (Esc)\"><!></button></div> <div class=\"head svelte-id2g6u\"><span class=\"sq svelte-id2g6u\"></span> <div><h2> </h2> <p class=\"when svelte-id2g6u\"> </p> <!> <!></div></div> <!> <!> <!> <!> <!> <p class=\"line faint svelte-id2g6u\"><!> </p> <!> <!> <!> <!> <!>", 1), jn = M("<div class=\"bar svelte-id2g6u\"><button class=\"tool svelte-id2g6u\" title=\"Close (Esc)\"><!></button></div> <input class=\"title svelte-id2g6u\" placeholder=\"Add a title\" aria-label=\"Title\"/> <p class=\"when svelte-id2g6u\"> </p> <div class=\"line faint svelte-id2g6u\"><!><!></div> <div class=\"acts svelte-id2g6u\"><button class=\"atlas-btn svelte-id2g6u\">More options</button> <button class=\"atlas-btn primary svelte-id2g6u\">Save</button></div>", 1), Mn = M("<div class=\"pop svelte-id2g6u\" role=\"dialog\"><!></div>"), Nn = {
	hash: "svelte-id2g6u",
	code: ".pop.svelte-id2g6u {position:absolute;z-index:50;width:min(360px, calc(100% - 16px));box-sizing:border-box;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, 0 10px 30px rgba(0,0,0,.3));padding:8px 14px 14px;display:grid;gap:8px; animation: svelte-id2g6u-in 120ms var(--ease);}\n  @keyframes svelte-id2g6u-in { from { opacity: 0; transform: translateY(4px); } }\n  @media (prefers-reduced-motion: reduce) {.pop.svelte-id2g6u { animation: none;} }.bar.svelte-id2g6u {display:flex;justify-content:flex-end;gap:2px;margin:0 -8px -4px 0;}.tool.svelte-id2g6u {all:unset;cursor:pointer;padding:6px;border-radius:var(--radius-sm);color:var(--text-muted);display:grid;place-items:center;min-width:24px;min-height:24px;box-sizing:border-box;}.tool.svelte-id2g6u:hover {background:var(--bg-hover);color:var(--text);}.tool.svelte-id2g6u:focus-visible {outline:2px solid var(--accent);}.head.svelte-id2g6u {display:flex;gap:12px;align-items:flex-start;}.sq.svelte-id2g6u {width:14px;height:14px;border-radius:4px;background:var(--c);flex:none;margin-top:5px;}h2.svelte-id2g6u {margin:0;font-size:1.15em;font-weight:600;color:var(--heading);overflow-wrap:anywhere;}.cancel.svelte-id2g6u {text-decoration:line-through;}.when.svelte-id2g6u {margin:2px 0 0;color:var(--text-muted);font-size:0.92em;}.sub.svelte-id2g6u {margin:2px 0 0;color:var(--text-faint);font-size:0.85em;display:flex;align-items:center;gap:4px;}.warn.svelte-id2g6u {color:var(--red);}.line.svelte-id2g6u {margin:0;display:flex;gap:10px;align-items:flex-start;color:var(--text);font-size:0.9em;min-width:0;overflow-wrap:anywhere;}.line.svelte-id2g6u .icon {margin-top:2px;color:var(--text-faint);}.desc.svelte-id2g6u span:where(.svelte-id2g6u) {white-space:pre-wrap;max-height:9em;overflow:auto;}.people.svelte-id2g6u ul:where(.svelte-id2g6u) {list-style:none;margin:0;padding:0;display:grid;gap:2px;}.faint.svelte-id2g6u {color:var(--text-faint);}.ps.svelte-id2g6u {font-size:0.8em;color:var(--text-faint);}.ps-accepted.svelte-id2g6u {color:var(--green);}.ps-declined.svelte-id2g6u {color:var(--red);}.ps-tentative.svelte-id2g6u {color:var(--yellow);}a.svelte-id2g6u {color:var(--accent);}.atlas-btn.svelte-id2g6u {display:inline-flex;align-items:center;gap:6px;justify-self:start;}.title.svelte-id2g6u {all:unset;font-size:1.15em;font-weight:600;color:var(--heading);border-bottom:2px solid var(--accent);padding:4px 0;}.title.svelte-id2g6u::placeholder {color:var(--text-faint);font-weight:400;}.join.svelte-id2g6u {text-decoration:none;}.answer.svelte-id2g6u {display:flex;align-items:center;gap:6px;padding:6px 0;font-size:0.9em;}.answer.svelte-id2g6u span:where(.svelte-id2g6u) {color:var(--text-muted);margin-right:auto;}.answer.svelte-id2g6u .chosen:where(.svelte-id2g6u) {background:var(--accent-soft);border-color:var(--accent);color:var(--accent-strong, var(--accent));}.acts.svelte-id2g6u {display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;}.acts.start.svelte-id2g6u {justify-content:flex-start;}.tsq.svelte-id2g6u {width:13px;height:13px;border:1.5px solid var(--text-muted);border-radius:4px;flex:none;margin-top:5px;box-sizing:border-box;}button.tsq.tick.svelte-id2g6u {all:unset;cursor:pointer;width:15px;height:15px;border:1.5px solid var(--c, var(--text-muted));border-radius:4px;flex:none;margin-top:5px;box-sizing:border-box;}button.tsq.tick.svelte-id2g6u:hover {background:color-mix(in srgb, var(--accent) 25%, transparent);}.tsq.small.svelte-id2g6u {width:10px;height:10px;margin:0;border-radius:3px;}.tsq.checked.svelte-id2g6u {background:var(--text-faint);border-color:var(--text-faint);}.linked.svelte-id2g6u ul:where(.svelte-id2g6u) {list-style:none;margin:0;padding:0;display:grid;gap:2px;min-width:0;}.lk.svelte-id2g6u {all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;color:var(--accent);overflow-wrap:anywhere;border-radius:var(--radius-sm);}.lk.svelte-id2g6u:hover {text-decoration:underline;}.lk.svelte-id2g6u:focus-visible {outline:2px solid var(--accent);}.lk.done.svelte-id2g6u {color:var(--text-muted);text-decoration:line-through;}"
};
function Pn(t, i) {
	y(i, !0), k(t, Nn);
	let a = f(i, "e", 3, null), c = f(i, "draft", 3, null), u = C(void 0), m = C(""), g = C(P(i.cal.newCalendar() ?? "")), _ = C(void 0), b = C(P({
		left: 0,
		top: 0
	}));
	function x() {
		let e = I(u)?.offsetWidth ?? 340, t = I(u)?.offsetHeight ?? 200, n = i.at.right - i.box.left + 8;
		n + e > i.box.width - 8 && (n = i.at.left - i.box.left - e - 8), n < 8 && (n = Math.max(8, Math.min(i.box.width - e - 8, i.at.left - i.box.left)));
		let r = i.at.top - i.box.top;
		r + t > i.box.height - 8 && (r = Math.max(8, i.box.height - t - 8)), Q(b, {
			left: n,
			top: Math.max(8, r)
		}, !0);
	}
	l(() => {
		x(), I(_)?.focus();
	});
	async function S() {
		if (!c() || !I(g)) return;
		let e = (e) => String(e).padStart(2, "0"), t = (t) => `${t.getFullYear()}-${e(t.getMonth() + 1)}-${e(t.getDate())}T${e(t.getHours())}:${e(t.getMinutes())}`, n = (e) => t(e).slice(0, 10), r = {
			summary: I(m).trim() || "(no title)",
			start: c().all_day ? n(c().start) : t(c().start),
			end: c().all_day ? n(c().end) : t(c().end),
			all_day: c().all_day,
			calendar: I(g) || void 0
		};
		i.onclose(), await i.cal.create(r);
	}
	let w = C(null), T = C(!1);
	l(() => {
		!a() || a().task || a().uid.startsWith("pending-") || a().calendar === "notes" || G(i.cal.atlas, "event", {
			uid: a().uid,
			rid: a().rid,
			start: a().start
		}).then((e) => {
			Q(w, e, !0), setTimeout(x, 0);
		}, () => {});
	});
	let D = Z(() => I(w)?.note?.path ?? (a() ? Ce(a()) : null)), ee = Z(() => (I(w)?.backlinks?.links ?? []).filter((e) => e.source !== I(D) && !(I(w)?.note?.links ?? []).some((t) => t.path === e.source)));
	async function A(e, t) {
		let n = await i.cal.atlas.noteProps(e).catch(() => ({})), r = (n.type === "email-thread" || n.type === "email") && typeof n.message_id == "string", a = !1;
		if (r) {
			let t = () => a = !0;
			window.addEventListener("atlas-email:heard", t, { once: !0 }), window.dispatchEvent(new CustomEvent("atlas-email:open-note", { detail: { path: e } })), window.removeEventListener("atlas-email:heard", t);
		}
		a || i.cal.atlas.open(e, t), i.onclose();
	}
	let te = (e) => void A(e.path, e.line), M = C(!1);
	async function N(e) {
		if (a() && e) {
			Q(M, !0);
			try {
				await G(i.cal.atlas, "link_event", {
					uid: a().uid,
					rid: a().rid,
					start: a().start,
					link: e
				}, 60), Q(w, await G(i.cal.atlas, "event", {
					uid: a().uid,
					rid: a().rid,
					start: a().start
				}), !0), setTimeout(x, 0);
			} catch (e) {
				i.cal.toast(`Not linked: ${e.message}`, "error");
			} finally {
				Q(M, !1);
			}
		}
	}
	async function ne() {
		i.cal.atlas.pickNote ? N(await i.cal.atlas.pickNote({
			placeholder: `Link which note or mail to “${a()?.summary ?? "this event"}”?`,
			tag: "Link to the event"
		})) : i.cal.toast("Linking from here needs a newer Atlas: use “Calendar: link this note to an event…” in the note.", "error");
	}
	function F() {
		let e = !1, t = () => e = !0;
		window.addEventListener("atlas-email:heard", t, { once: !0 }), window.dispatchEvent(new CustomEvent("atlas-email:pick", { detail: {
			seed: a()?.summary ?? "",
			reply: (e) => void N(e)
		} })), window.removeEventListener("atlas-email:heard", t), e || i.cal.toast("No Email plugin to choose a mail from: turn it on in Settings → Plugins.", "error");
	}
	async function re() {
		if (a() && !I(T)) {
			Q(T, !0);
			try {
				let e = await G(i.cal.atlas, "event_note", {
					uid: a().uid,
					rid: a().rid,
					start: a().start
				});
				i.cal.atlas.open(e.note), i.onclose();
			} catch (e) {
				i.cal.toast(`No note made: ${e.message}`, "error");
			} finally {
				Q(T, !1);
			}
		}
	}
	let ie = Z(() => a() ? we(a()) : null), ae = [
		["ACCEPTED", "Yes"],
		["TENTATIVE", "Maybe"],
		["DECLINED", "No"]
	], L = C(P(a()?.answer));
	async function oe(e) {
		if (!a() || I(L) === e) return;
		let t = I(L);
		Q(L, e, !0), await i.cal.respond(a(), e) || Q(L, t, !0);
	}
	let z = Z(() => c() ? c().all_day ? `${c().start.toLocaleDateString(void 0, {
		weekday: "long",
		day: "numeric",
		month: "long"
	})} · all day` : `${c().start.toLocaleDateString(void 0, {
		weekday: "long",
		day: "numeric",
		month: "long"
	})} · ${V(c().start, i.cal.h12)} – ${V(c().end, i.cal.h12)}` : "");
	var se = Mn();
	let ce;
	var ue = R(se), U = (t) => {
		let r = Z(() => a().task);
		var o = sn(), s = j(o), c = R(s), l = (e) => {
			var t = nn(), a = R(t);
			B(a, {
				name: "trash",
				size: 15
			}), n(t), W("click", t, () => {
				i.onclose(), i.cal.deleteTask(I(r));
			}), J(e, t);
		};
		e(c, (e) => {
			i.cal.canDeleteTask && I(r).line != null && I(r).props.from !== "note" && e(l);
		});
		var u = $(c, 2), f = R(u);
		B(f, {
			name: "x",
			size: 15
		}), n(u), n(s);
		var p = $(s, 2), m = R(p), h = (e) => {
			var t = rn();
			K(() => d(t, "aria-label", `Mark “${I(r).title ?? ""}” done`)), W("click", t, () => {
				i.onclose(), i.cal.tick(I(r));
			}), J(e, t);
		}, g = (e) => {
			var t = an();
			J(e, t);
		};
		e(m, (e) => {
			i.cal.canTick && I(r).line != null && I(r).props.from !== "note" ? e(h) : e(g, -1);
		});
		var _ = $(m, 2), y = R(_), b = X(y, !0), x = $(y, 2), S = X(x);
		n(_), n(p);
		var C = $(p, 2), w = R(C);
		B(w, {
			name: "note",
			size: 14
		});
		var T = $(w, 1, !0);
		n(C);
		var E = $(C, 2), D = R(E), O = (e) => {
			var t = on(), a = R(t);
			B(a, {
				name: "clock",
				size: 14
			}), H(), n(t), W("click", t, () => {
				i.cal.startPlacing(I(r)), i.onclose();
			}), J(e, t);
		};
		e(D, (e) => {
			I(r).props.from !== "note" && e(O);
		});
		var k = $(D, 2), ee = R(k);
		B(ee, {
			name: "note",
			size: 14
		}), H(), n(k), n(E), K((e, t) => {
			Y(b, a().summary || "(no title)"), Y(S, `${I(r).props.from === "note" ? "Due" : "Task"} · ${e ?? ""}`), Y(T, t);
		}, [() => v(a(), i.cal.h12).replace(" · all day", ""), () => I(r).path.replace(/\.md$/, "")]), W("click", u, function(...e) {
			i.onclose?.apply(this, e);
		}), W("click", k, () => {
			i.cal.atlas.open(I(r).path, I(r).line ?? void 0), i.onclose();
		}), J(t, o);
	}, de = (t) => {
		var r = An(), o = j(r), c = R(o), l = (e) => {
			var t = cn(), r = j(t), o = R(r);
			B(o, {
				name: "pen",
				size: 15
			}), n(r);
			var s = $(r, 2), c = R(s);
			B(c, {
				name: "trash",
				size: 15
			}), n(s), W("click", r, function(...e) {
				i.onedit?.apply(this, e);
			}), W("click", s, () => {
				let e = a();
				i.onclose(), e && i.cal.remove(e);
			}), J(e, t);
		};
		e(c, (e) => {
			a().writable && e(l);
		});
		var u = $(c, 2), f = R(u);
		B(f, {
			name: "x",
			size: 15
		}), n(u), n(o);
		var m = $(o, 2), h = R(m);
		let g;
		var _ = $(h, 2), y = R(_);
		let b;
		var x = X(y, !0), S = $(y, 2), C = X(S, !0), E = $(S, 2), k = (e) => {
			var t = ln(), r = R(t);
			B(r, {
				name: "repeat",
				size: 12
			});
			var i = $(r);
			n(t), K((e) => Y(i, ` ${e ?? ""}`), [() => s(a().rrule) || "Repeats"]), J(e, t);
		};
		e(E, (e) => {
			a().recurring && e(k);
		});
		var N = $(E, 2), P = (e) => {
			var t = un();
			J(e, t);
		};
		e(N, (e) => {
			a().status === "CANCELLED" && e(P);
		}), n(_), n(m);
		var z = $(m, 2), se = (e) => {
			var t = fn(), r = $(R(t), 2);
			O(r, 17, () => ae, ([e, t]) => e, (e, t) => {
				var n = Z(() => le(I(t), 2));
				let r = () => I(n)[0], i = () => I(n)[1];
				var a = dn();
				let o;
				var s = X(a, !0);
				K(() => {
					o = p(a, 1, "atlas-btn svelte-id2g6u", null, o, { chosen: I(L) === r() }), d(a, "aria-pressed", I(L) === r()), Y(s, i());
				}), W("click", a, () => void oe(r())), J(e, a);
			}), n(t), J(e, t);
		};
		e(z, (e) => {
			I(L) && e(se);
		});
		var ce = $(z, 2), V = (e) => {
			var t = pn(), r = R(t);
			B(r, {
				name: "video",
				size: 14
			}), H(), n(t), K(() => d(t, "href", I(ie))), J(e, t);
		};
		e(ce, (e) => {
			I(ie) && e(V);
		});
		var ue = $(ce, 2), U = (t) => {
			var r = hn(), i = R(r);
			B(i, {
				name: "pin",
				size: 14
			});
			var o = $(i), s = (e) => {
				var t = mn(), n = X(t, !0);
				K(() => {
					d(t, "href", a().location), Y(n, a().location);
				}), J(e, t);
			}, c = Z(() => /^https?:\/\//.test(a().location)), l = (e) => {
				var t = ve();
				K(() => Y(t, a().location)), J(e, t);
			};
			e(o, (e) => {
				I(c) ? e(s) : e(l, -1);
			}), n(r), J(t, r);
		};
		e(ue, (e) => {
			a().location && e(U);
		});
		var de = $(ue, 2), fe = (t) => {
			var r = yn(), i = R(r);
			B(i, {
				name: "people",
				size: 14
			});
			var o = $(i, 2), s = R(o), c = (e) => {
				var t = gn(), r = R(t);
				H(), n(t), K(() => Y(r, `${a().organizer.name ?? a().organizer.email ?? ""} `)), J(e, t);
			};
			e(s, (e) => {
				a().organizer && e(c);
			});
			var l = $(s, 2);
			O(l, 17, () => (a().attendees ?? []).slice(0, 8), (e) => e.email, (e, t) => {
				var r = _n(), i = R(r), a = $(i), o = X(a, !0);
				n(r), K((e, n) => {
					Y(i, `${I(t).name ?? I(t).email ?? ""} `), p(a, 1, `ps ps-${e ?? ""}`, "svelte-id2g6u"), Y(o, n);
				}, [() => (I(t).partstat ?? "needs-action").toLowerCase(), () => (I(t).partstat ?? "NEEDS-ACTION").toLowerCase().replace("needs-action", "no answer")]), J(e, r);
			});
			var u = $(l, 2), d = (e) => {
				var t = vn(), n = X(t);
				K(() => Y(n, `and ${(a().attendees?.length ?? 0) - 8} more`)), J(e, t);
			};
			e(u, (e) => {
				(a().attendees?.length ?? 0) > 8 && e(d);
			}), n(o), n(r), J(t, r);
		};
		e(de, (e) => {
			(a().organizer || a().attendees?.length) && e(fe);
		});
		var pe = $(de, 2), me = (e) => {
			var t = bn(), r = R(t);
			B(r, {
				name: "text",
				size: 14
			});
			var i = $(r), o = X(i, !0);
			n(t), K(() => Y(o, a().description)), J(e, t);
		};
		e(pe, (e) => {
			a().description && e(me);
		});
		var he = $(pe, 2), G = R(he);
		B(G, {
			name: "calendar",
			size: 14
		});
		var ge = $(G);
		n(he);
		var _e = $(he, 2), ye = (t) => {
			var r = Cn(), i = R(r);
			B(i, {
				name: "link",
				size: 14
			});
			var a = $(i, 2);
			O(a, 23, () => I(w).note.links, (e, t) => e.link + ":" + t, (t, r) => {
				var i = Sn(), a = R(i);
				let o;
				var s = R(a), c = (e) => {
					var t = xn();
					let n;
					K(() => n = p(t, 1, "tsq small svelte-id2g6u", null, n, { checked: I(r).task === "x" })), J(e, t);
				};
				e(s, (e) => {
					I(r).task !== void 0 && e(c);
				});
				var l = $(s, 1, !0);
				n(a), n(i), K(() => {
					o = p(a, 1, "lk svelte-id2g6u", null, o, { done: I(r).task === "x" }), d(a, "title", I(r).path), Y(l, I(r).title);
				}), W("click", a, () => te(I(r))), J(t, i);
			}), n(a), n(r), J(t, r);
		};
		e(_e, (e) => {
			I(w)?.note?.links.length && e(ye);
		});
		var be = $(_e, 2), xe = (e) => {
			var t = Tn(), r = R(t);
			B(r, {
				name: "backlink",
				size: 14
			});
			var i = $(r, 2);
			O(i, 23, () => I(ee).slice(0, 6), (e, t) => e.source + ":" + e.line + ":" + t, (e, t) => {
				var r = wn(), i = R(r), a = X(i, !0);
				n(r), K((e) => {
					d(i, "title", I(t).context), Y(a, e);
				}, [() => I(t).source.split("/").pop()?.replace(/\.md$/, "")]), W("click", i, () => void A(I(t).source, I(t).line)), J(e, r);
			}), n(i), n(t), J(e, t);
		};
		e(be, (e) => {
			I(ee).length && e(xe);
		});
		var Se = $(be, 2), Ce = (e) => {
			var t = En(), r = R(t), i = R(r);
			B(i, {
				name: "link",
				size: 14
			}), H(), n(r);
			var a = $(r, 2), o = R(a);
			B(o, {
				name: "mail",
				size: 14
			}), H(), n(a), n(t), K(() => {
				r.disabled = I(M), a.disabled = I(M);
			}), W("click", r, ne), W("click", a, F), J(e, t);
		}, we = Z(() => a().calendar !== "notes" && !a().uid.startsWith("pending-") && !a().task);
		e(Se, (e) => {
			I(we) && e(Ce);
		});
		var Q = $(Se, 2), Te = (e) => {
			var t = Dn(), r = R(t);
			B(r, {
				name: "note",
				size: 14
			}), H(), n(t), W("click", t, () => {
				i.cal.atlas.open(I(D)), i.onclose();
			}), J(e, t);
		}, Ee = (e) => {
			var t = On(), r = R(t);
			B(r, {
				name: "note",
				size: 14
			}), H(), n(t), K(() => t.disabled = I(T)), W("click", t, re), J(e, t);
		}, De = Z(() => a().calendar !== "notes" && !a().uid.startsWith("pending-"));
		e(Q, (e) => {
			I(D) ? e(Te) : I(De) && e(Ee, 1);
		});
		var Oe = $(Q, 2), ke = (e) => {
			var t = kn(), r = R(t);
			B(r, {
				name: "link",
				size: 14
			});
			var i = $(r), o = X(i, !0);
			n(t), K(() => {
				d(i, "href", a().url), Y(o, a().url);
			}), J(e, t);
		};
		e(Oe, (e) => {
			a().url && e(ke);
		}), K((e, t) => {
			g = q(h, "", g, { "--c": e }), b = p(y, 1, "svelte-id2g6u", null, b, { cancel: a().status === "CANCELLED" }), Y(x, a().summary || "(no title)"), Y(C, t), Y(ge, `${a().calendar_name ?? ""}${a().writable ? "" : " · read-only"}`);
		}, [() => a().color ?? i.cal.colorOf(a().calendar), () => v(a(), i.cal.h12)]), W("click", u, function(...e) {
			i.onclose?.apply(this, e);
		}), J(t, r);
	}, fe = (t) => {
		var a = jn(), o = j(a), s = R(o), c = R(s);
		B(c, {
			name: "x",
			size: 15
		}), n(s), n(o);
		var l = $(o, 2);
		E(l), h(l, (e) => Q(_, e), () => I(_));
		var u = $(l, 2), d = X(u, !0), f = $(u, 2), p = R(f);
		B(p, {
			name: "calendar",
			size: 14
		});
		var v = $(p), y = (e) => {
			tn(e, {
				get cal() {
					return i.cal;
				},
				get value() {
					return I(g);
				},
				set value(e) {
					Q(g, e, !0);
				}
			});
		}, b = (e) => {
			var t = ve("No calendar to write to");
			J(e, t);
		};
		e(v, (e) => {
			I(g) ? e(y) : e(b, -1);
		}), n(f);
		var x = $(f, 2), C = R(x), w = $(C, 2);
		n(x), K(() => {
			Y(d, I(z)), w.disabled = !I(g);
		}), W("click", s, function(...e) {
			i.onclose?.apply(this, e);
		}), W("keydown", l, (e) => {
			e.key === "Enter" ? (e.preventDefault(), S()) : e.key === "Escape" && (e.stopPropagation(), i.onclose());
		}), r(l, () => I(m), (e) => Q(m, e)), W("click", C, () => i.onmore(I(m), I(g))), W("click", w, S), J(t, a);
	};
	e(ue, (e) => {
		a()?.task ? e(U) : a() ? e(de, 1) : c() && e(fe, 2);
	}), n(se), h(se, (e) => Q(u, e), () => I(u)), K(() => {
		d(se, "aria-label", a() ? a().summary : "New event"), ce = q(se, "", ce, {
			left: `${I(b).left ?? ""}px`,
			top: `${I(b).top ?? ""}px`
		});
	}), J(t, se), o();
}
F(["click", "keydown"]);
// plugins/stable/dav/ui/src/Editor.svelte
var Fn = M("<div class=\"scrim svelte-aeatm8\" role=\"presentation\"></div>"), In = M("<header class=\"svelte-aeatm8\"><h2 class=\"svelte-aeatm8\"> </h2> <button class=\"tool svelte-aeatm8\" aria-label=\"Close\"><!></button></header>"), Ln = M("<input class=\"hm svelte-aeatm8\" inputmode=\"numeric\" placeholder=\"HH:MM\" aria-label=\"Starts at\"/>"), Rn = M("<input class=\"hm svelte-aeatm8\" inputmode=\"numeric\" placeholder=\"HH:MM\" aria-label=\"Ends at\"/>"), zn = M("<option> </option>"), Bn = M("<div class=\"row svelte-aeatm8\"><!><span class=\"guests svelte-aeatm8\"> <span class=\"faint svelte-aeatm8\"> </span></span></div>"), Vn = M("<div class=\"row svelte-aeatm8\"><!><input placeholder=\"Add guests (addresses, comma-separated): it becomes a meeting\" aria-label=\"Guests\" class=\"svelte-aeatm8\"/></div>"), Hn = M("<div class=\"atlas-notice error\"> </div>"), Un = M("<!> <div tabindex=\"-1\"><!> <input class=\"title svelte-aeatm8\" placeholder=\"Add a title\" aria-label=\"Title\"/> <div class=\"row when svelte-aeatm8\"><!> <div class=\"times svelte-aeatm8\"><input type=\"date\" aria-label=\"Starts on\" class=\"svelte-aeatm8\"/> <!> <span class=\"to svelte-aeatm8\">to</span> <!> <input type=\"date\" aria-label=\"Ends on\" class=\"svelte-aeatm8\"/> <label class=\"check svelte-aeatm8\"><input type=\"checkbox\" class=\"svelte-aeatm8\"/> All day</label></div></div> <div class=\"row svelte-aeatm8\"><!> <select aria-label=\"Repeat\" class=\"svelte-aeatm8\"></select></div> <div class=\"row svelte-aeatm8\"><!><input placeholder=\"Add a place\" aria-label=\"Place\" class=\"svelte-aeatm8\"/></div> <div class=\"row svelte-aeatm8\"><!> <!></div> <!> <div class=\"row top svelte-aeatm8\"><!><textarea rows=\"5\" placeholder=\"Add a description\" aria-label=\"Description\" class=\"svelte-aeatm8\"></textarea></div> <p class=\"zone svelte-aeatm8\"> </p> <!> <footer class=\"svelte-aeatm8\"><span class=\"hint svelte-aeatm8\">Ctrl+Enter saves</span> <button class=\"atlas-btn\">Cancel</button> <button class=\"atlas-btn primary\">Save</button></footer></div>", 1), Wn = {
	hash: "svelte-aeatm8",
	code: ".scrim.svelte-aeatm8 {position:absolute;inset:0;background:color-mix(in srgb, var(--bg) 55%, transparent);z-index:70;}.ed.svelte-aeatm8 {position:absolute;z-index:71;left:50%;top:50%;transform:translate(-50%, -50%);width:min(620px, calc(100% - 24px));max-height:calc(100% - 24px);overflow:auto;box-sizing:border-box;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, 0 10px 30px rgba(0,0,0,.3));padding:12px 18px 16px;display:grid;gap:12px;}.ed.bare.svelte-aeatm8 {position:static;transform:none;width:auto;height:100%;max-height:none;border:0;border-radius:0;box-shadow:none;background:var(--bg);padding:16px;align-content:start;}header.svelte-aeatm8 {display:flex;align-items:center;}h2.svelte-aeatm8 {flex:1;margin:0;font-size:0.85em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);}.tool.svelte-aeatm8 {all:unset;cursor:pointer;padding:6px;border-radius:var(--radius-sm);color:var(--text-muted);display:grid;place-items:center;}.tool.svelte-aeatm8:hover {background:var(--bg-hover);}.title.svelte-aeatm8 {all:unset;font-size:1.35em;font-weight:600;color:var(--heading);border-bottom:2px solid var(--border-strong);padding:4px 0;}.title.svelte-aeatm8:focus {border-bottom-color:var(--accent);}.title.svelte-aeatm8:focus-visible {outline:none;}.ed.svelte-aeatm8 select:where(.svelte-aeatm8) {appearance:none;-webkit-appearance:none;padding-right:28px;background-image:linear-gradient(45deg, transparent 50%, var(--text-muted) 50%), linear-gradient(135deg, var(--text-muted) 50%, transparent 50%);background-position:calc(100% - 15px) 50%, calc(100% - 10px) 50%;background-size:5px 5px;background-repeat:no-repeat;}.ed.svelte-aeatm8 select:where(.svelte-aeatm8):disabled {opacity:0.6;}.row.svelte-aeatm8 {display:flex;gap:12px;align-items:center;color:var(--text-faint);min-width:0;}.row.top.svelte-aeatm8 {align-items:flex-start;}.times.svelte-aeatm8 {display:flex;flex-wrap:wrap;gap:6px;align-items:center;}.to.svelte-aeatm8 {color:var(--text-muted);}input.svelte-aeatm8:not(.title):not([type=checkbox]), select.svelte-aeatm8, textarea.svelte-aeatm8 {font:inherit;color:var(--text);background-color:var(--bg);border:1px solid var(--border-strong);border-radius:var(--radius-sm);padding:5px 8px;min-width:0;color-scheme:light dark;}.row.svelte-aeatm8 > input:where(.svelte-aeatm8), .row.svelte-aeatm8 > select:where(.svelte-aeatm8), textarea.svelte-aeatm8 {flex:1;}textarea.svelte-aeatm8 {resize:vertical;}input.svelte-aeatm8:focus-visible, select.svelte-aeatm8:focus-visible, textarea.svelte-aeatm8:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}.hm.svelte-aeatm8 {width:5.5em;font-variant-numeric:tabular-nums;text-align:center;}.check.svelte-aeatm8 {display:flex;gap:6px;align-items:center;color:var(--text);margin-left:6px;}.guests.svelte-aeatm8 {color:var(--text);}.faint.svelte-aeatm8 {color:var(--text-faint);}.zone.svelte-aeatm8 {margin:0;color:var(--text-faint);font-size:0.82em;}footer.svelte-aeatm8 {display:flex;gap:8px;align-items:center;justify-content:flex-end;}.hint.svelte-aeatm8 {flex:1;color:var(--text-faint);font-size:0.82em;}"
};
function Gn(t, i) {
	y(i, !0), k(t, Wn);
	let a = f(i, "e", 3, null), m = f(i, "title", 3, ""), g = f(i, "guests", 19, () => []), _ = f(i, "description", 3, ""), v = f(i, "calendar", 3, ""), b = f(i, "frame", 3, "sheet"), x = P({
		summary: a()?.summary ?? m(),
		all_day: i.allDay,
		sday: i.start.slice(0, 10),
		stime: i.start.slice(11, 16) || "09:00",
		eday: i.end.slice(0, 10),
		etime: i.end.slice(11, 16) || "10:00",
		location: a()?.location ?? "",
		description: a()?.description ?? _(),
		rrule: a()?.rrule ?? "",
		calendar: a()?.calendar ?? (v() || i.cal.newCalendar()) ?? ""
	}), S = (a()?.attendees ?? []).map((e) => e.email).join(", "), T = C(P(a() ? S : g().join(", "))), ee = Z(() => new Set(i.cal.accounts.map((e) => (e.user ?? "").toLowerCase()).filter((e) => e.includes("@")))), A = Z(() => !!a()?.organizer?.email && !I(ee).has(a().organizer.email.toLowerCase())), te = () => I(T).split(/[,;\s]+/).map((e) => e.trim()).filter((e) => e.includes("@")), M = C(void 0), N = C("");
	l(() => I(M)?.focus());
	let ne = Z(() => {
		let e = w(/* @__PURE__ */ new Date(`${x.sday}T12:00`));
		return x.rrule && !e.some((e) => e.value === x.rrule) && e.push({
			value: x.rrule,
			label: s(x.rrule) || x.rrule
		}), e;
	}), F = Z(() => i.cal.writable());
	function re() {
		return {
			start: x.all_day ? x.sday : `${x.sday}T${x.stime}`,
			end: x.all_day ? (() => {
				let e = U(/* @__PURE__ */ new Date(`${x.eday}T12:00`), 1);
				return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
			})() : `${x.eday}T${x.etime}`
		};
	}
	async function ie() {
		let { start: e, end: t } = re();
		if (t <= e && !(x.all_day && t > e)) {
			Q(N, "The end is before the start.");
			return;
		}
		let n = I(T).split(/[,;\s]+/).map((e) => e.trim()).filter((e) => e && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e));
		if (n.length) {
			Q(N, `Not an address: ${n.join(", ")}`);
			return;
		}
		let r = !I(A) && I(T) !== S ? te() : void 0, o = {
			summary: x.summary,
			start: e,
			end: t,
			all_day: x.all_day,
			location: x.location,
			description: x.description,
			rrule: x.rrule,
			attendees: r
		};
		if (!a()) {
			i.onclose(), await i.cal.create({
				...o,
				calendar: x.calendar || void 0
			});
			return;
		}
		let s = await i.cal.askScope(a(), "Change");
		s && (i.onclose(), await i.cal.change(a(), {
			...o,
			move_to: x.calendar && x.calendar !== a().calendar ? x.calendar : void 0,
			from_start: a().start
		}, s, "Saved"));
	}
	function ae(e) {
		e.key === "Escape" ? (e.stopPropagation(), i.onclose()) : e.key === "Enter" && (e.ctrlKey || e.metaKey) && (e.preventDefault(), ie());
	}
	function L(e, t) {
		let n = e.trim().toLowerCase().match(/^(\d{1,2})(?:[:h.]?(\d{2}))?\s*(am|pm|h)?$/);
		if (!n) return t;
		let r = Number(n[1]), i = Number(n[2] ?? 0);
		return n[3] === "pm" && r < 12 && (r += 12), n[3] === "am" && r === 12 && (r = 0), r > 23 || i > 59 ? t : `${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
	}
	function oe() {
		if (`${x.eday}T${x.etime}` <= `${x.sday}T${x.stime}` && (x.eday = x.sday, !x.all_day)) {
			let [e, t] = x.stime.split(":").map(Number);
			x.etime = `${String(Math.min(23, e + 1)).padStart(2, "0")}:${String(t).padStart(2, "0")}`;
		}
	}
	var z = Un(), se = j(z), ce = (e) => {
		var t = Fn();
		W("click", t, function(...e) {
			i.onclose?.apply(this, e);
		}), J(e, t);
	};
	e(se, (e) => {
		b() === "sheet" && e(ce);
	});
	var V = $(se, 2);
	let le;
	var ue = R(V), de = (e) => {
		var t = In(), r = R(t), o = X(r, !0), s = $(r, 2), c = R(s);
		B(c, { name: "x" }), n(s), n(t), K(() => Y(o, a() ? "Edit event" : "New event")), W("click", s, function(...e) {
			i.onclose?.apply(this, e);
		}), J(e, t);
	};
	e(ue, (e) => {
		b() === "sheet" && e(de);
	});
	var fe = $(ue, 2);
	E(fe), h(fe, (e) => Q(M, e), () => I(M));
	var pe = $(fe, 2), me = R(pe);
	B(me, { name: "clock" });
	var he = $(me, 2), G = R(he);
	E(G);
	var q = $(G, 2), ge = (e) => {
		var t = Ln();
		E(t), W("change", t, () => {
			x.stime = L(x.stime, "09:00"), oe();
		}), r(t, () => x.stime, (e) => x.stime = e), J(e, t);
	};
	e(q, (e) => {
		x.all_day || e(ge);
	});
	var _e = $(q, 4), ve = (e) => {
		var t = Rn();
		E(t), W("change", t, () => x.etime = L(x.etime, "10:00")), r(t, () => x.etime, (e) => x.etime = e), J(e, t);
	};
	e(_e, (e) => {
		x.all_day || e(ve);
	});
	var ye = $(_e, 2);
	E(ye);
	var be = $(ye, 2), xe = R(be);
	E(xe), H(), n(be), n(he), n(pe);
	var Se = $(pe, 2), Ce = R(Se);
	B(Ce, { name: "repeat" });
	var we = $(Ce, 2);
	O(we, 21, () => I(ne), (e) => e.value, (e, t) => {
		var n = zn(), r = X(n, !0), i = {};
		K(() => {
			Y(r, I(t).label), i !== (i = I(t).value) && (n.value = (n.__value = i) ?? "");
		}), J(e, n);
	}), n(we), u(we), n(Se);
	var Te = $(Se, 2), De = R(Te);
	B(De, { name: "pin" });
	var Oe = $(De);
	E(Oe), n(Te);
	var ke = $(Te, 2), Ae = R(ke);
	B(Ae, { name: "calendar" });
	var je = $(Ae, 2);
	{
		let e = Z(() => !!a() && a().recurring);
		tn(je, {
			get cal() {
				return i.cal;
			},
			get disabled() {
				return I(e);
			},
			get value() {
				return x.calendar;
			},
			set value(e) {
				x.calendar = e;
			}
		});
	}
	n(ke);
	var Me = $(ke, 2), Ne = (e) => {
		var t = Bn(), r = R(t);
		B(r, { name: "people" });
		var i = $(r), o = R(i), s = $(o), c = X(s);
		n(i), n(t), K((e) => {
			Y(o, `${e ?? ""} `), Y(c, `· organised by ${a()?.organizer?.name ?? a()?.organizer?.email ?? ""}`);
		}, [() => (a()?.attendees ?? []).map((e) => e.name ?? e.email).join(", ")]), J(e, t);
	}, Pe = (e) => {
		var t = Vn(), i = R(t);
		B(i, { name: "people" });
		var a = $(i);
		E(a), n(t), r(a, () => I(T), (e) => Q(T, e)), J(e, t);
	};
	e(Me, (e) => {
		I(A) ? e(Ne) : e(Pe, -1);
	});
	var Fe = $(Me, 2), Ie = R(Fe);
	B(Ie, { name: "text" });
	var Le = $(Ie);
	c(Le), n(Fe);
	var Re = $(Fe, 2), ze = X(Re), Be = $(Re, 2), Ve = (e) => {
		var t = Hn(), n = X(t, !0);
		K(() => Y(n, I(N))), J(e, t);
	};
	e(Be, (e) => {
		I(N) && e(Ve);
	});
	var He = $(Be, 2), Ue = $(R(He), 2), We = $(Ue, 2);
	n(He), n(V), K((e) => {
		le = p(V, 1, "ed svelte-aeatm8", null, le, { bare: b() === "dialog" }), d(V, "role", b() === "sheet" ? "dialog" : "form"), d(V, "aria-label", a() ? "Edit event" : "New event"), d(V, "aria-modal", b() === "sheet" ? "true" : void 0), Y(ze, `Times in your zone: ${Intl.DateTimeFormat().resolvedOptions().timeZone ?? ""}${e ?? ""}`), We.disabled = !I(F).length;
	}, [() => a()?.tzid && a().tzid !== Intl.DateTimeFormat().resolvedOptions().timeZone ? ` · written in ${a().tzid}` : ""]), W("keydown", V, ae), r(fe, () => x.summary, (e) => x.summary = e), W("change", G, oe), r(G, () => x.sday, (e) => x.sday = e), r(ye, () => x.eday, (e) => x.eday = e), Ee(xe, () => x.all_day, (e) => x.all_day = e), D(we, () => x.rrule, (e) => x.rrule = e), r(Oe, () => x.location, (e) => x.location = e), r(Le, () => x.description, (e) => x.description = e), W("click", Ue, function(...e) {
		i.onclose?.apply(this, e);
	}), W("click", We, ie), J(t, z), o();
}
F([
	"click",
	"keydown",
	"change"
]);
// plugins/stable/dav/ui/src/Toasts.svelte
var Kn = M("<button class=\"svelte-osdry5\"> </button>"), qn = M("<button class=\"svelte-osdry5\">Undo</button>"), Jn = M("<div><span class=\"text svelte-osdry5\"> </span> <!> <!> <button class=\"x svelte-osdry5\" aria-label=\"Close\">×</button></div>"), Yn = M("<div class=\"toasts svelte-osdry5\" aria-live=\"polite\"></div>"), Xn = {
	hash: "svelte-osdry5",
	code: ".toasts.svelte-osdry5 {position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:60;display:grid;gap:8px;justify-items:center;pointer-events:none;width:min(560px, calc(100% - 32px));}.toast.svelte-osdry5 {pointer-events:auto;display:flex;align-items:center;gap:12px;padding:9px 10px 9px 14px;border-radius:var(--radius);background:var(--heading);color:var(--bg);box-shadow:var(--shadow-md, var(--shadow-sm));max-width:100%; animation: svelte-osdry5-in 120ms var(--ease);}.toast.error.svelte-osdry5 {background:var(--red);color:#fff;}.text.svelte-osdry5 {min-width:0;overflow-wrap:anywhere;}button.svelte-osdry5 {all:unset;cursor:pointer;font-weight:700;color:var(--accent);padding:2px 6px;border-radius:var(--radius-sm);}.error.svelte-osdry5 button:where(.svelte-osdry5) {color:#fff;text-decoration:underline;}button.svelte-osdry5:hover {background:color-mix(in srgb, currentColor 14%, transparent);}button.svelte-osdry5:focus-visible {outline:2px solid currentColor;}.x.svelte-osdry5 {color:inherit;opacity:0.7;font-weight:400;}\n  @keyframes svelte-osdry5-in { from { opacity: 0; transform: translateY(6px); } }\n  @media (prefers-reduced-motion: reduce) {.toast.svelte-osdry5 { animation: none;} }"
};
function Zn(t, r) {
	y(r, !0), k(t, Xn);
	var i = Yn();
	O(i, 21, () => r.cal.toasts, (e) => e.id, (t, i) => {
		var a = Jn();
		let o;
		var s = R(a), c = X(s, !0), l = $(s, 2), u = (e) => {
			var t = Kn(), n = X(t, !0);
			K(() => Y(n, I(i).action.label)), W("click", t, async () => {
				r.cal.dismiss(I(i).id), await I(i).action?.run();
			}), J(e, t);
		};
		e(l, (e) => {
			I(i).action && e(u);
		});
		var f = $(l, 2), m = (e) => {
			var t = qn();
			W("click", t, async () => {
				r.cal.dismiss(I(i).id), await I(i).undo?.();
			}), J(e, t);
		};
		e(f, (e) => {
			I(i).undo && e(m);
		});
		var h = $(f, 2);
		n(a), K(() => {
			o = p(a, 1, "toast svelte-osdry5", null, o, { error: I(i).kind === "error" }), d(a, "role", I(i).kind === "error" ? "alert" : "status"), Y(c, I(i).text);
		}), W("click", h, () => r.cal.dismiss(I(i).id)), J(t, a);
	}), n(i), J(t, i), o();
}
F(["click"]);
// plugins/stable/dav/ui/src/keys.ts
var Qn = (e) => (t) => t.setView(e), $n = [
	{
		id: "day",
		title: "Day",
		group: "Views",
		keys: "d, 1",
		run: Qn("day")
	},
	{
		id: "week",
		title: "Week",
		group: "Views",
		keys: "w, 2",
		run: Qn("week")
	},
	{
		id: "workweek",
		title: "Work week",
		group: "Views",
		keys: "x, 3",
		run: Qn("workweek")
	},
	{
		id: "month",
		title: "Month",
		group: "Views",
		keys: "m, 4",
		run: Qn("month")
	},
	{
		id: "agenda",
		title: "Agenda (schedule)",
		group: "Views",
		keys: "a, 5",
		run: Qn("agenda")
	},
	{
		id: "year",
		title: "Year",
		group: "Views",
		keys: "y, 6",
		run: Qn("year")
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
function er(e) {
	let t = e.key.toLowerCase(), n = e.key.length === 1 && !/[a-z0-9]/i.test(e.key);
	return [...[
		e.ctrlKey || e.metaKey ? "ctrl" : "",
		e.altKey ? "alt" : "",
		e.shiftKey && !n ? "shift" : ""
	].filter(Boolean), t].join("+");
}
var tr = new Map($n.flatMap((e) => (e.keys ?? "").split(",").map((e) => e.trim()).filter(Boolean).map((t) => [t, e])));
function nr(e) {
	return e ? e.split(",").map((e) => e.trim()).filter(Boolean).slice(0, 2).map((e) => e.replace("ctrl+", "Ctrl+").replace("shift+", "⇧").replace("arrowright", "→").replace("arrowleft", "←").replace("escape", "Esc").replace("enter", "Enter").replace("delete", "Del").replace("backspace", "⌫").replace(/^(⇧)?([a-z])$/, (e, t, n) => t ? `⇧${n.toUpperCase()}` : n)) : [];
}
// plugins/stable/dav/ui/src/Shortcuts.svelte
var rr = M("<kbd class=\"svelte-17nm084\"> </kbd>"), ir = M("<div class=\"row svelte-17nm084\"><span> </span><span class=\"keys svelte-17nm084\"></span></div>"), ar = M("<section><h3 class=\"svelte-17nm084\"> </h3> <!></section>"), or = M("<div class=\"scrim svelte-17nm084\" role=\"presentation\"></div> <div class=\"sheet svelte-17nm084\" role=\"dialog\" aria-label=\"Keyboard shortcuts\" aria-modal=\"true\"><header class=\"svelte-17nm084\"><h2 class=\"svelte-17nm084\">Keyboard shortcuts</h2><button class=\"x svelte-17nm084\" aria-label=\"Close\">×</button></header> <div class=\"cols svelte-17nm084\"></div> <p class=\"hint svelte-17nm084\">Drag on the grid to make an event, drag one to move it, its lower edge to resize (15-minute steps). Esc cancels a drag.</p></div>", 1), sr = {
	hash: "svelte-17nm084",
	code: ".scrim.svelte-17nm084 {position:absolute;inset:0;background:color-mix(in srgb, var(--bg) 50%, transparent);z-index:70;}.sheet.svelte-17nm084 {position:absolute;z-index:71;left:50%;top:50%;transform:translate(-50%, -50%);width:min(760px, calc(100% - 32px));max-height:calc(100% - 40px);overflow:auto;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, 0 8px 30px rgba(0,0,0,.3));padding:14px 18px;}header.svelte-17nm084 {display:flex;align-items:center;}h2.svelte-17nm084 {margin:0;flex:1;font-size:1.1em;color:var(--heading);}h3.svelte-17nm084 {margin:10px 0 4px;font-size:0.75em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);}.cols.svelte-17nm084 {display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:4px 24px;}.row.svelte-17nm084 {display:flex;justify-content:space-between;gap:8px;padding:3px 0;color:var(--text-muted);}.keys.svelte-17nm084 {display:flex;gap:4px;}kbd.svelte-17nm084 {font:600 0.85em var(--font-mono);padding:1px 6px;border-radius:var(--radius-sm);border:1px solid var(--border-strong);background:var(--bg);color:var(--text);}.hint.svelte-17nm084 {color:var(--text-faint);font-size:0.86em;margin:12px 0 0;}.x.svelte-17nm084 {all:unset;cursor:pointer;font-size:1.3em;padding:0 6px;color:var(--text-muted);}"
};
function cr(e, t) {
	y(t, !0), k(e, sr);
	let r = [...new Set($n.map((e) => e.group))];
	var i = or(), a = j(i), s = $(a, 2), c = R(s), l = $(R(c));
	n(c);
	var u = $(c, 2);
	O(u, 20, () => r, (e) => e, (e, t) => {
		var r = ar(), i = R(r), a = X(i, !0), o = $(i, 2);
		O(o, 17, () => $n.filter((e) => e.group === t && e.keys), (e) => e.id, (e, t) => {
			var r = ir(), i = R(r), a = X(i, !0), o = $(i);
			O(o, 20, () => nr(I(t).keys), (e) => e, (e, t) => {
				var n = rr(), r = X(n, !0);
				K(() => Y(r, t)), J(e, n);
			}), n(o), n(r), K(() => Y(a, I(t).title)), J(e, r);
		}), n(r), K(() => Y(a, t)), J(e, r);
	}), n(u), H(2), n(s), W("click", a, function(...e) {
		t.onclose?.apply(this, e);
	}), W("click", l, function(...e) {
		t.onclose?.apply(this, e);
	}), J(e, i), o();
}
F(["click"]);
// plugins/stable/dav/ui/src/App.svelte
var lr = M("<button class=\"tool svelte-1i74804\" title=\"Side panel (s)\" aria-label=\"Side panel\"><!></button>"), ur = M("<span class=\"spin svelte-1i74804\" aria-label=\"Working\"></span>"), dr = M("<option> </option>"), fr = M("<select class=\"vsel svelte-1i74804\" aria-label=\"View\"></select>"), pr = M("<button> </button>"), mr = M("<div class=\"seg svelte-1i74804\" role=\"group\" aria-label=\"View\"></div>"), hr = M("<button class=\"tool svelte-1i74804\" title=\"Sync now (r)\" aria-label=\"Sync\"><!></button> <button class=\"tool svelte-1i74804\" title=\"All commands (Ctrl+K)\" aria-label=\"All commands\"><!></button>", 1), gr = M("<span class=\"qprev svelte-1i74804\"><b class=\"svelte-1i74804\"> </b> </span>"), _r = M("<div class=\"quick svelte-1i74804\"><!> <input placeholder=\"lunch with Ana tomorrow 13:00 · examen 15 nov · réunion lundi à 10h @ D3\" aria-label=\"Quick add\" class=\"svelte-1i74804\"/> <!> <!> <button class=\"atlas-btn primary\">Add</button> <button class=\"tool qclose svelte-1i74804\" title=\"Hide quick add (Esc)\" aria-label=\"Hide quick add\"><!></button></div>"), vr = M("<div class=\"placing svelte-1i74804\" role=\"status\"><span class=\"tbox svelte-1i74804\" aria-hidden=\"true\"></span> <span class=\"ptext svelte-1i74804\">Time-block <b> </b>: drag over the hours it takes, or click where it starts</span> <button class=\"atlas-btn\">Cancel</button></div>"), yr = M("<aside class=\"side svelte-1i74804\" aria-label=\"Calendars\"><!></aside>"), br = M("<div class=\"atlas-notice error\"> <div class=\"actions\"><button class=\"atlas-btn\">Try again</button><button class=\"atlas-btn\">Settings…</button></div></div>"), xr = M("<div class=\"atlas-notice\">No calendar account yet: add one in Settings (its server address, user name and app password; as many as you have) — or subscribe to a public calendar there.<div class=\"actions\"><button class=\"atlas-btn primary\">Settings…</button></div></div>"), Sr = M("<button class=\"fab svelte-1i74804\" aria-label=\"New event\" title=\"New event (c)\"><!></button>"), Cr = M("<div class=\"popscrim svelte-1i74804\" role=\"presentation\"></div> <!>", 1), wr = M("<div tabindex=\"-1\" role=\"application\" aria-label=\"Calendar\"><header class=\"top svelte-1i74804\"><!> <button class=\"atlas-btn today svelte-1i74804\" title=\"Today (t)\">Today</button> <div class=\"nav svelte-1i74804\"><button class=\"tool svelte-1i74804\" title=\"Previous (k)\" aria-label=\"Previous\"><!></button> <button class=\"tool svelte-1i74804\" title=\"Next (j)\" aria-label=\"Next\"><!></button></div> <h1 class=\"svelte-1i74804\"> </h1> <!> <span class=\"grow svelte-1i74804\"></span> <div><!> <input aria-label=\"Search events\" class=\"svelte-1i74804\"/></div> <!> <button aria-label=\"Quick add\"><!></button> <!></header> <!> <!> <div class=\"body svelte-1i74804\"><!> <main class=\"view svelte-1i74804\"><!> <!></main></div> <!> <!> <!> <!> <!></div>"), Tr = {
	hash: "svelte-1i74804",
	code: ".calendar.svelte-1i74804:focus {outline:none;}.calendar.svelte-1i74804 {position:relative;height:100%;display:grid;grid-template-rows:auto auto 1fr;color:var(--text);background:var(--bg);font-size:calc(14px * var(--ui-scale, 1));container-type:inline-size;overflow:hidden;}.top.svelte-1i74804 {grid-row:1;display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--border);min-width:0;}h1.svelte-1i74804 {margin:0 0 0 4px;font-size:1.2em;font-weight:600;color:var(--heading);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:6em;flex:0 1 auto;}.nav.svelte-1i74804 {display:flex;}.grow.svelte-1i74804 {flex:1;}.today.svelte-1i74804 {flex:none;}.tool.svelte-1i74804 {all:unset;cursor:pointer;padding:6px;border-radius:var(--radius-sm);color:var(--text-muted);display:grid;place-items:center;min-width:24px;min-height:24px;flex:none;}.tool.svelte-1i74804:hover {background:var(--bg-hover);color:var(--text);}.tool.on.svelte-1i74804 {background:var(--bg-hover);color:var(--accent);}.qclose.svelte-1i74804 {margin-left:-4px;}.tool.svelte-1i74804:focus-visible, .seg.svelte-1i74804 button:where(.svelte-1i74804):focus-visible, .fab.svelte-1i74804:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}.search.svelte-1i74804 {display:flex;align-items:center;gap:6px;background:var(--bg-hover);border:1px solid transparent;border-radius:var(--radius);padding:0 8px;color:var(--text-faint);width:200px;flex:0 1 auto;min-width:70px;}.search.svelte-1i74804:focus-within, .search.on.svelte-1i74804 {border-color:var(--accent);background:var(--bg);color:var(--text);}.search.svelte-1i74804 input:where(.svelte-1i74804) {all:unset;flex:1;min-width:0;padding:6px 0;color:var(--text);}.search.svelte-1i74804 input:where(.svelte-1i74804)::placeholder {color:var(--text-faint);}.seg.svelte-1i74804 {display:flex;border:1px solid var(--border-strong);border-radius:var(--radius-sm);overflow:hidden;flex:none;}.seg.svelte-1i74804 button:where(.svelte-1i74804) {all:unset;cursor:pointer;padding:4px 10px;font-size:0.86em;color:var(--text-muted);}.seg.svelte-1i74804 button:where(.svelte-1i74804) + button:where(.svelte-1i74804) {border-left:1px solid var(--border);}.seg.svelte-1i74804 button:where(.svelte-1i74804):hover {background:var(--bg-hover);color:var(--text);}.seg.svelte-1i74804 button.on:where(.svelte-1i74804) {background:var(--accent-soft);color:var(--accent-strong);font-weight:600;}.vsel.svelte-1i74804 {appearance:none;-webkit-appearance:none;font:inherit;color:var(--text);background-color:var(--bg);border:1px solid var(--border-strong);border-radius:var(--radius-sm);padding:4px 26px 4px 8px;flex:none;background-image:linear-gradient(45deg, transparent 50%, var(--text-muted) 50%), linear-gradient(135deg, var(--text-muted) 50%, transparent 50%);background-position:calc(100% - 14px) 50%, calc(100% - 9px) 50%;background-size:5px 5px;background-repeat:no-repeat;}.spin.svelte-1i74804 {width:12px;height:12px;border-radius:50%;border:2px solid var(--border-strong);border-top-color:var(--accent); animation: svelte-1i74804-spin 0.8s linear infinite;flex:none;}\n  @keyframes svelte-1i74804-spin { to { transform: rotate(360deg); } }\n  @media (prefers-reduced-motion: reduce) {.spin.svelte-1i74804 { animation: none;} }.quick.svelte-1i74804 {grid-row:2;display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--border);background:var(--bg-alt);color:var(--accent-strong);min-width:0;flex-wrap:wrap;}.quick.svelte-1i74804 input:where(.svelte-1i74804) {all:unset;flex:1 1 260px;min-width:0;color:var(--text);font-size:1.02em;padding:4px 0;}.quick.svelte-1i74804 input:where(.svelte-1i74804)::placeholder {color:var(--text-faint);}.qprev.svelte-1i74804 {color:var(--text-muted);font-size:0.9em;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.qprev.svelte-1i74804 b:where(.svelte-1i74804) {color:var(--text);}.body.svelte-1i74804 {grid-row:3;display:flex;min-height:0;}.placing.svelte-1i74804 {grid-row:2;display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--border);background:var(--accent-soft);color:var(--text);min-width:0;flex-wrap:wrap;}.ptext.svelte-1i74804 {flex:1 1 240px;min-width:0;overflow-wrap:anywhere;}.placing.svelte-1i74804 .tbox:where(.svelte-1i74804) {width:11px;height:11px;border:1.5px solid var(--accent-strong);border-radius:3px;flex:none;box-sizing:border-box;}.side.svelte-1i74804 {flex:none;width:248px;border-right:1px solid var(--border);background:var(--bg-alt);min-height:0;}.view.svelte-1i74804 {flex:1;min-width:0;min-height:0;position:relative;display:flex;flex-direction:column;}.view.svelte-1i74804 > * {flex:1;min-height:0;}.view.svelte-1i74804 > .atlas-notice {flex:none;margin:10px 14px;}.popscrim.svelte-1i74804 {position:absolute;inset:0;z-index:49;}.fab.svelte-1i74804 {all:unset;cursor:pointer;position:absolute;right:18px;bottom:22px;z-index:40;width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:var(--accent);color:var(--accent-fg);box-shadow:var(--shadow-md, 0 6px 18px rgba(0,0,0,.3));}.narrow.svelte-1i74804 .top:where(.svelte-1i74804) {flex-wrap:wrap;row-gap:6px;padding:8px;}.narrow.svelte-1i74804 h1:where(.svelte-1i74804) {order:10;flex-basis:100%;margin:0;font-size:1.05em;}.narrow.svelte-1i74804 .search:where(.svelte-1i74804) {width:auto;flex:1 1 60px;min-width:60px;}\n  @container (max-width: 1100px) {.seg.svelte-1i74804 button:where(.svelte-1i74804) {padding:4px 7px;} }"
};
function Er(t, i) {
	y(i, !0), k(t, Tr);
	let a = new Ne(i.atlas), s = C(1200), c = C(void 0);
	fe(() => I(c) ? a.steps.attach(I(c)) : void 0);
	let f = C(!0), _ = C(!1), v = C(void 0), w = C(""), T = C(!1), D = C(""), ee = C(void 0), A = C(null), te = C(""), M = C(null), N = C(null), P = Z(() => I(s) < 700), ne = Z(() => !I(P) && I(s) >= 900 && I(f)), F = Z(() => a.shown());
	fe(() => {
		a.narrow !== I(P) && (a.narrow = I(P), a.load());
	});
	let re = [
		["day", "Day"],
		["week", "Week"],
		["workweek", "Work week"],
		["month", "Month"],
		["agenda", "Agenda"],
		["year", "Year"]
	], ie = Z(() => I(M)?.e ?? null), ae = () => I(c)?.getBoundingClientRect() ?? new DOMRect(0, 0, I(s), 800);
	function L(e, t) {
		e.day ? i.atlas.open(e.day.path, e.day.line) : (Q(M, {
			e,
			at: t
		}, !0), Q(N, null));
	}
	function oe(e, t) {
		if (typeof i.atlas.shell.popMenu != "function") return;
		let n = t.currentTarget.getBoundingClientRect();
		if (e.day) {
			i.atlas.shell.popMenu(t, [], {
				path: e.day.path,
				openLabel: "Open the day's note"
			});
			return;
		}
		let r = e.task?.path ?? Ce(e) ?? void 0, o = e.task, s = o && o.line != null && o.props.from !== "note" ? [
			...a.canTick ? [{
				label: "Done",
				icon: "check",
				run: () => void a.tick(o)
			}] : [],
			{
				label: "Time-block…",
				icon: "clock",
				run: () => a.startPlacing(o)
			},
			...a.canDeleteTask ? [null, {
				label: "Delete the task",
				icon: "trash",
				danger: !0,
				run: () => void a.deleteTask(o)
			}] : []
		] : [], c = o ? s : [
			{
				label: "Show",
				icon: "calendar",
				run: () => L(e, n)
			},
			{
				label: "Edit…",
				icon: "pen",
				disabled: !e.writable,
				run: () => pe(e)
			},
			{
				label: "Duplicate",
				icon: "copy",
				run: () => void a.duplicate(e)
			},
			null,
			{
				label: "Delete",
				icon: "trash",
				danger: !0,
				disabled: !e.writable,
				run: () => void a.remove(e)
			}
		];
		i.atlas.shell.popMenu(t, c, {
			path: r,
			openLabel: "Open its note"
		});
	}
	function z(e, t, n, r) {
		a.newCalendar() ? Q(M, {
			draft: {
				start: e,
				end: t,
				all_day: n
			},
			at: r
		}, !0) : a.toast(a.configured ? "No calendar of your accounts takes new events (all read-only?)" : "Add a calendar account in Settings first", "error");
	}
	function de() {
		let e = new Date(a.cursor), t = /* @__PURE__ */ new Date(), n = new Date(e.getFullYear(), e.getMonth(), e.getDate(), t.getHours() + 1, 0);
		Q(N, {
			start: g(n),
			end: g(new Date(n.getTime() + 36e5)),
			allDay: !1
		}, !0), Q(M, null);
	}
	function pe(e = I(M)?.e) {
		if (!e) return;
		if (!e.writable) {
			a.toast(`${e.calendar_name || "This calendar"} is read-only`, "error");
			return;
		}
		let t = Ne.fields(e);
		Q(N, {
			e,
			start: t.start,
			end: t.end,
			allDay: e.all_day
		}, !0), Q(M, null);
	}
	function me(e, t) {
		let n = I(M)?.draft;
		n && (Q(N, n.all_day ? {
			start: b(n.start),
			end: b(U(n.end, -1)),
			allDay: !0,
			title: e,
			calendar: t
		} : {
			start: g(n.start),
			end: g(n.end),
			allDay: !1,
			title: e,
			calendar: t
		}, !0), Q(M, null));
	}
	function he() {
		I(_) ? Q(_, !1) : a.placing ? a.placing = null : I(N) ? Q(N, null) : I(M) ? Q(M, null) : I(T) ? Q(T, !1) : a.results && (Q(w, ""), a.search(""));
	}
	function q() {
		i.atlas.pick({
			placeholder: "Go to a date… (2026-12-01, 15 nov, next monday)",
			tag: "Calendar",
			items: [{
				value: b(/* @__PURE__ */ new Date()),
				title: "Today"
			}, {
				value: b(U(/* @__PURE__ */ new Date(), 7)),
				title: "In a week"
			}],
			typed: (e) => `Go to “${e}”`,
			onpick: async (e, t) => {
				if (!t) a.go(/* @__PURE__ */ new Date(`${e}T12:00`));
				else try {
					let t = await G(i.atlas, "quick", { text: e });
					a.go(/* @__PURE__ */ new Date(`${t.start.slice(0, 10)}T12:00`));
				} catch (e) {
					a.toast(e.message, "error");
				}
			}
		});
	}
	function ge() {
		i.atlas.pick({
			placeholder: "Do what? (every command of the Calendar pane)",
			tag: "Calendar",
			items: $n.filter((e) => e.id !== "palette").map((e) => ({
				value: e.id,
				title: e.title,
				detail: nr(e.keys).join("  ·  ") || void 0,
				section: e.group
			})),
			onpick: (e) => $n.find((t) => t.id === e)?.run(a, be)
		});
	}
	function _e() {
		Q(T, !0), Q(te, a.newCalendar() ?? "", !0), Q(M, null), setTimeout(() => I(ee)?.focus(), 0);
	}
	function ve() {
		Q(T, !1), Q(D, ""), Q(A, null), I(c)?.focus({ preventScroll: !0 });
	}
	function ye() {
		I(T) ? ve() : _e();
	}
	let be = {
		create: de,
		quick: ye,
		edit: () => pe(),
		remove: () => {
			let e = I(M)?.e;
			e?.task ? (Q(M, null), a.deleteTask(e.task)) : e?.writable && (Q(M, null), a.remove(e));
		},
		focusSearch: () => {
			I(v)?.focus(), I(v)?.select();
		},
		help: () => Q(_, !I(_)),
		palette: ge,
		goto: q,
		back: he,
		sidebar: () => Q(f, !I(f))
	};
	function Se(e) {
		let t = e.target;
		if (t.closest("input, textarea, select, [contenteditable=true]")) return;
		if (e.key === "Escape" && I(T) && I(c)?.contains(t)) {
			e.preventDefault(), e.stopPropagation(), ve();
			return;
		}
		if (!I(c) || !(I(c).contains(t) || t === document.body || t.classList.contains("dv-content-container") && t.contains(I(c))) || [
			"shift",
			"control",
			"alt",
			"meta"
		].includes(e.key.toLowerCase())) return;
		let n = tr.get(er(e));
		n && (n.id !== "delete" && n.id !== "edit" || I(M)?.e) && (e.preventDefault(), e.stopPropagation(), n.run(a, be));
	}
	let we;
	function Te() {
		clearTimeout(we), we = setTimeout(async () => {
			if (!I(D).trim()) Q(A, null);
			else try {
				Q(A, await G(i.atlas, "quick", { text: I(D) }), !0);
			} catch {
				Q(A, null);
			}
		}, 120);
	}
	async function Ee() {
		if (!I(D).trim()) return;
		let e = I(A) ?? await G(i.atlas, "quick", { text: I(D) });
		Q(T, !1), Q(D, ""), Q(A, null), await a.create({
			summary: e.title || "(no title)",
			start: e.start,
			end: e.end,
			all_day: e.all_day,
			rrule: e.rrule,
			location: e.location,
			calendar: I(te) || void 0
		}) && a.go(/* @__PURE__ */ new Date(`${e.start.slice(0, 10)}T12:00`));
	}
	let De = Z(() => {
		let e = I(A);
		if (!e) return "";
		let t = new Date(e.all_day ? `${e.start}T00:00` : e.start), n = new Date(e.all_day ? `${e.end}T00:00` : e.end), r = t.toLocaleDateString(void 0, {
			weekday: "short",
			day: "numeric",
			month: "short"
		}), i = (e) => V(e, a.h12);
		return e.all_day ? `${r} · all day` : `${r} · ${i(t)} – ${i(n)}`;
	}), Oe;
	function ke() {
		clearTimeout(Oe), Oe = setTimeout(() => void a.search(I(w)), 160);
	}
	l(() => {
		I(c)?.focus({ preventScroll: !0 }), (async () => {
			await a.loadSources(), await a.load(), a.sync(!1);
		})();
		let e = [i.atlas.helper.on("changed", () => {
			a.loadSources(), a.later();
		}), i.atlas.helper.on("moved", (e) => {
			for (let t of e.moved ?? []) a.offerMove(t);
		})], t = setInterval(() => a.now = /* @__PURE__ */ new Date(), 3e4), n = (e) => {
			let t = e.detail ?? {};
			t.date ? a.go(/* @__PURE__ */ new Date(`${t.date}T12:00`), t.view) : t.view && a.setView(t.view), t.quick && _e(), t.create && de(), t.place && a.startPlacing(t.place);
		};
		window.addEventListener("atlas-calendar:show", n);
		let r = window.__atlasCalendarShow;
		return r && (n(new CustomEvent("x", { detail: r })), window.__atlasCalendarShow = void 0), () => {
			e.forEach((e) => e()), clearInterval(t), window.removeEventListener("atlas-calendar:show", n);
		};
	});
	var Ae = wr();
	xe("keydown", se, Se);
	let je;
	var Me = R(Ae), Pe = R(Me), Fe = (e) => {
		var t = lr(), r = R(t);
		B(r, { name: "menu" }), n(t), W("click", t, () => Q(f, !I(f))), J(e, t);
	};
	e(Pe, (e) => {
		I(P) || e(Fe);
	});
	var Ie = $(Pe, 2), Le = $(Ie, 2), Re = R(Le), ze = R(Re);
	B(ze, { name: "back" }), n(Re);
	var Be = $(Re, 2), Ve = R(Be);
	B(Ve, { name: "right" }), n(Be), n(Le);
	var He = $(Le, 2), Ue = X(He, !0), We = $(He, 2), Ge = (e) => {
		var t = ur();
		K(() => d(t, "title", a.syncing ? "Syncing with the server" : "Reading")), J(e, t);
	};
	e(We, (e) => {
		(a.loading || a.syncing) && e(Ge);
	});
	var Ke = $(We, 4);
	let qe;
	var Je = R(Ke);
	B(Je, {
		name: "search",
		size: 15
	});
	var Ye = $(Je, 2);
	E(Ye), h(Ye, (e) => Q(v, e), () => I(v)), n(Ke);
	var Xe = $(Ke, 2), Ze = (e) => {
		var t = fr();
		O(t, 21, () => re, ([e, t]) => e, (e, t) => {
			var n = Z(() => le(I(t), 2));
			let r = () => I(n)[0], i = () => I(n)[1];
			var a = dr(), o = X(a, !0), s = {};
			K(() => {
				Y(o, i()), s !== (s = r()) && (a.value = (a.__value = s) ?? "");
			}), J(e, a);
		}), n(t);
		var r;
		u(t), K(() => {
			r !== (r = a.view) && (t.value = (t.__value = r) ?? "", m(t, r));
		}), W("change", t, (e) => a.setView(e.currentTarget.value)), J(e, t);
	}, Qe = (e) => {
		var t = mr();
		O(t, 21, () => re, ([e, t]) => e, (e, t) => {
			var n = Z(() => le(I(t), 2));
			let r = () => I(n)[0], i = () => I(n)[1];
			var o = pr();
			let s;
			var c = X(o, !0);
			K((e) => {
				d(o, "title", `${i() ?? ""} (${e ?? ""})`), s = p(o, 1, "svelte-1i74804", null, s, { on: a.view === r() }), Y(c, i());
			}, [() => $n.find((e) => e.id === r())?.keys?.split(",")[0]]), W("click", o, () => a.setView(r())), J(e, o);
		}), n(t), J(e, t);
	};
	e(Xe, (e) => {
		I(s) < 980 ? e(Ze) : e(Qe, -1);
	});
	var $e = $(Xe, 2);
	let et;
	var nt = R($e);
	B(nt, { name: "sparkle" }), n($e);
	var rt = $($e, 2), it = (e) => {
		var t = hr(), r = j(t), i = R(r);
		B(i, { name: "refresh" }), n(r);
		var o = $(r, 2), s = R(o);
		B(s, { name: "keyboard" }), n(o), W("click", r, () => a.sync(!0)), W("click", o, ge), J(e, t);
	};
	e(rt, (e) => {
		I(P) || e(it);
	}), n(Me);
	var at = $(Me, 2), ot = (t) => {
		var i = _r(), o = R(i);
		B(o, {
			name: "sparkle",
			size: 15
		});
		var s = $(o, 2);
		E(s), h(s, (e) => Q(ee, e), () => I(ee));
		var c = $(s, 2), l = (e) => {
			var t = gr(), r = R(t), i = X(r, !0), a = $(r);
			n(t), K(() => {
				Y(i, I(A).title || "(no title)"), Y(a, ` · ${I(De) ?? ""}${I(A).rrule ? " · repeats" : ""}${I(A).location ? ` · ${I(A).location}` : ""}`);
			}), J(e, t);
		};
		e(c, (e) => {
			I(A) && e(l);
		});
		var u = $(c, 2), d = (e) => {
			tn(e, {
				get cal() {
					return a;
				},
				compact: !0,
				get value() {
					return I(te);
				},
				set value(e) {
					Q(te, e, !0);
				}
			});
		};
		e(u, (e) => {
			I(te) && e(d);
		});
		var f = $(u, 2), p = $(f, 2), m = R(p);
		B(m, {
			name: "x",
			size: 14
		}), n(p), n(i), K((e) => f.disabled = e, [() => !I(D).trim()]), W("input", s, Te), W("keydown", s, (e) => {
			e.key === "Enter" ? (e.preventDefault(), Ee()) : e.key === "Escape" && (e.stopPropagation(), ve());
		}), r(s, () => I(D), (e) => Q(D, e)), W("click", f, Ee), W("click", p, ve), J(t, i);
	};
	e(at, (e) => {
		I(T) && e(ot);
	});
	var st = $(at, 2), ct = (e) => {
		var t = vr(), r = $(R(t), 2), i = $(R(r)), o = X(i, !0);
		H(), n(r);
		var s = $(r, 2);
		n(t), K(() => Y(o, a.placing.title)), W("click", s, () => a.placing = null), J(e, t);
	};
	e(st, (e) => {
		a.placing && e(ct);
	});
	var lt = $(st, 2), ut = R(lt), dt = (e) => {
		var t = yr();
		tt(R(t), {
			get cal() {
				return a;
			},
			oncreate: de
		}), n(t), J(e, t);
	};
	e(ut, (e) => {
		I(ne) && e(dt);
	});
	var ft = $(ut, 2), pt = R(ft), mt = (e) => {
		var t = br(), r = R(t, !0), o = $(r), s = R(o), c = $(s);
		n(o), n(t), K(() => Y(r, a.error)), W("click", s, () => a.load()), W("click", c, () => i.atlas.plugin.openSettings()), J(e, t);
	}, ht = (e) => {
		var t = xr(), r = $(R(t)), a = X(r);
		n(t), W("click", a, () => i.atlas.plugin.openSettings()), J(e, t);
	};
	e(pt, (e) => {
		a.error ? e(mt) : !a.configured && !a.sources.length && e(ht, 1);
	});
	var gt = $(pt, 2), _t = (e) => {
		{
			let t = Z(() => ue(/* @__PURE__ */ new Date())), n = Z(() => ue(/* @__PURE__ */ new Date()));
			Ut(e, {
				get cal() {
					return a;
				},
				get events() {
					return a.results;
				},
				get from() {
					return I(t);
				},
				get to() {
					return I(n);
				},
				get selected() {
					return I(ie);
				},
				onselect: L,
				onmenu: oe,
				search: !0
			});
		}
	}, vt = (e) => {
		{
			let t = Z(() => a.days());
			At(e, {
				get cal() {
					return a;
				},
				get days() {
					return I(t);
				},
				get selected() {
					return I(ie);
				},
				onselect: L,
				onmenu: oe,
				oncreate: z
			});
		}
	}, bt = (e) => {
		{
			let t = Z(() => a.shownEvents()), n = Z(() => a.range().from), r = Z(() => a.range().to);
			Ut(e, {
				get cal() {
					return a;
				},
				get events() {
					return I(t);
				},
				get from() {
					return I(n);
				},
				get to() {
					return I(r);
				},
				get selected() {
					return I(ie);
				},
				onselect: L,
				onmenu: oe
			});
		}
	}, xt = (e) => {
		Xt(e, { get cal() {
			return a;
		} });
	}, St = (e) => {
		var t = ce(), n = j(t);
		x(n, () => I(F) + a.range().from.getTime(), (e) => {
			{
				let t = Z(() => a.days());
				yt(e, {
					get cal() {
						return a;
					},
					get days() {
						return I(t);
					},
					get selected() {
						return I(ie);
					},
					onselect: L,
					onmenu: oe,
					oncreate: z
				});
			}
		}), J(e, t);
	};
	e(gt, (e) => {
		a.results ? e(_t) : I(F) === "month" ? e(vt, 1) : I(F) === "agenda" ? e(bt, 2) : I(F) === "year" ? e(xt, 3) : e(St, -1);
	}), n(ft), n(lt);
	var Ct = $(lt, 2), wt = (e) => {
		var t = Sr(), r = R(t);
		B(r, {
			name: "plus",
			size: 22
		}), n(t), W("click", t, de), J(e, t);
	};
	e(Ct, (e) => {
		I(P) && e(wt);
	});
	var Tt = $(Ct, 2), Et = (e) => {
		var t = Cr(), n = j(t), r = $(n, 2);
		x(r, () => I(M), (e) => {
			{
				let t = Z(() => I(M).e ?? null), n = Z(() => I(M).draft ?? null), r = Z(ae);
				Pn(e, {
					get cal() {
						return a;
					},
					get e() {
						return I(t);
					},
					get draft() {
						return I(n);
					},
					get at() {
						return I(M).at;
					},
					get box() {
						return I(r);
					},
					onedit: () => pe(),
					onmore: me,
					onclose: () => Q(M, null)
				});
			}
		}), W("click", n, () => Q(M, null)), J(e, t);
	};
	e(Tt, (e) => {
		I(M) && e(Et);
	});
	var Dt = $(Tt, 2), Ot = (e) => {
		{
			let t = Z(() => I(N).e ?? null), n = Z(() => I(N).title ?? ""), r = Z(() => I(N).calendar ?? "");
			Gn(e, {
				get cal() {
					return a;
				},
				get e() {
					return I(t);
				},
				get start() {
					return I(N).start;
				},
				get end() {
					return I(N).end;
				},
				get allDay() {
					return I(N).allDay;
				},
				get title() {
					return I(n);
				},
				get calendar() {
					return I(r);
				},
				onclose: () => Q(N, null)
			});
		}
	};
	e(Dt, (e) => {
		I(N) && e(Ot);
	});
	var kt = $(Dt, 2), jt = (e) => {
		cr(e, { onclose: () => Q(_, !1) });
	};
	e(kt, (e) => {
		I(_) && e(jt);
	}), Zn($(kt, 2), { get cal() {
		return a;
	} }), n(Ae), h(Ae, (e) => Q(c, e), () => I(c)), K((e, t) => {
		je = p(Ae, 1, "calendar svelte-1i74804", null, je, { narrow: I(P) }), d(He, "title", e), Y(Ue, t), qe = p(Ke, 1, "search svelte-1i74804", null, qe, { on: !!I(w) }), d(Ye, "placeholder", I(P) ? "" : "Search events"), et = p($e, 1, "tool svelte-1i74804", null, et, { on: I(T) }), d($e, "title", I(T) ? "Hide quick add (Esc)" : "Quick add in words (q)"), d($e, "aria-pressed", I(T));
	}, [() => a.title(), () => a.title()]), W("pointerdown", Ae, (e) => {
		e.target.closest("input, textarea, select, button, [tabindex='0']") || I(c)?.focus({ preventScroll: !0 });
	}), W("click", Ie, () => a.today()), W("click", Re, () => a.step(-1)), W("click", Be, () => a.step(1)), W("input", Ye, ke), W("keydown", Ye, (e) => {
		e.key === "Escape" && (Q(w, ""), a.search(""), I(v)?.blur());
	}), r(Ye, () => I(w), (e) => Q(w, e)), W("click", $e, ye), S(Ae, "clientWidth", (e) => Q(s, e)), J(t, Ae), o();
}
F([
	"pointerdown",
	"click",
	"input",
	"keydown",
	"change"
]);
// plugins/stable/dav/ui/src/NewEvent.svelte
var Dr = M("<div class=\"none svelte-19uhe47\"><p class=\"svelte-19uhe47\">No calendar to write to: add an account (CalDAV, or Outlook / Microsoft 365) in the Calendar's settings.</p> <button class=\"atlas-btn\">Open its settings</button></div>"), Or = M("<p class=\"none svelte-19uhe47\">Loading the calendars…</p>"), kr = {
	hash: "svelte-19uhe47",
	code: ".none.svelte-19uhe47 {padding:16px;display:grid;gap:10px;justify-items:start;color:var(--text-muted);margin:0;}.none.svelte-19uhe47 p:where(.svelte-19uhe47) {margin:0;}"
};
function Ar(t, r) {
	y(r, !0), k(t, kr);
	let i = f(r, "seed", 19, () => ({})), a = L(() => new Ne(r.atlas));
	a.toast = (e, t) => r.atlas.toast("Calendar", e, t === "error" ? "error" : "success");
	let s = C(!1);
	a.loadSources().then(() => Q(s, !0));
	let c = /* @__PURE__ */ new Date(), l = new Date(c.getFullYear(), c.getMonth(), c.getDate(), c.getHours() + 1, 0);
	var u = ce(), d = j(u), p = (t) => {
		var o = ce(), s = j(o), c = (e) => {
			{
				let t = Z(() => g(l)), n = Z(() => g(new Date(l.getTime() + 36e5))), o = Z(() => i().title ?? ""), s = Z(() => i().guests ?? []), c = Z(() => i().description ?? "");
				Gn(e, {
					get cal() {
						return a;
					},
					get start() {
						return I(t);
					},
					get end() {
						return I(n);
					},
					allDay: !1,
					get title() {
						return I(o);
					},
					get guests() {
						return I(s);
					},
					get description() {
						return I(c);
					},
					frame: "dialog",
					get onclose() {
						return r.onclose;
					}
				});
			}
		}, u = Z(() => a.writable().length), d = (e) => {
			var t = Dr(), i = $(R(t), 2);
			n(t), W("click", i, () => r.atlas.plugin.openSettings()), J(e, t);
		};
		e(s, (e) => {
			I(u) ? e(c) : e(d, -1);
		}), J(t, o);
	}, m = (e) => {
		var t = Or();
		J(e, t);
	};
	e(d, (e) => {
		I(s) ? e(p) : e(m, -1);
	}), J(t, u), o();
}
F(["click"]);
// plugins/stable/dav/ui/src/view.ts
function jr(e, t) {
	let n = i(t.arg);
	if (n) {
		let r = ie(Ar, {
			target: e,
			props: {
				atlas: t,
				seed: n,
				onclose: () => t.pane?.close?.()
			}
		});
		return () => me(r);
	}
	e.style.height = "100%";
	let r = ie(Er, {
		target: e,
		props: { atlas: t }
	});
	return () => me(r);
}
export { jr as default };
