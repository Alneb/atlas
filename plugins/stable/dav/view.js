import { $ as e, A as t, B as n, C as r, Ct as i, D as a, Dt as o, E as s, Et as c, F as l, G as u, I as d, J as f, K as p, L as m, M as h, N as g, O as _, Ot as v, P as y, Q as b, R as x, S, St as C, T as w, Tt as T, U as E, V as D, W as ee, X as O, Y as k, Z as te, _ as A, _t as j, at as ne, b as M, bt as N, c as P, ct as F, d as I, dt as re, et as L, f as R, ft as z, g as ie, gt as B, h as ae, ht as V, i as H, it as U, j as W, k as oe, kt as se, l as ce, lt as le, m as G, mt as ue, n as de, nt as K, o as fe, ot as pe, p as q, pt as me, q as J, r as he, rt as ge, s as _e, st as Y, t as ve, tt as ye, u as be, ut as X, v as xe, vt as Z, w as Se, wt as Ce, xt as Q, y as we, yt as $, z as Te } from "./ui-lib/layout.js";
// ui/src/lib/pane-nav.ts
var Ee = globalThis.atlasPaneNav ??= [];
function De(e, t, n) {
	let r = {
		el: e,
		step: t,
		can: n
	};
	return Ee.push(r), () => {
		let e = Ee.indexOf(r);
		e >= 0 && Ee.splice(e, 1);
	};
}
var Oe = class {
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
		return De(e, (e) => this.step(e), (e) => this.can(e));
	}
}, ke = "notes", Ae = (e) => {
	try {
		return localStorage.getItem(`atlas-calendar-${e}`);
	} catch {
		return null;
	}
}, je = (e, t) => {
	try {
		localStorage.setItem(`atlas-calendar-${e}`, t);
	} catch {}
}, Me = class {
	atlas;
	#e = Q($([]));
	get sources() {
		return X(this.#e);
	}
	set sources(e) {
		N(this.#e, e, !0);
	}
	#t = Q($([]));
	get accounts() {
		return X(this.#t);
	}
	set accounts(e) {
		N(this.#t, e, !0);
	}
	#n = Q($([]));
	get events() {
		return X(this.#n);
	}
	set events(e) {
		N(this.#n, e, !0);
	}
	#r = Q("week");
	get view() {
		return X(this.#r);
	}
	set view(e) {
		N(this.#r, e, !0);
	}
	#i = Q($(A(Ae("span")) ? Ae("span") : "60days"));
	get span() {
		return X(this.#i);
	}
	set span(e) {
		N(this.#i, e, !0);
	}
	#a = Q($(_(/* @__PURE__ */ new Date())));
	get cursor() {
		return X(this.#a);
	}
	set cursor(e) {
		N(this.#a, e, !0);
	}
	#o = Q(!0);
	get loading() {
		return X(this.#o);
	}
	set loading(e) {
		N(this.#o, e, !0);
	}
	#s = Q(!1);
	get syncing() {
		return X(this.#s);
	}
	set syncing(e) {
		N(this.#s, e, !0);
	}
	#c = Q("");
	get error() {
		return X(this.#c);
	}
	set error(e) {
		N(this.#c, e, !0);
	}
	#l = Q(!0);
	get configured() {
		return X(this.#l);
	}
	set configured(e) {
		N(this.#l, e, !0);
	}
	#u = Q(null);
	get write() {
		return X(this.#u);
	}
	set write(e) {
		N(this.#u, e, !0);
	}
	#d = Q($(Ae("last")));
	get last() {
		return X(this.#d);
	}
	set last(e) {
		N(this.#d, e, !0);
	}
	#f = Q($([]));
	get hidden() {
		return X(this.#f);
	}
	set hidden(e) {
		N(this.#f, e, !0);
	}
	#p = Q($({}));
	get colors() {
		return X(this.#p);
	}
	set colors(e) {
		N(this.#p, e, !0);
	}
	#m = Q($([]));
	get toasts() {
		return X(this.#m);
	}
	set toasts(e) {
		N(this.#m, e, !0);
	}
	#h = Q(null);
	get results() {
		return X(this.#h);
	}
	set results(e) {
		N(this.#h, e, !0);
	}
	#g = Q("");
	get query() {
		return X(this.#g);
	}
	set query(e) {
		N(this.#g, e, !0);
	}
	#_ = Q($(/* @__PURE__ */ new Date()));
	get now() {
		return X(this.#_);
	}
	set now(e) {
		N(this.#_, e, !0);
	}
	#v = Q($([]));
	get tasks() {
		return X(this.#v);
	}
	set tasks(e) {
		N(this.#v, e, !0);
	}
	#y = Q(null);
	get placing() {
		return X(this.#y);
	}
	set placing(e) {
		N(this.#y, e, !0);
	}
	#b = Q(!1);
	get narrow() {
		return X(this.#b);
	}
	set narrow(e) {
		N(this.#b, e, !0);
	}
	seq = 0;
	timer;
	constructor(e) {
		this.atlas = e;
		let t = e.plugin.settings;
		this.view = Ae("view") ?? String(t.default_view ?? "week"), this.hidden = (t.hidden ?? []).slice();
		for (let e of t.colors ?? []) {
			let t = e.lastIndexOf(":");
			t > 0 && (this.colors[e.slice(0, t).trim()] = e.slice(t + 1).trim());
		}
	}
	get settings() {
		return this.atlas.plugin.settings;
	}
	get first() {
		return h(this.settings.week_start);
	}
	get h12() {
		return ae(this.settings.time_format);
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
				let e = oe(t, this.first);
				return {
					from: e,
					to: P(e, 6)
				};
			}
			case "workweek": {
				let e = oe(t, 1);
				return {
					from: e,
					to: P(e, 4)
				};
			}
			case "month": {
				let e = oe(new Date(t.getFullYear(), t.getMonth(), 1), this.first);
				return {
					from: e,
					to: P(e, 41)
				};
			}
			case "agenda": return be(this.span, t, this.first);
			case "year": return {
				from: new Date(t.getFullYear(), 0, 1),
				to: new Date(t.getFullYear(), 11, 31)
			};
		}
	}
	days() {
		let { from: e, to: t } = this.range(), n = [];
		for (let r = e; r <= t; r = P(r, 1)) n.push(r);
		return n;
	}
	colorOf(e) {
		if (e === "notes") return this.colors.notes ?? this.colors.Notes ?? "var(--accent)";
		if (e === "tasks") return this.colors.tasks ?? "#14b8a6";
		let t = this.sources.find((t) => t.id === e);
		return this.colors[e] ?? this.colors[t?.name ?? ""] ?? t?.shown_color ?? t?.color ?? ie(e);
	}
	isHidden(e, t = e) {
		return this.hidden.includes(e) || this.hidden.includes(t);
	}
	async loadSources() {
		try {
			let e = await R(this.atlas, "watch", {}, 30);
			this.sources = e.sources, this.accounts = e.accounts ?? [], this.write = e.write, this.configured = e.configured;
		} catch (e) {
			this.error = e.message;
		}
	}
	async load(e = !1) {
		let { from: t, to: n } = this.range(), r = ++this.seq;
		e || (this.loading = !0);
		try {
			let e = this.sources.filter((e) => !this.isHidden(e.id, e.name)).map((e) => e.id), [i, a] = await Promise.all([R(this.atlas, "range", {
				from: g(t),
				to: g(n),
				sources: e,
				notes: this.showNotes && !this.isHidden("notes", "Notes")
			}, 60), this.isHidden("tasks", "Tasks") ? Promise.resolve([]) : this.deadlines(g(t), g(n))]);
			if (r !== this.seq) return;
			this.events = i.events, this.tasks = a, this.error = "";
		} catch (e) {
			r === this.seq && (this.error = e.message);
		} finally {
			r === this.seq && (this.loading = !1);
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
					end: g(P(t, 1)),
					all_day: !0,
					recurring: !1,
					free: !0,
					calendar: _e,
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
		return this.tasks.length ? [...this.events, ...this.tasks] : this.events;
	}
	startPlacing(e) {
		this.placing = e, (this.shown() === "month" || this.shown() === "agenda" || this.shown() === "year") && this.setView("week");
	}
	async timeBlock(e, t) {
		let n = this.placing;
		if (this.placing = null, !n) return !1;
		let r = this.newCalendar() ?? void 0;
		try {
			let i = await R(this.atlas, "time_block", {
				summary: n.title,
				start: W(e),
				end: W(t),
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
					let n = await R(this.atlas, "move_tasks", { note: e.note });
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
			let t = await R(this.atlas, "refresh", { force: e }, 300);
			await this.loadSources(), t.changed && await this.load(!0), t.errors.length && this.toast(t.errors[0], "error");
		} catch (e) {
			this.error ||= e.message;
		} finally {
			this.syncing = !1;
		}
	}
	steps = new Oe(() => this.spot(), (e) => {
		this.cursor = new Date(e.day), this.view = e.view, je("view", e.view), this.results = null, this.load();
	});
	spot() {
		return {
			view: this.view,
			day: this.cursor.getTime()
		};
	}
	setView(e) {
		let t = this.spot();
		this.view = e, je("view", e), this.results = null, this.load(), this.steps.left(t);
	}
	setSpan(e) {
		this.span = e, je("span", e), this.load();
	}
	go(e, t) {
		let n = this.spot();
		this.cursor = _(e), t ? this.steps.unrecorded(() => this.setView(t)) : this.load(), this.steps.left(n);
	}
	today() {
		this.go(/* @__PURE__ */ new Date());
	}
	step(e) {
		let t = this.cursor, n = {
			day: () => P(t, e),
			week: () => P(t, 7 * e),
			workweek: () => P(t, 7 * e),
			month: () => ce(new Date(t.getFullYear(), t.getMonth(), 1), e),
			agenda: () => P(t, I(this.span) * e),
			year: () => new Date(t.getFullYear() + e, t.getMonth(), 1)
		}[this.shown()]();
		this.go(n);
	}
	title(e = this.shown()) {
		let { from: t, to: n } = this.range(e), r = this.cursor;
		if (e === "day" || e === "agenda" && s(t, n)) return r.toLocaleDateString(void 0, {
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
		e && (this.last = e, je("last", e));
	}
	async addLocalCalendar(e, t) {
		try {
			let n = e ?? await we(this.atlas.plugin.settings, (e) => this.atlas.plugin.saveSettings(e)), r = await R(this.atlas, "new_calendar", {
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
				await R(this.atlas, "undo", { id: e }), this.toast(`${t} undone`);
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
			let r = await R(this.atlas, "create", {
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
			let i = await R(this.atlas, "update", {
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
			return await R(this.atlas, "respond", {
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
				let n = await R(this.atlas, "delete", {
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
		let t = G(e), n = q(e), r = e.all_day ? {
			start: g(t),
			end: g(n)
		} : {
			start: W(t),
			end: W(n)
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
			this.results = (await R(this.atlas, "search", { q: e })).events;
		} catch (e) {
			this.toast(e.message, "error");
		}
	}
	static fields(e) {
		let t = G(e), n = q(e);
		return e.all_day ? {
			start: g(t),
			end: g(P(n, -1))
		} : {
			start: W(t),
			end: W(n)
		};
	}
}, Ne = U("<span class=\"h svelte-1jq00cd\"> </span>"), Pe = U("<button> </button>"), Fe = U("<button class=\"link svelte-1jq00cd\">Set it up…</button>"), Ie = U("<h3 class=\"svelte-1jq00cd\">Calendars</h3> <ul class=\"svelte-1jq00cd\"><li class=\"none svelte-1jq00cd\"> <!></li></ul>", 1), Le = U("<span class=\"err svelte-1jq00cd\">!</span>"), Re = U("<button class=\"tool hadd svelte-1jq00cd\" title=\"New calendar (a .ics file in the vault)\"><!></button>"), ze = U("<input class=\"newcal svelte-1jq00cd\" placeholder=\"Calendar name, Enter\"/>"), Be = ne("<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 6.5l2.2 2.2L9.5 3.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>"), Ve = U("<span class=\"ro svelte-1jq00cd\" title=\"A subscription: read-only\"><!></span>"), He = U("<span class=\"ro svelte-1jq00cd\" title=\"Read-only\">ro</span>"), Ue = U("<button class=\"pc svelte-1jq00cd\" role=\"option\"></button>"), We = U("<div class=\"palette svelte-1jq00cd\" role=\"listbox\" aria-label=\"Colours\"></div>"), Ge = U("<li class=\"svelte-1jq00cd\"><button class=\"cal svelte-1jq00cd\" role=\"checkbox\"><span><!></span> <span class=\"name svelte-1jq00cd\"> </span> <!> <!></button> <button class=\"tool small svelte-1jq00cd\" title=\"Colour\"><span class=\"swatch svelte-1jq00cd\"></span></button> <!></li>"), Ke = U("<li class=\"none svelte-1jq00cd\"> </li>"), qe = U("<h3 class=\"svelte-1jq00cd\"> <!><!></h3> <!> <ul class=\"svelte-1jq00cd\"></ul>", 1), Je = U("<li class=\"svelte-1jq00cd\"><button class=\"cal svelte-1jq00cd\" role=\"checkbox\" title=\"Notes marked important: true with due: / event:\"><span><!></span> <span class=\"name svelte-1jq00cd\">Important notes</span></button></li>"), Ye = U("<input class=\"newcal svelte-1jq00cd\" placeholder=\"New calendar's name, Enter\" aria-label=\"New calendar's name\"/>"), Xe = U("<button class=\"link add svelte-1jq00cd\" title=\"A calendar kept in the vault (calendars/&lt;name>.ics), readable by any calendar app\"><!>New calendar</button>"), Ze = U("<div class=\"side svelte-1jq00cd\"><button class=\"create atlas-btn primary svelte-1jq00cd\"><!>Create</button> <div class=\"mini svelte-1jq00cd\" aria-label=\"Pick a day\"><div class=\"mhead svelte-1jq00cd\"><span class=\"mtitle svelte-1jq00cd\"> </span> <button class=\"tool svelte-1jq00cd\" aria-label=\"Previous month\"><!></button> <button class=\"tool svelte-1jq00cd\" aria-label=\"Next month\"><!></button></div> <div class=\"mgrid svelte-1jq00cd\"><!> <!></div></div> <!> <!> <h3 class=\"svelte-1jq00cd\">In the vault</h3> <ul class=\"svelte-1jq00cd\"><li class=\"svelte-1jq00cd\"><button class=\"cal svelte-1jq00cd\" role=\"checkbox\" title=\"Open tasks with a 📅 or ⏳ date and notes with due:, on their day (click one to time-block it)\"><span><!></span> <span class=\"name svelte-1jq00cd\">Tasks &amp; deadlines</span></button></li> <!></ul> <!> <button class=\"link add svelte-1jq00cd\"><!>Connect an account or subscribe…</button></div>"), Qe = {
	hash: "svelte-1jq00cd",
	code: ".side.svelte-1jq00cd {height:100%;overflow-y:auto;padding:12px 10px 24px;display:flex;flex-direction:column;gap:4px;box-sizing:border-box;}.create.svelte-1jq00cd {display:inline-flex;align-items:center;gap:6px;align-self:flex-start;margin:0 0 10px 4px;padding:7px 16px;}.mini.svelte-1jq00cd {padding:0 2px 10px;}.mhead.svelte-1jq00cd {display:flex;align-items:center;gap:2px;padding:0 0 4px 6px;}.mtitle.svelte-1jq00cd {flex:1;font-weight:600;font-size:0.9em;color:var(--heading);}.mgrid.svelte-1jq00cd {display:grid;grid-template-columns:repeat(7, 1fr);gap:1px;}.h.svelte-1jq00cd {font-size:0.68em;color:var(--text-faint);text-align:center;padding:2px 0;}.d.svelte-1jq00cd {all:unset;cursor:pointer;text-align:center;font-size:0.76em;line-height:24px;border-radius:999px;font-variant-numeric:tabular-nums;color:var(--text-muted);position:relative;}.d.svelte-1jq00cd:hover {background:var(--bg-hover);color:var(--text);}.d.other.svelte-1jq00cd {color:var(--text-faint);}.d.on.svelte-1jq00cd {background:var(--accent-soft);color:var(--accent-strong);border-radius:0;}.d.busy.svelte-1jq00cd::after {content:\"\";position:absolute;left:50%;bottom:2px;width:3px;height:3px;border-radius:50%;background:currentColor;transform:translateX(-50%);opacity:0.6;}.d.today.svelte-1jq00cd {background:var(--accent);color:var(--accent-fg);font-weight:700;border-radius:999px;}.d.svelte-1jq00cd:focus-visible, .cal.svelte-1jq00cd:focus-visible, .tool.svelte-1jq00cd:focus-visible, .pc.svelte-1jq00cd:focus-visible, .link.svelte-1jq00cd:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}h3.svelte-1jq00cd {margin:10px 6px 2px;font-size:0.72em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);font-weight:600;}ul.svelte-1jq00cd {list-style:none;margin:0;padding:0;display:grid;gap:1px;}li.svelte-1jq00cd {position:relative;display:flex;align-items:center;}.cal.svelte-1jq00cd {all:unset;flex:1;min-width:0;cursor:pointer;display:flex;align-items:center;gap:9px;padding:5px 6px;border-radius:var(--radius-sm);color:var(--text);font-size:0.9em;}.cal.svelte-1jq00cd:hover {background:var(--bg-hover);}.box.svelte-1jq00cd {width:14px;height:14px;border-radius:4px;background:var(--c);border:2px solid var(--c);box-sizing:border-box;display:grid;place-items:center;color:#fff;flex:none;}.box.off.svelte-1jq00cd {background:transparent;}.name.svelte-1jq00cd {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.err.svelte-1jq00cd {color:var(--red);font-weight:700;}.ro.svelte-1jq00cd {color:var(--text-faint);font-size:0.75em;}.tool.svelte-1jq00cd {all:unset;cursor:pointer;padding:5px;border-radius:var(--radius-sm);color:var(--text-muted);display:grid;place-items:center;min-width:24px;min-height:24px;box-sizing:border-box;}.tool.svelte-1jq00cd:hover {background:var(--bg-hover);color:var(--text);}.small.svelte-1jq00cd {opacity:0;}li.svelte-1jq00cd:hover .small:where(.svelte-1jq00cd), .small.svelte-1jq00cd:focus-visible {opacity:1;}.swatch.svelte-1jq00cd {width:10px;height:10px;border-radius:50%;background:var(--c);}.palette.svelte-1jq00cd {position:absolute;right:0;top:100%;z-index:20;display:grid;grid-template-columns:repeat(6, 22px);gap:6px;padding:8px;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, 0 8px 24px rgba(0,0,0,.25));}.pc.svelte-1jq00cd {all:unset;cursor:pointer;width:22px;height:22px;border-radius:50%;background:var(--c);}.pc[aria-selected=\"true\"].svelte-1jq00cd {box-shadow:0 0 0 2px var(--bg-elev), 0 0 0 4px var(--c);}.none.svelte-1jq00cd {color:var(--text-faint);font-size:0.85em;padding:4px 6px;gap:6px;flex-wrap:wrap;}.link.svelte-1jq00cd {all:unset;cursor:pointer;color:var(--accent);font-size:0.85em;display:inline-flex;align-items:center;gap:4px;}.add.svelte-1jq00cd {margin:10px 6px 0;}h3.svelte-1jq00cd {display:flex;align-items:center;gap:4px;}.hadd.svelte-1jq00cd {margin-left:auto;min-width:20px;min-height:20px;padding:2px;text-transform:none;}.newcal.svelte-1jq00cd {margin:2px 6px 4px;padding:4px 8px;font:inherit;font-size:0.88em;background:var(--bg);color:var(--text);border:1px solid var(--accent);border-radius:var(--radius-sm);outline:none;}"
};
function $e(e, t) {
	c(t, !0), f(e, Qe);
	let r = Q($(/* @__PURE__ */ new Date()));
	me(() => {
		N(r, new Date(t.cal.cursor.getFullYear(), t.cal.cursor.getMonth(), 1), !0);
	});
	let a = C(() => {
		let e = oe(X(r), t.cal.first);
		return Array.from({ length: 42 }, (t, n) => P(e, n));
	}), l = C(() => X(a).slice(0, 7).map((e) => e.toLocaleDateString(void 0, { weekday: "narrow" }))), u = (e) => {
		let n = t.cal.range();
		return e >= n.from && e <= n.to;
	}, d = C(() => new Set(t.cal.events.map((e) => e.start.slice(0, 10)))), m = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`, h = [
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
	], g = Q(null), _ = C(() => [...t.cal.byAccount().map((e) => ({
		title: e.account.name,
		error: e.account.error ?? void 0,
		items: e.items,
		local: !!e.account.local
	})), {
		title: "Subscriptions",
		error: void 0,
		items: t.cal.sources.filter((e) => e.kind === "ics"),
		local: !1
	}]), y = C(() => !t.cal.accounts.length), x = C(() => t.cal.showNotes), S = Q(null), w = Q("");
	async function E(e) {
		let n = X(w).trim();
		N(S, null), N(w, ""), n && await t.cal.addLocalCalendar(e || null, n);
	}
	function ee(e) {
		return e.error ? `${e.name} — ${e.error}` : e.writable ? e.name : `${e.name} (read-only)`;
	}
	var te = Ze(), A = V(te), ne = V(A);
	H(ne, {
		name: "plus",
		size: 15
	}), o(), v(A);
	var M = Z(A, 2), I = V(M), re = V(I), R = j(re, !0), ie = Z(re, 2), ae = V(ie);
	H(ae, {
		name: "back",
		size: 14
	}), v(ie);
	var U = Z(ie, 2), W = V(U);
	H(W, {
		name: "right",
		size: 14
	}), v(U), v(I);
	var se = Z(I, 2), G = V(se);
	k(G, 17, () => X(l), O, (e, t) => {
		var n = Ne(), r = j(n, !0);
		z(() => L(r, X(t))), K(e, n);
	});
	var ue = Z(G, 2);
	k(ue, 17, () => X(a), (e) => e.getTime(), (e, n) => {
		var i = Pe();
		let a;
		var o = j(i, !0);
		z((e, t, n, r, s) => {
			a = J(i, 1, "d svelte-1jq00cd", null, a, {
				other: e,
				today: t,
				on: n,
				busy: r
			}), L(o, s);
		}, [
			() => X(n).getMonth() !== X(r).getMonth(),
			() => s(X(n), t.cal.now),
			() => u(X(n)),
			() => X(d).has(m(X(n))),
			() => X(n).getDate()
		]), F("click", i, () => t.cal.go(X(n))), K(e, i);
	}), v(se), v(M);
	var de = Z(M, 2), fe = (e) => {
		var n = Ie(), r = Z(B(n), 2), i = V(r), a = V(i, !0), o = Z(a), s = (e) => {
			var n = Fe();
			F("click", n, () => t.cal.atlas.plugin.openSettings()), K(e, n);
		};
		b(o, (e) => {
			t.cal.configured || e(s);
		}), v(i), v(r), z(() => L(a, t.cal.configured ? t.cal.error ? "Not read: see the message beside." : "Reading the server…" : "No account yet.")), K(e, n);
	};
	b(de, (e) => {
		X(y) && e(fe);
	});
	var pe = Z(de, 2);
	k(pe, 17, () => X(_), (e) => e.title, (e, r) => {
		var a = ge(), o = B(a), s = (e) => {
			var a = qe(), o = B(a), s = V(o, !0), c = Z(s), l = (e) => {
				var t = Le();
				z(() => D(t, "title", X(r).error)), K(e, t);
			};
			b(c, (e) => {
				X(r).error && e(l);
			});
			var u = Z(c), d = (e) => {
				var t = Re(), n = V(t);
				H(n, {
					name: "plus",
					size: 12
				}), v(t), z(() => D(t, "aria-label", `New calendar in ${X(r).title ?? ""}`)), F("click", t, () => {
					N(S, X(r).title, !0), N(w, "");
				}), K(e, t);
			};
			b(u, (e) => {
				X(r).local && e(d);
			}), v(o);
			var f = Z(o, 2), m = (e) => {
				var t = ze();
				n(t), i(t, !0), F("keydown", t, (e) => {
					e.key === "Enter" ? E(X(r).title) : e.key === "Escape" && N(S, null);
				}), le("blur", t, () => N(S, null)), Te(t, () => X(w), (e) => N(w, e)), K(e, t);
			};
			b(f, (e) => {
				X(S) === X(r).title && e(m);
			});
			var _ = Z(f, 2);
			k(_, 21, () => X(r).items, (e) => e.id, (e, n) => {
				var r = Ge(), i = V(r), a = V(i);
				let o, s;
				var c = V(a), l = (e) => {
					var t = Be();
					K(e, t);
				}, u = C(() => !t.cal.isHidden(X(n).id, X(n).name));
				b(c, (e) => {
					X(u) && e(l);
				}), v(a);
				var d = Z(a, 2), f = j(d, !0), m = Z(d, 2), _ = (e) => {
					var t = Le();
					z(() => D(t, "title", X(n).error)), K(e, t);
				};
				b(m, (e) => {
					X(n).error && e(_);
				});
				var y = Z(m, 2), x = (e) => {
					var t = Ve(), n = V(t);
					H(n, {
						name: "rss",
						size: 12
					}), v(t), K(e, t);
				}, S = (e) => {
					var t = He();
					K(e, t);
				};
				b(y, (e) => {
					X(n).kind === "ics" ? e(x) : X(n).writable || e(S, 1);
				}), v(i);
				var w = Z(i, 2), T = V(w);
				let E;
				v(w);
				var O = Z(w, 2), te = (e) => {
					var r = We();
					k(r, 20, () => h, (e) => e, (e, r) => {
						var i = Ue();
						let a;
						z((e) => {
							D(i, "aria-selected", e), D(i, "aria-label", r), a = p(i, "", a, { "--c": r });
						}, [() => t.cal.colorOf(X(n).id) === r]), F("click", i, () => {
							t.cal.setColor(X(n).id, r), N(g, null);
						}), K(e, i);
					}), v(r), K(e, r);
				};
				b(O, (e) => {
					X(g) === X(n).id && e(te);
				}), v(r), z((e, t, r, c, l) => {
					D(i, "aria-checked", e), D(i, "title", t), o = J(a, 1, "box svelte-1jq00cd", null, o, { off: r }), s = p(a, "", s, { "--c": c }), L(f, X(n).name), D(w, "aria-label", `Colour of ${X(n).name ?? ""}`), E = p(T, "", E, { "--c": l });
				}, [
					() => !t.cal.isHidden(X(n).id, X(n).name),
					() => ee(X(n)),
					() => t.cal.isHidden(X(n).id, X(n).name),
					() => t.cal.colorOf(X(n).id),
					() => t.cal.colorOf(X(n).id)
				]), F("click", i, () => t.cal.toggle(X(n).id, X(n).name)), F("click", w, () => N(g, X(g) === X(n).id ? null : X(n).id, !0)), K(e, r);
			}, (e) => {
				var t = Ke(), n = j(t, !0);
				z(() => L(n, X(r).error ?? "Reading the server…")), K(e, t);
			}), v(_), z(() => {
				D(o, "title", X(r).error ?? X(r).title), L(s, X(r).title);
			}), K(e, a);
		};
		b(o, (e) => {
			(X(r).items.length || X(r).title !== "Subscriptions") && e(s);
		}), K(e, a);
	});
	var q = Z(pe, 4), he = V(q), Y = V(he), ve = V(Y);
	let ye, be;
	var xe = V(ve), Se = (e) => {
		var t = Be();
		K(e, t);
	}, Ce = C(() => !t.cal.isHidden(_e, "Tasks"));
	b(xe, (e) => {
		X(Ce) && e(Se);
	}), v(ve), o(2), v(Y), v(he);
	var we = Z(he, 2), Ee = (e) => {
		var n = Je(), r = V(n), i = V(r);
		let a, s;
		var c = V(i), l = (e) => {
			var t = Be();
			K(e, t);
		}, u = C(() => !t.cal.isHidden(ke, "Notes"));
		b(c, (e) => {
			X(u) && e(l);
		}), v(i), o(2), v(r), v(n), z((e, t, n) => {
			D(r, "aria-checked", e), a = J(i, 1, "box svelte-1jq00cd", null, a, { off: t }), s = p(i, "", s, { "--c": n });
		}, [
			() => !t.cal.isHidden(ke, "Notes"),
			() => t.cal.isHidden(ke, "Notes"),
			() => t.cal.colorOf(ke)
		]), F("click", r, () => t.cal.toggle(ke, "Notes")), K(e, n);
	};
	b(we, (e) => {
		X(x) && e(Ee);
	}), v(q);
	var De = Z(q, 2), Oe = (e) => {
		var t = Ye();
		n(t), i(t, !0), F("keydown", t, (e) => {
			e.key === "Enter" ? E("") : e.key === "Escape" && N(S, null);
		}), le("blur", t, () => N(S, null)), Te(t, () => X(w), (e) => N(w, e)), K(e, t);
	}, Ae = (e) => {
		var t = Xe(), n = V(t);
		H(n, {
			name: "plus",
			size: 13
		}), o(), v(t), F("click", t, () => {
			N(S, "\0new"), N(w, "");
		}), K(e, t);
	};
	b(De, (e) => {
		X(S) === "\0new" ? e(Oe) : e(Ae, -1);
	});
	var je = Z(De, 2), Me = V(je);
	H(Me, {
		name: "gear",
		size: 13
	}), o(), v(je), v(te), z((e, t, n, r) => {
		L(R, e), D(Y, "aria-checked", t), ye = J(ve, 1, "box svelte-1jq00cd", null, ye, { off: n }), be = p(ve, "", be, { "--c": r });
	}, [
		() => X(r).toLocaleDateString(void 0, {
			month: "long",
			year: "numeric"
		}),
		() => !t.cal.isHidden(_e, "Tasks"),
		() => t.cal.isHidden(_e, "Tasks"),
		() => t.cal.colorOf(_e)
	]), F("click", A, function(...e) {
		t.oncreate?.apply(this, e);
	}), F("click", ie, () => N(r, ce(X(r), -1), !0)), F("click", U, () => N(r, ce(X(r), 1), !0)), F("click", Y, () => t.cal.toggle(_e, "Tasks")), F("click", je, () => t.cal.atlas.plugin.openSettings()), K(e, te), T();
}
Y(["click", "keydown"]);
// plugins/stable/dav/ui/src/TimeGrid.svelte
var et = U("<button title=\"Open this day\"><span class=\"wd svelte-16enfn0\"> </span> <span class=\"num svelte-16enfn0\"> </span></button>"), tt = U("<div class=\"lanecell svelte-16enfn0\" role=\"button\" tabindex=\"-1\" aria-label=\"New all-day event\"></div>"), nt = U("<span class=\"tbox svelte-16enfn0\" aria-hidden=\"true\"></span>"), rt = U("<span class=\"dot svelte-16enfn0\" aria-hidden=\"true\"></span>"), it = U("<button><!><span class=\"bar-t svelte-16enfn0\"> </span></button>"), at = U("<div class=\"hl svelte-16enfn0\"> </div>"), ot = U("<span class=\"loc svelte-16enfn0\"> </span>"), st = U("<div class=\"grip svelte-16enfn0\" role=\"separator\" aria-label=\"Change the end\"></div>"), ct = U("<div role=\"button\" tabindex=\"0\"><span class=\"t svelte-16enfn0\"> </span> <span class=\"when svelte-16enfn0\"> </span> <!> <!></div>"), lt = U("<div class=\"ev slot-ghost svelte-16enfn0\"><span class=\"t svelte-16enfn0\"> </span> <span class=\"when svelte-16enfn0\"> </span></div>"), ut = U("<div class=\"now svelte-16enfn0\" aria-hidden=\"true\"></div>"), dt = U("<div role=\"gridcell\" tabindex=\"-1\"><!> <!> <!></div>"), ft = U("<div class=\"tg svelte-16enfn0\"><div class=\"head svelte-16enfn0\"><div class=\"gutter tz svelte-16enfn0\" title=\"Times in your zone\"></div> <!></div> <div class=\"lane svelte-16enfn0\"><div class=\"gutter label svelte-16enfn0\">all-day</div> <div class=\"lanecols svelte-16enfn0\"><!> <!></div></div> <div class=\"scroll svelte-16enfn0\"><div class=\"body svelte-16enfn0\"><div class=\"gutter hours svelte-16enfn0\"></div> <div class=\"cols svelte-16enfn0\" role=\"grid\" tabindex=\"-1\" aria-label=\"Hours\"></div></div></div></div>"), pt = {
	hash: "svelte-16enfn0",
	code: ".tg.svelte-16enfn0 {display:grid;grid-template-rows:auto auto 1fr;height:100%;min-height:0;--gutter: 56px;}.head.svelte-16enfn0, .lane.svelte-16enfn0 {display:grid;grid-template-columns:var(--gutter) 1fr;border-bottom:1px solid var(--border);}.head.svelte-16enfn0 {grid-template-columns:var(--gutter) repeat(var(--n), 1fr);}.gutter.svelte-16enfn0 {color:var(--text-faint);font-size:0.75em;}.tz.svelte-16enfn0 {align-self:end;padding:0 6px 6px;font-size:0.68em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.dayhead.svelte-16enfn0 {all:unset;cursor:pointer;display:flex;align-items:baseline;justify-content:center;gap:6px;padding:6px 2px;color:var(--text-muted);border-left:1px solid var(--border);min-width:0;}.dayhead.svelte-16enfn0:hover {background:var(--bg-hover);}.dayhead.svelte-16enfn0:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}.wd.svelte-16enfn0 {font-size:0.78em;text-transform:uppercase;letter-spacing:0.04em;}.num.svelte-16enfn0 {font-size:1.25em;font-weight:600;color:var(--heading);font-variant-numeric:tabular-nums;min-width:1.8em;text-align:center;border-radius:999px;}.dayhead.today.svelte-16enfn0 .wd:where(.svelte-16enfn0) {color:var(--accent-strong);}.dayhead.today.svelte-16enfn0 .num:where(.svelte-16enfn0) {background:var(--accent);color:var(--accent-fg);}.label.svelte-16enfn0 {align-self:center;padding:0 6px;text-align:right;}.lanecols.svelte-16enfn0 {display:grid;grid-template-columns:repeat(var(--n), 1fr);grid-auto-rows:22px;row-gap:2px;padding:3px 0;min-height:26px;max-height:120px;overflow-y:auto;}.lanecell.svelte-16enfn0 {grid-row:1 / span var(--rows);border-left:1px solid var(--border);cursor:cell;}.bar.svelte-16enfn0 {all:unset;box-sizing:border-box;cursor:pointer;z-index:1;margin:0 3px;padding:0 8px;border-radius:var(--radius-sm);background:color-mix(in srgb, var(--c) 26%, var(--bg));color:var(--text);font-size:0.82em;line-height:22px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:6px;border-left:3px solid var(--c);}\n  /* the title in its own box: a flex container's bare text is cut with no ellipsis (\"Reply to Mar\") */.bar-t.svelte-16enfn0 {min-width:0;overflow:hidden;text-overflow:ellipsis;}.bar.clipl.svelte-16enfn0 {border-top-left-radius:0;border-bottom-left-radius:0;margin-left:0;}.bar.clipr.svelte-16enfn0 {border-top-right-radius:0;border-bottom-right-radius:0;margin-right:0;}.dot.svelte-16enfn0 {width:6px;height:6px;border-radius:50%;background:var(--c);flex:none;}\n  /* a task of the Tasks & deadlines layer: its box, not an event's colour block */\n  /* a task of the Tasks & deadlines layer: an event's block in the layer's colour, with a box in front (it is a real\n     item of the day, not a placeholder: same tint and contrast as an event, even though it takes no time) */.bar.task.svelte-16enfn0 {background:color-mix(in srgb, var(--c) 26%, var(--bg));color:var(--text);}.bar.task.svelte-16enfn0:hover {background:color-mix(in srgb, var(--c) 34%, var(--bg));}.tbox.svelte-16enfn0 {width:10px;height:10px;border:1.5px solid var(--c);border-radius:3px;flex:none;box-sizing:border-box;background:var(--bg);}.scroll.svelte-16enfn0 {overflow-y:auto;min-height:0;position:relative;}.body.svelte-16enfn0 {position:relative;display:grid;grid-template-columns:var(--gutter) 1fr;height:calc(24 * var(--hour));}.hours.svelte-16enfn0 {position:relative;}.hl.svelte-16enfn0 {position:absolute;right:8px;transform:translateY(-50%);font-variant-numeric:tabular-nums;white-space:nowrap;}.cols.svelte-16enfn0 {display:grid;grid-template-columns:repeat(var(--n), 1fr);position:relative;touch-action:pan-y;}.col.svelte-16enfn0 {position:relative;border-left:1px solid var(--border);cursor:cell;min-width:0;background-image:repeating-linear-gradient(to bottom, var(--border) 0 1px, transparent 1px var(--hour)), repeating-linear-gradient(to bottom, transparent 0 calc(var(--hour) / 2), color-mix(in srgb, var(--border) 45%, transparent) calc(var(--hour) / 2) calc(var(--hour) / 2 + 1px), transparent calc(var(--hour) / 2 + 1px) var(--hour));}.col.weekend.svelte-16enfn0 {background-color:color-mix(in srgb, var(--bg-alt) 70%, transparent);}.ev.svelte-16enfn0 {position:absolute;box-sizing:border-box;container-type:inline-size;cursor:pointer;border-radius:var(--radius-sm);padding:2px 6px;overflow:hidden;display:flex;flex-direction:column;gap:0;font-size:0.8em;line-height:1.25;background:color-mix(in srgb, var(--c) 24%, var(--bg));border-left:3px solid var(--c);color:var(--text);box-shadow:0 0 0 1px var(--bg);touch-action:none;z-index:calc(1 + var(--depth, 0));}\n  /* drawn over a running event: opaque, with a ring of the page and a shadow so the one under it reads as a separate block */.ev.over.svelte-16enfn0 {box-shadow:0 0 0 1px var(--bg), var(--shadow-sm);}\n  /* a bar is an .ev too (selection, colours) but a grid item in a row: absolute dropped its grid-column (every bar on Monday), a column centred its words */.bar.ev.svelte-16enfn0 {position:relative;flex-direction:row;}.ev.svelte-16enfn0:hover {background:color-mix(in srgb, var(--c) 34%, var(--bg));}.ev.svelte-16enfn0:focus-visible, .ev.sel.svelte-16enfn0, .bar.sel.svelte-16enfn0, .bar.svelte-16enfn0:focus-visible {outline:2px solid var(--c);outline-offset:1px;z-index:40;}.ev.short.svelte-16enfn0 {flex-direction:row;gap:6px;align-items:baseline;}.ev.short.svelte-16enfn0 .t:where(.svelte-16enfn0) {flex:0 1 auto;min-width:2.5em;}.ev.short.svelte-16enfn0 .when:where(.svelte-16enfn0) {flex:0 100 auto;min-width:0;}.ev.ro.svelte-16enfn0 {cursor:default;}.ev.free.svelte-16enfn0 {background:color-mix(in srgb, var(--c) 10%, var(--bg));}.ev.cancel.svelte-16enfn0 .t:where(.svelte-16enfn0), .bar.cancel.svelte-16enfn0 {text-decoration:line-through;opacity:0.7;}.ev.ghosted.svelte-16enfn0 {opacity:0.35;}.t.svelte-16enfn0 {font-weight:600;overflow:hidden;text-overflow:ellipsis;min-width:0;overflow-wrap:anywhere;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;flex:none;}.ev.short.svelte-16enfn0 .t:where(.svelte-16enfn0) {display:block;white-space:nowrap;}.when.svelte-16enfn0, .loc.svelte-16enfn0 {color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums;}.grip.svelte-16enfn0 {position:absolute;left:0;right:0;bottom:0;height:7px;cursor:ns-resize;}.slot-ghost.svelte-16enfn0 {z-index:41;pointer-events:none;box-shadow:var(--shadow-md, 0 4px 16px rgba(0,0,0,.25));background:color-mix(in srgb, var(--c) 40%, var(--bg));}.now.svelte-16enfn0 {position:absolute;left:-1px;right:0;height:2px;background:var(--red);z-index:42;pointer-events:none;}.now.svelte-16enfn0::before {content:\"\";position:absolute;left:-5px;top:-4px;width:10px;height:10px;border-radius:50%;background:var(--red);}\n  /* narrow: the title alone (two lines when tall enough) rather than both cut — the rest is in the tooltip */\n  @container (max-width: 72px) {.when.svelte-16enfn0, .loc.svelte-16enfn0 {display:none;}\n  }\n  @media (prefers-reduced-motion: no-preference) {.ev.svelte-16enfn0 {transition:opacity 120ms var(--ease);} }"
};
function mt(e, n) {
	c(n, !0), f(e, pt);
	let i = l(n, "cal", 7), a = Q(void 0), o = Q(void 0), u = C(() => n.days.map((e) => ve(i().events, e))), m = C(() => de(i().shownEvents(), n.days)), h = C(() => Math.max(1, ...X(m).map((e) => e.row + 1))), g = Array.from({ length: 24 }, (e, t) => t), x = (e) => e === 0 ? "" : i().h12 ? new Date(2e3, 0, 1, e).toLocaleTimeString(void 0, {
		hour: "numeric",
		hour12: !0
	}) : String(e).padStart(2, "0"), S = C(() => i().now.getHours() * 60 + i().now.getMinutes()), w = (e) => n.selected !== null && n.selected.uid === e.uid && n.selected.rid === e.rid && n.selected.calendar === e.calendar, E = (e) => e.color ?? i().colorOf(e.calendar), ee = (e, t) => `calc(${e * 100}% + ${t}px)`, te = (e) => [
		e.summary || "(no title)",
		`${t(G(e), i().h12)} – ${t(q(e), i().h12)}`,
		e.location,
		e.calendar_name
	].filter(Boolean).join("\n");
	y(() => {
		let e = Number(i().settings.day_start ?? 8), t = n.days.some((e) => s(e, i().now)) ? Math.max(0, X(S) / 60 - 2) : e;
		X(a) && (X(a).scrollTop = Math.max(0, t * 48 - 8));
	});
	let A = Q(null), ne = (e) => Math.round(e / 15) * 15;
	function M(e) {
		let t = X(o).getBoundingClientRect();
		return {
			day: Math.min(n.days.length - 1, Math.max(0, Math.floor((e.clientX - t.left) / t.width * n.days.length))),
			min: Math.min(1440, Math.max(0, (e.clientY - t.top) / 48 * 60))
		};
	}
	function I(e, t, n, r = 0, i = 0) {
		if (e.button !== 0) return;
		e.stopPropagation();
		let a = M(e);
		if (t === "create") {
			let n = Math.floor(a.min / 15) * 15;
			N(A, {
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
		} else N(A, {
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
	function re(e) {
		if (!X(A) || !X(A).moved && Math.hypot(e.clientX - X(A).x0, e.clientY - X(A).y0) < 4) return;
		let t = M(e), n = X(A);
		if (n.moved = !0, n.kind === "create") {
			let e = ne(t.min);
			[n.from, n.to] = e >= n.grab ? [n.grab, Math.max(n.grab + 15, e)] : [e, n.grab + 15];
		} else if (n.kind === "move") {
			let e = ne(t.min - n.grab);
			n.day = t.day, n.from = Math.max(0, Math.min(1425, e)), n.to = n.from + n.len;
		} else n.to = Math.max(n.from + 15, ne(t.min));
		N(A, { ...n }, !0);
	}
	async function R(e) {
		if (X(ie)) return;
		let t = X(A);
		if (N(A, null), document.body.style.userSelect = "", !t) return;
		let r = (e, t) => new Date(n.days[e].getFullYear(), n.days[e].getMonth(), n.days[e].getDate(), 0, t);
		if (t.kind === "create") {
			if (i().placing) {
				i().timeBlock(r(t.day, t.from), r(t.day, t.to));
				return;
			}
			let e = X(o).getBoundingClientRect(), a = e.width / n.days.length;
			n.oncreate(r(t.day, t.from), r(t.day, t.to), !1, new DOMRect(e.left + t.day * a, e.top + t.from / 60 * 48, a, (t.to - t.from) / 60 * 48));
			return;
		}
		let a = (e.target.closest(".ev") ?? e.target).getBoundingClientRect(), s = t.e;
		if (!t.moved) {
			n.onselect(s, a);
			return;
		}
		if (!s.writable) {
			i().toast(`${s.calendar_name || "This calendar"} is read-only`, "error");
			return;
		}
		let c = r(t.day, t.from), l = r(t.day, t.to), u = await i().askScope(s, t.kind === "move" ? "Move" : "Change");
		if (!u) return;
		let d = (e) => String(e).padStart(2, "0"), f = (e) => `${e.getFullYear()}-${d(e.getMonth() + 1)}-${d(e.getDate())}T${d(e.getHours())}:${d(e.getMinutes())}`;
		await i().change(s, {
			start: f(c),
			end: f(l),
			from_start: s.start
		}, u, t.kind === "move" ? "Moved" : "Resized");
	}
	let ie = Q(null), B = !1, ae = (e) => !!e.task && e.task.done !== !0 && e.task.props.from !== "note" && e.task.line !== null;
	function H(e, t) {
		e.button === 0 && ae(t) && (N(ie, {
			t: t.task,
			x0: e.clientX,
			y0: e.clientY,
			moved: !1
		}, !0), window.addEventListener("pointermove", W), window.addEventListener("pointerup", oe, { once: !0 }));
	}
	let U = (e) => {
		let t = X(o)?.getBoundingClientRect(), n = X(a)?.getBoundingClientRect();
		return !!t && !!n && e.clientX >= t.left && e.clientX <= t.right && e.clientY >= n.top && e.clientY <= n.bottom;
	};
	function W(e) {
		let t = X(ie);
		if (!t || !t.moved && Math.hypot(e.clientX - t.x0, e.clientY - t.y0) < 4) return;
		if (t.moved = !0, document.body.style.userSelect = "none", !U(e)) {
			N(A, null);
			return;
		}
		let n = M(e), r = Math.min(1380, ne(n.min));
		N(A, {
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
	function oe(e) {
		window.removeEventListener("pointermove", W);
		let t = X(ie), r = X(A);
		if (N(ie, null), !t?.moved || (B = !0, setTimeout(() => B = !1, 0), N(A, null), document.body.style.userSelect = "", !r || !U(e))) return;
		let a = (e) => new Date(n.days[r.day].getFullYear(), n.days[r.day].getMonth(), n.days[r.day].getDate(), 0, e);
		i().placing = t.t, i().timeBlock(a(r.from), a(r.to));
	}
	function se(e) {
		X(A) && e.key === "Escape" && (N(A, null), document.body.style.userSelect = "", e.stopPropagation());
	}
	function ce(e, t) {
		if (e.target.closest(".bar") || i().placing) return;
		let r = n.days[t];
		n.oncreate(_(r), P(_(r), 1), !0, e.currentTarget.getBoundingClientRect());
	}
	var fe = ft();
	le("keydown", ue, se);
	let pe;
	var me = V(fe), he = V(me);
	he.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone.split("/").pop()?.replace("_", " ");
	var ge = Z(he, 2);
	k(ge, 17, () => n.days, O, (e, t) => {
		var n = et();
		let r;
		var a = V(n), o = j(a, !0), c = Z(a, 2), l = j(c, !0);
		v(n), z((e, t, i) => {
			r = J(n, 1, "dayhead svelte-16enfn0", null, r, { today: e }), L(o, t), L(l, i);
		}, [
			() => s(X(t), i().now),
			() => X(t).toLocaleDateString(void 0, { weekday: "short" }),
			() => X(t).getDate()
		]), F("click", n, () => i().go(X(t), "day")), K(e, n);
	}), v(me);
	var _e = Z(me, 2);
	let Y;
	var ye = Z(V(_e), 2), be = V(ye);
	k(be, 17, () => n.days, O, (e, t, n) => {
		var r = tt();
		p(r, "", {}, { "grid-column": n + 1 }), F("click", r, (e) => ce(e, n)), F("keydown", r, () => {}), K(e, r);
	});
	var xe = Z(be, 2);
	k(xe, 17, () => X(m), (e) => e.e.calendar + e.e.uid + (e.e.rid ?? "") + e.from, (e, t) => {
		var i = it();
		let a, o;
		var s = V(i), c = (e) => {
			var t = nt();
			K(e, t);
		}, l = (e) => {
			var t = rt();
			K(e, t);
		}, u = C(() => r(X(t).e));
		b(s, (e) => {
			X(t).e.task ? e(c) : X(u) && e(l, 1);
		});
		var d = Z(s), f = j(d, !0);
		v(i), z((e, n, r) => {
			a = J(i, 1, "bar ev svelte-16enfn0", null, a, {
				task: !!X(t).e.task,
				sel: e,
				clipl: X(t).clippedStart,
				clipr: X(t).clippedEnd,
				cancel: X(t).e.status === "CANCELLED"
			}), D(i, "title", n), o = p(i, "", o, {
				"--c": r,
				"grid-column": `${X(t).from + 1} / ${X(t).to + 2}`,
				"grid-row": X(t).row + 1
			}), L(f, X(t).e.summary || "(no title)");
		}, [
			() => w(X(t).e),
			() => ae(X(t).e) ? `${X(t).e.summary} — drag it onto the hours to time-block it` : X(t).e.summary,
			() => E(X(t).e)
		]), F("pointerdown", i, (e) => H(e, X(t).e)), F("contextmenu", i, (e) => n.onmenu(X(t).e, e)), F("click", i, (e) => {
			B ? B = !1 : n.onselect(X(t).e, e.currentTarget.getBoundingClientRect());
		}), K(e, i);
	}), v(ye), v(_e);
	var Se = Z(_e, 2), Ce = V(Se), we = V(Ce);
	k(we, 20, () => g, (e) => e, (e, t) => {
		var n = at();
		let r;
		var i = j(n, !0);
		z((e) => {
			r = p(n, "", r, { top: `${t * 48}px` }), L(i, e);
		}, [() => x(t)]), K(e, n);
	}), v(we);
	var $ = Z(we, 2);
	k($, 21, () => n.days, O, (e, r, a) => {
		var o = dt();
		let c;
		var l = V(o);
		k(l, 17, () => X(u)[a], (e) => e.e.calendar + e.e.uid + (e.e.rid ?? ""), (e, r) => {
			let a = C(() => X(r).bottom - X(r).top < 40);
			var o = ct();
			let s, c;
			var l = V(o), u = j(l, !0), d = Z(l, 2), f = j(d), m = Z(d, 2), h = (e) => {
				var t = ot(), n = j(t, !0);
				z(() => L(n, X(r).e.location)), K(e, t);
			};
			b(m, (e) => {
				!X(a) && X(r).e.location && e(h);
			});
			var g = Z(m, 2), _ = (e) => {
				var t = st();
				F("pointerdown", t, (e) => I(e, "resize", X(r).e, X(r).top, X(r).bottom)), K(e, t);
			};
			b(g, (e) => {
				X(r).e.writable && !X(r).endsAfter && e(_);
			}), v(o), z((e, t, n, i, l, d, m, h, g) => {
				s = J(o, 1, "ev svelte-16enfn0", null, s, {
					sel: e,
					short: X(a),
					over: X(r).depth > 0,
					ro: !X(r).e.writable,
					cancel: X(r).e.status === "CANCELLED",
					free: X(r).e.free,
					ghosted: X(A)?.e === X(r).e && X(A).moved
				}), D(o, "title", t), D(o, "aria-label", `${X(r).e.summary ?? ""}, ${n ?? ""}`), c = p(o, "", c, {
					"--c": i,
					top: `${X(r).top / 60 * 48}px`,
					height: l,
					left: d,
					width: m,
					"--depth": X(r).depth
				}), L(u, X(r).e.summary || "(no title)"), L(f, `${h ?? ""}${g ?? ""}`);
			}, [
				() => w(X(r).e),
				() => te(X(r).e),
				() => t(G(X(r).e), i().h12),
				() => E(X(r).e),
				() => `${Math.max(14, (X(r).bottom - X(r).top) / 60 * 48 - 2)}px`,
				() => ee(X(r).box.x, X(r).box.xpx + 1),
				() => ee(X(r).box.w, X(r).box.wpx - 3),
				() => t(G(X(r).e), i().h12),
				() => X(a) ? "" : ` – ${t(q(X(r).e), i().h12)}`
			]), F("contextmenu", o, (e) => n.onmenu(X(r).e, e)), F("pointerdown", o, (e) => X(r).startsBefore || X(r).endsAfter ? e.stopPropagation() : I(e, "move", X(r).e, X(r).top, X(r).bottom)), F("click", o, (e) => {
				(X(r).startsBefore || X(r).endsAfter) && n.onselect(X(r).e, e.currentTarget.getBoundingClientRect());
			}), F("keydown", o, (e) => {
				e.key === "Enter" && n.onselect(X(r).e, e.currentTarget.getBoundingClientRect());
			}), K(e, o);
		});
		var d = Z(l, 2), f = (e) => {
			var n = lt();
			let r;
			var a = V(n), o = j(a, !0), s = Z(a, 2), c = j(s);
			v(n), z((e, t, a) => {
				r = p(n, "", r, {
					"--c": e,
					top: `${X(A).from / 60 * 48}px`,
					height: `${(X(A).to - X(A).from) / 60 * 48 - 2}px`,
					left: "1px",
					width: "calc(100% - 3px)"
				}), L(o, X(A).e?.summary ?? X(ie)?.t.title ?? i().placing?.title ?? "New event"), L(c, `${t ?? ""} – ${a ?? ""}`);
			}, [
				() => X(A).e ? E(X(A).e) : "var(--accent)",
				() => t(new Date(2e3, 0, 1, 0, X(A).from), i().h12),
				() => t(new Date(2e3, 0, 1, 0, X(A).to), i().h12)
			]), K(e, n);
		};
		b(d, (e) => {
			X(A) && X(A).moved && X(A).day === a && e(f);
		});
		var m = Z(d, 2), h = (e) => {
			var t = ut();
			let n;
			z(() => n = p(t, "", n, { top: `${X(S) / 60 * 48}px` })), K(e, t);
		}, g = C(() => s(X(r), i().now));
		b(m, (e) => {
			X(g) && e(h);
		}), v(o), z((e, t) => c = J(o, 1, "col svelte-16enfn0", null, c, {
			today: e,
			weekend: t
		}), [() => s(X(r), i().now), () => X(r).getDay() === 0 || X(r).getDay() === 6]), F("pointerdown", o, (e) => I(e, "create")), K(e, o);
	}), v($), d($, (e) => N(o, e), () => X(o)), v(Ce), v(Se), d(Se, (e) => N(a, e), () => X(a)), v(fe), z(() => {
		pe = p(fe, "", pe, {
			"--n": n.days.length,
			"--hour": "48px"
		}), Y = p(_e, "", Y, { "--rows": X(h) });
	}), F("pointermove", $, re), F("pointerup", $, R), le("pointercancel", $, () => N(A, null)), K(e, fe), T();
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
var ht = U("<div class=\"wd svelte-13jyj5s\"> </div>"), gt = U("<div role=\"button\" tabindex=\"-1\"><button class=\"num svelte-13jyj5s\" title=\"Open this day\"> </button></div>"), _t = U("<span class=\"tbox svelte-13jyj5s\" aria-hidden=\"true\"></span>"), vt = U("<button><!> </button>"), yt = U("<button><span class=\"dot svelte-13jyj5s\" aria-hidden=\"true\"></span><span class=\"tm svelte-13jyj5s\"> </span><span class=\"tt svelte-13jyj5s\"> </span></button>"), bt = U("<button class=\"more svelte-13jyj5s\"> </button>"), xt = U("<!> <!>", 1), St = U("<div class=\"week svelte-13jyj5s\"><!> <!> <!></div>"), Ct = U("<div class=\"month svelte-13jyj5s\"><div class=\"wds svelte-13jyj5s\"></div> <div class=\"weeks svelte-13jyj5s\"></div></div>"), wt = {
	hash: "svelte-13jyj5s",
	code: ".month.svelte-13jyj5s {display:grid;grid-template-rows:auto 1fr;height:100%;min-height:0;}.wds.svelte-13jyj5s {display:grid;grid-template-columns:repeat(7, 1fr);border-bottom:1px solid var(--border);}.wd.svelte-13jyj5s {padding:6px 8px;font-size:0.75em;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-faint);}.weeks.svelte-13jyj5s {display:grid;grid-template-rows:repeat(var(--rows), minmax(96px, 1fr));min-height:0;overflow-y:auto;}.week.svelte-13jyj5s {display:grid;grid-template-columns:repeat(7, minmax(0, 1fr));grid-template-rows:26px repeat(4, 21px) 1fr;row-gap:1px;border-bottom:1px solid var(--border);position:relative;min-height:0;}.cell.svelte-13jyj5s {grid-row:1 / -1;border-left:1px solid var(--border);padding:2px 4px;cursor:cell;min-width:0;}.cell.svelte-13jyj5s:first-child {border-left:0;}.cell.weekend.svelte-13jyj5s {background:color-mix(in srgb, var(--bg-alt) 70%, transparent);}.cell.other.svelte-13jyj5s {background:color-mix(in srgb, var(--bg-alt) 90%, transparent);}.cell.other.svelte-13jyj5s .num:where(.svelte-13jyj5s) {color:var(--text-faint);}.num.svelte-13jyj5s {all:unset;cursor:pointer;font-size:0.82em;font-weight:600;color:var(--text-muted);padding:1px 6px;border-radius:999px;font-variant-numeric:tabular-nums;}.num.svelte-13jyj5s:hover {background:var(--bg-hover);color:var(--text);}.today.svelte-13jyj5s .num:where(.svelte-13jyj5s) {background:var(--accent);color:var(--accent-fg);}.num.svelte-13jyj5s:focus-visible, .bar.svelte-13jyj5s:focus-visible, .line.svelte-13jyj5s:focus-visible, .more.svelte-13jyj5s:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}.bar.svelte-13jyj5s, .line.svelte-13jyj5s, .more.svelte-13jyj5s {all:unset;box-sizing:border-box;cursor:pointer;z-index:1;min-width:0;font-size:0.8em;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.bar.svelte-13jyj5s {margin:0 3px;padding:0 7px;border-radius:var(--radius-sm);background:color-mix(in srgb, var(--c) 26%, var(--bg));border-left:3px solid var(--c);color:var(--text);}.bar.clipl.svelte-13jyj5s {margin-left:0;border-top-left-radius:0;border-bottom-left-radius:0;}.bar.clipr.svelte-13jyj5s {margin-right:0;border-top-right-radius:0;border-bottom-right-radius:0;}.line.svelte-13jyj5s {display:flex;align-items:center;gap:5px;margin:0 3px;padding:0 4px;border-radius:var(--radius-sm);color:var(--text);}.line.svelte-13jyj5s:hover, .bar.svelte-13jyj5s:hover {background:color-mix(in srgb, var(--c) 18%, var(--bg-hover));}.sel.svelte-13jyj5s {outline:2px solid var(--c);outline-offset:-1px;}.cancel.svelte-13jyj5s .tt:where(.svelte-13jyj5s) {text-decoration:line-through;opacity:0.7;}.dot.svelte-13jyj5s {width:7px;height:7px;border-radius:50%;background:var(--c);flex:none;}.tm.svelte-13jyj5s {color:var(--text-muted);font-variant-numeric:tabular-nums;flex:none;}.tt.svelte-13jyj5s {overflow:hidden;text-overflow:ellipsis;min-width:0;}.more.svelte-13jyj5s {margin:0 3px;padding:0 6px;color:var(--text-muted);font-weight:600;border-radius:var(--radius-sm);}.more.svelte-13jyj5s:hover {background:var(--bg-hover);color:var(--text);}\n  @container (max-width: 760px) {.tm.svelte-13jyj5s {display:none;} }\n  /* a task of the Tasks & deadlines layer: an event's bar with a box in front */.bar.task.svelte-13jyj5s {display:flex;align-items:center;gap:5px;}.tbox.svelte-13jyj5s {width:10px;height:10px;border:1.5px solid var(--c);border-radius:3px;flex:none;box-sizing:border-box;background:var(--bg);}"
};
function Tt(e, n) {
	c(n, !0), f(e, wt);
	let r = C(() => Array.from({ length: Math.ceil(n.days.length / 7) }, (e, t) => n.days.slice(t * 7, t * 7 + 7))), i = C(() => n.cal.cursor.getMonth()), a = (e) => e.color ?? n.cal.colorOf(e.calendar), o = (e) => n.selected !== null && n.selected.uid === e.uid && n.selected.rid === e.rid && n.selected.calendar === e.calendar, l = (e) => e.calendar + e.uid + (e.rid ?? "");
	function u(e) {
		let t = de(n.cal.shownEvents(), e), r = Math.min(4, Math.max(0, ...t.map((e) => e.row + 1))), i = t.filter((e) => e.row < 4 - !!t.some((e) => e.row >= 4));
		return {
			bars: i,
			used: r,
			cells: e.map((e, a) => {
				let o = he(n.cal.events, e).filter((e) => !xe(e)).sort((e, t) => G(e).getTime() - G(t).getTime()), s = t.filter((e) => e.from <= a && e.to >= a), c = s.filter((e) => !i.includes(e)).length, l = Math.max(0, 4 - r - 1), u = o.length + c <= l + 1 ? o.slice(0, l + 1) : o.slice(0, l);
				return {
					timed: u,
					more: o.length - u.length + c,
					total: o.length + s.length
				};
			})
		};
	}
	function d(e, t) {
		e.target.closest("button") || n.oncreate(_(t), P(_(t), 1), !0, e.currentTarget.getBoundingClientRect());
	}
	var m = Ct();
	let h;
	var g = V(m);
	k(g, 21, () => X(r)[0] ?? [], (e) => e.getDay(), (e, t) => {
		var n = ht(), r = j(n, !0);
		z((e) => L(r, e), [() => X(t).toLocaleDateString(void 0, { weekday: "short" })]), K(e, n);
	}), v(g);
	var y = Z(g, 2);
	k(y, 21, () => X(r), O, (e, r) => {
		let c = C(() => u(X(r)));
		var f = St(), m = V(f);
		k(m, 17, () => X(r), O, (e, t, r) => {
			var a = gt();
			let o;
			p(a, "", {}, { "grid-column": r + 1 });
			var c = V(a), l = j(c, !0);
			v(a), z((e, t, n, r, i) => {
				o = J(a, 1, "cell svelte-13jyj5s", null, o, {
					other: e,
					today: t,
					weekend: n
				}), D(a, "aria-label", `New event on ${r ?? ""}`), L(l, i);
			}, [
				() => X(t).getMonth() !== X(i),
				() => s(X(t), n.cal.now),
				() => X(t).getDay() === 0 || X(t).getDay() === 6,
				() => X(t).toLocaleDateString(),
				() => X(t).getDate() === 1 ? X(t).toLocaleDateString(void 0, {
					day: "numeric",
					month: "short"
				}) : X(t).getDate()
			]), F("click", a, (e) => d(e, X(t))), F("keydown", a, () => {}), F("click", c, () => n.cal.go(X(t), "day")), K(e, a);
		});
		var h = Z(m, 2);
		k(h, 17, () => X(c).bars, (e) => l(e.e) + e.from, (e, t) => {
			var r = vt();
			let i, s;
			var c = V(r), l = (e) => {
				var t = _t();
				K(e, t);
			};
			b(c, (e) => {
				X(t).e.task && e(l);
			});
			var u = Z(c, 1, !0);
			v(r), z((e, n) => {
				i = J(r, 1, "bar svelte-13jyj5s", null, i, {
					task: !!X(t).e.task,
					sel: e,
					clipl: X(t).clippedStart,
					clipr: X(t).clippedEnd
				}), D(r, "title", X(t).e.summary), s = p(r, "", s, {
					"--c": n,
					"grid-column": `${X(t).from + 1} / ${X(t).to + 2}`,
					"grid-row": X(t).row + 2
				}), L(u, X(t).e.summary || "(no title)");
			}, [() => o(X(t).e), () => a(X(t).e)]), F("click", r, (e) => n.onselect(X(t).e, e.currentTarget.getBoundingClientRect())), F("contextmenu", r, (e) => n.onmenu(X(t).e, e)), K(e, r);
		});
		var g = Z(h, 2);
		k(g, 17, () => X(c).cells, O, (e, i, s) => {
			var u = xt(), d = B(u);
			k(d, 19, () => X(i).timed, (e) => l(e), (e, r, i) => {
				var l = yt();
				let u, d;
				var f = Z(V(l)), m = j(f, !0), h = Z(f), g = j(h, !0);
				v(l), z((e, t, n, a) => {
					u = J(l, 1, "line svelte-13jyj5s", null, u, {
						sel: e,
						cancel: X(r).status === "CANCELLED"
					}), D(l, "title", `${t ?? ""} ${X(r).summary ?? ""}`), d = p(l, "", d, {
						"--c": n,
						"grid-column": s + 1,
						"grid-row": X(c).used + 2 + X(i)
					}), L(m, a), L(g, X(r).summary || "(no title)");
				}, [
					() => o(X(r)),
					() => t(G(X(r)), n.cal.h12),
					() => a(X(r)),
					() => t(G(X(r)), n.cal.h12)
				]), F("click", l, (e) => n.onselect(X(r), e.currentTarget.getBoundingClientRect())), F("contextmenu", l, (e) => n.onmenu(X(r), e)), K(e, l);
			});
			var f = Z(d, 2), m = (e) => {
				var t = bt();
				let a;
				var o = j(t);
				z(() => {
					a = p(t, "", a, {
						"grid-column": s + 1,
						"grid-row": X(c).used + 2 + X(i).timed.length
					}), L(o, `+${X(i).more ?? ""} more`);
				}), F("click", t, () => n.cal.go(X(r)[s], "day")), K(e, t);
			};
			b(f, (e) => {
				X(i).more > 0 && e(m);
			}), K(e, u);
		}), v(f), K(e, f);
	}), v(y), v(m), z(() => h = p(m, "", h, { "--rows": X(r).length })), K(e, m), T();
}
Y([
	"click",
	"keydown",
	"contextmenu"
]);
// plugins/stable/dav/ui/src/AgendaView.svelte
var Et = U("<button> </button>"), Dt = U("<div class=\"spans svelte-zo3qq8\" role=\"group\" aria-label=\"How many days\"></div>"), Ot = U("<div class=\"empty svelte-zo3qq8\"> </div>"), kt = U("<li class=\"free svelte-zo3qq8\">Nothing planned</li>"), At = U("<button class=\"tick svelte-zo3qq8\" title=\"Mark as done\"></button>"), jt = U("<span class=\"loc svelte-zo3qq8\"> </span>"), Mt = U("<span class=\"ic svelte-zo3qq8\" title=\"Repeats\"><!></span>"), Nt = U("<span class=\"ic svelte-zo3qq8\" title=\"From a note\"><!></span>"), Pt = U("<li><!> <button><span class=\"dot svelte-zo3qq8\" aria-hidden=\"true\"></span> <span class=\"time svelte-zo3qq8\"> </span> <span class=\"what svelte-zo3qq8\"> <!></span> <!> <!> <span class=\"cal svelte-zo3qq8\"> </span></button></li>"), Ft = U("<section><button class=\"date svelte-zo3qq8\" title=\"Open this day\"><span class=\"n svelte-zo3qq8\"> </span> <span class=\"w svelte-zo3qq8\"> <br/> </span></button> <ul class=\"svelte-zo3qq8\"><!> <!></ul></section>"), It = U("<div class=\"agenda svelte-zo3qq8\"><!> <!> <!></div>"), Lt = {
	hash: "svelte-zo3qq8",
	code: ".agenda.svelte-zo3qq8 {height:100%;overflow-y:auto;padding:6px 0 40px;}.spans.svelte-zo3qq8 {display:flex;gap:6px;padding:4px 14px 8px;flex-wrap:wrap;}.spans.svelte-zo3qq8 button:where(.svelte-zo3qq8) {all:unset;cursor:pointer;padding:3px 12px;border-radius:999px;border:1px solid var(--border);color:var(--text-muted);font-size:0.85em;}.spans.svelte-zo3qq8 button:where(.svelte-zo3qq8):hover {background:var(--bg-hover);}.spans.svelte-zo3qq8 button.on:where(.svelte-zo3qq8) {background:var(--accent-soft, color-mix(in srgb, var(--accent) 16%, var(--bg)));border-color:transparent;color:var(--text);font-weight:600;}.spans.svelte-zo3qq8 button:where(.svelte-zo3qq8):focus-visible, .tick.svelte-zo3qq8:focus-visible {outline:2px solid var(--accent);outline-offset:1px;}.free.svelte-zo3qq8 {padding:6px 8px;color:var(--text-faint);font-size:0.9em;}li.task.svelte-zo3qq8 {display:flex;align-items:center;gap:2px;}.tick.svelte-zo3qq8 {all:unset;box-sizing:border-box;cursor:pointer;flex:none;width:16px;height:16px;margin-left:6px;border:1.5px solid var(--text-muted);border-radius:4px;}.tick.svelte-zo3qq8:hover {border-color:var(--accent);background:color-mix(in srgb, var(--accent) 14%, transparent);}.empty.svelte-zo3qq8 {padding:40px;text-align:center;color:var(--text-faint);}.day.svelte-zo3qq8 {display:grid;grid-template-columns:92px 1fr;gap:8px;padding:6px 14px;border-bottom:1px solid var(--border);}.date.svelte-zo3qq8 {all:unset;cursor:pointer;display:flex;gap:8px;align-items:flex-start;padding:4px 0;color:var(--text-muted);}.n.svelte-zo3qq8 {font-size:1.5em;font-weight:650;color:var(--heading);min-width:1.6em;text-align:right;font-variant-numeric:tabular-nums;line-height:1.1;}.w.svelte-zo3qq8 {font-size:0.75em;text-transform:uppercase;letter-spacing:0.04em;line-height:1.35;}.today.svelte-zo3qq8 .n:where(.svelte-zo3qq8) {color:var(--accent-strong);}.date.svelte-zo3qq8:focus-visible, .row.svelte-zo3qq8:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}ul.svelte-zo3qq8 {list-style:none;margin:0;padding:0;display:grid;gap:1px;min-width:0;}.row.svelte-zo3qq8 {all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;width:100%;padding:6px 8px;border-radius:var(--radius-sm);min-width:0;}.row.svelte-zo3qq8:hover {background:var(--bg-hover);}.row.sel.svelte-zo3qq8 {background:color-mix(in srgb, var(--c) 16%, var(--bg));}.dot.svelte-zo3qq8 {width:9px;height:9px;border-radius:50%;background:var(--c);flex:none;}.time.svelte-zo3qq8 {flex:none;width:11.5em;white-space:nowrap;color:var(--text-muted);font-variant-numeric:tabular-nums;font-size:0.9em;}.what.svelte-zo3qq8 {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text);}.loc.svelte-zo3qq8 {color:var(--text-muted);}.cancel.svelte-zo3qq8 .what:where(.svelte-zo3qq8) {text-decoration:line-through;opacity:0.7;}.ic.svelte-zo3qq8 {color:var(--text-faint);flex:none;}.cal.svelte-zo3qq8 {flex:none;color:var(--text-faint);font-size:0.8em;max-width:12em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}\n  @container (max-width: 560px) {.day.svelte-zo3qq8 {grid-template-columns:1fr;gap:0;padding:6px 10px;}.date.svelte-zo3qq8 {padding-bottom:0;}.time.svelte-zo3qq8 {width:auto;min-width:5.5em;}.cal.svelte-zo3qq8 {display:none;}\n  }"
};
function Rt(e, n) {
	c(n, !0), f(e, Lt);
	let i = l(n, "search", 3, !1), a = C(() => {
		if (i()) {
			let e = /* @__PURE__ */ new Map();
			for (let t of n.events) {
				let n = _(G(t)).getTime();
				e.set(n, [...e.get(n) ?? [], t]);
			}
			return [...e.entries()].map(([e, t]) => ({
				day: new Date(e),
				evs: t
			}));
		}
		let e = [], t = n.cal.span !== "60days";
		for (let r = n.from; r <= n.to; r = P(r, 1)) {
			let i = he(n.events, r).sort((e, t) => Number(!e.all_day) - Number(!t.all_day) || G(e).getTime() - G(t).getTime());
			(i.length || t) && e.push({
				day: r,
				evs: i
			});
		}
		return e;
	}), o = (e) => e.color ?? n.cal.colorOf(e.calendar), u = (e) => n.selected !== null && n.selected.uid === e.uid && n.selected.rid === e.rid && n.selected.calendar === e.calendar;
	function d(e, r) {
		if (e.all_day) return "All day";
		let i = G(e), a = q(e);
		return `${s(i, r) ? t(i, n.cal.h12) : "…"} – ${s(a, r) || a.getTime() - _(r).getTime() <= 864e5 && a.getHours() === 0 && a.getMinutes() === 0 ? t(a, n.cal.h12) : "…"}`;
	}
	var m = It(), h = V(m), g = (e) => {
		var t = Dt();
		k(t, 21, () => fe, ([e, t]) => e, (e, t) => {
			var r = C(() => se(X(t), 2));
			let i = () => X(r)[0], a = () => X(r)[1];
			var o = Et();
			let s;
			var c = j(o, !0);
			z(() => {
				D(o, "aria-pressed", n.cal.span === i()), s = J(o, 1, "svelte-zo3qq8", null, s, { on: n.cal.span === i() }), L(c, a());
			}), F("click", o, () => n.cal.setSpan(i())), K(e, o);
		}), v(t), K(e, t);
	};
	b(h, (e) => {
		i() || e(g);
	});
	var y = Z(h, 2), x = (e) => {
		var t = Ot(), n = j(t, !0);
		z(() => L(n, i() ? "No event matches." : "Nothing in the coming days.")), K(e, t);
	};
	b(y, (e) => {
		X(a).length || e(x);
	});
	var S = Z(y, 2);
	k(S, 17, () => X(a), (e) => e.day.getTime(), (e, t) => {
		var i = Ft();
		let a;
		var c = V(i), l = V(c), f = j(l, !0), m = Z(l, 2), h = V(m, !0), g = Z(h, 2, !0);
		v(m), v(c);
		var _ = Z(c, 2), y = V(_), x = (e) => {
			var t = kt();
			K(e, t);
		};
		b(y, (e) => {
			X(t).evs.length || e(x);
		});
		var S = Z(y, 2);
		k(S, 17, () => X(t).evs, (e) => e.calendar + e.uid + (e.rid ?? ""), (e, i) => {
			var a = Pt();
			let s;
			var c = V(a), l = (e) => {
				let t = C(() => X(i).task);
				var r = At();
				z(() => D(r, "aria-label", `Mark “${X(i).summary ?? ""}” as done`)), F("click", r, () => n.cal.tick(X(t))), K(e, r);
			};
			b(c, (e) => {
				X(i).task && n.cal.canTick && X(i).task.line != null && e(l);
			});
			var f = Z(c, 2);
			let m, h;
			var g = Z(V(f), 2), _ = j(g, !0), y = Z(g, 2), x = V(y, !0), S = Z(x), w = (e) => {
				var t = jt(), n = j(t);
				z(() => L(n, ` · ${X(i).location ?? ""}`)), K(e, t);
			};
			b(S, (e) => {
				X(i).location && e(w);
			}), v(y);
			var T = Z(y, 2), E = (e) => {
				var t = Mt(), n = V(t);
				H(n, {
					name: "repeat",
					size: 13
				}), v(t), K(e, t);
			};
			b(T, (e) => {
				X(i).recurring && e(E);
			});
			var ee = Z(T, 2), O = (e) => {
				var t = Nt(), n = V(t);
				H(n, {
					name: "note",
					size: 13
				}), v(t), K(e, t);
			}, k = C(() => r(X(i)));
			b(ee, (e) => {
				X(k) && e(O);
			});
			var te = Z(ee, 2), A = j(te, !0);
			v(f), v(a), z((e, t, n) => {
				s = J(a, 1, "svelte-zo3qq8", null, s, { task: !!X(i).task }), m = J(f, 1, "row svelte-zo3qq8", null, m, {
					sel: e,
					cancel: X(i).status === "CANCELLED"
				}), h = p(f, "", h, { "--c": t }), L(_, n), L(x, X(i).summary || "(no title)"), L(A, X(i).calendar_name);
			}, [
				() => u(X(i)),
				() => o(X(i)),
				() => d(X(i), X(t).day)
			]), F("click", f, (e) => n.onselect(X(i), e.currentTarget.getBoundingClientRect())), F("contextmenu", f, (e) => n.onmenu(X(i), e)), K(e, a);
		}), v(_), v(i), z((e, t, n, r) => {
			a = J(i, 1, "day svelte-zo3qq8", null, a, { today: e }), L(f, t), L(h, n), L(g, r);
		}, [
			() => s(X(t).day, n.cal.now),
			() => X(t).day.getDate(),
			() => X(t).day.toLocaleDateString(void 0, { weekday: "short" }),
			() => X(t).day.toLocaleDateString(void 0, {
				month: "short",
				year: X(t).day.getFullYear() === n.cal.now.getFullYear() ? void 0 : "numeric"
			})
		]), F("click", c, () => n.cal.go(X(t).day, "day")), K(e, i);
	}), v(m), K(e, m), T();
}
Y(["click", "contextmenu"]);
// plugins/stable/dav/ui/src/YearView.svelte
var zt = U("<span class=\"h svelte-18a11kl\"> </span>"), Bt = U("<button> </button>"), Vt = U("<span></span>"), Ht = U("<section><button class=\"mname svelte-18a11kl\"> </button> <div class=\"days svelte-18a11kl\"><!> <!></div></section>"), Ut = U("<div class=\"year svelte-18a11kl\"></div>"), Wt = {
	hash: "svelte-18a11kl",
	code: ".year.svelte-18a11kl {height:100%;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill, minmax(210px, 1fr));gap:18px 24px;padding:16px 20px 40px;align-content:start;}.mname.svelte-18a11kl {all:unset;cursor:pointer;font-weight:650;color:var(--heading);margin-bottom:6px;display:block;}.mname.svelte-18a11kl:hover {color:var(--accent-strong);}.days.svelte-18a11kl {display:grid;grid-template-columns:repeat(7, 1fr);gap:2px;}.h.svelte-18a11kl {font-size:0.7em;color:var(--text-faint);text-align:center;}.d.svelte-18a11kl {all:unset;cursor:pointer;text-align:center;font-size:0.78em;padding:3px 0;border-radius:var(--radius-sm);font-variant-numeric:tabular-nums;color:var(--text-muted);background:color-mix(in srgb, var(--accent) calc(var(--k) * 55%), transparent);}.d.svelte-18a11kl:hover {outline:1px solid var(--accent);}.d.svelte-18a11kl:focus-visible {outline:2px solid var(--accent);}.d.today.svelte-18a11kl {background:var(--accent);color:var(--accent-fg);font-weight:700;}"
};
function Gt(e, t) {
	c(t, !0), f(e, Wt);
	let n = C(() => t.cal.cursor.getFullYear()), r = C(() => {
		let e = /* @__PURE__ */ new Map();
		for (let r = new Date(X(n), 0, 1); r.getFullYear() === X(n); r = P(r, 1)) e.set(r.toDateString(), he(t.cal.events, r).length);
		return e;
	}), i = C(() => Math.max(1, ...X(r).values()));
	function a(e) {
		let r = oe(new Date(X(n), e, 1), t.cal.first);
		return Array.from({ length: 42 }, (e, t) => P(r, t));
	}
	let o = C(() => Array.from({ length: 7 }, (e, n) => P(oe(/* @__PURE__ */ new Date(), t.cal.first), n).toLocaleDateString(void 0, { weekday: "narrow" })));
	var l = Ut();
	k(l, 20, () => Array.from({ length: 12 }, (e, t) => t), (e) => e, (e, c) => {
		var l = Ht(), u = V(l), d = j(u, !0), f = Z(u, 2), m = V(f);
		k(m, 17, () => X(o), O, (e, t) => {
			var n = zt(), r = j(n, !0);
			z(() => L(r, X(t))), K(e, n);
		});
		var h = Z(m, 2);
		k(h, 17, () => a(c), (e) => e.getTime(), (e, n) => {
			let a = C(() => X(n).getMonth() === c ? X(r).get(X(n).toDateString()) ?? 0 : 0);
			var o = ge(), l = B(o), u = (e) => {
				var r = Bt();
				let o, c;
				var l = j(r, !0);
				z((e, t, n) => {
					o = J(r, 1, "d svelte-18a11kl", null, o, { today: e }), D(r, "title", `${t ?? ""}: ${X(a) ?? ""} event${X(a) === 1 ? "" : "s"}`), c = p(r, "", c, { "--k": X(a) / X(i) }), L(l, n);
				}, [
					() => s(X(n), t.cal.now),
					() => X(n).toLocaleDateString(),
					() => X(n).getDate()
				]), F("click", r, () => t.cal.go(X(n), "day")), K(e, r);
			}, d = C(() => X(n).getMonth() === c), f = (e) => {
				var t = Vt();
				K(e, t);
			};
			b(l, (e) => {
				X(d) ? e(u) : e(f, -1);
			}), K(e, o);
		}), v(f), v(l), z((e) => L(d, e), [() => new Date(X(n), c, 1).toLocaleDateString(void 0, { month: "long" })]), F("click", u, () => t.cal.go(new Date(X(n), c, 1), "month")), K(e, l);
	}), v(l), K(e, l), T();
}
Y(["click"]);
// plugins/stable/dav/ui/src/CalendarPicker.svelte
var Kt = U("<option> </option>"), qt = U("<optgroup></optgroup>"), Jt = U("<span><span class=\"dot svelte-zssqw9\" aria-hidden=\"true\"></span> <select aria-label=\"Calendar\" class=\"svelte-zssqw9\"><!><!></select></span>"), Yt = {
	hash: "svelte-zssqw9",
	code: ".pick.svelte-zssqw9 {display:inline-flex;align-items:center;gap:8px;min-width:0;flex:1;}.pick.compact.svelte-zssqw9 {flex:0 1 auto;}.dot.svelte-zssqw9 {width:12px;height:12px;border-radius:4px;background:var(--c);flex:none;}select.svelte-zssqw9 {font:inherit;color:var(--text);background-color:var(--bg);border:1px solid var(--border-strong);border-radius:var(--radius-sm);padding:5px 28px 5px 8px;min-width:0;flex:1;color-scheme:light dark;appearance:none;-webkit-appearance:none;background-image:linear-gradient(45deg, transparent 50%, var(--text-muted) 50%), linear-gradient(135deg, var(--text-muted) 50%, transparent 50%);background-position:calc(100% - 15px) 50%, calc(100% - 10px) 50%;background-size:5px 5px;background-repeat:no-repeat;}.compact.svelte-zssqw9 select:where(.svelte-zssqw9) {flex:0 1 auto;max-width:16em;}select.svelte-zssqw9:disabled {opacity:0.6;}select.svelte-zssqw9:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}"
};
function Xt(e, t) {
	c(t, !0), f(e, Yt);
	let n = l(t, "value", 15), r = l(t, "disabled", 3, !1), i = l(t, "compact", 3, !1), a = C(() => t.cal.byAccount(!0)), o = C(() => X(a).length > 1), s = (e) => t.cal.sources.find((t) => t.id === e)?.name ?? e;
	var u = Jt();
	let d;
	var m = V(u);
	let h;
	var g = Z(m, 2), _ = V(g), y = (e) => {
		var t = Kt(), r = j(t, !0), i = {};
		z((e) => {
			L(r, e), i !== (i = n()) && (t.value = (t.__value = i) ?? "");
		}, [() => s(n())]), K(e, t);
	}, x = C(() => n() && !X(a).some((e) => e.items.some((e) => e.id === n())));
	b(_, (e) => {
		X(x) && e(y);
	});
	var S = Z(_);
	k(S, 17, () => X(a), (e) => e.account.name, (e, t) => {
		var n = ge(), r = B(n), i = (e) => {
			var n = qt();
			k(n, 21, () => X(t).items, (e) => e.id, (e, t) => {
				var n = Kt(), r = j(n, !0), i = {};
				z(() => {
					L(r, X(t).name), i !== (i = X(t).id) && (n.value = (n.__value = i) ?? "");
				}), K(e, n);
			}), v(n), z(() => D(n, "label", X(t).account.name)), K(e, n);
		}, a = (e) => {
			var n = ge(), r = B(n);
			k(r, 17, () => X(t).items, (e) => e.id, (e, t) => {
				var n = Kt(), r = j(n, !0), i = {};
				z(() => {
					L(r, X(t).name), i !== (i = X(t).id) && (n.value = (n.__value = i) ?? "");
				}), K(e, n);
			}), K(e, n);
		};
		b(r, (e) => {
			X(o) ? e(i) : e(a, -1);
		}), K(e, n);
	}), v(g), ee(g), v(u), z((e) => {
		d = J(u, 1, "pick svelte-zssqw9", null, d, { compact: i() }), h = p(m, "", h, { "--c": e }), g.disabled = r(), D(g, "title", n());
	}, [() => n() ? t.cal.colorOf(n()) : "transparent"]), E(g, n), K(e, u), T();
}
// plugins/stable/dav/ui/src/Popover.svelte
var Zt = U("<button class=\"tool svelte-id2g6u\" title=\"Delete the task: its line goes from the note (Del; Undo puts it back)\"><!></button>"), Qt = U("<button class=\"tsq tick svelte-id2g6u\" title=\"Done\"></button>"), $t = U("<span class=\"tsq svelte-id2g6u\" aria-hidden=\"true\"></span>"), en = U("<button class=\"atlas-btn primary svelte-id2g6u\"><!>Time-block…</button>"), tn = U("<div class=\"bar svelte-id2g6u\"><!> <button class=\"tool svelte-id2g6u\" title=\"Close (Esc)\"><!></button></div> <div class=\"head svelte-id2g6u\"><!> <div><h2 class=\"svelte-id2g6u\"> </h2> <p class=\"when svelte-id2g6u\"> </p></div></div> <p class=\"line faint svelte-id2g6u\"><!> </p> <div class=\"acts start svelte-id2g6u\"><!> <button class=\"atlas-btn svelte-id2g6u\"><!>Open the note</button></div>", 1), nn = U("<button class=\"tool svelte-id2g6u\" title=\"Edit (e)\"><!></button> <button class=\"tool svelte-id2g6u\" title=\"Delete (Del)\"><!></button>", 1), rn = U("<p class=\"sub svelte-id2g6u\"><!> </p>"), an = U("<p class=\"sub warn svelte-id2g6u\">Cancelled</p>"), on = U("<button> </button>"), sn = U("<div class=\"answer svelte-id2g6u\" role=\"group\" aria-label=\"Going?\"><span class=\"svelte-id2g6u\">Going?</span> <!></div>"), cn = U("<a class=\"atlas-btn join svelte-id2g6u\" target=\"_blank\" rel=\"noreferrer\" data-outside=\"\" title=\"Opens in your browser (Teams, Zoom… take it from there)\"><!>Join the meeting</a>"), ln = U("<a target=\"_blank\" rel=\"noreferrer\" class=\"svelte-id2g6u\"> </a>"), un = U("<p class=\"line svelte-id2g6u\"><!><!></p>"), dn = U("<li> <span class=\"faint svelte-id2g6u\">organiser</span></li>"), fn = U("<li> <span> </span></li>"), pn = U("<li class=\"faint svelte-id2g6u\"> </li>"), mn = U("<div class=\"line people svelte-id2g6u\"><!> <ul class=\"svelte-id2g6u\"><!> <!> <!></ul></div>"), hn = U("<p class=\"line desc svelte-id2g6u\"><!><span class=\"svelte-id2g6u\"> </span></p>"), gn = U("<span aria-hidden=\"true\"></span>"), _n = U("<li><button><!> </button></li>"), vn = U("<div class=\"line linked svelte-id2g6u\"><!> <ul aria-label=\"Linked\" class=\"svelte-id2g6u\"></ul></div>"), yn = U("<li><button class=\"lk svelte-id2g6u\"> </button></li>"), bn = U("<div class=\"line linked svelte-id2g6u\"><!> <ul aria-label=\"Linked from\" class=\"svelte-id2g6u\"></ul></div>"), xn = U("<div class=\"acts start svelte-id2g6u\"><button class=\"atlas-btn svelte-id2g6u\" title=\"Link a note (or a mail saved as a note) to this event\"><!>Link a note…</button> <button class=\"atlas-btn svelte-id2g6u\" title=\"Search your mail and link a conversation to this event (it is saved as a note)\"><!>Link a mail…</button></div>"), Sn = U("<button class=\"atlas-btn svelte-id2g6u\"><!>Open the note</button>"), Cn = U("<button class=\"atlas-btn svelte-id2g6u\" title=\"A note of its own for this event: its time and place as properties, your writing below\"><!>Make a note</button>"), wn = U("<p class=\"line svelte-id2g6u\"><!><a target=\"_blank\" rel=\"noreferrer\" class=\"svelte-id2g6u\"> </a></p>"), Tn = U("<div class=\"bar svelte-id2g6u\"><!> <button class=\"tool svelte-id2g6u\" title=\"Close (Esc)\"><!></button></div> <div class=\"head svelte-id2g6u\"><span class=\"sq svelte-id2g6u\"></span> <div><h2> </h2> <p class=\"when svelte-id2g6u\"> </p> <!> <!></div></div> <!> <!> <!> <!> <!> <p class=\"line faint svelte-id2g6u\"><!> </p> <!> <!> <!> <!> <!>", 1), En = U("<div class=\"bar svelte-id2g6u\"><button class=\"tool svelte-id2g6u\" title=\"Close (Esc)\"><!></button></div> <input class=\"title svelte-id2g6u\" placeholder=\"Add a title\" aria-label=\"Title\"/> <p class=\"when svelte-id2g6u\"> </p> <div class=\"line faint svelte-id2g6u\"><!><!></div> <div class=\"acts svelte-id2g6u\"><button class=\"atlas-btn svelte-id2g6u\">More options</button> <button class=\"atlas-btn primary svelte-id2g6u\">Save</button></div>", 1), Dn = U("<div class=\"pop svelte-id2g6u\" role=\"dialog\"><!></div>"), On = {
	hash: "svelte-id2g6u",
	code: ".pop.svelte-id2g6u {position:absolute;z-index:50;width:min(360px, calc(100% - 16px));box-sizing:border-box;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, 0 10px 30px rgba(0,0,0,.3));padding:8px 14px 14px;display:grid;gap:8px; animation: svelte-id2g6u-in 120ms var(--ease);}\n  @keyframes svelte-id2g6u-in { from { opacity: 0; transform: translateY(4px); } }\n  @media (prefers-reduced-motion: reduce) {.pop.svelte-id2g6u { animation: none;} }.bar.svelte-id2g6u {display:flex;justify-content:flex-end;gap:2px;margin:0 -8px -4px 0;}.tool.svelte-id2g6u {all:unset;cursor:pointer;padding:6px;border-radius:var(--radius-sm);color:var(--text-muted);display:grid;place-items:center;min-width:24px;min-height:24px;box-sizing:border-box;}.tool.svelte-id2g6u:hover {background:var(--bg-hover);color:var(--text);}.tool.svelte-id2g6u:focus-visible {outline:2px solid var(--accent);}.head.svelte-id2g6u {display:flex;gap:12px;align-items:flex-start;}.sq.svelte-id2g6u {width:14px;height:14px;border-radius:4px;background:var(--c);flex:none;margin-top:5px;}h2.svelte-id2g6u {margin:0;font-size:1.15em;font-weight:600;color:var(--heading);overflow-wrap:anywhere;}.cancel.svelte-id2g6u {text-decoration:line-through;}.when.svelte-id2g6u {margin:2px 0 0;color:var(--text-muted);font-size:0.92em;}.sub.svelte-id2g6u {margin:2px 0 0;color:var(--text-faint);font-size:0.85em;display:flex;align-items:center;gap:4px;}.warn.svelte-id2g6u {color:var(--red);}.line.svelte-id2g6u {margin:0;display:flex;gap:10px;align-items:flex-start;color:var(--text);font-size:0.9em;min-width:0;overflow-wrap:anywhere;}.line.svelte-id2g6u .icon {margin-top:2px;color:var(--text-faint);}.desc.svelte-id2g6u span:where(.svelte-id2g6u) {white-space:pre-wrap;max-height:9em;overflow:auto;}.people.svelte-id2g6u ul:where(.svelte-id2g6u) {list-style:none;margin:0;padding:0;display:grid;gap:2px;}.faint.svelte-id2g6u {color:var(--text-faint);}.ps.svelte-id2g6u {font-size:0.8em;color:var(--text-faint);}.ps-accepted.svelte-id2g6u {color:var(--green);}.ps-declined.svelte-id2g6u {color:var(--red);}.ps-tentative.svelte-id2g6u {color:var(--yellow);}a.svelte-id2g6u {color:var(--accent);}.atlas-btn.svelte-id2g6u {display:inline-flex;align-items:center;gap:6px;justify-self:start;}.title.svelte-id2g6u {all:unset;font-size:1.15em;font-weight:600;color:var(--heading);border-bottom:2px solid var(--accent);padding:4px 0;}.title.svelte-id2g6u::placeholder {color:var(--text-faint);font-weight:400;}.join.svelte-id2g6u {text-decoration:none;}.answer.svelte-id2g6u {display:flex;align-items:center;gap:6px;padding:6px 0;font-size:0.9em;}.answer.svelte-id2g6u span:where(.svelte-id2g6u) {color:var(--text-muted);margin-right:auto;}.answer.svelte-id2g6u .chosen:where(.svelte-id2g6u) {background:var(--accent-soft);border-color:var(--accent);color:var(--accent-strong, var(--accent));}.acts.svelte-id2g6u {display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;}.acts.start.svelte-id2g6u {justify-content:flex-start;}.tsq.svelte-id2g6u {width:13px;height:13px;border:1.5px solid var(--text-muted);border-radius:4px;flex:none;margin-top:5px;box-sizing:border-box;}button.tsq.tick.svelte-id2g6u {all:unset;cursor:pointer;width:15px;height:15px;border:1.5px solid var(--c, var(--text-muted));border-radius:4px;flex:none;margin-top:5px;box-sizing:border-box;}button.tsq.tick.svelte-id2g6u:hover {background:color-mix(in srgb, var(--accent) 25%, transparent);}.tsq.small.svelte-id2g6u {width:10px;height:10px;margin:0;border-radius:3px;}.tsq.checked.svelte-id2g6u {background:var(--text-faint);border-color:var(--text-faint);}.linked.svelte-id2g6u ul:where(.svelte-id2g6u) {list-style:none;margin:0;padding:0;display:grid;gap:2px;min-width:0;}.lk.svelte-id2g6u {all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;color:var(--accent);overflow-wrap:anywhere;border-radius:var(--radius-sm);}.lk.svelte-id2g6u:hover {text-decoration:underline;}.lk.svelte-id2g6u:focus-visible {outline:2px solid var(--accent);}.lk.done.svelte-id2g6u {color:var(--text-muted);text-decoration:line-through;}"
};
function kn(e, i) {
	c(i, !0), f(e, On);
	let s = l(i, "e", 3, null), u = l(i, "draft", 3, null), m = Q(void 0), h = Q(""), g = Q($(i.cal.newCalendar() ?? "")), _ = Q(void 0), x = Q($({
		left: 0,
		top: 0
	}));
	function S() {
		let e = X(m)?.offsetWidth ?? 340, t = X(m)?.offsetHeight ?? 200, n = i.at.right - i.box.left + 8;
		n + e > i.box.width - 8 && (n = i.at.left - i.box.left - e - 8), n < 8 && (n = Math.max(8, Math.min(i.box.width - e - 8, i.at.left - i.box.left)));
		let r = i.at.top - i.box.top;
		r + t > i.box.height - 8 && (r = Math.max(8, i.box.height - t - 8)), N(x, {
			left: n,
			top: Math.max(8, r)
		}, !0);
	}
	y(() => {
		S(), X(_)?.focus();
	});
	async function E() {
		if (!u() || !X(g)) return;
		let e = (e) => String(e).padStart(2, "0"), t = (t) => `${t.getFullYear()}-${e(t.getMonth() + 1)}-${e(t.getDate())}T${e(t.getHours())}:${e(t.getMinutes())}`, n = (e) => t(e).slice(0, 10), r = {
			summary: X(h).trim() || "(no title)",
			start: u().all_day ? n(u().start) : t(u().start),
			end: u().all_day ? n(u().end) : t(u().end),
			all_day: u().all_day,
			calendar: X(g) || void 0
		};
		i.onclose(), await i.cal.create(r);
	}
	let ee = Q(null), O = Q(!1);
	y(() => {
		!s() || s().task || s().uid.startsWith("pending-") || s().calendar === "notes" || R(i.cal.atlas, "event", {
			uid: s().uid,
			rid: s().rid,
			start: s().start
		}).then((e) => {
			N(ee, e, !0), setTimeout(S, 0);
		}, () => {});
	});
	let te = C(() => X(ee)?.note?.path ?? (s() ? r(s()) : null)), A = C(() => (X(ee)?.backlinks?.links ?? []).filter((e) => e.source !== X(te) && !(X(ee)?.note?.links ?? []).some((t) => t.path === e.source)));
	async function ne(e, t) {
		let n = await i.cal.atlas.noteProps(e).catch(() => ({})), r = (n.type === "email-thread" || n.type === "email") && typeof n.message_id == "string", a = !1;
		if (r) {
			let t = () => a = !0;
			window.addEventListener("atlas-email:heard", t, { once: !0 }), window.dispatchEvent(new CustomEvent("atlas-email:open-note", { detail: { path: e } })), window.removeEventListener("atlas-email:heard", t);
		}
		a || i.cal.atlas.open(e, t), i.onclose();
	}
	let P = (e) => void ne(e.path, e.line), I = Q(!1);
	async function re(e) {
		if (s() && e) {
			N(I, !0);
			try {
				await R(i.cal.atlas, "link_event", {
					uid: s().uid,
					rid: s().rid,
					start: s().start,
					link: e
				}, 60), N(ee, await R(i.cal.atlas, "event", {
					uid: s().uid,
					rid: s().rid,
					start: s().start
				}), !0), setTimeout(S, 0);
			} catch (e) {
				i.cal.toast(`Not linked: ${e.message}`, "error");
			} finally {
				N(I, !1);
			}
		}
	}
	async function ie() {
		i.cal.atlas.pickNote ? re(await i.cal.atlas.pickNote({
			placeholder: `Link which note or mail to “${s()?.summary ?? "this event"}”?`,
			tag: "Link to the event"
		})) : i.cal.toast("Linking from here needs a newer Atlas: use “Calendar: link this note to an event…” in the note.", "error");
	}
	function ae() {
		let e = !1, t = () => e = !0;
		window.addEventListener("atlas-email:heard", t, { once: !0 }), window.dispatchEvent(new CustomEvent("atlas-email:pick", { detail: {
			seed: s()?.summary ?? "",
			reply: (e) => void re(e)
		} })), window.removeEventListener("atlas-email:heard", t), e || i.cal.toast("No Email plugin to choose a mail from: turn it on in Settings → Plugins.", "error");
	}
	async function U() {
		if (s() && !X(O)) {
			N(O, !0);
			try {
				let e = await R(i.cal.atlas, "event_note", {
					uid: s().uid,
					rid: s().rid,
					start: s().start
				});
				i.cal.atlas.open(e.note), i.onclose();
			} catch (e) {
				i.cal.toast(`No note made: ${e.message}`, "error");
			} finally {
				N(O, !1);
			}
		}
	}
	let W = C(() => s() ? M(s()) : null), oe = [
		["ACCEPTED", "Yes"],
		["TENTATIVE", "Maybe"],
		["DECLINED", "No"]
	], ce = Q($(s()?.answer));
	async function le(e) {
		if (!s() || X(ce) === e) return;
		let t = X(ce);
		N(ce, e, !0), await i.cal.respond(s(), e) || N(ce, t, !0);
	}
	let G = C(() => u() ? u().all_day ? `${u().start.toLocaleDateString(void 0, {
		weekday: "long",
		day: "numeric",
		month: "long"
	})} · all day` : `${u().start.toLocaleDateString(void 0, {
		weekday: "long",
		day: "numeric",
		month: "long"
	})} · ${t(u().start, i.cal.h12)} – ${t(u().end, i.cal.h12)}` : "");
	var ue = Dn();
	let de;
	var fe = V(ue), q = (e) => {
		let t = C(() => s().task);
		var n = tn(), r = B(n), c = V(r), l = (e) => {
			var n = Zt(), r = V(n);
			H(r, {
				name: "trash",
				size: 15
			}), v(n), F("click", n, () => {
				i.onclose(), i.cal.deleteTask(X(t));
			}), K(e, n);
		};
		b(c, (e) => {
			i.cal.canDeleteTask && X(t).line != null && X(t).props.from !== "note" && e(l);
		});
		var u = Z(c, 2), d = V(u);
		H(d, {
			name: "x",
			size: 15
		}), v(u), v(r);
		var f = Z(r, 2), p = V(f), m = (e) => {
			var n = Qt();
			z(() => D(n, "aria-label", `Mark “${X(t).title ?? ""}” done`)), F("click", n, () => {
				i.onclose(), i.cal.tick(X(t));
			}), K(e, n);
		}, h = (e) => {
			var t = $t();
			K(e, t);
		};
		b(p, (e) => {
			i.cal.canTick && X(t).line != null && X(t).props.from !== "note" ? e(m) : e(h, -1);
		});
		var g = Z(p, 2), _ = V(g), y = j(_, !0), x = Z(_, 2), S = j(x);
		v(g), v(f);
		var w = Z(f, 2), T = V(w);
		H(T, {
			name: "note",
			size: 14
		});
		var E = Z(T, 1, !0);
		v(w);
		var ee = Z(w, 2), O = V(ee), k = (e) => {
			var n = en(), r = V(n);
			H(r, {
				name: "clock",
				size: 14
			}), o(), v(n), F("click", n, () => {
				i.cal.startPlacing(X(t)), i.onclose();
			}), K(e, n);
		};
		b(O, (e) => {
			X(t).props.from !== "note" && e(k);
		});
		var te = Z(O, 2), A = V(te);
		H(A, {
			name: "note",
			size: 14
		}), o(), v(te), v(ee), z((e, n) => {
			L(y, s().summary || "(no title)"), L(S, `${X(t).props.from === "note" ? "Due" : "Task"} · ${e ?? ""}`), L(E, n);
		}, [() => a(s(), i.cal.h12).replace(" · all day", ""), () => X(t).path.replace(/\.md$/, "")]), F("click", u, function(...e) {
			i.onclose?.apply(this, e);
		}), F("click", te, () => {
			i.cal.atlas.open(X(t).path, X(t).line ?? void 0), i.onclose();
		}), K(e, n);
	}, me = (e) => {
		var t = Tn(), n = B(t), r = V(n), c = (e) => {
			var t = nn(), n = B(t), r = V(n);
			H(r, {
				name: "pen",
				size: 15
			}), v(n);
			var a = Z(n, 2), o = V(a);
			H(o, {
				name: "trash",
				size: 15
			}), v(a), F("click", n, function(...e) {
				i.onedit?.apply(this, e);
			}), F("click", a, () => {
				let e = s();
				i.onclose(), e && i.cal.remove(e);
			}), K(e, t);
		};
		b(r, (e) => {
			s().writable && e(c);
		});
		var l = Z(r, 2), u = V(l);
		H(u, {
			name: "x",
			size: 15
		}), v(l), v(n);
		var d = Z(n, 2), f = V(d);
		let m;
		var h = Z(f, 2), g = V(h);
		let _;
		var y = j(g, !0), x = Z(g, 2), S = j(x, !0), T = Z(x, 2), E = (e) => {
			var t = rn(), n = V(t);
			H(n, {
				name: "repeat",
				size: 12
			});
			var r = Z(n);
			v(t), z((e) => L(r, ` ${e ?? ""}`), [() => w(s().rrule) || "Repeats"]), K(e, t);
		};
		b(T, (e) => {
			s().recurring && e(E);
		});
		var M = Z(T, 2), N = (e) => {
			var t = an();
			K(e, t);
		};
		b(M, (e) => {
			s().status === "CANCELLED" && e(N);
		}), v(h), v(d);
		var re = Z(d, 2), R = (e) => {
			var t = sn(), n = Z(V(t), 2);
			k(n, 17, () => oe, ([e, t]) => e, (e, t) => {
				var n = C(() => se(X(t), 2));
				let r = () => X(n)[0], i = () => X(n)[1];
				var a = on();
				let o;
				var s = j(a, !0);
				z(() => {
					o = J(a, 1, "atlas-btn svelte-id2g6u", null, o, { chosen: X(ce) === r() }), D(a, "aria-pressed", X(ce) === r()), L(s, i());
				}), F("click", a, () => void le(r())), K(e, a);
			}), v(t), K(e, t);
		};
		b(re, (e) => {
			X(ce) && e(R);
		});
		var G = Z(re, 2), ue = (e) => {
			var t = cn(), n = V(t);
			H(n, {
				name: "video",
				size: 14
			}), o(), v(t), z(() => D(t, "href", X(W))), K(e, t);
		};
		b(G, (e) => {
			X(W) && e(ue);
		});
		var de = Z(G, 2), fe = (e) => {
			var t = un(), n = V(t);
			H(n, {
				name: "pin",
				size: 14
			});
			var r = Z(n), i = (e) => {
				var t = ln(), n = j(t, !0);
				z(() => {
					D(t, "href", s().location), L(n, s().location);
				}), K(e, t);
			}, a = C(() => /^https?:\/\//.test(s().location)), o = (e) => {
				var t = pe();
				z(() => L(t, s().location)), K(e, t);
			};
			b(r, (e) => {
				X(a) ? e(i) : e(o, -1);
			}), v(t), K(e, t);
		};
		b(de, (e) => {
			s().location && e(fe);
		});
		var q = Z(de, 2), me = (e) => {
			var t = mn(), n = V(t);
			H(n, {
				name: "people",
				size: 14
			});
			var r = Z(n, 2), i = V(r), a = (e) => {
				var t = dn(), n = V(t);
				o(), v(t), z(() => L(n, `${s().organizer.name ?? s().organizer.email ?? ""} `)), K(e, t);
			};
			b(i, (e) => {
				s().organizer && e(a);
			});
			var c = Z(i, 2);
			k(c, 17, () => (s().attendees ?? []).slice(0, 8), (e) => e.email, (e, t) => {
				var n = fn(), r = V(n), i = Z(r), a = j(i, !0);
				v(n), z((e, n) => {
					L(r, `${X(t).name ?? X(t).email ?? ""} `), J(i, 1, `ps ps-${e ?? ""}`, "svelte-id2g6u"), L(a, n);
				}, [() => (X(t).partstat ?? "needs-action").toLowerCase(), () => (X(t).partstat ?? "NEEDS-ACTION").toLowerCase().replace("needs-action", "no answer")]), K(e, n);
			});
			var l = Z(c, 2), u = (e) => {
				var t = pn(), n = j(t);
				z(() => L(n, `and ${(s().attendees?.length ?? 0) - 8} more`)), K(e, t);
			};
			b(l, (e) => {
				(s().attendees?.length ?? 0) > 8 && e(u);
			}), v(r), v(t), K(e, t);
		};
		b(q, (e) => {
			(s().organizer || s().attendees?.length) && e(me);
		});
		var he = Z(q, 2), ge = (e) => {
			var t = hn(), n = V(t);
			H(n, {
				name: "text",
				size: 14
			});
			var r = Z(n), i = j(r, !0);
			v(t), z(() => L(i, s().description)), K(e, t);
		};
		b(he, (e) => {
			s().description && e(ge);
		});
		var _e = Z(he, 2), Y = V(_e);
		H(Y, {
			name: "calendar",
			size: 14
		});
		var ve = Z(Y);
		v(_e);
		var ye = Z(_e, 2), be = (e) => {
			var t = vn(), n = V(t);
			H(n, {
				name: "link",
				size: 14
			});
			var r = Z(n, 2);
			k(r, 23, () => X(ee).note.links, (e, t) => e.link + ":" + t, (e, t) => {
				var n = _n(), r = V(n);
				let i;
				var a = V(r), o = (e) => {
					var n = gn();
					let r;
					z(() => r = J(n, 1, "tsq small svelte-id2g6u", null, r, { checked: X(t).task === "x" })), K(e, n);
				};
				b(a, (e) => {
					X(t).task !== void 0 && e(o);
				});
				var s = Z(a, 1, !0);
				v(r), v(n), z(() => {
					i = J(r, 1, "lk svelte-id2g6u", null, i, { done: X(t).task === "x" }), D(r, "title", X(t).path), L(s, X(t).title);
				}), F("click", r, () => P(X(t))), K(e, n);
			}), v(r), v(t), K(e, t);
		};
		b(ye, (e) => {
			X(ee)?.note?.links.length && e(be);
		});
		var xe = Z(ye, 2), Se = (e) => {
			var t = bn(), n = V(t);
			H(n, {
				name: "backlink",
				size: 14
			});
			var r = Z(n, 2);
			k(r, 23, () => X(A).slice(0, 6), (e, t) => e.source + ":" + e.line + ":" + t, (e, t) => {
				var n = yn(), r = V(n), i = j(r, !0);
				v(n), z((e) => {
					D(r, "title", X(t).context), L(i, e);
				}, [() => X(t).source.split("/").pop()?.replace(/\.md$/, "")]), F("click", r, () => void ne(X(t).source, X(t).line)), K(e, n);
			}), v(r), v(t), K(e, t);
		};
		b(xe, (e) => {
			X(A).length && e(Se);
		});
		var Ce = Z(xe, 2), Q = (e) => {
			var t = xn(), n = V(t), r = V(n);
			H(r, {
				name: "link",
				size: 14
			}), o(), v(n);
			var i = Z(n, 2), a = V(i);
			H(a, {
				name: "mail",
				size: 14
			}), o(), v(i), v(t), z(() => {
				n.disabled = X(I), i.disabled = X(I);
			}), F("click", n, ie), F("click", i, ae), K(e, t);
		}, we = C(() => s().calendar !== "notes" && !s().uid.startsWith("pending-") && !s().task);
		b(Ce, (e) => {
			X(we) && e(Q);
		});
		var $ = Z(Ce, 2), Te = (e) => {
			var t = Sn(), n = V(t);
			H(n, {
				name: "note",
				size: 14
			}), o(), v(t), F("click", t, () => {
				i.cal.atlas.open(X(te)), i.onclose();
			}), K(e, t);
		}, Ee = (e) => {
			var t = Cn(), n = V(t);
			H(n, {
				name: "note",
				size: 14
			}), o(), v(t), z(() => t.disabled = X(O)), F("click", t, U), K(e, t);
		}, De = C(() => s().calendar !== "notes" && !s().uid.startsWith("pending-"));
		b($, (e) => {
			X(te) ? e(Te) : X(De) && e(Ee, 1);
		});
		var Oe = Z($, 2), ke = (e) => {
			var t = wn(), n = V(t);
			H(n, {
				name: "link",
				size: 14
			});
			var r = Z(n), i = j(r, !0);
			v(t), z(() => {
				D(r, "href", s().url), L(i, s().url);
			}), K(e, t);
		};
		b(Oe, (e) => {
			s().url && e(ke);
		}), z((e, t) => {
			m = p(f, "", m, { "--c": e }), _ = J(g, 1, "svelte-id2g6u", null, _, { cancel: s().status === "CANCELLED" }), L(y, s().summary || "(no title)"), L(S, t), L(ve, `${s().calendar_name ?? ""}${s().writable ? "" : " · read-only"}`);
		}, [() => s().color ?? i.cal.colorOf(s().calendar), () => a(s(), i.cal.h12)]), F("click", l, function(...e) {
			i.onclose?.apply(this, e);
		}), K(e, t);
	}, he = (e) => {
		var t = En(), r = B(t), a = V(r), o = V(a);
		H(o, {
			name: "x",
			size: 15
		}), v(a), v(r);
		var s = Z(r, 2);
		n(s), d(s, (e) => N(_, e), () => X(_));
		var c = Z(s, 2), l = j(c, !0), u = Z(c, 2), f = V(u);
		H(f, {
			name: "calendar",
			size: 14
		});
		var p = Z(f), m = (e) => {
			Xt(e, {
				get cal() {
					return i.cal;
				},
				get value() {
					return X(g);
				},
				set value(e) {
					N(g, e, !0);
				}
			});
		}, y = (e) => {
			var t = pe("No calendar to write to");
			K(e, t);
		};
		b(p, (e) => {
			X(g) ? e(m) : e(y, -1);
		}), v(u);
		var x = Z(u, 2), S = V(x), C = Z(S, 2);
		v(x), z(() => {
			L(l, X(G)), C.disabled = !X(g);
		}), F("click", a, function(...e) {
			i.onclose?.apply(this, e);
		}), F("keydown", s, (e) => {
			e.key === "Enter" ? (e.preventDefault(), E()) : e.key === "Escape" && (e.stopPropagation(), i.onclose());
		}), Te(s, () => X(h), (e) => N(h, e)), F("click", S, () => i.onmore(X(h), X(g))), F("click", C, E), K(e, t);
	};
	b(fe, (e) => {
		s()?.task ? e(q) : s() ? e(me, 1) : u() && e(he, 2);
	}), v(ue), d(ue, (e) => N(m, e), () => X(m)), z(() => {
		D(ue, "aria-label", s() ? s().summary : "New event"), de = p(ue, "", de, {
			left: `${X(x).left ?? ""}px`,
			top: `${X(x).top ?? ""}px`
		});
	}), K(e, ue), T();
}
Y(["click", "keydown"]);
// plugins/stable/dav/ui/src/Editor.svelte
var An = U("<div class=\"scrim svelte-aeatm8\" role=\"presentation\"></div>"), jn = U("<header class=\"svelte-aeatm8\"><h2 class=\"svelte-aeatm8\"> </h2> <button class=\"tool svelte-aeatm8\" aria-label=\"Close\"><!></button></header>"), Mn = U("<input class=\"hm svelte-aeatm8\" inputmode=\"numeric\" placeholder=\"HH:MM\" aria-label=\"Starts at\"/>"), Nn = U("<input class=\"hm svelte-aeatm8\" inputmode=\"numeric\" placeholder=\"HH:MM\" aria-label=\"Ends at\"/>"), Pn = U("<option> </option>"), Fn = U("<div class=\"row svelte-aeatm8\"><!><span class=\"guests svelte-aeatm8\"> <span class=\"faint svelte-aeatm8\"> </span></span></div>"), In = U("<div class=\"row svelte-aeatm8\"><!><input placeholder=\"Add guests (addresses, comma-separated): it becomes a meeting\" aria-label=\"Guests\" class=\"svelte-aeatm8\"/></div>"), Ln = U("<div class=\"atlas-notice error\"> </div>"), Rn = U("<!> <div tabindex=\"-1\"><!> <input class=\"title svelte-aeatm8\" placeholder=\"Add a title\" aria-label=\"Title\"/> <div class=\"row when svelte-aeatm8\"><!> <div class=\"times svelte-aeatm8\"><input type=\"date\" aria-label=\"Starts on\" class=\"svelte-aeatm8\"/> <!> <span class=\"to svelte-aeatm8\">to</span> <!> <input type=\"date\" aria-label=\"Ends on\" class=\"svelte-aeatm8\"/> <label class=\"check svelte-aeatm8\"><input type=\"checkbox\" class=\"svelte-aeatm8\"/> All day</label></div></div> <div class=\"row svelte-aeatm8\"><!> <select aria-label=\"Repeat\" class=\"svelte-aeatm8\"></select></div> <div class=\"row svelte-aeatm8\"><!><input placeholder=\"Add a place\" aria-label=\"Place\" class=\"svelte-aeatm8\"/></div> <div class=\"row svelte-aeatm8\"><!> <!></div> <!> <div class=\"row top svelte-aeatm8\"><!><textarea rows=\"5\" placeholder=\"Add a description\" aria-label=\"Description\" class=\"svelte-aeatm8\"></textarea></div> <p class=\"zone svelte-aeatm8\"> </p> <!> <footer class=\"svelte-aeatm8\"><span class=\"hint svelte-aeatm8\">Ctrl+Enter saves</span> <button class=\"atlas-btn\">Cancel</button> <button class=\"atlas-btn primary\">Save</button></footer></div>", 1), zn = {
	hash: "svelte-aeatm8",
	code: ".scrim.svelte-aeatm8 {position:absolute;inset:0;background:color-mix(in srgb, var(--bg) 55%, transparent);z-index:70;}.ed.svelte-aeatm8 {position:absolute;z-index:71;left:50%;top:50%;transform:translate(-50%, -50%);width:min(620px, calc(100% - 24px));max-height:calc(100% - 24px);overflow:auto;box-sizing:border-box;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, 0 10px 30px rgba(0,0,0,.3));padding:12px 18px 16px;display:grid;gap:12px;}.ed.bare.svelte-aeatm8 {position:static;transform:none;width:auto;height:100%;max-height:none;border:0;border-radius:0;box-shadow:none;background:var(--bg);padding:16px;align-content:start;}header.svelte-aeatm8 {display:flex;align-items:center;}h2.svelte-aeatm8 {flex:1;margin:0;font-size:0.85em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);}.tool.svelte-aeatm8 {all:unset;cursor:pointer;padding:6px;border-radius:var(--radius-sm);color:var(--text-muted);display:grid;place-items:center;}.tool.svelte-aeatm8:hover {background:var(--bg-hover);}.title.svelte-aeatm8 {all:unset;font-size:1.35em;font-weight:600;color:var(--heading);border-bottom:2px solid var(--border-strong);padding:4px 0;}.title.svelte-aeatm8:focus {border-bottom-color:var(--accent);}.title.svelte-aeatm8:focus-visible {outline:none;}.ed.svelte-aeatm8 select:where(.svelte-aeatm8) {appearance:none;-webkit-appearance:none;padding-right:28px;background-image:linear-gradient(45deg, transparent 50%, var(--text-muted) 50%), linear-gradient(135deg, var(--text-muted) 50%, transparent 50%);background-position:calc(100% - 15px) 50%, calc(100% - 10px) 50%;background-size:5px 5px;background-repeat:no-repeat;}.ed.svelte-aeatm8 select:where(.svelte-aeatm8):disabled {opacity:0.6;}.row.svelte-aeatm8 {display:flex;gap:12px;align-items:center;color:var(--text-faint);min-width:0;}.row.top.svelte-aeatm8 {align-items:flex-start;}.times.svelte-aeatm8 {display:flex;flex-wrap:wrap;gap:6px;align-items:center;}.to.svelte-aeatm8 {color:var(--text-muted);}input.svelte-aeatm8:not(.title):not([type=checkbox]), select.svelte-aeatm8, textarea.svelte-aeatm8 {font:inherit;color:var(--text);background-color:var(--bg);border:1px solid var(--border-strong);border-radius:var(--radius-sm);padding:5px 8px;min-width:0;color-scheme:light dark;}.row.svelte-aeatm8 > input:where(.svelte-aeatm8), .row.svelte-aeatm8 > select:where(.svelte-aeatm8), textarea.svelte-aeatm8 {flex:1;}textarea.svelte-aeatm8 {resize:vertical;}input.svelte-aeatm8:focus-visible, select.svelte-aeatm8:focus-visible, textarea.svelte-aeatm8:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}.hm.svelte-aeatm8 {width:5.5em;font-variant-numeric:tabular-nums;text-align:center;}.check.svelte-aeatm8 {display:flex;gap:6px;align-items:center;color:var(--text);margin-left:6px;}.guests.svelte-aeatm8 {color:var(--text);}.faint.svelte-aeatm8 {color:var(--text-faint);}.zone.svelte-aeatm8 {margin:0;color:var(--text-faint);font-size:0.82em;}footer.svelte-aeatm8 {display:flex;gap:8px;align-items:center;justify-content:flex-end;}.hint.svelte-aeatm8 {flex:1;color:var(--text-faint);font-size:0.82em;}"
};
function Bn(e, t) {
	c(t, !0), f(e, zn);
	let r = l(t, "e", 3, null), i = l(t, "title", 3, ""), a = l(t, "guests", 19, () => []), s = l(t, "description", 3, ""), u = l(t, "calendar", 3, ""), p = l(t, "frame", 3, "sheet"), m = $({
		summary: r()?.summary ?? i(),
		all_day: t.allDay,
		sday: t.start.slice(0, 10),
		stime: t.start.slice(11, 16) || "09:00",
		eday: t.end.slice(0, 10),
		etime: t.end.slice(11, 16) || "10:00",
		location: r()?.location ?? "",
		description: r()?.description ?? s(),
		rrule: r()?.rrule ?? "",
		calendar: r()?.calendar ?? (u() || t.cal.newCalendar()) ?? ""
	}), h = (r()?.attendees ?? []).map((e) => e.email).join(", "), g = Q($(r() ? h : a().join(", "))), _ = C(() => new Set(t.cal.accounts.map((e) => (e.user ?? "").toLowerCase()).filter((e) => e.includes("@")))), S = C(() => !!r()?.organizer?.email && !X(_).has(r().organizer.email.toLowerCase())), O = () => X(g).split(/[,;\s]+/).map((e) => e.trim()).filter((e) => e.includes("@")), te = Q(void 0), A = Q("");
	y(() => X(te)?.focus());
	let ne = C(() => {
		let e = Se(/* @__PURE__ */ new Date(`${m.sday}T12:00`));
		return m.rrule && !e.some((e) => e.value === m.rrule) && e.push({
			value: m.rrule,
			label: w(m.rrule) || m.rrule
		}), e;
	}), M = C(() => t.cal.writable());
	function I() {
		return {
			start: m.all_day ? m.sday : `${m.sday}T${m.stime}`,
			end: m.all_day ? (() => {
				let e = P(/* @__PURE__ */ new Date(`${m.eday}T12:00`), 1);
				return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
			})() : `${m.eday}T${m.etime}`
		};
	}
	async function re() {
		let { start: e, end: n } = I();
		if (n <= e && !(m.all_day && n > e)) {
			N(A, "The end is before the start.");
			return;
		}
		let i = X(g).split(/[,;\s]+/).map((e) => e.trim()).filter((e) => e && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e));
		if (i.length) {
			N(A, `Not an address: ${i.join(", ")}`);
			return;
		}
		let a = !X(S) && X(g) !== h ? O() : void 0, o = {
			summary: m.summary,
			start: e,
			end: n,
			all_day: m.all_day,
			location: m.location,
			description: m.description,
			rrule: m.rrule,
			attendees: a
		};
		if (!r()) {
			t.onclose(), await t.cal.create({
				...o,
				calendar: m.calendar || void 0
			});
			return;
		}
		let s = await t.cal.askScope(r(), "Change");
		s && (t.onclose(), await t.cal.change(r(), {
			...o,
			move_to: m.calendar && m.calendar !== r().calendar ? m.calendar : void 0,
			from_start: r().start
		}, s, "Saved"));
	}
	function R(e) {
		e.key === "Escape" ? (e.stopPropagation(), t.onclose()) : e.key === "Enter" && (e.ctrlKey || e.metaKey) && (e.preventDefault(), re());
	}
	function ie(e, t) {
		let n = e.trim().toLowerCase().match(/^(\d{1,2})(?:[:h.]?(\d{2}))?\s*(am|pm|h)?$/);
		if (!n) return t;
		let r = Number(n[1]), i = Number(n[2] ?? 0);
		return n[3] === "pm" && r < 12 && (r += 12), n[3] === "am" && r === 12 && (r = 0), r > 23 || i > 59 ? t : `${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
	}
	function ae() {
		if (`${m.eday}T${m.etime}` <= `${m.sday}T${m.stime}` && (m.eday = m.sday, !m.all_day)) {
			let [e, t] = m.stime.split(":").map(Number);
			m.etime = `${String(Math.min(23, e + 1)).padStart(2, "0")}:${String(t).padStart(2, "0")}`;
		}
	}
	var U = Rn(), W = B(U), oe = (e) => {
		var n = An();
		F("click", n, function(...e) {
			t.onclose?.apply(this, e);
		}), K(e, n);
	};
	b(W, (e) => {
		p() === "sheet" && e(oe);
	});
	var se = Z(W, 2);
	let ce;
	var le = V(se), G = (e) => {
		var n = jn(), i = V(n), a = j(i, !0), o = Z(i, 2), s = V(o);
		H(s, { name: "x" }), v(o), v(n), z(() => L(a, r() ? "Edit event" : "New event")), F("click", o, function(...e) {
			t.onclose?.apply(this, e);
		}), K(e, n);
	};
	b(le, (e) => {
		p() === "sheet" && e(G);
	});
	var ue = Z(le, 2);
	n(ue), d(ue, (e) => N(te, e), () => X(te));
	var de = Z(ue, 2), fe = V(de);
	H(fe, { name: "clock" });
	var pe = Z(fe, 2), q = V(pe);
	n(q);
	var me = Z(q, 2), he = (e) => {
		var t = Mn();
		n(t), F("change", t, () => {
			m.stime = ie(m.stime, "09:00"), ae();
		}), Te(t, () => m.stime, (e) => m.stime = e), K(e, t);
	};
	b(me, (e) => {
		m.all_day || e(he);
	});
	var ge = Z(me, 4), _e = (e) => {
		var t = Nn();
		n(t), F("change", t, () => m.etime = ie(m.etime, "10:00")), Te(t, () => m.etime, (e) => m.etime = e), K(e, t);
	};
	b(ge, (e) => {
		m.all_day || e(_e);
	});
	var Y = Z(ge, 2);
	n(Y);
	var ve = Z(Y, 2), ye = V(ve);
	n(ye), o(), v(ve), v(pe), v(de);
	var be = Z(de, 2), xe = V(be);
	H(xe, { name: "repeat" });
	var we = Z(xe, 2);
	k(we, 21, () => X(ne), (e) => e.value, (e, t) => {
		var n = Pn(), r = j(n, !0), i = {};
		z(() => {
			L(r, X(t).label), i !== (i = X(t).value) && (n.value = (n.__value = i) ?? "");
		}), K(e, n);
	}), v(we), ee(we), v(be);
	var Ee = Z(be, 2), De = V(Ee);
	H(De, { name: "pin" });
	var Oe = Z(De);
	n(Oe), v(Ee);
	var ke = Z(Ee, 2), Ae = V(ke);
	H(Ae, { name: "calendar" });
	var je = Z(Ae, 2);
	{
		let e = C(() => !!r() && r().recurring);
		Xt(je, {
			get cal() {
				return t.cal;
			},
			get disabled() {
				return X(e);
			},
			get value() {
				return m.calendar;
			},
			set value(e) {
				m.calendar = e;
			}
		});
	}
	v(ke);
	var Me = Z(ke, 2), Ne = (e) => {
		var t = Fn(), n = V(t);
		H(n, { name: "people" });
		var i = Z(n), a = V(i), o = Z(a), s = j(o);
		v(i), v(t), z((e) => {
			L(a, `${e ?? ""} `), L(s, `· organised by ${r()?.organizer?.name ?? r()?.organizer?.email ?? ""}`);
		}, [() => (r()?.attendees ?? []).map((e) => e.name ?? e.email).join(", ")]), K(e, t);
	}, Pe = (e) => {
		var t = In(), r = V(t);
		H(r, { name: "people" });
		var i = Z(r);
		n(i), v(t), Te(i, () => X(g), (e) => N(g, e)), K(e, t);
	};
	b(Me, (e) => {
		X(S) ? e(Ne) : e(Pe, -1);
	});
	var Fe = Z(Me, 2), Ie = V(Fe);
	H(Ie, { name: "text" });
	var Le = Z(Ie);
	Ce(Le), v(Fe);
	var Re = Z(Fe, 2), ze = j(Re), Be = Z(Re, 2), Ve = (e) => {
		var t = Ln(), n = j(t, !0);
		z(() => L(n, X(A))), K(e, t);
	};
	b(Be, (e) => {
		X(A) && e(Ve);
	});
	var He = Z(Be, 2), Ue = Z(V(He), 2), We = Z(Ue, 2);
	v(He), v(se), z((e) => {
		ce = J(se, 1, "ed svelte-aeatm8", null, ce, { bare: p() === "dialog" }), D(se, "role", p() === "sheet" ? "dialog" : "form"), D(se, "aria-label", r() ? "Edit event" : "New event"), D(se, "aria-modal", p() === "sheet" ? "true" : void 0), L(ze, `Times in your zone: ${Intl.DateTimeFormat().resolvedOptions().timeZone ?? ""}${e ?? ""}`), We.disabled = !X(M).length;
	}, [() => r()?.tzid && r().tzid !== Intl.DateTimeFormat().resolvedOptions().timeZone ? ` · written in ${r().tzid}` : ""]), F("keydown", se, R), Te(ue, () => m.summary, (e) => m.summary = e), F("change", q, ae), Te(q, () => m.sday, (e) => m.sday = e), Te(Y, () => m.eday, (e) => m.eday = e), x(ye, () => m.all_day, (e) => m.all_day = e), E(we, () => m.rrule, (e) => m.rrule = e), Te(Oe, () => m.location, (e) => m.location = e), Te(Le, () => m.description, (e) => m.description = e), F("click", Ue, function(...e) {
		t.onclose?.apply(this, e);
	}), F("click", We, re), K(e, U), T();
}
Y([
	"click",
	"keydown",
	"change"
]);
// plugins/stable/dav/ui/src/Toasts.svelte
var Vn = U("<button class=\"svelte-osdry5\"> </button>"), Hn = U("<button class=\"svelte-osdry5\">Undo</button>"), Un = U("<div><span class=\"text svelte-osdry5\"> </span> <!> <!> <button class=\"x svelte-osdry5\" aria-label=\"Close\">×</button></div>"), Wn = U("<div class=\"toasts svelte-osdry5\" aria-live=\"polite\"></div>"), Gn = {
	hash: "svelte-osdry5",
	code: ".toasts.svelte-osdry5 {position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:60;display:grid;gap:8px;justify-items:center;pointer-events:none;width:min(560px, calc(100% - 32px));}.toast.svelte-osdry5 {pointer-events:auto;display:flex;align-items:center;gap:12px;padding:9px 10px 9px 14px;border-radius:var(--radius);background:var(--heading);color:var(--bg);box-shadow:var(--shadow-md, var(--shadow-sm));max-width:100%; animation: svelte-osdry5-in 120ms var(--ease);}.toast.error.svelte-osdry5 {background:var(--red);color:#fff;}.text.svelte-osdry5 {min-width:0;overflow-wrap:anywhere;}button.svelte-osdry5 {all:unset;cursor:pointer;font-weight:700;color:var(--accent);padding:2px 6px;border-radius:var(--radius-sm);}.error.svelte-osdry5 button:where(.svelte-osdry5) {color:#fff;text-decoration:underline;}button.svelte-osdry5:hover {background:color-mix(in srgb, currentColor 14%, transparent);}button.svelte-osdry5:focus-visible {outline:2px solid currentColor;}.x.svelte-osdry5 {color:inherit;opacity:0.7;font-weight:400;}\n  @keyframes svelte-osdry5-in { from { opacity: 0; transform: translateY(6px); } }\n  @media (prefers-reduced-motion: reduce) {.toast.svelte-osdry5 { animation: none;} }"
};
function Kn(e, t) {
	c(t, !0), f(e, Gn);
	var n = Wn();
	k(n, 21, () => t.cal.toasts, (e) => e.id, (e, n) => {
		var r = Un();
		let i;
		var a = V(r), o = j(a, !0), s = Z(a, 2), c = (e) => {
			var r = Vn(), i = j(r, !0);
			z(() => L(i, X(n).action.label)), F("click", r, async () => {
				t.cal.dismiss(X(n).id), await X(n).action?.run();
			}), K(e, r);
		};
		b(s, (e) => {
			X(n).action && e(c);
		});
		var l = Z(s, 2), u = (e) => {
			var r = Hn();
			F("click", r, async () => {
				t.cal.dismiss(X(n).id), await X(n).undo?.();
			}), K(e, r);
		};
		b(l, (e) => {
			X(n).undo && e(u);
		});
		var d = Z(l, 2);
		v(r), z(() => {
			i = J(r, 1, "toast svelte-osdry5", null, i, { error: X(n).kind === "error" }), D(r, "role", X(n).kind === "error" ? "alert" : "status"), L(o, X(n).text);
		}), F("click", d, () => t.cal.dismiss(X(n).id)), K(e, r);
	}), v(n), K(e, n), T();
}
Y(["click"]);
// plugins/stable/dav/ui/src/keys.ts
var qn = (e) => (t) => t.setView(e), Jn = [
	{
		id: "day",
		title: "Day",
		group: "Views",
		keys: "d, 1",
		run: qn("day")
	},
	{
		id: "week",
		title: "Week",
		group: "Views",
		keys: "w, 2",
		run: qn("week")
	},
	{
		id: "workweek",
		title: "Work week",
		group: "Views",
		keys: "x, 3",
		run: qn("workweek")
	},
	{
		id: "month",
		title: "Month",
		group: "Views",
		keys: "m, 4",
		run: qn("month")
	},
	{
		id: "agenda",
		title: "Agenda (schedule)",
		group: "Views",
		keys: "a, 5",
		run: qn("agenda")
	},
	{
		id: "year",
		title: "Year",
		group: "Views",
		keys: "y, 6",
		run: qn("year")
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
function Yn(e) {
	let t = e.key.toLowerCase(), n = e.key.length === 1 && !/[a-z0-9]/i.test(e.key);
	return [...[
		e.ctrlKey || e.metaKey ? "ctrl" : "",
		e.altKey ? "alt" : "",
		e.shiftKey && !n ? "shift" : ""
	].filter(Boolean), t].join("+");
}
var Xn = new Map(Jn.flatMap((e) => (e.keys ?? "").split(",").map((e) => e.trim()).filter(Boolean).map((t) => [t, e])));
function Zn(e) {
	return e ? e.split(",").map((e) => e.trim()).filter(Boolean).slice(0, 2).map((e) => e.replace("ctrl+", "Ctrl+").replace("shift+", "⇧").replace("arrowright", "→").replace("arrowleft", "←").replace("escape", "Esc").replace("enter", "Enter").replace("delete", "Del").replace("backspace", "⌫").replace(/^(⇧)?([a-z])$/, (e, t, n) => t ? `⇧${n.toUpperCase()}` : n)) : [];
}
// plugins/stable/dav/ui/src/Shortcuts.svelte
var Qn = U("<kbd class=\"svelte-17nm084\"> </kbd>"), $n = U("<div class=\"row svelte-17nm084\"><span> </span><span class=\"keys svelte-17nm084\"></span></div>"), er = U("<section><h3 class=\"svelte-17nm084\"> </h3> <!></section>"), tr = U("<div class=\"scrim svelte-17nm084\" role=\"presentation\"></div> <div class=\"sheet svelte-17nm084\" role=\"dialog\" aria-label=\"Keyboard shortcuts\" aria-modal=\"true\"><header class=\"svelte-17nm084\"><h2 class=\"svelte-17nm084\">Keyboard shortcuts</h2><button class=\"x svelte-17nm084\" aria-label=\"Close\">×</button></header> <div class=\"cols svelte-17nm084\"></div> <p class=\"hint svelte-17nm084\">Drag on the grid to make an event, drag one to move it, its lower edge to resize (15-minute steps). Esc cancels a drag.</p></div>", 1), nr = {
	hash: "svelte-17nm084",
	code: ".scrim.svelte-17nm084 {position:absolute;inset:0;background:color-mix(in srgb, var(--bg) 50%, transparent);z-index:70;}.sheet.svelte-17nm084 {position:absolute;z-index:71;left:50%;top:50%;transform:translate(-50%, -50%);width:min(760px, calc(100% - 32px));max-height:calc(100% - 40px);overflow:auto;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, 0 8px 30px rgba(0,0,0,.3));padding:14px 18px;}header.svelte-17nm084 {display:flex;align-items:center;}h2.svelte-17nm084 {margin:0;flex:1;font-size:1.1em;color:var(--heading);}h3.svelte-17nm084 {margin:10px 0 4px;font-size:0.75em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);}.cols.svelte-17nm084 {display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:4px 24px;}.row.svelte-17nm084 {display:flex;justify-content:space-between;gap:8px;padding:3px 0;color:var(--text-muted);}.keys.svelte-17nm084 {display:flex;gap:4px;}kbd.svelte-17nm084 {font:600 0.85em var(--font-mono);padding:1px 6px;border-radius:var(--radius-sm);border:1px solid var(--border-strong);background:var(--bg);color:var(--text);}.hint.svelte-17nm084 {color:var(--text-faint);font-size:0.86em;margin:12px 0 0;}.x.svelte-17nm084 {all:unset;cursor:pointer;font-size:1.3em;padding:0 6px;color:var(--text-muted);}"
};
function rr(e, t) {
	c(t, !0), f(e, nr);
	let n = [...new Set(Jn.map((e) => e.group))];
	var r = tr(), i = B(r), a = Z(i, 2), s = V(a), l = Z(V(s));
	v(s);
	var u = Z(s, 2);
	k(u, 20, () => n, (e) => e, (e, t) => {
		var n = er(), r = V(n), i = j(r, !0), a = Z(r, 2);
		k(a, 17, () => Jn.filter((e) => e.group === t && e.keys), (e) => e.id, (e, t) => {
			var n = $n(), r = V(n), i = j(r, !0), a = Z(r);
			k(a, 20, () => Zn(X(t).keys), (e) => e, (e, t) => {
				var n = Qn(), r = j(n, !0);
				z(() => L(r, t)), K(e, n);
			}), v(a), v(n), z(() => L(i, X(t).title)), K(e, n);
		}), v(n), z(() => L(i, t)), K(e, n);
	}), v(u), o(2), v(a), F("click", i, function(...e) {
		t.onclose?.apply(this, e);
	}), F("click", l, function(...e) {
		t.onclose?.apply(this, e);
	}), K(e, r), T();
}
Y(["click"]);
// plugins/stable/dav/ui/src/App.svelte
var ir = U("<button class=\"tool svelte-1i74804\" title=\"Side panel (s)\" aria-label=\"Side panel\"><!></button>"), ar = U("<span class=\"spin svelte-1i74804\" aria-label=\"Working\"></span>"), or = U("<option> </option>"), sr = U("<select class=\"vsel svelte-1i74804\" aria-label=\"View\"></select>"), cr = U("<button> </button>"), lr = U("<div class=\"seg svelte-1i74804\" role=\"group\" aria-label=\"View\"></div>"), ur = U("<button class=\"tool svelte-1i74804\" title=\"Sync now (r)\" aria-label=\"Sync\"><!></button> <button class=\"tool svelte-1i74804\" title=\"All commands (Ctrl+K)\" aria-label=\"All commands\"><!></button>", 1), dr = U("<span class=\"qprev svelte-1i74804\"><b class=\"svelte-1i74804\"> </b> </span>"), fr = U("<div class=\"quick svelte-1i74804\"><!> <input placeholder=\"lunch with Ana tomorrow 13:00 · examen 15 nov · réunion lundi à 10h @ D3\" aria-label=\"Quick add\" class=\"svelte-1i74804\"/> <!> <!> <button class=\"atlas-btn primary\">Add</button> <button class=\"tool qclose svelte-1i74804\" title=\"Hide quick add (Esc)\" aria-label=\"Hide quick add\"><!></button></div>"), pr = U("<div class=\"placing svelte-1i74804\" role=\"status\"><span class=\"tbox svelte-1i74804\" aria-hidden=\"true\"></span> <span class=\"ptext svelte-1i74804\">Time-block <b> </b>: drag over the hours it takes, or click where it starts</span> <button class=\"atlas-btn\">Cancel</button></div>"), mr = U("<aside class=\"side svelte-1i74804\" aria-label=\"Calendars\"><!></aside>"), hr = U("<div class=\"atlas-notice error\"> <div class=\"actions\"><button class=\"atlas-btn\">Try again</button><button class=\"atlas-btn\">Settings…</button></div></div>"), gr = U("<div class=\"atlas-notice\">No calendar account yet: add one in Settings (its server address, user name and app password; as many as you have) — or subscribe to a public calendar there.<div class=\"actions\"><button class=\"atlas-btn primary\">Settings…</button></div></div>"), _r = U("<button class=\"fab svelte-1i74804\" aria-label=\"New event\" title=\"New event (c)\"><!></button>"), vr = U("<div class=\"popscrim svelte-1i74804\" role=\"presentation\"></div> <!>", 1), yr = U("<div tabindex=\"-1\" role=\"application\" aria-label=\"Calendar\"><header class=\"top svelte-1i74804\"><!> <button class=\"atlas-btn today svelte-1i74804\" title=\"Today (t)\">Today</button> <div class=\"nav svelte-1i74804\"><button class=\"tool svelte-1i74804\" title=\"Previous (k)\" aria-label=\"Previous\"><!></button> <button class=\"tool svelte-1i74804\" title=\"Next (j)\" aria-label=\"Next\"><!></button></div> <h1 class=\"svelte-1i74804\"> </h1> <!> <span class=\"grow svelte-1i74804\"></span> <div><!> <input aria-label=\"Search events\" class=\"svelte-1i74804\"/></div> <!> <button aria-label=\"Quick add\"><!></button> <!></header> <!> <!> <div class=\"body svelte-1i74804\"><!> <main class=\"view svelte-1i74804\"><!> <!></main></div> <!> <!> <!> <!> <!></div>"), br = {
	hash: "svelte-1i74804",
	code: ".calendar.svelte-1i74804:focus {outline:none;}.calendar.svelte-1i74804 {position:relative;height:100%;display:grid;grid-template-rows:auto auto 1fr;color:var(--text);background:var(--bg);font-size:calc(14px * var(--ui-scale, 1));container-type:inline-size;overflow:hidden;}.top.svelte-1i74804 {grid-row:1;display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--border);min-width:0;}h1.svelte-1i74804 {margin:0 0 0 4px;font-size:1.2em;font-weight:600;color:var(--heading);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:6em;flex:0 1 auto;}.nav.svelte-1i74804 {display:flex;}.grow.svelte-1i74804 {flex:1;}.today.svelte-1i74804 {flex:none;}.tool.svelte-1i74804 {all:unset;cursor:pointer;padding:6px;border-radius:var(--radius-sm);color:var(--text-muted);display:grid;place-items:center;min-width:24px;min-height:24px;flex:none;}.tool.svelte-1i74804:hover {background:var(--bg-hover);color:var(--text);}.tool.on.svelte-1i74804 {background:var(--bg-hover);color:var(--accent);}.qclose.svelte-1i74804 {margin-left:-4px;}.tool.svelte-1i74804:focus-visible, .seg.svelte-1i74804 button:where(.svelte-1i74804):focus-visible, .fab.svelte-1i74804:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}.search.svelte-1i74804 {display:flex;align-items:center;gap:6px;background:var(--bg-hover);border:1px solid transparent;border-radius:var(--radius);padding:0 8px;color:var(--text-faint);width:200px;flex:0 1 auto;min-width:70px;}.search.svelte-1i74804:focus-within, .search.on.svelte-1i74804 {border-color:var(--accent);background:var(--bg);color:var(--text);}.search.svelte-1i74804 input:where(.svelte-1i74804) {all:unset;flex:1;min-width:0;padding:6px 0;color:var(--text);}.search.svelte-1i74804 input:where(.svelte-1i74804)::placeholder {color:var(--text-faint);}.seg.svelte-1i74804 {display:flex;border:1px solid var(--border-strong);border-radius:var(--radius-sm);overflow:hidden;flex:none;}.seg.svelte-1i74804 button:where(.svelte-1i74804) {all:unset;cursor:pointer;padding:4px 10px;font-size:0.86em;color:var(--text-muted);}.seg.svelte-1i74804 button:where(.svelte-1i74804) + button:where(.svelte-1i74804) {border-left:1px solid var(--border);}.seg.svelte-1i74804 button:where(.svelte-1i74804):hover {background:var(--bg-hover);color:var(--text);}.seg.svelte-1i74804 button.on:where(.svelte-1i74804) {background:var(--accent-soft);color:var(--accent-strong);font-weight:600;}.vsel.svelte-1i74804 {appearance:none;-webkit-appearance:none;font:inherit;color:var(--text);background-color:var(--bg);border:1px solid var(--border-strong);border-radius:var(--radius-sm);padding:4px 26px 4px 8px;flex:none;background-image:linear-gradient(45deg, transparent 50%, var(--text-muted) 50%), linear-gradient(135deg, var(--text-muted) 50%, transparent 50%);background-position:calc(100% - 14px) 50%, calc(100% - 9px) 50%;background-size:5px 5px;background-repeat:no-repeat;}.spin.svelte-1i74804 {width:12px;height:12px;border-radius:50%;border:2px solid var(--border-strong);border-top-color:var(--accent); animation: svelte-1i74804-spin 0.8s linear infinite;flex:none;}\n  @keyframes svelte-1i74804-spin { to { transform: rotate(360deg); } }\n  @media (prefers-reduced-motion: reduce) {.spin.svelte-1i74804 { animation: none;} }.quick.svelte-1i74804 {grid-row:2;display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--border);background:var(--bg-alt);color:var(--accent-strong);min-width:0;flex-wrap:wrap;}.quick.svelte-1i74804 input:where(.svelte-1i74804) {all:unset;flex:1 1 260px;min-width:0;color:var(--text);font-size:1.02em;padding:4px 0;}.quick.svelte-1i74804 input:where(.svelte-1i74804)::placeholder {color:var(--text-faint);}.qprev.svelte-1i74804 {color:var(--text-muted);font-size:0.9em;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.qprev.svelte-1i74804 b:where(.svelte-1i74804) {color:var(--text);}.body.svelte-1i74804 {grid-row:3;display:flex;min-height:0;}.placing.svelte-1i74804 {grid-row:2;display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--border);background:var(--accent-soft);color:var(--text);min-width:0;flex-wrap:wrap;}.ptext.svelte-1i74804 {flex:1 1 240px;min-width:0;overflow-wrap:anywhere;}.placing.svelte-1i74804 .tbox:where(.svelte-1i74804) {width:11px;height:11px;border:1.5px solid var(--accent-strong);border-radius:3px;flex:none;box-sizing:border-box;}.side.svelte-1i74804 {flex:none;width:248px;border-right:1px solid var(--border);background:var(--bg-alt);min-height:0;}.view.svelte-1i74804 {flex:1;min-width:0;min-height:0;position:relative;display:flex;flex-direction:column;}.view.svelte-1i74804 > * {flex:1;min-height:0;}.view.svelte-1i74804 > .atlas-notice {flex:none;margin:10px 14px;}.popscrim.svelte-1i74804 {position:absolute;inset:0;z-index:49;}.fab.svelte-1i74804 {all:unset;cursor:pointer;position:absolute;right:18px;bottom:22px;z-index:40;width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:var(--accent);color:var(--accent-fg);box-shadow:var(--shadow-md, 0 6px 18px rgba(0,0,0,.3));}.narrow.svelte-1i74804 .top:where(.svelte-1i74804) {flex-wrap:wrap;row-gap:6px;padding:8px;}.narrow.svelte-1i74804 h1:where(.svelte-1i74804) {order:10;flex-basis:100%;margin:0;font-size:1.05em;}.narrow.svelte-1i74804 .search:where(.svelte-1i74804) {width:auto;flex:1 1 60px;min-width:60px;}\n  @container (max-width: 1100px) {.seg.svelte-1i74804 button:where(.svelte-1i74804) {padding:4px 7px;} }"
};
function xr(e, i) {
	c(i, !0), f(e, br);
	let a = new Me(i.atlas), s = Q(1200), l = Q(void 0);
	me(() => X(l) ? a.steps.attach(X(l)) : void 0);
	let p = Q(!0), h = Q(!1), x = Q(void 0), S = Q(""), w = Q(!1), E = Q(""), O = Q(void 0), A = Q(null), ne = Q(""), M = Q(null), I = Q(null), re = C(() => X(s) < 700), ie = C(() => !X(re) && X(s) >= 900 && X(p)), ae = C(() => a.shown());
	me(() => {
		a.narrow !== X(re) && (a.narrow = X(re), a.load());
	});
	let U = [
		["day", "Day"],
		["week", "Week"],
		["workweek", "Work week"],
		["month", "Month"],
		["agenda", "Agenda"],
		["year", "Year"]
	], oe = C(() => X(M)?.e ?? null), ce = () => X(l)?.getBoundingClientRect() ?? new DOMRect(0, 0, X(s), 800);
	function G(e, t) {
		N(M, {
			e,
			at: t
		}, !0), N(I, null);
	}
	function de(e, t) {
		if (typeof i.atlas.shell.popMenu != "function") return;
		let n = t.currentTarget.getBoundingClientRect(), o = e.task?.path ?? r(e) ?? void 0, s = e.task, c = s && s.line != null && s.props.from !== "note" ? [
			...a.canTick ? [{
				label: "Done",
				icon: "check",
				run: () => void a.tick(s)
			}] : [],
			{
				label: "Time-block…",
				icon: "clock",
				run: () => a.startPlacing(s)
			},
			...a.canDeleteTask ? [null, {
				label: "Delete the task",
				icon: "trash",
				danger: !0,
				run: () => void a.deleteTask(s)
			}] : []
		] : [], l = s ? c : [
			{
				label: "Show",
				icon: "calendar",
				run: () => G(e, n)
			},
			{
				label: "Edit…",
				icon: "pen",
				disabled: !e.writable,
				run: () => q(e)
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
		i.atlas.shell.popMenu(t, l, {
			path: o,
			openLabel: "Open its note"
		});
	}
	function fe(e, t, n, r) {
		a.newCalendar() ? N(M, {
			draft: {
				start: e,
				end: t,
				all_day: n
			},
			at: r
		}, !0) : a.toast(a.configured ? "No calendar of your accounts takes new events (all read-only?)" : "Add a calendar account in Settings first", "error");
	}
	function pe() {
		let e = new Date(a.cursor), t = /* @__PURE__ */ new Date(), n = new Date(e.getFullYear(), e.getMonth(), e.getDate(), t.getHours() + 1, 0);
		N(I, {
			start: W(n),
			end: W(new Date(n.getTime() + 36e5)),
			allDay: !1
		}, !0), N(M, null);
	}
	function q(e = X(M)?.e) {
		if (!e) return;
		if (!e.writable) {
			a.toast(`${e.calendar_name || "This calendar"} is read-only`, "error");
			return;
		}
		let t = Me.fields(e);
		N(I, {
			e,
			start: t.start,
			end: t.end,
			allDay: e.all_day
		}, !0), N(M, null);
	}
	function he(e, t) {
		let n = X(M)?.draft;
		n && (N(I, n.all_day ? {
			start: g(n.start),
			end: g(P(n.end, -1)),
			allDay: !0,
			title: e,
			calendar: t
		} : {
			start: W(n.start),
			end: W(n.end),
			allDay: !1,
			title: e,
			calendar: t
		}, !0), N(M, null));
	}
	function _e() {
		X(h) ? N(h, !1) : a.placing ? a.placing = null : X(I) ? N(I, null) : X(M) ? N(M, null) : X(w) ? N(w, !1) : a.results && (N(S, ""), a.search(""));
	}
	function Y() {
		i.atlas.pick({
			placeholder: "Go to a date… (2026-12-01, 15 nov, next monday)",
			tag: "Calendar",
			items: [{
				value: g(/* @__PURE__ */ new Date()),
				title: "Today"
			}, {
				value: g(P(/* @__PURE__ */ new Date(), 7)),
				title: "In a week"
			}],
			typed: (e) => `Go to “${e}”`,
			onpick: async (e, t) => {
				if (!t) a.go(/* @__PURE__ */ new Date(`${e}T12:00`));
				else try {
					let t = await R(i.atlas, "quick", { text: e });
					a.go(/* @__PURE__ */ new Date(`${t.start.slice(0, 10)}T12:00`));
				} catch (e) {
					a.toast(e.message, "error");
				}
			}
		});
	}
	function ve() {
		i.atlas.pick({
			placeholder: "Do what? (every command of the Calendar pane)",
			tag: "Calendar",
			items: Jn.filter((e) => e.id !== "palette").map((e) => ({
				value: e.id,
				title: e.title,
				detail: Zn(e.keys).join("  ·  ") || void 0,
				section: e.group
			})),
			onpick: (e) => Jn.find((t) => t.id === e)?.run(a, Se)
		});
	}
	function ye() {
		N(w, !0), N(ne, a.newCalendar() ?? "", !0), N(M, null), setTimeout(() => X(O)?.focus(), 0);
	}
	function be() {
		N(w, !1), N(E, ""), N(A, null), X(l)?.focus({ preventScroll: !0 });
	}
	function xe() {
		X(w) ? be() : ye();
	}
	let Se = {
		create: pe,
		quick: xe,
		edit: () => q(),
		remove: () => {
			let e = X(M)?.e;
			e?.task ? (N(M, null), a.deleteTask(e.task)) : e?.writable && (N(M, null), a.remove(e));
		},
		focusSearch: () => {
			X(x)?.focus(), X(x)?.select();
		},
		help: () => N(h, !X(h)),
		palette: ve,
		goto: Y,
		back: _e,
		sidebar: () => N(p, !X(p))
	};
	function Ce(e) {
		let t = e.target;
		if (t.closest("input, textarea, select, [contenteditable=true]")) return;
		if (e.key === "Escape" && X(w) && X(l)?.contains(t)) {
			e.preventDefault(), e.stopPropagation(), be();
			return;
		}
		if (!X(l) || !(X(l).contains(t) || t === document.body || t.classList.contains("dv-content-container") && t.contains(X(l))) || [
			"shift",
			"control",
			"alt",
			"meta"
		].includes(e.key.toLowerCase())) return;
		let n = Xn.get(Yn(e));
		n && (n.id !== "delete" && n.id !== "edit" || X(M)?.e) && (e.preventDefault(), e.stopPropagation(), n.run(a, Se));
	}
	let we;
	function $() {
		clearTimeout(we), we = setTimeout(async () => {
			if (!X(E).trim()) N(A, null);
			else try {
				N(A, await R(i.atlas, "quick", { text: X(E) }), !0);
			} catch {
				N(A, null);
			}
		}, 120);
	}
	async function Ee() {
		if (!X(E).trim()) return;
		let e = X(A) ?? await R(i.atlas, "quick", { text: X(E) });
		N(w, !1), N(E, ""), N(A, null), await a.create({
			summary: e.title || "(no title)",
			start: e.start,
			end: e.end,
			all_day: e.all_day,
			rrule: e.rrule,
			location: e.location,
			calendar: X(ne) || void 0
		}) && a.go(/* @__PURE__ */ new Date(`${e.start.slice(0, 10)}T12:00`));
	}
	let De = C(() => {
		let e = X(A);
		if (!e) return "";
		let n = new Date(e.all_day ? `${e.start}T00:00` : e.start), r = new Date(e.all_day ? `${e.end}T00:00` : e.end), i = n.toLocaleDateString(void 0, {
			weekday: "short",
			day: "numeric",
			month: "short"
		}), o = (e) => t(e, a.h12);
		return e.all_day ? `${i} · all day` : `${i} · ${o(n)} – ${o(r)}`;
	}), Oe;
	function ke() {
		clearTimeout(Oe), Oe = setTimeout(() => void a.search(X(S)), 160);
	}
	y(() => {
		X(l)?.focus({ preventScroll: !0 }), (async () => {
			await a.loadSources(), await a.load(), a.sync(!1);
		})();
		let e = [i.atlas.helper.on("changed", () => {
			a.loadSources(), a.later();
		}), i.atlas.helper.on("moved", (e) => {
			for (let t of e.moved ?? []) a.offerMove(t);
		})], t = setInterval(() => a.now = /* @__PURE__ */ new Date(), 3e4), n = (e) => {
			let t = e.detail ?? {};
			t.date ? a.go(/* @__PURE__ */ new Date(`${t.date}T12:00`), t.view) : t.view && a.setView(t.view), t.quick && ye(), t.create && pe(), t.place && a.startPlacing(t.place);
		};
		window.addEventListener("atlas-calendar:show", n);
		let r = window.__atlasCalendarShow;
		return r && (n(new CustomEvent("x", { detail: r })), window.__atlasCalendarShow = void 0), () => {
			e.forEach((e) => e()), clearInterval(t), window.removeEventListener("atlas-calendar:show", n);
		};
	});
	var Ae = yr();
	le("keydown", ue, Ce);
	let je;
	var Ne = V(Ae), Pe = V(Ne), Fe = (e) => {
		var t = ir(), n = V(t);
		H(n, { name: "menu" }), v(t), F("click", t, () => N(p, !X(p))), K(e, t);
	};
	b(Pe, (e) => {
		X(re) || e(Fe);
	});
	var Ie = Z(Pe, 2), Le = Z(Ie, 2), Re = V(Le), ze = V(Re);
	H(ze, { name: "back" }), v(Re);
	var Be = Z(Re, 2), Ve = V(Be);
	H(Ve, { name: "right" }), v(Be), v(Le);
	var He = Z(Le, 2), Ue = j(He, !0), We = Z(He, 2), Ge = (e) => {
		var t = ar();
		z(() => D(t, "title", a.syncing ? "Syncing with the server" : "Reading")), K(e, t);
	};
	b(We, (e) => {
		(a.loading || a.syncing) && e(Ge);
	});
	var Ke = Z(We, 4);
	let qe;
	var Je = V(Ke);
	H(Je, {
		name: "search",
		size: 15
	});
	var Ye = Z(Je, 2);
	n(Ye), d(Ye, (e) => N(x, e), () => X(x)), v(Ke);
	var Xe = Z(Ke, 2), Ze = (e) => {
		var t = sr();
		k(t, 21, () => U, ([e, t]) => e, (e, t) => {
			var n = C(() => se(X(t), 2));
			let r = () => X(n)[0], i = () => X(n)[1];
			var a = or(), o = j(a, !0), s = {};
			z(() => {
				L(o, i()), s !== (s = r()) && (a.value = (a.__value = s) ?? "");
			}), K(e, a);
		}), v(t);
		var n;
		ee(t), z(() => {
			n !== (n = a.view) && (t.value = (t.__value = n) ?? "", u(t, n));
		}), F("change", t, (e) => a.setView(e.currentTarget.value)), K(e, t);
	}, Qe = (e) => {
		var t = lr();
		k(t, 21, () => U, ([e, t]) => e, (e, t) => {
			var n = C(() => se(X(t), 2));
			let r = () => X(n)[0], i = () => X(n)[1];
			var o = cr();
			let s;
			var c = j(o, !0);
			z((e) => {
				D(o, "title", `${i() ?? ""} (${e ?? ""})`), s = J(o, 1, "svelte-1i74804", null, s, { on: a.view === r() }), L(c, i());
			}, [() => Jn.find((e) => e.id === r())?.keys?.split(",")[0]]), F("click", o, () => a.setView(r())), K(e, o);
		}), v(t), K(e, t);
	};
	b(Xe, (e) => {
		X(s) < 980 ? e(Ze) : e(Qe, -1);
	});
	var et = Z(Xe, 2);
	let tt;
	var nt = V(et);
	H(nt, { name: "sparkle" }), v(et);
	var rt = Z(et, 2), it = (e) => {
		var t = ur(), n = B(t), r = V(n);
		H(r, { name: "refresh" }), v(n);
		var i = Z(n, 2), o = V(i);
		H(o, { name: "keyboard" }), v(i), F("click", n, () => a.sync(!0)), F("click", i, ve), K(e, t);
	};
	b(rt, (e) => {
		X(re) || e(it);
	}), v(Ne);
	var at = Z(Ne, 2), ot = (e) => {
		var t = fr(), r = V(t);
		H(r, {
			name: "sparkle",
			size: 15
		});
		var i = Z(r, 2);
		n(i), d(i, (e) => N(O, e), () => X(O));
		var o = Z(i, 2), s = (e) => {
			var t = dr(), n = V(t), r = j(n, !0), i = Z(n);
			v(t), z(() => {
				L(r, X(A).title || "(no title)"), L(i, ` · ${X(De) ?? ""}${X(A).rrule ? " · repeats" : ""}${X(A).location ? ` · ${X(A).location}` : ""}`);
			}), K(e, t);
		};
		b(o, (e) => {
			X(A) && e(s);
		});
		var c = Z(o, 2), l = (e) => {
			Xt(e, {
				get cal() {
					return a;
				},
				compact: !0,
				get value() {
					return X(ne);
				},
				set value(e) {
					N(ne, e, !0);
				}
			});
		};
		b(c, (e) => {
			X(ne) && e(l);
		});
		var u = Z(c, 2), f = Z(u, 2), p = V(f);
		H(p, {
			name: "x",
			size: 14
		}), v(f), v(t), z((e) => u.disabled = e, [() => !X(E).trim()]), F("input", i, $), F("keydown", i, (e) => {
			e.key === "Enter" ? (e.preventDefault(), Ee()) : e.key === "Escape" && (e.stopPropagation(), be());
		}), Te(i, () => X(E), (e) => N(E, e)), F("click", u, Ee), F("click", f, be), K(e, t);
	};
	b(at, (e) => {
		X(w) && e(ot);
	});
	var st = Z(at, 2), ct = (e) => {
		var t = pr(), n = Z(V(t), 2), r = Z(V(n)), i = j(r, !0);
		o(), v(n);
		var s = Z(n, 2);
		v(t), z(() => L(i, a.placing.title)), F("click", s, () => a.placing = null), K(e, t);
	};
	b(st, (e) => {
		a.placing && e(ct);
	});
	var lt = Z(st, 2), ut = V(lt), dt = (e) => {
		var t = mr();
		$e(V(t), {
			get cal() {
				return a;
			},
			oncreate: pe
		}), v(t), K(e, t);
	};
	b(ut, (e) => {
		X(ie) && e(dt);
	});
	var ft = Z(ut, 2), pt = V(ft), ht = (e) => {
		var t = hr(), n = V(t, !0), r = Z(n), o = V(r), s = Z(o);
		v(r), v(t), z(() => L(n, a.error)), F("click", o, () => a.load()), F("click", s, () => i.atlas.plugin.openSettings()), K(e, t);
	}, gt = (e) => {
		var t = gr(), n = Z(V(t)), r = j(n);
		v(t), F("click", r, () => i.atlas.plugin.openSettings()), K(e, t);
	};
	b(pt, (e) => {
		a.error ? e(ht) : !a.configured && !a.sources.length && e(gt, 1);
	});
	var _t = Z(pt, 2), vt = (e) => {
		{
			let t = C(() => _(/* @__PURE__ */ new Date())), n = C(() => _(/* @__PURE__ */ new Date()));
			Rt(e, {
				get cal() {
					return a;
				},
				get events() {
					return a.results;
				},
				get from() {
					return X(t);
				},
				get to() {
					return X(n);
				},
				get selected() {
					return X(oe);
				},
				onselect: G,
				onmenu: de,
				search: !0
			});
		}
	}, yt = (e) => {
		{
			let t = C(() => a.days());
			Tt(e, {
				get cal() {
					return a;
				},
				get days() {
					return X(t);
				},
				get selected() {
					return X(oe);
				},
				onselect: G,
				onmenu: de,
				oncreate: fe
			});
		}
	}, bt = (e) => {
		{
			let t = C(() => a.shownEvents()), n = C(() => a.range().from), r = C(() => a.range().to);
			Rt(e, {
				get cal() {
					return a;
				},
				get events() {
					return X(t);
				},
				get from() {
					return X(n);
				},
				get to() {
					return X(r);
				},
				get selected() {
					return X(oe);
				},
				onselect: G,
				onmenu: de
			});
		}
	}, xt = (e) => {
		Gt(e, { get cal() {
			return a;
		} });
	}, St = (e) => {
		var t = ge(), n = B(t);
		te(n, () => X(ae) + a.range().from.getTime(), (e) => {
			{
				let t = C(() => a.days());
				mt(e, {
					get cal() {
						return a;
					},
					get days() {
						return X(t);
					},
					get selected() {
						return X(oe);
					},
					onselect: G,
					onmenu: de,
					oncreate: fe
				});
			}
		}), K(e, t);
	};
	b(_t, (e) => {
		a.results ? e(vt) : X(ae) === "month" ? e(yt, 1) : X(ae) === "agenda" ? e(bt, 2) : X(ae) === "year" ? e(xt, 3) : e(St, -1);
	}), v(ft), v(lt);
	var Ct = Z(lt, 2), wt = (e) => {
		var t = _r(), n = V(t);
		H(n, {
			name: "plus",
			size: 22
		}), v(t), F("click", t, pe), K(e, t);
	};
	b(Ct, (e) => {
		X(re) && e(wt);
	});
	var Et = Z(Ct, 2), Dt = (e) => {
		var t = vr(), n = B(t), r = Z(n, 2);
		te(r, () => X(M), (e) => {
			{
				let t = C(() => X(M).e ?? null), n = C(() => X(M).draft ?? null), r = C(ce);
				kn(e, {
					get cal() {
						return a;
					},
					get e() {
						return X(t);
					},
					get draft() {
						return X(n);
					},
					get at() {
						return X(M).at;
					},
					get box() {
						return X(r);
					},
					onedit: () => q(),
					onmore: he,
					onclose: () => N(M, null)
				});
			}
		}), F("click", n, () => N(M, null)), K(e, t);
	};
	b(Et, (e) => {
		X(M) && e(Dt);
	});
	var Ot = Z(Et, 2), kt = (e) => {
		{
			let t = C(() => X(I).e ?? null), n = C(() => X(I).title ?? ""), r = C(() => X(I).calendar ?? "");
			Bn(e, {
				get cal() {
					return a;
				},
				get e() {
					return X(t);
				},
				get start() {
					return X(I).start;
				},
				get end() {
					return X(I).end;
				},
				get allDay() {
					return X(I).allDay;
				},
				get title() {
					return X(n);
				},
				get calendar() {
					return X(r);
				},
				onclose: () => N(I, null)
			});
		}
	};
	b(Ot, (e) => {
		X(I) && e(kt);
	});
	var At = Z(Ot, 2), jt = (e) => {
		rr(e, { onclose: () => N(h, !1) });
	};
	b(At, (e) => {
		X(h) && e(jt);
	}), Kn(Z(At, 2), { get cal() {
		return a;
	} }), v(Ae), d(Ae, (e) => N(l, e), () => X(l)), z((e, t) => {
		je = J(Ae, 1, "calendar svelte-1i74804", null, je, { narrow: X(re) }), D(He, "title", e), L(Ue, t), qe = J(Ke, 1, "search svelte-1i74804", null, qe, { on: !!X(S) }), D(Ye, "placeholder", X(re) ? "" : "Search events"), tt = J(et, 1, "tool svelte-1i74804", null, tt, { on: X(w) }), D(et, "title", X(w) ? "Hide quick add (Esc)" : "Quick add in words (q)"), D(et, "aria-pressed", X(w));
	}, [() => a.title(), () => a.title()]), F("pointerdown", Ae, (e) => {
		e.target.closest("input, textarea, select, button, [tabindex='0']") || X(l)?.focus({ preventScroll: !0 });
	}), F("click", Ie, () => a.today()), F("click", Re, () => a.step(-1)), F("click", Be, () => a.step(1)), F("input", Ye, ke), F("keydown", Ye, (e) => {
		e.key === "Escape" && (N(S, ""), a.search(""), X(x)?.blur());
	}), Te(Ye, () => X(S), (e) => N(S, e)), F("click", et, xe), m(Ae, "clientWidth", (e) => N(s, e)), K(e, Ae), T();
}
Y([
	"pointerdown",
	"click",
	"input",
	"keydown",
	"change"
]);
// plugins/stable/dav/ui/src/NewEvent.svelte
var Sr = U("<div class=\"none svelte-19uhe47\"><p class=\"svelte-19uhe47\">No calendar to write to: add an account (CalDAV, or Outlook / Microsoft 365) in the Calendar's settings.</p> <button class=\"atlas-btn\">Open its settings</button></div>"), Cr = U("<p class=\"none svelte-19uhe47\">Loading the calendars…</p>"), wr = {
	hash: "svelte-19uhe47",
	code: ".none.svelte-19uhe47 {padding:16px;display:grid;gap:10px;justify-items:start;color:var(--text-muted);margin:0;}.none.svelte-19uhe47 p:where(.svelte-19uhe47) {margin:0;}"
};
function Tr(e, t) {
	c(t, !0), f(e, wr);
	let n = l(t, "seed", 19, () => ({})), r = re(() => new Me(t.atlas));
	r.toast = (e, n) => t.atlas.toast("Calendar", e, n === "error" ? "error" : "success");
	let i = Q(!1);
	r.loadSources().then(() => N(i, !0));
	let a = /* @__PURE__ */ new Date(), o = new Date(a.getFullYear(), a.getMonth(), a.getDate(), a.getHours() + 1, 0);
	var s = ge(), u = B(s), d = (e) => {
		var i = ge(), a = B(i), s = (e) => {
			{
				let i = C(() => W(o)), a = C(() => W(new Date(o.getTime() + 36e5))), s = C(() => n().title ?? ""), c = C(() => n().guests ?? []), l = C(() => n().description ?? "");
				Bn(e, {
					get cal() {
						return r;
					},
					get start() {
						return X(i);
					},
					get end() {
						return X(a);
					},
					allDay: !1,
					get title() {
						return X(s);
					},
					get guests() {
						return X(c);
					},
					get description() {
						return X(l);
					},
					frame: "dialog",
					get onclose() {
						return t.onclose;
					}
				});
			}
		}, c = C(() => r.writable().length), l = (e) => {
			var n = Sr(), r = Z(V(n), 2);
			v(n), F("click", r, () => t.atlas.plugin.openSettings()), K(e, n);
		};
		b(a, (e) => {
			X(c) ? e(s) : e(l, -1);
		}), K(e, i);
	}, p = (e) => {
		var t = Cr();
		K(e, t);
	};
	b(u, (e) => {
		X(i) ? e(d) : e(p, -1);
	}), K(e, s), T();
}
Y(["click"]);
// plugins/stable/dav/ui/src/view.ts
function Er(t, n) {
	let r = S(n.arg);
	if (r) {
		let i = e(Tr, {
			target: t,
			props: {
				atlas: n,
				seed: r,
				onclose: () => n.pane?.close?.()
			}
		});
		return () => ye(i);
	}
	t.style.height = "100%";
	let i = e(xr, {
		target: t,
		props: { atlas: n }
	});
	return () => ye(i);
}
export { Er as default };
