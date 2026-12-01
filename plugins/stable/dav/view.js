import { $ as e, A as t, B as n, C as r, Ct as i, D as a, Dt as o, E as s, Et as c, F as l, G as u, H as d, I as f, J as p, K as m, L as h, M as g, N as _, O as v, Ot as y, P as b, Q as x, R as S, S as C, St as w, T, Tt as E, U as ee, W as D, X as te, Y as O, Z as k, _ as A, _t as j, at as ne, bt as M, c as N, ct as re, d as P, dt as F, et as I, f as L, ft as ie, g as ae, gt as R, h as oe, ht as z, i as B, it as se, j as ce, k as V, l as le, lt as H, m as U, mt as W, n as ue, nt as G, o as de, ot as K, p as fe, pt as pe, q as me, r as he, rt as q, s as ge, st as J, t as _e, tt as Y, u as ve, ut as ye, v as be, vt as X, w as xe, wt as Se, x as Ce, xt as Z, y as we, yt as Q, z as $ } from "./ui-lib/layout.js";
// ui/src/lib/pane-nav.ts
var Te = globalThis.atlasPaneNav ??= [];
function Ee(e, t, n) {
	let r = {
		el: e,
		step: t,
		can: n
	};
	return Te.push(r), () => {
		let e = Te.indexOf(r);
		e >= 0 && Te.splice(e, 1);
	};
}
var De = class {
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
		return Ee(e, (e) => this.step(e), (e) => this.can(e));
	}
}, Oe = "notes", ke = (e) => {
	try {
		return localStorage.getItem(`atlas-calendar-${e}`);
	} catch {
		return null;
	}
}, Ae = (e, t) => {
	try {
		localStorage.setItem(`atlas-calendar-${e}`, t);
	} catch {}
}, je = class {
	atlas;
	#e = M(X([]));
	get sources() {
		return H(this.#e);
	}
	set sources(e) {
		Q(this.#e, e, !0);
	}
	#t = M(X([]));
	get accounts() {
		return H(this.#t);
	}
	set accounts(e) {
		Q(this.#t, e, !0);
	}
	#n = M(X([]));
	get events() {
		return H(this.#n);
	}
	set events(e) {
		Q(this.#n, e, !0);
	}
	#r = M("week");
	get view() {
		return H(this.#r);
	}
	set view(e) {
		Q(this.#r, e, !0);
	}
	#i = M(X(A(ke("span")) ? ke("span") : "60days"));
	get span() {
		return H(this.#i);
	}
	set span(e) {
		Q(this.#i, e, !0);
	}
	#a = M(X(a(/* @__PURE__ */ new Date())));
	get cursor() {
		return H(this.#a);
	}
	set cursor(e) {
		Q(this.#a, e, !0);
	}
	#o = M(!0);
	get loading() {
		return H(this.#o);
	}
	set loading(e) {
		Q(this.#o, e, !0);
	}
	#s = M(!1);
	get syncing() {
		return H(this.#s);
	}
	set syncing(e) {
		Q(this.#s, e, !0);
	}
	#c = M("");
	get error() {
		return H(this.#c);
	}
	set error(e) {
		Q(this.#c, e, !0);
	}
	#l = M(!0);
	get configured() {
		return H(this.#l);
	}
	set configured(e) {
		Q(this.#l, e, !0);
	}
	#u = M(null);
	get write() {
		return H(this.#u);
	}
	set write(e) {
		Q(this.#u, e, !0);
	}
	#d = M(X(ke("last")));
	get last() {
		return H(this.#d);
	}
	set last(e) {
		Q(this.#d, e, !0);
	}
	#f = M(X([]));
	get hidden() {
		return H(this.#f);
	}
	set hidden(e) {
		Q(this.#f, e, !0);
	}
	#p = M(X({}));
	get colors() {
		return H(this.#p);
	}
	set colors(e) {
		Q(this.#p, e, !0);
	}
	#m = M(X([]));
	get toasts() {
		return H(this.#m);
	}
	set toasts(e) {
		Q(this.#m, e, !0);
	}
	#h = M(null);
	get results() {
		return H(this.#h);
	}
	set results(e) {
		Q(this.#h, e, !0);
	}
	#g = M("");
	get query() {
		return H(this.#g);
	}
	set query(e) {
		Q(this.#g, e, !0);
	}
	#_ = M(X(/* @__PURE__ */ new Date()));
	get now() {
		return H(this.#_);
	}
	set now(e) {
		Q(this.#_, e, !0);
	}
	#v = M(X([]));
	get tasks() {
		return H(this.#v);
	}
	set tasks(e) {
		Q(this.#v, e, !0);
	}
	#y = M(null);
	get placing() {
		return H(this.#y);
	}
	set placing(e) {
		Q(this.#y, e, !0);
	}
	#b = M(!1);
	get narrow() {
		return H(this.#b);
	}
	set narrow(e) {
		Q(this.#b, e, !0);
	}
	seq = 0;
	timer;
	constructor(e) {
		this.atlas = e;
		let t = e.plugin.settings;
		this.view = ke("view") ?? String(t.default_view ?? "week"), this.hidden = (t.hidden ?? []).slice();
		for (let e of t.colors ?? []) {
			let t = e.lastIndexOf(":");
			t > 0 && (this.colors[e.slice(0, t).trim()] = e.slice(t + 1).trim());
		}
	}
	get settings() {
		return this.atlas.plugin.settings;
	}
	get first() {
		return ce(this.settings.week_start);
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
	range(e = this.shown(), t = this.cursor) {
		switch (e) {
			case "day": return {
				from: t,
				to: t
			};
			case "week": {
				let e = v(t, this.first);
				return {
					from: e,
					to: N(e, 6)
				};
			}
			case "workweek": {
				let e = v(t, 1);
				return {
					from: e,
					to: N(e, 4)
				};
			}
			case "month": {
				let e = v(new Date(t.getFullYear(), t.getMonth(), 1), this.first);
				return {
					from: e,
					to: N(e, 41)
				};
			}
			case "agenda": return ve(this.span, t, this.first);
			case "year": return {
				from: new Date(t.getFullYear(), 0, 1),
				to: new Date(t.getFullYear(), 11, 31)
			};
		}
	}
	days() {
		let { from: e, to: t } = this.range(), n = [];
		for (let r = e; r <= t; r = N(r, 1)) n.push(r);
		return n;
	}
	colorOf(e) {
		if (e === "notes") return this.colors.notes ?? this.colors.Notes ?? "var(--accent)";
		if (e === "tasks") return this.colors.tasks ?? "#14b8a6";
		let t = this.sources.find((t) => t.id === e);
		return this.colors[e] ?? this.colors[t?.name ?? ""] ?? t?.shown_color ?? t?.color ?? ae(e);
	}
	isHidden(e, t = e) {
		return this.hidden.includes(e) || this.hidden.includes(t);
	}
	async loadSources() {
		try {
			let e = await L(this.atlas, "watch", {}, 30);
			this.sources = e.sources, this.accounts = e.accounts ?? [], this.write = e.write, this.configured = e.configured;
		} catch (e) {
			this.error = e.message;
		}
	}
	async load(e = !1) {
		let { from: t, to: n } = this.range(), r = ++this.seq;
		e || (this.loading = !0);
		try {
			let e = this.sources.filter((e) => !this.isHidden(e.id, e.name)).map((e) => e.id), [i, a] = await Promise.all([L(this.atlas, "range", {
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
					end: g(N(t, 1)),
					all_day: !0,
					recurring: !1,
					free: !0,
					calendar: ge,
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
	async timeBlock(e, n) {
		let r = this.placing;
		if (this.placing = null, !r) return !1;
		let i = this.newCalendar() ?? void 0;
		try {
			let a = await L(this.atlas, "time_block", {
				summary: r.title,
				start: t(e),
				end: t(n),
				calendar: i,
				task: {
					path: r.path,
					line: r.line ?? 0,
					text: r.title
				}
			});
			return this.toast(`Time-blocked “${r.title}” · ${a.label}`, "success", void 0, {
				label: "Open the note",
				run: () => this.atlas.open(a.note)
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
					let n = await L(this.atlas, "move_tasks", { note: e.note });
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
			let t = await L(this.atlas, "refresh", { force: e }, 300);
			await this.loadSources(), t.changed && await this.load(!0), t.errors.length && this.toast(t.errors[0], "error");
		} catch (e) {
			this.error ||= e.message;
		} finally {
			this.syncing = !1;
		}
	}
	steps = new De(() => this.spot(), (e) => {
		this.cursor = new Date(e.day), this.view = e.view, Ae("view", e.view), this.results = null, this.load();
	});
	spot() {
		return {
			view: this.view,
			day: this.cursor.getTime()
		};
	}
	setView(e) {
		let t = this.spot();
		this.view = e, Ae("view", e), this.results = null, this.load(), this.steps.left(t);
	}
	setSpan(e) {
		this.span = e, Ae("span", e), this.load();
	}
	go(e, t) {
		let n = this.spot();
		this.cursor = a(e), t ? this.steps.unrecorded(() => this.setView(t)) : this.load(), this.steps.left(n);
	}
	today() {
		this.go(/* @__PURE__ */ new Date());
	}
	step(e) {
		let t = this.cursor, n = {
			day: () => N(t, e),
			week: () => N(t, 7 * e),
			workweek: () => N(t, 7 * e),
			month: () => le(new Date(t.getFullYear(), t.getMonth(), 1), e),
			agenda: () => N(t, P(this.span) * e),
			year: () => new Date(t.getFullYear() + e, t.getMonth(), 1)
		}[this.shown()]();
		this.go(n);
	}
	title(e = this.shown()) {
		let { from: t, to: n } = this.range(e), r = this.cursor;
		if (e === "day" || e === "agenda" && T(t, n)) return r.toLocaleDateString(void 0, {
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
		e && (this.last = e, Ae("last", e));
	}
	async addLocalCalendar(e, t) {
		try {
			let n = await L(this.atlas, "new_calendar", {
				account: e,
				name: t
			});
			await this.loadSources(), await this.load(!0), this.toast(`New calendar “${t}” · ${n.path}`, "success", void 0, {
				label: "Open the file",
				run: () => this.atlas.open(n.path)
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
				await L(this.atlas, "undo", { id: e }), this.toast(`${t} undone`);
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
			let r = await L(this.atlas, "create", {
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
			let i = await L(this.atlas, "update", {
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
			return await L(this.atlas, "respond", {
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
				let n = await L(this.atlas, "delete", {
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
		let n = U(e), r = fe(e), i = e.all_day ? {
			start: g(n),
			end: g(r)
		} : {
			start: t(n),
			end: t(r)
		};
		return this.create({
			summary: e.summary,
			...i,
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
			this.results = (await L(this.atlas, "search", { q: e })).events;
		} catch (e) {
			this.toast(e.message, "error");
		}
	}
	static fields(e) {
		let n = U(e), r = fe(e);
		return e.all_day ? {
			start: g(n),
			end: g(N(r, -1))
		} : {
			start: t(n),
			end: t(r)
		};
	}
}, Me = q("<span class=\"h svelte-1jq00cd\"> </span>"), Ne = q("<button> </button>"), Pe = q("<button class=\"link svelte-1jq00cd\">Set it up…</button>"), Fe = q("<h3 class=\"svelte-1jq00cd\">Calendars</h3> <ul class=\"svelte-1jq00cd\"><li class=\"none svelte-1jq00cd\"> <!></li></ul>", 1), Ie = q("<span class=\"err svelte-1jq00cd\">!</span>"), Le = q("<button class=\"tool hadd svelte-1jq00cd\" title=\"New calendar (a .ics file in the vault)\"><!></button>"), Re = q("<input class=\"newcal svelte-1jq00cd\" placeholder=\"Calendar name, Enter\"/>"), ze = se("<svg viewBox=\"0 0 12 12\" width=\"10\" height=\"10\" aria-hidden=\"true\"><path d=\"M2.5 6.5l2.2 2.2L9.5 3.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>"), Be = q("<span class=\"ro svelte-1jq00cd\" title=\"A subscription: read-only\"><!></span>"), Ve = q("<span class=\"ro svelte-1jq00cd\" title=\"Read-only\">ro</span>"), He = q("<button class=\"pc svelte-1jq00cd\" role=\"option\"></button>"), Ue = q("<div class=\"palette svelte-1jq00cd\" role=\"listbox\" aria-label=\"Colours\"></div>"), We = q("<li class=\"svelte-1jq00cd\"><button class=\"cal svelte-1jq00cd\" role=\"checkbox\"><span><!></span> <span class=\"name svelte-1jq00cd\"> </span> <!> <!></button> <button class=\"tool small svelte-1jq00cd\" title=\"Colour\"><span class=\"swatch svelte-1jq00cd\"></span></button> <!></li>"), Ge = q("<li class=\"none svelte-1jq00cd\"> </li>"), Ke = q("<h3 class=\"svelte-1jq00cd\"> <!><!></h3> <!> <ul class=\"svelte-1jq00cd\"></ul>", 1), qe = q("<li class=\"svelte-1jq00cd\"><button class=\"cal svelte-1jq00cd\" role=\"checkbox\" title=\"Notes marked important: true with due: / event:\"><span><!></span> <span class=\"name svelte-1jq00cd\">Important notes</span></button></li>"), Je = q("<div class=\"side svelte-1jq00cd\"><button class=\"create atlas-btn primary svelte-1jq00cd\"><!>Create</button> <div class=\"mini svelte-1jq00cd\" aria-label=\"Pick a day\"><div class=\"mhead svelte-1jq00cd\"><span class=\"mtitle svelte-1jq00cd\"> </span> <button class=\"tool svelte-1jq00cd\" aria-label=\"Previous month\"><!></button> <button class=\"tool svelte-1jq00cd\" aria-label=\"Next month\"><!></button></div> <div class=\"mgrid svelte-1jq00cd\"><!> <!></div></div> <!> <!> <h3 class=\"svelte-1jq00cd\">In the vault</h3> <ul class=\"svelte-1jq00cd\"><li class=\"svelte-1jq00cd\"><button class=\"cal svelte-1jq00cd\" role=\"checkbox\" title=\"Open tasks with a 📅 or ⏳ date and notes with due:, on their day (click one to time-block it)\"><span><!></span> <span class=\"name svelte-1jq00cd\">Tasks &amp; deadlines</span></button></li> <!></ul> <button class=\"link add svelte-1jq00cd\"><!>Add an account, a local calendar or a subscription…</button></div>"), Ye = {
	hash: "svelte-1jq00cd",
	code: ".side.svelte-1jq00cd {height:100%;overflow-y:auto;padding:12px 10px 24px;display:flex;flex-direction:column;gap:4px;box-sizing:border-box;}.create.svelte-1jq00cd {display:inline-flex;align-items:center;gap:6px;align-self:flex-start;margin:0 0 10px 4px;padding:7px 16px;}.mini.svelte-1jq00cd {padding:0 2px 10px;}.mhead.svelte-1jq00cd {display:flex;align-items:center;gap:2px;padding:0 0 4px 6px;}.mtitle.svelte-1jq00cd {flex:1;font-weight:600;font-size:0.9em;color:var(--heading);}.mgrid.svelte-1jq00cd {display:grid;grid-template-columns:repeat(7, 1fr);gap:1px;}.h.svelte-1jq00cd {font-size:0.68em;color:var(--text-faint);text-align:center;padding:2px 0;}.d.svelte-1jq00cd {all:unset;cursor:pointer;text-align:center;font-size:0.76em;line-height:24px;border-radius:999px;font-variant-numeric:tabular-nums;color:var(--text-muted);position:relative;}.d.svelte-1jq00cd:hover {background:var(--bg-hover);color:var(--text);}.d.other.svelte-1jq00cd {color:var(--text-faint);}.d.on.svelte-1jq00cd {background:var(--accent-soft);color:var(--accent-strong);border-radius:0;}.d.busy.svelte-1jq00cd::after {content:\"\";position:absolute;left:50%;bottom:2px;width:3px;height:3px;border-radius:50%;background:currentColor;transform:translateX(-50%);opacity:0.6;}.d.today.svelte-1jq00cd {background:var(--accent);color:var(--accent-fg);font-weight:700;border-radius:999px;}.d.svelte-1jq00cd:focus-visible, .cal.svelte-1jq00cd:focus-visible, .tool.svelte-1jq00cd:focus-visible, .pc.svelte-1jq00cd:focus-visible, .link.svelte-1jq00cd:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}h3.svelte-1jq00cd {margin:10px 6px 2px;font-size:0.72em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);font-weight:600;}ul.svelte-1jq00cd {list-style:none;margin:0;padding:0;display:grid;gap:1px;}li.svelte-1jq00cd {position:relative;display:flex;align-items:center;}.cal.svelte-1jq00cd {all:unset;flex:1;min-width:0;cursor:pointer;display:flex;align-items:center;gap:9px;padding:5px 6px;border-radius:var(--radius-sm);color:var(--text);font-size:0.9em;}.cal.svelte-1jq00cd:hover {background:var(--bg-hover);}.box.svelte-1jq00cd {width:14px;height:14px;border-radius:4px;background:var(--c);border:2px solid var(--c);box-sizing:border-box;display:grid;place-items:center;color:#fff;flex:none;}.box.off.svelte-1jq00cd {background:transparent;}.name.svelte-1jq00cd {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.err.svelte-1jq00cd {color:var(--red);font-weight:700;}.ro.svelte-1jq00cd {color:var(--text-faint);font-size:0.75em;}.tool.svelte-1jq00cd {all:unset;cursor:pointer;padding:5px;border-radius:var(--radius-sm);color:var(--text-muted);display:grid;place-items:center;min-width:24px;min-height:24px;box-sizing:border-box;}.tool.svelte-1jq00cd:hover {background:var(--bg-hover);color:var(--text);}.small.svelte-1jq00cd {opacity:0;}li.svelte-1jq00cd:hover .small:where(.svelte-1jq00cd), .small.svelte-1jq00cd:focus-visible {opacity:1;}.swatch.svelte-1jq00cd {width:10px;height:10px;border-radius:50%;background:var(--c);}.palette.svelte-1jq00cd {position:absolute;right:0;top:100%;z-index:20;display:grid;grid-template-columns:repeat(6, 22px);gap:6px;padding:8px;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, 0 8px 24px rgba(0,0,0,.25));}.pc.svelte-1jq00cd {all:unset;cursor:pointer;width:22px;height:22px;border-radius:50%;background:var(--c);}.pc[aria-selected=\"true\"].svelte-1jq00cd {box-shadow:0 0 0 2px var(--bg-elev), 0 0 0 4px var(--c);}.none.svelte-1jq00cd {color:var(--text-faint);font-size:0.85em;padding:4px 6px;gap:6px;flex-wrap:wrap;}.link.svelte-1jq00cd {all:unset;cursor:pointer;color:var(--accent);font-size:0.85em;display:inline-flex;align-items:center;gap:4px;}.add.svelte-1jq00cd {margin:10px 6px 0;}h3.svelte-1jq00cd {display:flex;align-items:center;gap:4px;}.hadd.svelte-1jq00cd {margin-left:auto;min-width:20px;min-height:20px;padding:2px;text-transform:none;}.newcal.svelte-1jq00cd {margin:2px 6px 4px;padding:4px 8px;font:inherit;font-size:0.88em;background:var(--bg);color:var(--text);border:1px solid var(--accent);border-radius:var(--radius-sm);outline:none;}"
};
function Xe(t, r) {
	E(r, !0), me(t, Ye);
	let i = M(X(/* @__PURE__ */ new Date()));
	ie(() => {
		Q(i, new Date(r.cal.cursor.getFullYear(), r.cal.cursor.getMonth(), 1), !0);
	});
	let a = Z(() => {
		let e = v(H(i), r.cal.first);
		return Array.from({ length: 42 }, (t, n) => N(e, n));
	}), s = Z(() => H(a).slice(0, 7).map((e) => e.toLocaleDateString(void 0, { weekday: "narrow" }))), l = (e) => {
		let t = r.cal.range();
		return e >= t.from && e <= t.to;
	}, d = Z(() => new Set(r.cal.events.map((e) => e.start.slice(0, 10)))), f = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`, h = [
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
	], g = M(null), _ = Z(() => [...r.cal.byAccount().map((e) => ({
		title: e.account.name,
		error: e.account.error ?? void 0,
		items: e.items,
		local: !!e.account.local
	})), {
		title: "Subscriptions",
		error: void 0,
		items: r.cal.sources.filter((e) => e.kind === "ics"),
		local: !1
	}]), y = Z(() => !r.cal.accounts.length), b = Z(() => r.cal.showNotes), x = M(null), C = M("");
	async function ee(e) {
		let t = H(C).trim();
		Q(x, null), Q(C, ""), t && await r.cal.addLocalCalendar(e, t);
	}
	function D(e) {
		return e.error ? `${e.name} — ${e.error}` : e.writable ? e.name : `${e.name} (read-only)`;
	}
	var te = Je(), A = W(te), ne = W(A);
	B(ne, {
		name: "plus",
		size: 15
	}), c(), o(A);
	var P = j(A, 2), I = W(P), L = W(I), ae = R(L, !0), oe = j(L, 2), se = W(oe);
	B(se, {
		name: "back",
		size: 14
	}), o(oe);
	var ce = j(oe, 2), V = W(ce);
	B(V, {
		name: "right",
		size: 14
	}), o(ce), o(I);
	var U = j(I, 2), ue = W(U);
	p(ue, 17, () => H(s), O, (t, n) => {
		var r = Me(), i = R(r, !0);
		F(() => e(i, H(n))), Y(t, r);
	});
	var de = j(ue, 2);
	p(de, 17, () => H(a), (e) => e.getTime(), (t, n) => {
		var a = Ne();
		let o;
		var s = R(a, !0);
		F((t, n, r, i, c) => {
			o = m(a, 1, "d svelte-1jq00cd", null, o, {
				other: t,
				today: n,
				on: r,
				busy: i
			}), e(s, c);
		}, [
			() => H(n).getMonth() !== H(i).getMonth(),
			() => T(H(n), r.cal.now),
			() => l(H(n)),
			() => H(d).has(f(H(n))),
			() => H(n).getDate()
		]), J("click", a, () => r.cal.go(H(n))), Y(t, a);
	}), o(U), o(P);
	var K = j(P, 2), fe = (t) => {
		var n = Fe(), i = j(z(n), 2), a = W(i), s = W(a, !0), c = j(s), l = (e) => {
			var t = Pe();
			J("click", t, () => r.cal.atlas.plugin.openSettings()), Y(e, t);
		};
		k(c, (e) => {
			r.cal.configured || e(l);
		}), o(a), o(i), F(() => e(s, r.cal.configured ? r.cal.error ? "Not read: see the message beside." : "Reading the server…" : "No account yet.")), Y(t, n);
	};
	k(K, (e) => {
		H(y) && e(fe);
	});
	var pe = j(K, 2);
	p(pe, 17, () => H(_), (e) => e.title, (t, i) => {
		var a = G(), s = z(a), c = (t) => {
			var a = Ke(), s = z(a), c = W(s, !0), l = j(c), d = (e) => {
				var t = Ie();
				F(() => n(t, "title", H(i).error)), Y(e, t);
			};
			k(l, (e) => {
				H(i).error && e(d);
			});
			var f = j(l), _ = (e) => {
				var t = Le(), r = W(t);
				B(r, {
					name: "plus",
					size: 12
				}), o(t), F(() => n(t, "aria-label", `New calendar in ${H(i).title ?? ""}`)), J("click", t, () => {
					Q(x, H(i).title, !0), Q(C, "");
				}), Y(e, t);
			};
			k(f, (e) => {
				H(i).local && e(_);
			}), o(s);
			var v = j(s, 2), y = (e) => {
				var t = Re();
				$(t), w(t, !0), J("keydown", t, (e) => {
					e.key === "Enter" ? ee(H(i).title) : e.key === "Escape" && Q(x, null);
				}), re("blur", t, () => Q(x, null)), S(t, () => H(C), (e) => Q(C, e)), Y(e, t);
			};
			k(v, (e) => {
				H(x) === H(i).title && e(y);
			});
			var b = j(v, 2);
			p(b, 21, () => H(i).items, (e) => e.id, (t, i) => {
				var a = We(), s = W(a), c = W(s);
				let l, d;
				var f = W(c), _ = (e) => {
					var t = ze();
					Y(e, t);
				}, v = Z(() => !r.cal.isHidden(H(i).id, H(i).name));
				k(f, (e) => {
					H(v) && e(_);
				}), o(c);
				var y = j(c, 2), b = R(y, !0), x = j(y, 2), S = (e) => {
					var t = Ie();
					F(() => n(t, "title", H(i).error)), Y(e, t);
				};
				k(x, (e) => {
					H(i).error && e(S);
				});
				var C = j(x, 2), w = (e) => {
					var t = Be(), n = W(t);
					B(n, {
						name: "rss",
						size: 12
					}), o(t), Y(e, t);
				}, T = (e) => {
					var t = Ve();
					Y(e, t);
				};
				k(C, (e) => {
					H(i).kind === "ics" ? e(w) : H(i).writable || e(T, 1);
				}), o(s);
				var E = j(s, 2), ee = W(E);
				let te;
				o(E);
				var O = j(E, 2), A = (e) => {
					var t = Ue();
					p(t, 20, () => h, (e) => e, (e, t) => {
						var a = He();
						let o;
						F((e) => {
							n(a, "aria-selected", e), n(a, "aria-label", t), o = u(a, "", o, { "--c": t });
						}, [() => r.cal.colorOf(H(i).id) === t]), J("click", a, () => {
							r.cal.setColor(H(i).id, t), Q(g, null);
						}), Y(e, a);
					}), o(t), Y(e, t);
				};
				k(O, (e) => {
					H(g) === H(i).id && e(A);
				}), o(a), F((t, r, a, o, f) => {
					n(s, "aria-checked", t), n(s, "title", r), l = m(c, 1, "box svelte-1jq00cd", null, l, { off: a }), d = u(c, "", d, { "--c": o }), e(b, H(i).name), n(E, "aria-label", `Colour of ${H(i).name ?? ""}`), te = u(ee, "", te, { "--c": f });
				}, [
					() => !r.cal.isHidden(H(i).id, H(i).name),
					() => D(H(i)),
					() => r.cal.isHidden(H(i).id, H(i).name),
					() => r.cal.colorOf(H(i).id),
					() => r.cal.colorOf(H(i).id)
				]), J("click", s, () => r.cal.toggle(H(i).id, H(i).name)), J("click", E, () => Q(g, H(g) === H(i).id ? null : H(i).id, !0)), Y(t, a);
			}, (t) => {
				var n = Ge(), r = R(n, !0);
				F(() => e(r, H(i).error ?? "Reading the server…")), Y(t, n);
			}), o(b), F(() => {
				n(s, "title", H(i).error ?? H(i).title), e(c, H(i).title);
			}), Y(t, a);
		};
		k(s, (e) => {
			(H(i).items.length || H(i).title !== "Subscriptions") && e(c);
		}), Y(t, a);
	});
	var he = j(pe, 4), q = W(he), _e = W(q), ve = W(_e);
	let ye, be;
	var xe = W(ve), Ce = (e) => {
		var t = ze();
		Y(e, t);
	}, we = Z(() => !r.cal.isHidden(ge, "Tasks"));
	k(xe, (e) => {
		H(we) && e(Ce);
	}), o(ve), c(2), o(_e), o(q);
	var Te = j(q, 2), Ee = (e) => {
		var t = qe(), i = W(t), a = W(i);
		let s, l;
		var d = W(a), f = (e) => {
			var t = ze();
			Y(e, t);
		}, p = Z(() => !r.cal.isHidden(Oe, "Notes"));
		k(d, (e) => {
			H(p) && e(f);
		}), o(a), c(2), o(i), o(t), F((e, t, r) => {
			n(i, "aria-checked", e), s = m(a, 1, "box svelte-1jq00cd", null, s, { off: t }), l = u(a, "", l, { "--c": r });
		}, [
			() => !r.cal.isHidden(Oe, "Notes"),
			() => r.cal.isHidden(Oe, "Notes"),
			() => r.cal.colorOf(Oe)
		]), J("click", i, () => r.cal.toggle(Oe, "Notes")), Y(e, t);
	};
	k(Te, (e) => {
		H(b) && e(Ee);
	}), o(he);
	var De = j(he, 2), ke = W(De);
	B(ke, {
		name: "plus",
		size: 13
	}), c(), o(De), o(te), F((t, r, i, a) => {
		e(ae, t), n(_e, "aria-checked", r), ye = m(ve, 1, "box svelte-1jq00cd", null, ye, { off: i }), be = u(ve, "", be, { "--c": a });
	}, [
		() => H(i).toLocaleDateString(void 0, {
			month: "long",
			year: "numeric"
		}),
		() => !r.cal.isHidden(ge, "Tasks"),
		() => r.cal.isHidden(ge, "Tasks"),
		() => r.cal.colorOf(ge)
	]), J("click", A, function(...e) {
		r.oncreate?.apply(this, e);
	}), J("click", oe, () => Q(i, le(H(i), -1), !0)), J("click", ce, () => Q(i, le(H(i), 1), !0)), J("click", _e, () => r.cal.toggle(ge, "Tasks")), J("click", De, () => r.cal.atlas.plugin.openSettings()), Y(t, te), Se();
}
K(["click", "keydown"]);
// plugins/stable/dav/ui/src/TimeGrid.svelte
var Ze = q("<button title=\"Open this day\"><span class=\"wd svelte-16enfn0\"> </span> <span class=\"num svelte-16enfn0\"> </span></button>"), Qe = q("<div class=\"lanecell svelte-16enfn0\" role=\"button\" tabindex=\"-1\" aria-label=\"New all-day event\"></div>"), $e = q("<span class=\"tbox svelte-16enfn0\" aria-hidden=\"true\"></span>"), et = q("<span class=\"dot svelte-16enfn0\" aria-hidden=\"true\"></span>"), tt = q("<button><!><span class=\"bar-t svelte-16enfn0\"> </span></button>"), nt = q("<div class=\"hl svelte-16enfn0\"> </div>"), rt = q("<span class=\"loc svelte-16enfn0\"> </span>"), it = q("<div class=\"grip svelte-16enfn0\" role=\"separator\" aria-label=\"Change the end\"></div>"), at = q("<div role=\"button\" tabindex=\"0\"><span class=\"t svelte-16enfn0\"> </span> <span class=\"when svelte-16enfn0\"> </span> <!> <!></div>"), ot = q("<div class=\"ev slot-ghost svelte-16enfn0\"><span class=\"t svelte-16enfn0\"> </span> <span class=\"when svelte-16enfn0\"> </span></div>"), st = q("<div class=\"now svelte-16enfn0\" aria-hidden=\"true\"></div>"), ct = q("<div role=\"gridcell\" tabindex=\"-1\"><!> <!> <!></div>"), lt = q("<div class=\"tg svelte-16enfn0\"><div class=\"head svelte-16enfn0\"><div class=\"gutter tz svelte-16enfn0\" title=\"Times in your zone\"></div> <!></div> <div class=\"lane svelte-16enfn0\"><div class=\"gutter label svelte-16enfn0\">all-day</div> <div class=\"lanecols svelte-16enfn0\"><!> <!></div></div> <div class=\"scroll svelte-16enfn0\"><div class=\"body svelte-16enfn0\"><div class=\"gutter hours svelte-16enfn0\"></div> <div class=\"cols svelte-16enfn0\" role=\"grid\" tabindex=\"-1\" aria-label=\"Hours\"></div></div></div></div>"), ut = {
	hash: "svelte-16enfn0",
	code: ".tg.svelte-16enfn0 {display:grid;grid-template-rows:auto auto 1fr;height:100%;min-height:0;--gutter: 56px;}.head.svelte-16enfn0, .lane.svelte-16enfn0 {display:grid;grid-template-columns:var(--gutter) 1fr;border-bottom:1px solid var(--border);}.head.svelte-16enfn0 {grid-template-columns:var(--gutter) repeat(var(--n), 1fr);}.gutter.svelte-16enfn0 {color:var(--text-faint);font-size:0.75em;}.tz.svelte-16enfn0 {align-self:end;padding:0 6px 6px;font-size:0.68em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.dayhead.svelte-16enfn0 {all:unset;cursor:pointer;display:flex;align-items:baseline;justify-content:center;gap:6px;padding:6px 2px;color:var(--text-muted);border-left:1px solid var(--border);min-width:0;}.dayhead.svelte-16enfn0:hover {background:var(--bg-hover);}.dayhead.svelte-16enfn0:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}.wd.svelte-16enfn0 {font-size:0.78em;text-transform:uppercase;letter-spacing:0.04em;}.num.svelte-16enfn0 {font-size:1.25em;font-weight:600;color:var(--heading);font-variant-numeric:tabular-nums;min-width:1.8em;text-align:center;border-radius:999px;}.dayhead.today.svelte-16enfn0 .wd:where(.svelte-16enfn0) {color:var(--accent-strong);}.dayhead.today.svelte-16enfn0 .num:where(.svelte-16enfn0) {background:var(--accent);color:var(--accent-fg);}.label.svelte-16enfn0 {align-self:center;padding:0 6px;text-align:right;}.lanecols.svelte-16enfn0 {display:grid;grid-template-columns:repeat(var(--n), 1fr);grid-auto-rows:22px;row-gap:2px;padding:3px 0;min-height:26px;max-height:120px;overflow-y:auto;}.lanecell.svelte-16enfn0 {grid-row:1 / span var(--rows);border-left:1px solid var(--border);cursor:cell;}.bar.svelte-16enfn0 {all:unset;box-sizing:border-box;cursor:pointer;z-index:1;margin:0 3px;padding:0 8px;border-radius:var(--radius-sm);background:color-mix(in srgb, var(--c) 26%, var(--bg));color:var(--text);font-size:0.82em;line-height:22px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:6px;border-left:3px solid var(--c);}\n  /* the title in its own box: a flex container's bare text is cut with no ellipsis (\"Reply to Mar\") */.bar-t.svelte-16enfn0 {min-width:0;overflow:hidden;text-overflow:ellipsis;}.bar.clipl.svelte-16enfn0 {border-top-left-radius:0;border-bottom-left-radius:0;margin-left:0;}.bar.clipr.svelte-16enfn0 {border-top-right-radius:0;border-bottom-right-radius:0;margin-right:0;}.dot.svelte-16enfn0 {width:6px;height:6px;border-radius:50%;background:var(--c);flex:none;}\n  /* a task of the Tasks & deadlines layer: its box, not an event's colour block */\n  /* a task of the Tasks & deadlines layer: an event's block in the layer's colour, with a box in front (it is a real\n     item of the day, not a placeholder: same tint and contrast as an event, even though it takes no time) */.bar.task.svelte-16enfn0 {background:color-mix(in srgb, var(--c) 26%, var(--bg));color:var(--text);}.bar.task.svelte-16enfn0:hover {background:color-mix(in srgb, var(--c) 34%, var(--bg));}.tbox.svelte-16enfn0 {width:10px;height:10px;border:1.5px solid var(--c);border-radius:3px;flex:none;box-sizing:border-box;background:var(--bg);}.scroll.svelte-16enfn0 {overflow-y:auto;min-height:0;position:relative;}.body.svelte-16enfn0 {position:relative;display:grid;grid-template-columns:var(--gutter) 1fr;height:calc(24 * var(--hour));}.hours.svelte-16enfn0 {position:relative;}.hl.svelte-16enfn0 {position:absolute;right:8px;transform:translateY(-50%);font-variant-numeric:tabular-nums;white-space:nowrap;}.cols.svelte-16enfn0 {display:grid;grid-template-columns:repeat(var(--n), 1fr);position:relative;touch-action:pan-y;}.col.svelte-16enfn0 {position:relative;border-left:1px solid var(--border);cursor:cell;min-width:0;background-image:repeating-linear-gradient(to bottom, var(--border) 0 1px, transparent 1px var(--hour)), repeating-linear-gradient(to bottom, transparent 0 calc(var(--hour) / 2), color-mix(in srgb, var(--border) 45%, transparent) calc(var(--hour) / 2) calc(var(--hour) / 2 + 1px), transparent calc(var(--hour) / 2 + 1px) var(--hour));}.col.weekend.svelte-16enfn0 {background-color:color-mix(in srgb, var(--bg-alt) 70%, transparent);}.ev.svelte-16enfn0 {position:absolute;box-sizing:border-box;container-type:inline-size;cursor:pointer;border-radius:var(--radius-sm);padding:2px 6px;overflow:hidden;display:flex;flex-direction:column;gap:0;font-size:0.8em;line-height:1.25;background:color-mix(in srgb, var(--c) 24%, var(--bg));border-left:3px solid var(--c);color:var(--text);box-shadow:0 0 0 1px var(--bg);touch-action:none;z-index:calc(1 + var(--depth, 0));}\n  /* drawn over a running event: opaque, with a ring of the page and a shadow so the one under it reads as a separate block */.ev.over.svelte-16enfn0 {box-shadow:0 0 0 1px var(--bg), var(--shadow-sm);}\n  /* a bar is an .ev too (selection, colours) but a grid item in a row: absolute dropped its grid-column (every bar on Monday), a column centred its words */.bar.ev.svelte-16enfn0 {position:relative;flex-direction:row;}.ev.svelte-16enfn0:hover {background:color-mix(in srgb, var(--c) 34%, var(--bg));}.ev.svelte-16enfn0:focus-visible, .ev.sel.svelte-16enfn0, .bar.sel.svelte-16enfn0, .bar.svelte-16enfn0:focus-visible {outline:2px solid var(--c);outline-offset:1px;z-index:40;}.ev.short.svelte-16enfn0 {flex-direction:row;gap:6px;align-items:baseline;}.ev.short.svelte-16enfn0 .t:where(.svelte-16enfn0) {flex:0 1 auto;min-width:2.5em;}.ev.short.svelte-16enfn0 .when:where(.svelte-16enfn0) {flex:0 100 auto;min-width:0;}.ev.ro.svelte-16enfn0 {cursor:default;}.ev.free.svelte-16enfn0 {background:color-mix(in srgb, var(--c) 10%, var(--bg));}.ev.cancel.svelte-16enfn0 .t:where(.svelte-16enfn0), .bar.cancel.svelte-16enfn0 {text-decoration:line-through;opacity:0.7;}.ev.ghosted.svelte-16enfn0 {opacity:0.35;}.t.svelte-16enfn0 {font-weight:600;overflow:hidden;text-overflow:ellipsis;min-width:0;overflow-wrap:anywhere;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;flex:none;}.ev.short.svelte-16enfn0 .t:where(.svelte-16enfn0) {display:block;white-space:nowrap;}.when.svelte-16enfn0, .loc.svelte-16enfn0 {color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums;}.grip.svelte-16enfn0 {position:absolute;left:0;right:0;bottom:0;height:7px;cursor:ns-resize;}.slot-ghost.svelte-16enfn0 {z-index:41;pointer-events:none;box-shadow:var(--shadow-md, 0 4px 16px rgba(0,0,0,.25));background:color-mix(in srgb, var(--c) 40%, var(--bg));}.now.svelte-16enfn0 {position:absolute;left:-1px;right:0;height:2px;background:var(--red);z-index:42;pointer-events:none;}.now.svelte-16enfn0::before {content:\"\";position:absolute;left:-5px;top:-4px;width:10px;height:10px;border-radius:50%;background:var(--red);}\n  /* narrow: the title alone (two lines when tall enough) rather than both cut — the rest is in the tooltip */\n  @container (max-width: 72px) {.when.svelte-16enfn0, .loc.svelte-16enfn0 {display:none;}\n  }\n  @media (prefers-reduced-motion: no-preference) {.ev.svelte-16enfn0 {transition:opacity 120ms var(--ease);} }"
};
function dt(t, r) {
	E(r, !0), me(t, ut);
	let i = b(r, "cal", 7), s = M(void 0), c = M(void 0), d = Z(() => r.days.map((e) => _e(i().events, e))), f = Z(() => ue(i().shownEvents(), r.days)), h = Z(() => Math.max(1, ...H(f).map((e) => e.row + 1))), g = Array.from({ length: 24 }, (e, t) => t), v = (e) => e === 0 ? "" : i().h12 ? new Date(2e3, 0, 1, e).toLocaleTimeString(void 0, {
		hour: "numeric",
		hour12: !0
	}) : String(e).padStart(2, "0"), y = Z(() => i().now.getHours() * 60 + i().now.getMinutes()), x = (e) => r.selected !== null && r.selected.uid === e.uid && r.selected.rid === e.rid && r.selected.calendar === e.calendar, S = (e) => e.color ?? i().colorOf(e.calendar), w = (e, t) => `calc(${e * 100}% + ${t}px)`, ee = (e) => [
		e.summary || "(no title)",
		`${V(U(e), i().h12)} – ${V(fe(e), i().h12)}`,
		e.location,
		e.calendar_name
	].filter(Boolean).join("\n");
	_(() => {
		let e = Number(i().settings.day_start ?? 8), t = r.days.some((e) => T(e, i().now)) ? Math.max(0, H(y) / 60 - 2) : e;
		H(s) && (H(s).scrollTop = Math.max(0, t * 48 - 8));
	});
	let D = M(null), te = (e) => Math.round(e / 15) * 15;
	function A(e) {
		let t = H(c).getBoundingClientRect();
		return {
			day: Math.min(r.days.length - 1, Math.max(0, Math.floor((e.clientX - t.left) / t.width * r.days.length))),
			min: Math.min(1440, Math.max(0, (e.clientY - t.top) / 48 * 60))
		};
	}
	function ne(e, t, n, r = 0, i = 0) {
		if (e.button !== 0) return;
		e.stopPropagation();
		let a = A(e);
		if (t === "create") {
			let n = Math.floor(a.min / 15) * 15;
			Q(D, {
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
		} else Q(D, {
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
	function P(e) {
		if (!H(D) || !H(D).moved && Math.hypot(e.clientX - H(D).x0, e.clientY - H(D).y0) < 4) return;
		let t = A(e), n = H(D);
		if (n.moved = !0, n.kind === "create") {
			let e = te(t.min);
			[n.from, n.to] = e >= n.grab ? [n.grab, Math.max(n.grab + 15, e)] : [e, n.grab + 15];
		} else if (n.kind === "move") {
			let e = te(t.min - n.grab);
			n.day = t.day, n.from = Math.max(0, Math.min(1425, e)), n.to = n.from + n.len;
		} else n.to = Math.max(n.from + 15, te(t.min));
		Q(D, { ...n }, !0);
	}
	async function I(e) {
		if (H(L)) return;
		let t = H(D);
		if (Q(D, null), document.body.style.userSelect = "", !t) return;
		let n = (e, t) => new Date(r.days[e].getFullYear(), r.days[e].getMonth(), r.days[e].getDate(), 0, t);
		if (t.kind === "create") {
			if (i().placing) {
				i().timeBlock(n(t.day, t.from), n(t.day, t.to));
				return;
			}
			let e = H(c).getBoundingClientRect(), a = e.width / r.days.length;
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
	let L = M(null), ie = !1, ae = (e) => !!e.task && e.task.done !== !0 && e.task.props.from !== "note" && e.task.line !== null;
	function oe(e, t) {
		e.button === 0 && ae(t) && (Q(L, {
			t: t.task,
			x0: e.clientX,
			y0: e.clientY,
			moved: !1
		}, !0), window.addEventListener("pointermove", B), window.addEventListener("pointerup", se, { once: !0 }));
	}
	let z = (e) => {
		let t = H(c)?.getBoundingClientRect(), n = H(s)?.getBoundingClientRect();
		return !!t && !!n && e.clientX >= t.left && e.clientX <= t.right && e.clientY >= n.top && e.clientY <= n.bottom;
	};
	function B(e) {
		let t = H(L);
		if (!t || !t.moved && Math.hypot(e.clientX - t.x0, e.clientY - t.y0) < 4) return;
		if (t.moved = !0, document.body.style.userSelect = "none", !z(e)) {
			Q(D, null);
			return;
		}
		let n = A(e), r = Math.min(1380, te(n.min));
		Q(D, {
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
	function se(e) {
		window.removeEventListener("pointermove", B);
		let t = H(L), n = H(D);
		if (Q(L, null), !t?.moved || (ie = !0, setTimeout(() => ie = !1, 0), Q(D, null), document.body.style.userSelect = "", !n || !z(e))) return;
		let a = (e) => new Date(r.days[n.day].getFullYear(), r.days[n.day].getMonth(), r.days[n.day].getDate(), 0, e);
		i().placing = t.t, i().timeBlock(a(n.from), a(n.to));
	}
	function ce(e) {
		H(D) && e.key === "Escape" && (Q(D, null), document.body.style.userSelect = "", e.stopPropagation());
	}
	function le(e, t) {
		if (e.target.closest(".bar") || i().placing) return;
		let n = r.days[t];
		r.oncreate(a(n), N(a(n), 1), !0, e.currentTarget.getBoundingClientRect());
	}
	var G = lt();
	re("keydown", pe, ce);
	let de;
	var K = W(G), he = W(K);
	he.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone.split("/").pop()?.replace("_", " ");
	var q = j(he, 2);
	p(q, 17, () => r.days, O, (t, n) => {
		var r = Ze();
		let a;
		var s = W(r), c = R(s, !0), l = j(s, 2), u = R(l, !0);
		o(r), F((t, n, i) => {
			a = m(r, 1, "dayhead svelte-16enfn0", null, a, { today: t }), e(c, n), e(u, i);
		}, [
			() => T(H(n), i().now),
			() => H(n).toLocaleDateString(void 0, { weekday: "short" }),
			() => H(n).getDate()
		]), J("click", r, () => i().go(H(n), "day")), Y(t, r);
	}), o(K);
	var ge = j(K, 2);
	let ve;
	var ye = j(W(ge), 2), be = W(ye);
	p(be, 17, () => r.days, O, (e, t, n) => {
		var r = Qe();
		u(r, "", {}, { "grid-column": n + 1 }), J("click", r, (e) => le(e, n)), J("keydown", r, () => {}), Y(e, r);
	});
	var X = j(be, 2);
	p(X, 17, () => H(f), (e) => e.e.calendar + e.e.uid + (e.e.rid ?? "") + e.from, (t, i) => {
		var a = tt();
		let s, c;
		var l = W(a), d = (e) => {
			var t = $e();
			Y(e, t);
		}, f = (e) => {
			var t = et();
			Y(e, t);
		}, p = Z(() => C(H(i).e));
		k(l, (e) => {
			H(i).e.task ? e(d) : H(p) && e(f, 1);
		});
		var h = j(l), g = R(h, !0);
		o(a), F((t, r, o) => {
			s = m(a, 1, "bar ev svelte-16enfn0", null, s, {
				task: !!H(i).e.task,
				sel: t,
				clipl: H(i).clippedStart,
				clipr: H(i).clippedEnd,
				cancel: H(i).e.status === "CANCELLED"
			}), n(a, "title", r), c = u(a, "", c, {
				"--c": o,
				"grid-column": `${H(i).from + 1} / ${H(i).to + 2}`,
				"grid-row": H(i).row + 1
			}), e(g, H(i).e.summary || "(no title)");
		}, [
			() => x(H(i).e),
			() => ae(H(i).e) ? `${H(i).e.summary} — drag it onto the hours to time-block it` : H(i).e.summary,
			() => S(H(i).e)
		]), J("pointerdown", a, (e) => oe(e, H(i).e)), J("contextmenu", a, (e) => r.onmenu(H(i).e, e)), J("click", a, (e) => {
			ie ? ie = !1 : r.onselect(H(i).e, e.currentTarget.getBoundingClientRect());
		}), Y(t, a);
	}), o(ye), o(ge);
	var xe = j(ge, 2), Ce = W(xe), we = W(Ce);
	p(we, 20, () => g, (e) => e, (t, n) => {
		var r = nt();
		let i;
		var a = R(r, !0);
		F((t) => {
			i = u(r, "", i, { top: `${n * 48}px` }), e(a, t);
		}, [() => v(n)]), Y(t, r);
	}), o(we);
	var $ = j(we, 2);
	p($, 21, () => r.days, O, (t, a, s) => {
		var c = ct();
		let l;
		var f = W(c);
		p(f, 17, () => H(d)[s], (e) => e.e.calendar + e.e.uid + (e.e.rid ?? ""), (t, a) => {
			let s = Z(() => H(a).bottom - H(a).top < 40);
			var c = at();
			let l, d;
			var f = W(c), p = R(f, !0), h = j(f, 2), g = R(h), _ = j(h, 2), v = (t) => {
				var n = rt(), r = R(n, !0);
				F(() => e(r, H(a).e.location)), Y(t, n);
			};
			k(_, (e) => {
				!H(s) && H(a).e.location && e(v);
			});
			var y = j(_, 2), b = (e) => {
				var t = it();
				J("pointerdown", t, (e) => ne(e, "resize", H(a).e, H(a).top, H(a).bottom)), Y(e, t);
			};
			k(y, (e) => {
				H(a).e.writable && !H(a).endsAfter && e(b);
			}), o(c), F((t, r, i, o, f, h, _, v, y) => {
				l = m(c, 1, "ev svelte-16enfn0", null, l, {
					sel: t,
					short: H(s),
					over: H(a).depth > 0,
					ro: !H(a).e.writable,
					cancel: H(a).e.status === "CANCELLED",
					free: H(a).e.free,
					ghosted: H(D)?.e === H(a).e && H(D).moved
				}), n(c, "title", r), n(c, "aria-label", `${H(a).e.summary ?? ""}, ${i ?? ""}`), d = u(c, "", d, {
					"--c": o,
					top: `${H(a).top / 60 * 48}px`,
					height: f,
					left: h,
					width: _,
					"--depth": H(a).depth
				}), e(p, H(a).e.summary || "(no title)"), e(g, `${v ?? ""}${y ?? ""}`);
			}, [
				() => x(H(a).e),
				() => ee(H(a).e),
				() => V(U(H(a).e), i().h12),
				() => S(H(a).e),
				() => `${Math.max(14, (H(a).bottom - H(a).top) / 60 * 48 - 2)}px`,
				() => w(H(a).box.x, H(a).box.xpx + 1),
				() => w(H(a).box.w, H(a).box.wpx - 3),
				() => V(U(H(a).e), i().h12),
				() => H(s) ? "" : ` – ${V(fe(H(a).e), i().h12)}`
			]), J("contextmenu", c, (e) => r.onmenu(H(a).e, e)), J("pointerdown", c, (e) => H(a).startsBefore || H(a).endsAfter ? e.stopPropagation() : ne(e, "move", H(a).e, H(a).top, H(a).bottom)), J("click", c, (e) => {
				(H(a).startsBefore || H(a).endsAfter) && r.onselect(H(a).e, e.currentTarget.getBoundingClientRect());
			}), J("keydown", c, (e) => {
				e.key === "Enter" && r.onselect(H(a).e, e.currentTarget.getBoundingClientRect());
			}), Y(t, c);
		});
		var h = j(f, 2), g = (t) => {
			var n = ot();
			let r;
			var a = W(n), s = R(a, !0), c = j(a, 2), l = R(c);
			o(n), F((t, a, o) => {
				r = u(n, "", r, {
					"--c": t,
					top: `${H(D).from / 60 * 48}px`,
					height: `${(H(D).to - H(D).from) / 60 * 48 - 2}px`,
					left: "1px",
					width: "calc(100% - 3px)"
				}), e(s, H(D).e?.summary ?? H(L)?.t.title ?? i().placing?.title ?? "New event"), e(l, `${a ?? ""} – ${o ?? ""}`);
			}, [
				() => H(D).e ? S(H(D).e) : "var(--accent)",
				() => V(new Date(2e3, 0, 1, 0, H(D).from), i().h12),
				() => V(new Date(2e3, 0, 1, 0, H(D).to), i().h12)
			]), Y(t, n);
		};
		k(h, (e) => {
			H(D) && H(D).moved && H(D).day === s && e(g);
		});
		var _ = j(h, 2), v = (e) => {
			var t = st();
			let n;
			F(() => n = u(t, "", n, { top: `${H(y) / 60 * 48}px` })), Y(e, t);
		}, b = Z(() => T(H(a), i().now));
		k(_, (e) => {
			H(b) && e(v);
		}), o(c), F((e, t) => l = m(c, 1, "col svelte-16enfn0", null, l, {
			today: e,
			weekend: t
		}), [() => T(H(a), i().now), () => H(a).getDay() === 0 || H(a).getDay() === 6]), J("pointerdown", c, (e) => ne(e, "create")), Y(t, c);
	}), o($), l($, (e) => Q(c, e), () => H(c)), o(Ce), o(xe), l(xe, (e) => Q(s, e), () => H(s)), o(G), F(() => {
		de = u(G, "", de, {
			"--n": r.days.length,
			"--hour": "48px"
		}), ve = u(ge, "", ve, { "--rows": H(h) });
	}), J("pointermove", $, P), J("pointerup", $, I), re("pointercancel", $, () => Q(D, null)), Y(t, G), Se();
}
K([
	"click",
	"keydown",
	"pointerdown",
	"contextmenu",
	"pointermove",
	"pointerup"
]);
// plugins/stable/dav/ui/src/MonthView.svelte
var ft = q("<div class=\"wd svelte-13jyj5s\"> </div>"), pt = q("<div role=\"button\" tabindex=\"-1\"><button class=\"num svelte-13jyj5s\" title=\"Open this day\"> </button></div>"), mt = q("<span class=\"tbox svelte-13jyj5s\" aria-hidden=\"true\"></span>"), ht = q("<button><!> </button>"), gt = q("<button><span class=\"dot svelte-13jyj5s\" aria-hidden=\"true\"></span><span class=\"tm svelte-13jyj5s\"> </span><span class=\"tt svelte-13jyj5s\"> </span></button>"), _t = q("<button class=\"more svelte-13jyj5s\"> </button>"), vt = q("<!> <!>", 1), yt = q("<div class=\"week svelte-13jyj5s\"><!> <!> <!></div>"), bt = q("<div class=\"month svelte-13jyj5s\"><div class=\"wds svelte-13jyj5s\"></div> <div class=\"weeks svelte-13jyj5s\"></div></div>"), xt = {
	hash: "svelte-13jyj5s",
	code: ".month.svelte-13jyj5s {display:grid;grid-template-rows:auto 1fr;height:100%;min-height:0;}.wds.svelte-13jyj5s {display:grid;grid-template-columns:repeat(7, 1fr);border-bottom:1px solid var(--border);}.wd.svelte-13jyj5s {padding:6px 8px;font-size:0.75em;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-faint);}.weeks.svelte-13jyj5s {display:grid;grid-template-rows:repeat(var(--rows), minmax(96px, 1fr));min-height:0;overflow-y:auto;}.week.svelte-13jyj5s {display:grid;grid-template-columns:repeat(7, minmax(0, 1fr));grid-template-rows:26px repeat(4, 21px) 1fr;row-gap:1px;border-bottom:1px solid var(--border);position:relative;min-height:0;}.cell.svelte-13jyj5s {grid-row:1 / -1;border-left:1px solid var(--border);padding:2px 4px;cursor:cell;min-width:0;}.cell.svelte-13jyj5s:first-child {border-left:0;}.cell.weekend.svelte-13jyj5s {background:color-mix(in srgb, var(--bg-alt) 70%, transparent);}.cell.other.svelte-13jyj5s {background:color-mix(in srgb, var(--bg-alt) 90%, transparent);}.cell.other.svelte-13jyj5s .num:where(.svelte-13jyj5s) {color:var(--text-faint);}.num.svelte-13jyj5s {all:unset;cursor:pointer;font-size:0.82em;font-weight:600;color:var(--text-muted);padding:1px 6px;border-radius:999px;font-variant-numeric:tabular-nums;}.num.svelte-13jyj5s:hover {background:var(--bg-hover);color:var(--text);}.today.svelte-13jyj5s .num:where(.svelte-13jyj5s) {background:var(--accent);color:var(--accent-fg);}.num.svelte-13jyj5s:focus-visible, .bar.svelte-13jyj5s:focus-visible, .line.svelte-13jyj5s:focus-visible, .more.svelte-13jyj5s:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}.bar.svelte-13jyj5s, .line.svelte-13jyj5s, .more.svelte-13jyj5s {all:unset;box-sizing:border-box;cursor:pointer;z-index:1;min-width:0;font-size:0.8em;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.bar.svelte-13jyj5s {margin:0 3px;padding:0 7px;border-radius:var(--radius-sm);background:color-mix(in srgb, var(--c) 26%, var(--bg));border-left:3px solid var(--c);color:var(--text);}.bar.clipl.svelte-13jyj5s {margin-left:0;border-top-left-radius:0;border-bottom-left-radius:0;}.bar.clipr.svelte-13jyj5s {margin-right:0;border-top-right-radius:0;border-bottom-right-radius:0;}.line.svelte-13jyj5s {display:flex;align-items:center;gap:5px;margin:0 3px;padding:0 4px;border-radius:var(--radius-sm);color:var(--text);}.line.svelte-13jyj5s:hover, .bar.svelte-13jyj5s:hover {background:color-mix(in srgb, var(--c) 18%, var(--bg-hover));}.sel.svelte-13jyj5s {outline:2px solid var(--c);outline-offset:-1px;}.cancel.svelte-13jyj5s .tt:where(.svelte-13jyj5s) {text-decoration:line-through;opacity:0.7;}.dot.svelte-13jyj5s {width:7px;height:7px;border-radius:50%;background:var(--c);flex:none;}.tm.svelte-13jyj5s {color:var(--text-muted);font-variant-numeric:tabular-nums;flex:none;}.tt.svelte-13jyj5s {overflow:hidden;text-overflow:ellipsis;min-width:0;}.more.svelte-13jyj5s {margin:0 3px;padding:0 6px;color:var(--text-muted);font-weight:600;border-radius:var(--radius-sm);}.more.svelte-13jyj5s:hover {background:var(--bg-hover);color:var(--text);}\n  @container (max-width: 760px) {.tm.svelte-13jyj5s {display:none;} }\n  /* a task of the Tasks & deadlines layer: an event's bar with a box in front */.bar.task.svelte-13jyj5s {display:flex;align-items:center;gap:5px;}.tbox.svelte-13jyj5s {width:10px;height:10px;border:1.5px solid var(--c);border-radius:3px;flex:none;box-sizing:border-box;background:var(--bg);}"
};
function St(t, r) {
	E(r, !0), me(t, xt);
	let i = Z(() => Array.from({ length: Math.ceil(r.days.length / 7) }, (e, t) => r.days.slice(t * 7, t * 7 + 7))), s = Z(() => r.cal.cursor.getMonth()), c = (e) => e.color ?? r.cal.colorOf(e.calendar), l = (e) => r.selected !== null && r.selected.uid === e.uid && r.selected.rid === e.rid && r.selected.calendar === e.calendar, d = (e) => e.calendar + e.uid + (e.rid ?? "");
	function f(e) {
		let t = ue(r.cal.shownEvents(), e), n = Math.min(4, Math.max(0, ...t.map((e) => e.row + 1))), i = t.filter((e) => e.row < 4 - !!t.some((e) => e.row >= 4));
		return {
			bars: i,
			used: n,
			cells: e.map((e, a) => {
				let o = he(r.cal.events, e).filter((e) => !be(e)).sort((e, t) => U(e).getTime() - U(t).getTime()), s = t.filter((e) => e.from <= a && e.to >= a), c = s.filter((e) => !i.includes(e)).length, l = Math.max(0, 4 - n - 1), u = o.length + c <= l + 1 ? o.slice(0, l + 1) : o.slice(0, l);
				return {
					timed: u,
					more: o.length - u.length + c,
					total: o.length + s.length
				};
			})
		};
	}
	function h(e, t) {
		e.target.closest("button") || r.oncreate(a(t), N(a(t), 1), !0, e.currentTarget.getBoundingClientRect());
	}
	var g = bt();
	let _;
	var v = W(g);
	p(v, 21, () => H(i)[0] ?? [], (e) => e.getDay(), (t, n) => {
		var r = ft(), i = R(r, !0);
		F((t) => e(i, t), [() => H(n).toLocaleDateString(void 0, { weekday: "short" })]), Y(t, r);
	}), o(v);
	var y = j(v, 2);
	p(y, 21, () => H(i), O, (t, i) => {
		let a = Z(() => f(H(i)));
		var g = yt(), _ = W(g);
		p(_, 17, () => H(i), O, (t, i, a) => {
			var c = pt();
			let l;
			u(c, "", {}, { "grid-column": a + 1 });
			var d = W(c), f = R(d, !0);
			o(c), F((t, r, i, a, o) => {
				l = m(c, 1, "cell svelte-13jyj5s", null, l, {
					other: t,
					today: r,
					weekend: i
				}), n(c, "aria-label", `New event on ${a ?? ""}`), e(f, o);
			}, [
				() => H(i).getMonth() !== H(s),
				() => T(H(i), r.cal.now),
				() => H(i).getDay() === 0 || H(i).getDay() === 6,
				() => H(i).toLocaleDateString(),
				() => H(i).getDate() === 1 ? H(i).toLocaleDateString(void 0, {
					day: "numeric",
					month: "short"
				}) : H(i).getDate()
			]), J("click", c, (e) => h(e, H(i))), J("keydown", c, () => {}), J("click", d, () => r.cal.go(H(i), "day")), Y(t, c);
		});
		var v = j(_, 2);
		p(v, 17, () => H(a).bars, (e) => d(e.e) + e.from, (t, i) => {
			var a = ht();
			let s, d;
			var f = W(a), p = (e) => {
				var t = mt();
				Y(e, t);
			};
			k(f, (e) => {
				H(i).e.task && e(p);
			});
			var h = j(f, 1, !0);
			o(a), F((t, r) => {
				s = m(a, 1, "bar svelte-13jyj5s", null, s, {
					task: !!H(i).e.task,
					sel: t,
					clipl: H(i).clippedStart,
					clipr: H(i).clippedEnd
				}), n(a, "title", H(i).e.summary), d = u(a, "", d, {
					"--c": r,
					"grid-column": `${H(i).from + 1} / ${H(i).to + 2}`,
					"grid-row": H(i).row + 2
				}), e(h, H(i).e.summary || "(no title)");
			}, [() => l(H(i).e), () => c(H(i).e)]), J("click", a, (e) => r.onselect(H(i).e, e.currentTarget.getBoundingClientRect())), J("contextmenu", a, (e) => r.onmenu(H(i).e, e)), Y(t, a);
		});
		var y = j(v, 2);
		p(y, 17, () => H(a).cells, O, (t, s, f) => {
			var h = vt(), g = z(h);
			p(g, 19, () => H(s).timed, (e) => d(e), (t, i, s) => {
				var d = gt();
				let p, h;
				var g = j(W(d)), _ = R(g, !0), v = j(g), y = R(v, !0);
				o(d), F((t, r, o, c) => {
					p = m(d, 1, "line svelte-13jyj5s", null, p, {
						sel: t,
						cancel: H(i).status === "CANCELLED"
					}), n(d, "title", `${r ?? ""} ${H(i).summary ?? ""}`), h = u(d, "", h, {
						"--c": o,
						"grid-column": f + 1,
						"grid-row": H(a).used + 2 + H(s)
					}), e(_, c), e(y, H(i).summary || "(no title)");
				}, [
					() => l(H(i)),
					() => V(U(H(i)), r.cal.h12),
					() => c(H(i)),
					() => V(U(H(i)), r.cal.h12)
				]), J("click", d, (e) => r.onselect(H(i), e.currentTarget.getBoundingClientRect())), J("contextmenu", d, (e) => r.onmenu(H(i), e)), Y(t, d);
			});
			var _ = j(g, 2), v = (t) => {
				var n = _t();
				let o;
				var c = R(n);
				F(() => {
					o = u(n, "", o, {
						"grid-column": f + 1,
						"grid-row": H(a).used + 2 + H(s).timed.length
					}), e(c, `+${H(s).more ?? ""} more`);
				}), J("click", n, () => r.cal.go(H(i)[f], "day")), Y(t, n);
			};
			k(_, (e) => {
				H(s).more > 0 && e(v);
			}), Y(t, h);
		}), o(g), Y(t, g);
	}), o(y), o(g), F(() => _ = u(g, "", _, { "--rows": H(i).length })), Y(t, g), Se();
}
K([
	"click",
	"keydown",
	"contextmenu"
]);
// plugins/stable/dav/ui/src/AgendaView.svelte
var Ct = q("<button> </button>"), wt = q("<div class=\"spans svelte-zo3qq8\" role=\"group\" aria-label=\"How many days\"></div>"), Tt = q("<div class=\"empty svelte-zo3qq8\"> </div>"), Et = q("<li class=\"free svelte-zo3qq8\">Nothing planned</li>"), Dt = q("<button class=\"tick svelte-zo3qq8\" title=\"Mark as done\"></button>"), Ot = q("<span class=\"loc svelte-zo3qq8\"> </span>"), kt = q("<span class=\"ic svelte-zo3qq8\" title=\"Repeats\"><!></span>"), At = q("<span class=\"ic svelte-zo3qq8\" title=\"From a note\"><!></span>"), jt = q("<li><!> <button><span class=\"dot svelte-zo3qq8\" aria-hidden=\"true\"></span> <span class=\"time svelte-zo3qq8\"> </span> <span class=\"what svelte-zo3qq8\"> <!></span> <!> <!> <span class=\"cal svelte-zo3qq8\"> </span></button></li>"), Mt = q("<section><button class=\"date svelte-zo3qq8\" title=\"Open this day\"><span class=\"n svelte-zo3qq8\"> </span> <span class=\"w svelte-zo3qq8\"> <br/> </span></button> <ul class=\"svelte-zo3qq8\"><!> <!></ul></section>"), Nt = q("<div class=\"agenda svelte-zo3qq8\"><!> <!> <!></div>"), Pt = {
	hash: "svelte-zo3qq8",
	code: ".agenda.svelte-zo3qq8 {height:100%;overflow-y:auto;padding:6px 0 40px;}.spans.svelte-zo3qq8 {display:flex;gap:6px;padding:4px 14px 8px;flex-wrap:wrap;}.spans.svelte-zo3qq8 button:where(.svelte-zo3qq8) {all:unset;cursor:pointer;padding:3px 12px;border-radius:999px;border:1px solid var(--border);color:var(--text-muted);font-size:0.85em;}.spans.svelte-zo3qq8 button:where(.svelte-zo3qq8):hover {background:var(--bg-hover);}.spans.svelte-zo3qq8 button.on:where(.svelte-zo3qq8) {background:var(--accent-soft, color-mix(in srgb, var(--accent) 16%, var(--bg)));border-color:transparent;color:var(--text);font-weight:600;}.spans.svelte-zo3qq8 button:where(.svelte-zo3qq8):focus-visible, .tick.svelte-zo3qq8:focus-visible {outline:2px solid var(--accent);outline-offset:1px;}.free.svelte-zo3qq8 {padding:6px 8px;color:var(--text-faint);font-size:0.9em;}li.task.svelte-zo3qq8 {display:flex;align-items:center;gap:2px;}.tick.svelte-zo3qq8 {all:unset;box-sizing:border-box;cursor:pointer;flex:none;width:16px;height:16px;margin-left:6px;border:1.5px solid var(--text-muted);border-radius:4px;}.tick.svelte-zo3qq8:hover {border-color:var(--accent);background:color-mix(in srgb, var(--accent) 14%, transparent);}.empty.svelte-zo3qq8 {padding:40px;text-align:center;color:var(--text-faint);}.day.svelte-zo3qq8 {display:grid;grid-template-columns:92px 1fr;gap:8px;padding:6px 14px;border-bottom:1px solid var(--border);}.date.svelte-zo3qq8 {all:unset;cursor:pointer;display:flex;gap:8px;align-items:flex-start;padding:4px 0;color:var(--text-muted);}.n.svelte-zo3qq8 {font-size:1.5em;font-weight:650;color:var(--heading);min-width:1.6em;text-align:right;font-variant-numeric:tabular-nums;line-height:1.1;}.w.svelte-zo3qq8 {font-size:0.75em;text-transform:uppercase;letter-spacing:0.04em;line-height:1.35;}.today.svelte-zo3qq8 .n:where(.svelte-zo3qq8) {color:var(--accent-strong);}.date.svelte-zo3qq8:focus-visible, .row.svelte-zo3qq8:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}ul.svelte-zo3qq8 {list-style:none;margin:0;padding:0;display:grid;gap:1px;min-width:0;}.row.svelte-zo3qq8 {all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;width:100%;padding:6px 8px;border-radius:var(--radius-sm);min-width:0;}.row.svelte-zo3qq8:hover {background:var(--bg-hover);}.row.sel.svelte-zo3qq8 {background:color-mix(in srgb, var(--c) 16%, var(--bg));}.dot.svelte-zo3qq8 {width:9px;height:9px;border-radius:50%;background:var(--c);flex:none;}.time.svelte-zo3qq8 {flex:none;width:11.5em;white-space:nowrap;color:var(--text-muted);font-variant-numeric:tabular-nums;font-size:0.9em;}.what.svelte-zo3qq8 {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text);}.loc.svelte-zo3qq8 {color:var(--text-muted);}.cancel.svelte-zo3qq8 .what:where(.svelte-zo3qq8) {text-decoration:line-through;opacity:0.7;}.ic.svelte-zo3qq8 {color:var(--text-faint);flex:none;}.cal.svelte-zo3qq8 {flex:none;color:var(--text-faint);font-size:0.8em;max-width:12em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}\n  @container (max-width: 560px) {.day.svelte-zo3qq8 {grid-template-columns:1fr;gap:0;padding:6px 10px;}.date.svelte-zo3qq8 {padding-bottom:0;}.time.svelte-zo3qq8 {width:auto;min-width:5.5em;}.cal.svelte-zo3qq8 {display:none;}\n  }"
};
function Ft(t, r) {
	E(r, !0), me(t, Pt);
	let i = b(r, "search", 3, !1), s = Z(() => {
		if (i()) {
			let e = /* @__PURE__ */ new Map();
			for (let t of r.events) {
				let n = a(U(t)).getTime();
				e.set(n, [...e.get(n) ?? [], t]);
			}
			return [...e.entries()].map(([e, t]) => ({
				day: new Date(e),
				evs: t
			}));
		}
		let e = [], t = r.cal.span !== "60days";
		for (let n = r.from; n <= r.to; n = N(n, 1)) {
			let i = he(r.events, n).sort((e, t) => Number(!e.all_day) - Number(!t.all_day) || U(e).getTime() - U(t).getTime());
			(i.length || t) && e.push({
				day: n,
				evs: i
			});
		}
		return e;
	}), c = (e) => e.color ?? r.cal.colorOf(e.calendar), l = (e) => r.selected !== null && r.selected.uid === e.uid && r.selected.rid === e.rid && r.selected.calendar === e.calendar;
	function d(e, t) {
		if (e.all_day) return "All day";
		let n = U(e), i = fe(e);
		return `${T(n, t) ? V(n, r.cal.h12) : "…"} – ${T(i, t) || i.getTime() - a(t).getTime() <= 864e5 && i.getHours() === 0 && i.getMinutes() === 0 ? V(i, r.cal.h12) : "…"}`;
	}
	var f = Nt(), h = W(f), g = (t) => {
		var i = wt();
		p(i, 21, () => de, ([e, t]) => e, (t, i) => {
			var a = Z(() => y(H(i), 2));
			let o = () => H(a)[0], s = () => H(a)[1];
			var c = Ct();
			let l;
			var u = R(c, !0);
			F(() => {
				n(c, "aria-pressed", r.cal.span === o()), l = m(c, 1, "svelte-zo3qq8", null, l, { on: r.cal.span === o() }), e(u, s());
			}), J("click", c, () => r.cal.setSpan(o())), Y(t, c);
		}), o(i), Y(t, i);
	};
	k(h, (e) => {
		i() || e(g);
	});
	var _ = j(h, 2), v = (t) => {
		var n = Tt(), r = R(n, !0);
		F(() => e(r, i() ? "No event matches." : "Nothing in the coming days.")), Y(t, n);
	};
	k(_, (e) => {
		H(s).length || e(v);
	});
	var x = j(_, 2);
	p(x, 17, () => H(s), (e) => e.day.getTime(), (t, i) => {
		var a = Mt();
		let s;
		var f = W(a), h = W(f), g = R(h, !0), _ = j(h, 2), v = W(_, !0), y = j(v, 2, !0);
		o(_), o(f);
		var b = j(f, 2), x = W(b), S = (e) => {
			var t = Et();
			Y(e, t);
		};
		k(x, (e) => {
			H(i).evs.length || e(S);
		});
		var w = j(x, 2);
		p(w, 17, () => H(i).evs, (e) => e.calendar + e.uid + (e.rid ?? ""), (t, a) => {
			var s = jt();
			let f;
			var p = W(s), h = (e) => {
				let t = Z(() => H(a).task);
				var i = Dt();
				F(() => n(i, "aria-label", `Mark “${H(a).summary ?? ""}” as done`)), J("click", i, () => r.cal.tick(H(t))), Y(e, i);
			};
			k(p, (e) => {
				H(a).task && r.cal.canTick && H(a).task.line != null && e(h);
			});
			var g = j(p, 2);
			let _, v;
			var y = j(W(g), 2), b = R(y, !0), x = j(y, 2), S = W(x, !0), w = j(S), T = (t) => {
				var n = Ot(), r = R(n);
				F(() => e(r, ` · ${H(a).location ?? ""}`)), Y(t, n);
			};
			k(w, (e) => {
				H(a).location && e(T);
			}), o(x);
			var E = j(x, 2), ee = (e) => {
				var t = kt(), n = W(t);
				B(n, {
					name: "repeat",
					size: 13
				}), o(t), Y(e, t);
			};
			k(E, (e) => {
				H(a).recurring && e(ee);
			});
			var D = j(E, 2), te = (e) => {
				var t = At(), n = W(t);
				B(n, {
					name: "note",
					size: 13
				}), o(t), Y(e, t);
			}, O = Z(() => C(H(a)));
			k(D, (e) => {
				H(O) && e(te);
			});
			var A = j(D, 2), ne = R(A, !0);
			o(g), o(s), F((t, n, r) => {
				f = m(s, 1, "svelte-zo3qq8", null, f, { task: !!H(a).task }), _ = m(g, 1, "row svelte-zo3qq8", null, _, {
					sel: t,
					cancel: H(a).status === "CANCELLED"
				}), v = u(g, "", v, { "--c": n }), e(b, r), e(S, H(a).summary || "(no title)"), e(ne, H(a).calendar_name);
			}, [
				() => l(H(a)),
				() => c(H(a)),
				() => d(H(a), H(i).day)
			]), J("click", g, (e) => r.onselect(H(a), e.currentTarget.getBoundingClientRect())), J("contextmenu", g, (e) => r.onmenu(H(a), e)), Y(t, s);
		}), o(b), o(a), F((t, n, r, i) => {
			s = m(a, 1, "day svelte-zo3qq8", null, s, { today: t }), e(g, n), e(v, r), e(y, i);
		}, [
			() => T(H(i).day, r.cal.now),
			() => H(i).day.getDate(),
			() => H(i).day.toLocaleDateString(void 0, { weekday: "short" }),
			() => H(i).day.toLocaleDateString(void 0, {
				month: "short",
				year: H(i).day.getFullYear() === r.cal.now.getFullYear() ? void 0 : "numeric"
			})
		]), J("click", f, () => r.cal.go(H(i).day, "day")), Y(t, a);
	}), o(f), Y(t, f), Se();
}
K(["click", "contextmenu"]);
// plugins/stable/dav/ui/src/YearView.svelte
var It = q("<span class=\"h svelte-18a11kl\"> </span>"), Lt = q("<button> </button>"), Rt = q("<span></span>"), zt = q("<section><button class=\"mname svelte-18a11kl\"> </button> <div class=\"days svelte-18a11kl\"><!> <!></div></section>"), Bt = q("<div class=\"year svelte-18a11kl\"></div>"), Vt = {
	hash: "svelte-18a11kl",
	code: ".year.svelte-18a11kl {height:100%;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill, minmax(210px, 1fr));gap:18px 24px;padding:16px 20px 40px;align-content:start;}.mname.svelte-18a11kl {all:unset;cursor:pointer;font-weight:650;color:var(--heading);margin-bottom:6px;display:block;}.mname.svelte-18a11kl:hover {color:var(--accent-strong);}.days.svelte-18a11kl {display:grid;grid-template-columns:repeat(7, 1fr);gap:2px;}.h.svelte-18a11kl {font-size:0.7em;color:var(--text-faint);text-align:center;}.d.svelte-18a11kl {all:unset;cursor:pointer;text-align:center;font-size:0.78em;padding:3px 0;border-radius:var(--radius-sm);font-variant-numeric:tabular-nums;color:var(--text-muted);background:color-mix(in srgb, var(--accent) calc(var(--k) * 55%), transparent);}.d.svelte-18a11kl:hover {outline:1px solid var(--accent);}.d.svelte-18a11kl:focus-visible {outline:2px solid var(--accent);}.d.today.svelte-18a11kl {background:var(--accent);color:var(--accent-fg);font-weight:700;}"
};
function Ht(t, r) {
	E(r, !0), me(t, Vt);
	let i = Z(() => r.cal.cursor.getFullYear()), a = Z(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t = new Date(H(i), 0, 1); t.getFullYear() === H(i); t = N(t, 1)) e.set(t.toDateString(), he(r.cal.events, t).length);
		return e;
	}), s = Z(() => Math.max(1, ...H(a).values()));
	function c(e) {
		let t = v(new Date(H(i), e, 1), r.cal.first);
		return Array.from({ length: 42 }, (e, n) => N(t, n));
	}
	let l = Z(() => Array.from({ length: 7 }, (e, t) => N(v(/* @__PURE__ */ new Date(), r.cal.first), t).toLocaleDateString(void 0, { weekday: "narrow" })));
	var d = Bt();
	p(d, 20, () => Array.from({ length: 12 }, (e, t) => t), (e) => e, (t, d) => {
		var f = zt(), h = W(f), g = R(h, !0), _ = j(h, 2), v = W(_);
		p(v, 17, () => H(l), O, (t, n) => {
			var r = It(), i = R(r, !0);
			F(() => e(i, H(n))), Y(t, r);
		});
		var y = j(v, 2);
		p(y, 17, () => c(d), (e) => e.getTime(), (t, i) => {
			let o = Z(() => H(i).getMonth() === d ? H(a).get(H(i).toDateString()) ?? 0 : 0);
			var c = G(), l = z(c), f = (t) => {
				var a = Lt();
				let c, l;
				var d = R(a, !0);
				F((t, r, i) => {
					c = m(a, 1, "d svelte-18a11kl", null, c, { today: t }), n(a, "title", `${r ?? ""}: ${H(o) ?? ""} event${H(o) === 1 ? "" : "s"}`), l = u(a, "", l, { "--k": H(o) / H(s) }), e(d, i);
				}, [
					() => T(H(i), r.cal.now),
					() => H(i).toLocaleDateString(),
					() => H(i).getDate()
				]), J("click", a, () => r.cal.go(H(i), "day")), Y(t, a);
			}, p = Z(() => H(i).getMonth() === d), h = (e) => {
				var t = Rt();
				Y(e, t);
			};
			k(l, (e) => {
				H(p) ? e(f) : e(h, -1);
			}), Y(t, c);
		}), o(_), o(f), F((t) => e(g, t), [() => new Date(H(i), d, 1).toLocaleDateString(void 0, { month: "long" })]), J("click", h, () => r.cal.go(new Date(H(i), d, 1), "month")), Y(t, f);
	}), o(d), Y(t, d), Se();
}
K(["click"]);
// plugins/stable/dav/ui/src/CalendarPicker.svelte
var Ut = q("<option> </option>"), Wt = q("<optgroup></optgroup>"), Gt = q("<span><span class=\"dot svelte-zssqw9\" aria-hidden=\"true\"></span> <select aria-label=\"Calendar\" class=\"svelte-zssqw9\"><!><!></select></span>"), Kt = {
	hash: "svelte-zssqw9",
	code: ".pick.svelte-zssqw9 {display:inline-flex;align-items:center;gap:8px;min-width:0;flex:1;}.pick.compact.svelte-zssqw9 {flex:0 1 auto;}.dot.svelte-zssqw9 {width:12px;height:12px;border-radius:4px;background:var(--c);flex:none;}select.svelte-zssqw9 {font:inherit;color:var(--text);background-color:var(--bg);border:1px solid var(--border-strong);border-radius:var(--radius-sm);padding:5px 28px 5px 8px;min-width:0;flex:1;color-scheme:light dark;appearance:none;-webkit-appearance:none;background-image:linear-gradient(45deg, transparent 50%, var(--text-muted) 50%), linear-gradient(135deg, var(--text-muted) 50%, transparent 50%);background-position:calc(100% - 15px) 50%, calc(100% - 10px) 50%;background-size:5px 5px;background-repeat:no-repeat;}.compact.svelte-zssqw9 select:where(.svelte-zssqw9) {flex:0 1 auto;max-width:16em;}select.svelte-zssqw9:disabled {opacity:0.6;}select.svelte-zssqw9:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}"
};
function qt(t, r) {
	E(r, !0), me(t, Kt);
	let i = b(r, "value", 15), a = b(r, "disabled", 3, !1), s = b(r, "compact", 3, !1), c = Z(() => r.cal.byAccount(!0)), l = Z(() => H(c).length > 1), f = (e) => r.cal.sources.find((t) => t.id === e)?.name ?? e;
	var h = Gt();
	let g;
	var _ = W(h);
	let v;
	var y = j(_, 2), x = W(y), S = (t) => {
		var n = Ut(), r = R(n, !0), a = {};
		F((t) => {
			e(r, t), a !== (a = i()) && (n.value = (n.__value = a) ?? "");
		}, [() => f(i())]), Y(t, n);
	}, C = Z(() => i() && !H(c).some((e) => e.items.some((e) => e.id === i())));
	k(x, (e) => {
		H(C) && e(S);
	});
	var w = j(x);
	p(w, 17, () => H(c), (e) => e.account.name, (t, r) => {
		var i = G(), a = z(i), s = (t) => {
			var i = Wt();
			p(i, 21, () => H(r).items, (e) => e.id, (t, n) => {
				var r = Ut(), i = R(r, !0), a = {};
				F(() => {
					e(i, H(n).name), a !== (a = H(n).id) && (r.value = (r.__value = a) ?? "");
				}), Y(t, r);
			}), o(i), F(() => n(i, "label", H(r).account.name)), Y(t, i);
		}, c = (t) => {
			var n = G(), i = z(n);
			p(i, 17, () => H(r).items, (e) => e.id, (t, n) => {
				var r = Ut(), i = R(r, !0), a = {};
				F(() => {
					e(i, H(n).name), a !== (a = H(n).id) && (r.value = (r.__value = a) ?? "");
				}), Y(t, r);
			}), Y(t, n);
		};
		k(a, (e) => {
			H(l) ? e(s) : e(c, -1);
		}), Y(t, i);
	}), o(y), ee(y), o(h), F((e) => {
		g = m(h, 1, "pick svelte-zssqw9", null, g, { compact: s() }), v = u(_, "", v, { "--c": e }), y.disabled = a(), n(y, "title", i());
	}, [() => i() ? r.cal.colorOf(i()) : "transparent"]), d(y, i), Y(t, h), Se();
}
// plugins/stable/dav/ui/src/Popover.svelte
var Jt = q("<button class=\"tool svelte-id2g6u\" title=\"Delete the task: its line goes from the note (Del; Undo puts it back)\"><!></button>"), Yt = q("<button class=\"tsq tick svelte-id2g6u\" title=\"Done\"></button>"), Xt = q("<span class=\"tsq svelte-id2g6u\" aria-hidden=\"true\"></span>"), Zt = q("<button class=\"atlas-btn primary svelte-id2g6u\"><!>Time-block…</button>"), Qt = q("<div class=\"bar svelte-id2g6u\"><!> <button class=\"tool svelte-id2g6u\" title=\"Close (Esc)\"><!></button></div> <div class=\"head svelte-id2g6u\"><!> <div><h2 class=\"svelte-id2g6u\"> </h2> <p class=\"when svelte-id2g6u\"> </p></div></div> <p class=\"line faint svelte-id2g6u\"><!> </p> <div class=\"acts start svelte-id2g6u\"><!> <button class=\"atlas-btn svelte-id2g6u\"><!>Open the note</button></div>", 1), $t = q("<button class=\"tool svelte-id2g6u\" title=\"Edit (e)\"><!></button> <button class=\"tool svelte-id2g6u\" title=\"Delete (Del)\"><!></button>", 1), en = q("<p class=\"sub svelte-id2g6u\"><!> </p>"), tn = q("<p class=\"sub warn svelte-id2g6u\">Cancelled</p>"), nn = q("<button> </button>"), rn = q("<div class=\"answer svelte-id2g6u\" role=\"group\" aria-label=\"Going?\"><span class=\"svelte-id2g6u\">Going?</span> <!></div>"), an = q("<a class=\"atlas-btn join svelte-id2g6u\" target=\"_blank\" rel=\"noreferrer\" data-outside=\"\" title=\"Opens in your browser (Teams, Zoom… take it from there)\"><!>Join the meeting</a>"), on = q("<a target=\"_blank\" rel=\"noreferrer\" class=\"svelte-id2g6u\"> </a>"), sn = q("<p class=\"line svelte-id2g6u\"><!><!></p>"), cn = q("<li> <span class=\"faint svelte-id2g6u\">organiser</span></li>"), ln = q("<li> <span> </span></li>"), un = q("<li class=\"faint svelte-id2g6u\"> </li>"), dn = q("<div class=\"line people svelte-id2g6u\"><!> <ul class=\"svelte-id2g6u\"><!> <!> <!></ul></div>"), fn = q("<p class=\"line desc svelte-id2g6u\"><!><span class=\"svelte-id2g6u\"> </span></p>"), pn = q("<span aria-hidden=\"true\"></span>"), mn = q("<li><button><!> </button></li>"), hn = q("<div class=\"line linked svelte-id2g6u\"><!> <ul aria-label=\"Linked\" class=\"svelte-id2g6u\"></ul></div>"), gn = q("<li><button class=\"lk svelte-id2g6u\"> </button></li>"), _n = q("<div class=\"line linked svelte-id2g6u\"><!> <ul aria-label=\"Linked from\" class=\"svelte-id2g6u\"></ul></div>"), vn = q("<div class=\"acts start svelte-id2g6u\"><button class=\"atlas-btn svelte-id2g6u\" title=\"Link a note (or a mail saved as a note) to this event\"><!>Link a note…</button> <button class=\"atlas-btn svelte-id2g6u\" title=\"Search your mail and link a conversation to this event (it is saved as a note)\"><!>Link a mail…</button></div>"), yn = q("<button class=\"atlas-btn svelte-id2g6u\"><!>Open the note</button>"), bn = q("<button class=\"atlas-btn svelte-id2g6u\" title=\"A note of its own for this event: its time and place as properties, your writing below\"><!>Make a note</button>"), xn = q("<p class=\"line svelte-id2g6u\"><!><a target=\"_blank\" rel=\"noreferrer\" class=\"svelte-id2g6u\"> </a></p>"), Sn = q("<div class=\"bar svelte-id2g6u\"><!> <button class=\"tool svelte-id2g6u\" title=\"Close (Esc)\"><!></button></div> <div class=\"head svelte-id2g6u\"><span class=\"sq svelte-id2g6u\"></span> <div><h2> </h2> <p class=\"when svelte-id2g6u\"> </p> <!> <!></div></div> <!> <!> <!> <!> <!> <p class=\"line faint svelte-id2g6u\"><!> </p> <!> <!> <!> <!> <!>", 1), Cn = q("<div class=\"bar svelte-id2g6u\"><button class=\"tool svelte-id2g6u\" title=\"Close (Esc)\"><!></button></div> <input class=\"title svelte-id2g6u\" placeholder=\"Add a title\" aria-label=\"Title\"/> <p class=\"when svelte-id2g6u\"> </p> <div class=\"line faint svelte-id2g6u\"><!><!></div> <div class=\"acts svelte-id2g6u\"><button class=\"atlas-btn svelte-id2g6u\">More options</button> <button class=\"atlas-btn primary svelte-id2g6u\">Save</button></div>", 1), wn = q("<div class=\"pop svelte-id2g6u\" role=\"dialog\"><!></div>"), Tn = {
	hash: "svelte-id2g6u",
	code: ".pop.svelte-id2g6u {position:absolute;z-index:50;width:min(360px, calc(100% - 16px));box-sizing:border-box;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, 0 10px 30px rgba(0,0,0,.3));padding:8px 14px 14px;display:grid;gap:8px; animation: svelte-id2g6u-in 120ms var(--ease);}\n  @keyframes svelte-id2g6u-in { from { opacity: 0; transform: translateY(4px); } }\n  @media (prefers-reduced-motion: reduce) {.pop.svelte-id2g6u { animation: none;} }.bar.svelte-id2g6u {display:flex;justify-content:flex-end;gap:2px;margin:0 -8px -4px 0;}.tool.svelte-id2g6u {all:unset;cursor:pointer;padding:6px;border-radius:var(--radius-sm);color:var(--text-muted);display:grid;place-items:center;min-width:24px;min-height:24px;box-sizing:border-box;}.tool.svelte-id2g6u:hover {background:var(--bg-hover);color:var(--text);}.tool.svelte-id2g6u:focus-visible {outline:2px solid var(--accent);}.head.svelte-id2g6u {display:flex;gap:12px;align-items:flex-start;}.sq.svelte-id2g6u {width:14px;height:14px;border-radius:4px;background:var(--c);flex:none;margin-top:5px;}h2.svelte-id2g6u {margin:0;font-size:1.15em;font-weight:600;color:var(--heading);overflow-wrap:anywhere;}.cancel.svelte-id2g6u {text-decoration:line-through;}.when.svelte-id2g6u {margin:2px 0 0;color:var(--text-muted);font-size:0.92em;}.sub.svelte-id2g6u {margin:2px 0 0;color:var(--text-faint);font-size:0.85em;display:flex;align-items:center;gap:4px;}.warn.svelte-id2g6u {color:var(--red);}.line.svelte-id2g6u {margin:0;display:flex;gap:10px;align-items:flex-start;color:var(--text);font-size:0.9em;min-width:0;overflow-wrap:anywhere;}.line.svelte-id2g6u .icon {margin-top:2px;color:var(--text-faint);}.desc.svelte-id2g6u span:where(.svelte-id2g6u) {white-space:pre-wrap;max-height:9em;overflow:auto;}.people.svelte-id2g6u ul:where(.svelte-id2g6u) {list-style:none;margin:0;padding:0;display:grid;gap:2px;}.faint.svelte-id2g6u {color:var(--text-faint);}.ps.svelte-id2g6u {font-size:0.8em;color:var(--text-faint);}.ps-accepted.svelte-id2g6u {color:var(--green);}.ps-declined.svelte-id2g6u {color:var(--red);}.ps-tentative.svelte-id2g6u {color:var(--yellow);}a.svelte-id2g6u {color:var(--accent);}.atlas-btn.svelte-id2g6u {display:inline-flex;align-items:center;gap:6px;justify-self:start;}.title.svelte-id2g6u {all:unset;font-size:1.15em;font-weight:600;color:var(--heading);border-bottom:2px solid var(--accent);padding:4px 0;}.title.svelte-id2g6u::placeholder {color:var(--text-faint);font-weight:400;}.join.svelte-id2g6u {text-decoration:none;}.answer.svelte-id2g6u {display:flex;align-items:center;gap:6px;padding:6px 0;font-size:0.9em;}.answer.svelte-id2g6u span:where(.svelte-id2g6u) {color:var(--text-muted);margin-right:auto;}.answer.svelte-id2g6u .chosen:where(.svelte-id2g6u) {background:var(--accent-soft);border-color:var(--accent);color:var(--accent-strong, var(--accent));}.acts.svelte-id2g6u {display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;}.acts.start.svelte-id2g6u {justify-content:flex-start;}.tsq.svelte-id2g6u {width:13px;height:13px;border:1.5px solid var(--text-muted);border-radius:4px;flex:none;margin-top:5px;box-sizing:border-box;}button.tsq.tick.svelte-id2g6u {all:unset;cursor:pointer;width:15px;height:15px;border:1.5px solid var(--c, var(--text-muted));border-radius:4px;flex:none;margin-top:5px;box-sizing:border-box;}button.tsq.tick.svelte-id2g6u:hover {background:color-mix(in srgb, var(--accent) 25%, transparent);}.tsq.small.svelte-id2g6u {width:10px;height:10px;margin:0;border-radius:3px;}.tsq.checked.svelte-id2g6u {background:var(--text-faint);border-color:var(--text-faint);}.linked.svelte-id2g6u ul:where(.svelte-id2g6u) {list-style:none;margin:0;padding:0;display:grid;gap:2px;min-width:0;}.lk.svelte-id2g6u {all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:6px;color:var(--accent);overflow-wrap:anywhere;border-radius:var(--radius-sm);}.lk.svelte-id2g6u:hover {text-decoration:underline;}.lk.svelte-id2g6u:focus-visible {outline:2px solid var(--accent);}.lk.done.svelte-id2g6u {color:var(--text-muted);text-decoration:line-through;}"
};
function En(t, r) {
	E(r, !0), me(t, Tn);
	let i = b(r, "e", 3, null), a = b(r, "draft", 3, null), d = M(void 0), f = M(""), h = M(X(r.cal.newCalendar() ?? "")), g = M(void 0), v = M(X({
		left: 0,
		top: 0
	}));
	function x() {
		let e = H(d)?.offsetWidth ?? 340, t = H(d)?.offsetHeight ?? 200, n = r.at.right - r.box.left + 8;
		n + e > r.box.width - 8 && (n = r.at.left - r.box.left - e - 8), n < 8 && (n = Math.max(8, Math.min(r.box.width - e - 8, r.at.left - r.box.left)));
		let i = r.at.top - r.box.top;
		i + t > r.box.height - 8 && (i = Math.max(8, r.box.height - t - 8)), Q(v, {
			left: n,
			top: Math.max(8, i)
		}, !0);
	}
	_(() => {
		x(), H(g)?.focus();
	});
	async function w() {
		if (!a() || !H(h)) return;
		let e = (e) => String(e).padStart(2, "0"), t = (t) => `${t.getFullYear()}-${e(t.getMonth() + 1)}-${e(t.getDate())}T${e(t.getHours())}:${e(t.getMinutes())}`, n = (e) => t(e).slice(0, 10), i = {
			summary: H(f).trim() || "(no title)",
			start: a().all_day ? n(a().start) : t(a().start),
			end: a().all_day ? n(a().end) : t(a().end),
			all_day: a().all_day,
			calendar: H(h) || void 0
		};
		r.onclose(), await r.cal.create(i);
	}
	let T = M(null), ee = M(!1);
	_(() => {
		!i() || i().task || i().uid.startsWith("pending-") || i().calendar === "notes" || L(r.cal.atlas, "event", {
			uid: i().uid,
			rid: i().rid,
			start: i().start
		}).then((e) => {
			Q(T, e, !0), setTimeout(x, 0);
		}, () => {});
	});
	let D = Z(() => H(T)?.note?.path ?? (i() ? C(i()) : null)), te = Z(() => (H(T)?.backlinks?.links ?? []).filter((e) => e.source !== H(D) && !(H(T)?.note?.links ?? []).some((t) => t.path === e.source)));
	async function O(e, t) {
		let n = await r.cal.atlas.noteProps(e).catch(() => ({})), i = (n.type === "email-thread" || n.type === "email") && typeof n.message_id == "string", a = !1;
		if (i) {
			let t = () => a = !0;
			window.addEventListener("atlas-email:heard", t, { once: !0 }), window.dispatchEvent(new CustomEvent("atlas-email:open-note", { detail: { path: e } })), window.removeEventListener("atlas-email:heard", t);
		}
		a || r.cal.atlas.open(e, t), r.onclose();
	}
	let A = (e) => void O(e.path, e.line), N = M(!1);
	async function re(e) {
		if (i() && e) {
			Q(N, !0);
			try {
				await L(r.cal.atlas, "link_event", {
					uid: i().uid,
					rid: i().rid,
					start: i().start,
					link: e
				}, 60), Q(T, await L(r.cal.atlas, "event", {
					uid: i().uid,
					rid: i().rid,
					start: i().start
				}), !0), setTimeout(x, 0);
			} catch (e) {
				r.cal.toast(`Not linked: ${e.message}`, "error");
			} finally {
				Q(N, !1);
			}
		}
	}
	async function P() {
		r.cal.atlas.pickNote ? re(await r.cal.atlas.pickNote({
			placeholder: `Link which note or mail to “${i()?.summary ?? "this event"}”?`,
			tag: "Link to the event"
		})) : r.cal.toast("Linking from here needs a newer Atlas: use “Calendar: link this note to an event…” in the note.", "error");
	}
	function I() {
		let e = !1, t = () => e = !0;
		window.addEventListener("atlas-email:heard", t, { once: !0 }), window.dispatchEvent(new CustomEvent("atlas-email:pick", { detail: {
			seed: i()?.summary ?? "",
			reply: (e) => void re(e)
		} })), window.removeEventListener("atlas-email:heard", t), e || r.cal.toast("No Email plugin to choose a mail from: turn it on in Settings → Plugins.", "error");
	}
	async function ie() {
		if (i() && !H(ee)) {
			Q(ee, !0);
			try {
				let e = await L(r.cal.atlas, "event_note", {
					uid: i().uid,
					rid: i().rid,
					start: i().start
				});
				r.cal.atlas.open(e.note), r.onclose();
			} catch (e) {
				r.cal.toast(`No note made: ${e.message}`, "error");
			} finally {
				Q(ee, !1);
			}
		}
	}
	let ae = Z(() => i() ? we(i()) : null), oe = [
		["ACCEPTED", "Yes"],
		["TENTATIVE", "Maybe"],
		["DECLINED", "No"]
	], se = M(X(i()?.answer));
	async function ce(e) {
		if (!i() || H(se) === e) return;
		let t = H(se);
		Q(se, e, !0), await r.cal.respond(i(), e) || Q(se, t, !0);
	}
	let le = Z(() => a() ? a().all_day ? `${a().start.toLocaleDateString(void 0, {
		weekday: "long",
		day: "numeric",
		month: "long"
	})} · all day` : `${a().start.toLocaleDateString(void 0, {
		weekday: "long",
		day: "numeric",
		month: "long"
	})} · ${V(a().start, r.cal.h12)} – ${V(a().end, r.cal.h12)}` : "");
	var U = wn();
	let ue;
	var G = W(U), de = (t) => {
		let a = Z(() => i().task);
		var l = Qt(), u = z(l), d = W(u), f = (e) => {
			var t = Jt(), n = W(t);
			B(n, {
				name: "trash",
				size: 15
			}), o(t), J("click", t, () => {
				r.onclose(), r.cal.deleteTask(H(a));
			}), Y(e, t);
		};
		k(d, (e) => {
			r.cal.canDeleteTask && H(a).line != null && H(a).props.from !== "note" && e(f);
		});
		var p = j(d, 2), m = W(p);
		B(m, {
			name: "x",
			size: 15
		}), o(p), o(u);
		var h = j(u, 2), g = W(h), _ = (e) => {
			var t = Yt();
			F(() => n(t, "aria-label", `Mark “${H(a).title ?? ""}” done`)), J("click", t, () => {
				r.onclose(), r.cal.tick(H(a));
			}), Y(e, t);
		}, v = (e) => {
			var t = Xt();
			Y(e, t);
		};
		k(g, (e) => {
			r.cal.canTick && H(a).line != null && H(a).props.from !== "note" ? e(_) : e(v, -1);
		});
		var y = j(g, 2), b = W(y), x = R(b, !0), S = j(b, 2), C = R(S);
		o(y), o(h);
		var w = j(h, 2), T = W(w);
		B(T, {
			name: "note",
			size: 14
		});
		var E = j(T, 1, !0);
		o(w);
		var ee = j(w, 2), D = W(ee), te = (e) => {
			var t = Zt(), n = W(t);
			B(n, {
				name: "clock",
				size: 14
			}), c(), o(t), J("click", t, () => {
				r.cal.startPlacing(H(a)), r.onclose();
			}), Y(e, t);
		};
		k(D, (e) => {
			H(a).props.from !== "note" && e(te);
		});
		var O = j(D, 2), A = W(O);
		B(A, {
			name: "note",
			size: 14
		}), c(), o(O), o(ee), F((t, n) => {
			e(x, i().summary || "(no title)"), e(C, `${H(a).props.from === "note" ? "Due" : "Task"} · ${t ?? ""}`), e(E, n);
		}, [() => s(i(), r.cal.h12).replace(" · all day", ""), () => H(a).path.replace(/\.md$/, "")]), J("click", p, function(...e) {
			r.onclose?.apply(this, e);
		}), J("click", O, () => {
			r.cal.atlas.open(H(a).path, H(a).line ?? void 0), r.onclose();
		}), Y(t, l);
	}, K = (t) => {
		var a = Sn(), l = z(a), d = W(l), f = (e) => {
			var t = $t(), n = z(t), a = W(n);
			B(a, {
				name: "pen",
				size: 15
			}), o(n);
			var s = j(n, 2), c = W(s);
			B(c, {
				name: "trash",
				size: 15
			}), o(s), J("click", n, function(...e) {
				r.onedit?.apply(this, e);
			}), J("click", s, () => {
				let e = i();
				r.onclose(), e && r.cal.remove(e);
			}), Y(e, t);
		};
		k(d, (e) => {
			i().writable && e(f);
		});
		var h = j(d, 2), g = W(h);
		B(g, {
			name: "x",
			size: 15
		}), o(h), o(l);
		var _ = j(l, 2), v = W(_);
		let b;
		var x = j(v, 2), S = W(x);
		let C;
		var w = R(S, !0), E = j(S, 2), M = R(E, !0), re = j(E, 2), L = (t) => {
			var n = en(), r = W(n);
			B(r, {
				name: "repeat",
				size: 12
			});
			var a = j(r);
			o(n), F((t) => e(a, ` ${t ?? ""}`), [() => xe(i().rrule) || "Repeats"]), Y(t, n);
		};
		k(re, (e) => {
			i().recurring && e(L);
		});
		var V = j(re, 2), le = (e) => {
			var t = tn();
			Y(e, t);
		};
		k(V, (e) => {
			i().status === "CANCELLED" && e(le);
		}), o(x), o(_);
		var U = j(_, 2), ue = (t) => {
			var r = rn(), i = j(W(r), 2);
			p(i, 17, () => oe, ([e, t]) => e, (t, r) => {
				var i = Z(() => y(H(r), 2));
				let a = () => H(i)[0], o = () => H(i)[1];
				var s = nn();
				let c;
				var l = R(s, !0);
				F(() => {
					c = m(s, 1, "atlas-btn svelte-id2g6u", null, c, { chosen: H(se) === a() }), n(s, "aria-pressed", H(se) === a()), e(l, o());
				}), J("click", s, () => void ce(a())), Y(t, s);
			}), o(r), Y(t, r);
		};
		k(U, (e) => {
			H(se) && e(ue);
		});
		var G = j(U, 2), de = (e) => {
			var t = an(), r = W(t);
			B(r, {
				name: "video",
				size: 14
			}), c(), o(t), F(() => n(t, "href", H(ae))), Y(e, t);
		};
		k(G, (e) => {
			H(ae) && e(de);
		});
		var K = j(G, 2), fe = (t) => {
			var r = sn(), a = W(r);
			B(a, {
				name: "pin",
				size: 14
			});
			var s = j(a), c = (t) => {
				var r = on(), a = R(r, !0);
				F(() => {
					n(r, "href", i().location), e(a, i().location);
				}), Y(t, r);
			}, l = Z(() => /^https?:\/\//.test(i().location)), u = (t) => {
				var n = ne();
				F(() => e(n, i().location)), Y(t, n);
			};
			k(s, (e) => {
				H(l) ? e(c) : e(u, -1);
			}), o(r), Y(t, r);
		};
		k(K, (e) => {
			i().location && e(fe);
		});
		var pe = j(K, 2), me = (t) => {
			var n = dn(), r = W(n);
			B(r, {
				name: "people",
				size: 14
			});
			var a = j(r, 2), s = W(a), l = (t) => {
				var n = cn(), r = W(n);
				c(), o(n), F(() => e(r, `${i().organizer.name ?? i().organizer.email ?? ""} `)), Y(t, n);
			};
			k(s, (e) => {
				i().organizer && e(l);
			});
			var u = j(s, 2);
			p(u, 17, () => (i().attendees ?? []).slice(0, 8), (e) => e.email, (t, n) => {
				var r = ln(), i = W(r), a = j(i), s = R(a, !0);
				o(r), F((t, r) => {
					e(i, `${H(n).name ?? H(n).email ?? ""} `), m(a, 1, `ps ps-${t ?? ""}`, "svelte-id2g6u"), e(s, r);
				}, [() => (H(n).partstat ?? "needs-action").toLowerCase(), () => (H(n).partstat ?? "NEEDS-ACTION").toLowerCase().replace("needs-action", "no answer")]), Y(t, r);
			});
			var d = j(u, 2), f = (t) => {
				var n = un(), r = R(n);
				F(() => e(r, `and ${(i().attendees?.length ?? 0) - 8} more`)), Y(t, n);
			};
			k(d, (e) => {
				(i().attendees?.length ?? 0) > 8 && e(f);
			}), o(a), o(n), Y(t, n);
		};
		k(pe, (e) => {
			(i().organizer || i().attendees?.length) && e(me);
		});
		var he = j(pe, 2), q = (t) => {
			var n = fn(), r = W(n);
			B(r, {
				name: "text",
				size: 14
			});
			var a = j(r), s = R(a, !0);
			o(n), F(() => e(s, i().description)), Y(t, n);
		};
		k(he, (e) => {
			i().description && e(q);
		});
		var ge = j(he, 2), _e = W(ge);
		B(_e, {
			name: "calendar",
			size: 14
		});
		var ve = j(_e);
		o(ge);
		var ye = j(ge, 2), be = (t) => {
			var r = hn(), i = W(r);
			B(i, {
				name: "link",
				size: 14
			});
			var a = j(i, 2);
			p(a, 23, () => H(T).note.links, (e, t) => e.link + ":" + t, (t, r) => {
				var i = mn(), a = W(i);
				let s;
				var c = W(a), l = (e) => {
					var t = pn();
					let n;
					F(() => n = m(t, 1, "tsq small svelte-id2g6u", null, n, { checked: H(r).task === "x" })), Y(e, t);
				};
				k(c, (e) => {
					H(r).task !== void 0 && e(l);
				});
				var u = j(c, 1, !0);
				o(a), o(i), F(() => {
					s = m(a, 1, "lk svelte-id2g6u", null, s, { done: H(r).task === "x" }), n(a, "title", H(r).path), e(u, H(r).title);
				}), J("click", a, () => A(H(r))), Y(t, i);
			}), o(a), o(r), Y(t, r);
		};
		k(ye, (e) => {
			H(T)?.note?.links.length && e(be);
		});
		var X = j(ye, 2), Se = (t) => {
			var r = _n(), i = W(r);
			B(i, {
				name: "backlink",
				size: 14
			});
			var a = j(i, 2);
			p(a, 23, () => H(te).slice(0, 6), (e, t) => e.source + ":" + e.line + ":" + t, (t, r) => {
				var i = gn(), a = W(i), s = R(a, !0);
				o(i), F((t) => {
					n(a, "title", H(r).context), e(s, t);
				}, [() => H(r).source.split("/").pop()?.replace(/\.md$/, "")]), J("click", a, () => void O(H(r).source, H(r).line)), Y(t, i);
			}), o(a), o(r), Y(t, r);
		};
		k(X, (e) => {
			H(te).length && e(Se);
		});
		var Ce = j(X, 2), we = (e) => {
			var t = vn(), n = W(t), r = W(n);
			B(r, {
				name: "link",
				size: 14
			}), c(), o(n);
			var i = j(n, 2), a = W(i);
			B(a, {
				name: "mail",
				size: 14
			}), c(), o(i), o(t), F(() => {
				n.disabled = H(N), i.disabled = H(N);
			}), J("click", n, P), J("click", i, I), Y(e, t);
		}, Q = Z(() => i().calendar !== "notes" && !i().uid.startsWith("pending-") && !i().task);
		k(Ce, (e) => {
			H(Q) && e(we);
		});
		var $ = j(Ce, 2), Te = (e) => {
			var t = yn(), n = W(t);
			B(n, {
				name: "note",
				size: 14
			}), c(), o(t), J("click", t, () => {
				r.cal.atlas.open(H(D)), r.onclose();
			}), Y(e, t);
		}, Ee = (e) => {
			var t = bn(), n = W(t);
			B(n, {
				name: "note",
				size: 14
			}), c(), o(t), F(() => t.disabled = H(ee)), J("click", t, ie), Y(e, t);
		}, De = Z(() => i().calendar !== "notes" && !i().uid.startsWith("pending-"));
		k($, (e) => {
			H(D) ? e(Te) : H(De) && e(Ee, 1);
		});
		var Oe = j($, 2), ke = (t) => {
			var r = xn(), a = W(r);
			B(a, {
				name: "link",
				size: 14
			});
			var s = j(a), c = R(s, !0);
			o(r), F(() => {
				n(s, "href", i().url), e(c, i().url);
			}), Y(t, r);
		};
		k(Oe, (e) => {
			i().url && e(ke);
		}), F((t, n) => {
			b = u(v, "", b, { "--c": t }), C = m(S, 1, "svelte-id2g6u", null, C, { cancel: i().status === "CANCELLED" }), e(w, i().summary || "(no title)"), e(M, n), e(ve, `${i().calendar_name ?? ""}${i().writable ? "" : " · read-only"}`);
		}, [() => i().color ?? r.cal.colorOf(i().calendar), () => s(i(), r.cal.h12)]), J("click", h, function(...e) {
			r.onclose?.apply(this, e);
		}), Y(t, a);
	}, fe = (t) => {
		var n = Cn(), i = z(n), a = W(i), s = W(a);
		B(s, {
			name: "x",
			size: 15
		}), o(a), o(i);
		var c = j(i, 2);
		$(c), l(c, (e) => Q(g, e), () => H(g));
		var u = j(c, 2), d = R(u, !0), p = j(u, 2), m = W(p);
		B(m, {
			name: "calendar",
			size: 14
		});
		var _ = j(m), v = (e) => {
			qt(e, {
				get cal() {
					return r.cal;
				},
				get value() {
					return H(h);
				},
				set value(e) {
					Q(h, e, !0);
				}
			});
		}, y = (e) => {
			var t = ne("No calendar to write to");
			Y(e, t);
		};
		k(_, (e) => {
			H(h) ? e(v) : e(y, -1);
		}), o(p);
		var b = j(p, 2), x = W(b), C = j(x, 2);
		o(b), F(() => {
			e(d, H(le)), C.disabled = !H(h);
		}), J("click", a, function(...e) {
			r.onclose?.apply(this, e);
		}), J("keydown", c, (e) => {
			e.key === "Enter" ? (e.preventDefault(), w()) : e.key === "Escape" && (e.stopPropagation(), r.onclose());
		}), S(c, () => H(f), (e) => Q(f, e)), J("click", x, () => r.onmore(H(f), H(h))), J("click", C, w), Y(t, n);
	};
	k(G, (e) => {
		i()?.task ? e(de) : i() ? e(K, 1) : a() && e(fe, 2);
	}), o(U), l(U, (e) => Q(d, e), () => H(d)), F(() => {
		n(U, "aria-label", i() ? i().summary : "New event"), ue = u(U, "", ue, {
			left: `${H(v).left ?? ""}px`,
			top: `${H(v).top ?? ""}px`
		});
	}), Y(t, U), Se();
}
K(["click", "keydown"]);
// plugins/stable/dav/ui/src/Editor.svelte
var Dn = q("<div class=\"scrim svelte-aeatm8\" role=\"presentation\"></div>"), On = q("<header class=\"svelte-aeatm8\"><h2 class=\"svelte-aeatm8\"> </h2> <button class=\"tool svelte-aeatm8\" aria-label=\"Close\"><!></button></header>"), kn = q("<input class=\"hm svelte-aeatm8\" inputmode=\"numeric\" placeholder=\"HH:MM\" aria-label=\"Starts at\"/>"), An = q("<input class=\"hm svelte-aeatm8\" inputmode=\"numeric\" placeholder=\"HH:MM\" aria-label=\"Ends at\"/>"), jn = q("<option> </option>"), Mn = q("<div class=\"row svelte-aeatm8\"><!><span class=\"guests svelte-aeatm8\"> <span class=\"faint svelte-aeatm8\"> </span></span></div>"), Nn = q("<div class=\"row svelte-aeatm8\"><!><input placeholder=\"Add guests (addresses, comma-separated): it becomes a meeting\" aria-label=\"Guests\" class=\"svelte-aeatm8\"/></div>"), Pn = q("<div class=\"atlas-notice error\"> </div>"), Fn = q("<!> <div tabindex=\"-1\"><!> <input class=\"title svelte-aeatm8\" placeholder=\"Add a title\" aria-label=\"Title\"/> <div class=\"row when svelte-aeatm8\"><!> <div class=\"times svelte-aeatm8\"><input type=\"date\" aria-label=\"Starts on\" class=\"svelte-aeatm8\"/> <!> <span class=\"to svelte-aeatm8\">to</span> <!> <input type=\"date\" aria-label=\"Ends on\" class=\"svelte-aeatm8\"/> <label class=\"check svelte-aeatm8\"><input type=\"checkbox\" class=\"svelte-aeatm8\"/> All day</label></div></div> <div class=\"row svelte-aeatm8\"><!> <select aria-label=\"Repeat\" class=\"svelte-aeatm8\"></select></div> <div class=\"row svelte-aeatm8\"><!><input placeholder=\"Add a place\" aria-label=\"Place\" class=\"svelte-aeatm8\"/></div> <div class=\"row svelte-aeatm8\"><!> <!></div> <!> <div class=\"row top svelte-aeatm8\"><!><textarea rows=\"5\" placeholder=\"Add a description\" aria-label=\"Description\" class=\"svelte-aeatm8\"></textarea></div> <p class=\"zone svelte-aeatm8\"> </p> <!> <footer class=\"svelte-aeatm8\"><span class=\"hint svelte-aeatm8\">Ctrl+Enter saves</span> <button class=\"atlas-btn\">Cancel</button> <button class=\"atlas-btn primary\">Save</button></footer></div>", 1), In = {
	hash: "svelte-aeatm8",
	code: ".scrim.svelte-aeatm8 {position:absolute;inset:0;background:color-mix(in srgb, var(--bg) 55%, transparent);z-index:70;}.ed.svelte-aeatm8 {position:absolute;z-index:71;left:50%;top:50%;transform:translate(-50%, -50%);width:min(620px, calc(100% - 24px));max-height:calc(100% - 24px);overflow:auto;box-sizing:border-box;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, 0 10px 30px rgba(0,0,0,.3));padding:12px 18px 16px;display:grid;gap:12px;}.ed.bare.svelte-aeatm8 {position:static;transform:none;width:auto;height:100%;max-height:none;border:0;border-radius:0;box-shadow:none;background:var(--bg);padding:16px;align-content:start;}header.svelte-aeatm8 {display:flex;align-items:center;}h2.svelte-aeatm8 {flex:1;margin:0;font-size:0.85em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);}.tool.svelte-aeatm8 {all:unset;cursor:pointer;padding:6px;border-radius:var(--radius-sm);color:var(--text-muted);display:grid;place-items:center;}.tool.svelte-aeatm8:hover {background:var(--bg-hover);}.title.svelte-aeatm8 {all:unset;font-size:1.35em;font-weight:600;color:var(--heading);border-bottom:2px solid var(--border-strong);padding:4px 0;}.title.svelte-aeatm8:focus {border-bottom-color:var(--accent);}.title.svelte-aeatm8:focus-visible {outline:none;}.ed.svelte-aeatm8 select:where(.svelte-aeatm8) {appearance:none;-webkit-appearance:none;padding-right:28px;background-image:linear-gradient(45deg, transparent 50%, var(--text-muted) 50%), linear-gradient(135deg, var(--text-muted) 50%, transparent 50%);background-position:calc(100% - 15px) 50%, calc(100% - 10px) 50%;background-size:5px 5px;background-repeat:no-repeat;}.ed.svelte-aeatm8 select:where(.svelte-aeatm8):disabled {opacity:0.6;}.row.svelte-aeatm8 {display:flex;gap:12px;align-items:center;color:var(--text-faint);min-width:0;}.row.top.svelte-aeatm8 {align-items:flex-start;}.times.svelte-aeatm8 {display:flex;flex-wrap:wrap;gap:6px;align-items:center;}.to.svelte-aeatm8 {color:var(--text-muted);}input.svelte-aeatm8:not(.title):not([type=checkbox]), select.svelte-aeatm8, textarea.svelte-aeatm8 {font:inherit;color:var(--text);background-color:var(--bg);border:1px solid var(--border-strong);border-radius:var(--radius-sm);padding:5px 8px;min-width:0;color-scheme:light dark;}.row.svelte-aeatm8 > input:where(.svelte-aeatm8), .row.svelte-aeatm8 > select:where(.svelte-aeatm8), textarea.svelte-aeatm8 {flex:1;}textarea.svelte-aeatm8 {resize:vertical;}input.svelte-aeatm8:focus-visible, select.svelte-aeatm8:focus-visible, textarea.svelte-aeatm8:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}.hm.svelte-aeatm8 {width:5.5em;font-variant-numeric:tabular-nums;text-align:center;}.check.svelte-aeatm8 {display:flex;gap:6px;align-items:center;color:var(--text);margin-left:6px;}.guests.svelte-aeatm8 {color:var(--text);}.faint.svelte-aeatm8 {color:var(--text-faint);}.zone.svelte-aeatm8 {margin:0;color:var(--text-faint);font-size:0.82em;}footer.svelte-aeatm8 {display:flex;gap:8px;align-items:center;justify-content:flex-end;}.hint.svelte-aeatm8 {flex:1;color:var(--text-faint);font-size:0.82em;}"
};
function Ln(t, a) {
	E(a, !0), me(t, In);
	let s = b(a, "e", 3, null), u = b(a, "title", 3, ""), f = b(a, "guests", 19, () => []), g = b(a, "description", 3, ""), v = b(a, "calendar", 3, ""), y = b(a, "frame", 3, "sheet"), x = X({
		summary: s()?.summary ?? u(),
		all_day: a.allDay,
		sday: a.start.slice(0, 10),
		stime: a.start.slice(11, 16) || "09:00",
		eday: a.end.slice(0, 10),
		etime: a.end.slice(11, 16) || "10:00",
		location: s()?.location ?? "",
		description: s()?.description ?? g(),
		rrule: s()?.rrule ?? "",
		calendar: s()?.calendar ?? (v() || a.cal.newCalendar()) ?? ""
	}), C = (s()?.attendees ?? []).map((e) => e.email).join(", "), w = M(X(s() ? C : f().join(", "))), T = Z(() => new Set(a.cal.accounts.map((e) => (e.user ?? "").toLowerCase()).filter((e) => e.includes("@")))), D = Z(() => !!s()?.organizer?.email && !H(T).has(s().organizer.email.toLowerCase())), te = () => H(w).split(/[,;\s]+/).map((e) => e.trim()).filter((e) => e.includes("@")), O = M(void 0), A = M("");
	_(() => H(O)?.focus());
	let ne = Z(() => {
		let e = r(/* @__PURE__ */ new Date(`${x.sday}T12:00`));
		return x.rrule && !e.some((e) => e.value === x.rrule) && e.push({
			value: x.rrule,
			label: xe(x.rrule) || x.rrule
		}), e;
	}), re = Z(() => a.cal.writable());
	function P() {
		return {
			start: x.all_day ? x.sday : `${x.sday}T${x.stime}`,
			end: x.all_day ? (() => {
				let e = N(/* @__PURE__ */ new Date(`${x.eday}T12:00`), 1);
				return `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
			})() : `${x.eday}T${x.etime}`
		};
	}
	async function I() {
		let { start: e, end: t } = P();
		if (t <= e && !(x.all_day && t > e)) {
			Q(A, "The end is before the start.");
			return;
		}
		let n = H(w).split(/[,;\s]+/).map((e) => e.trim()).filter((e) => e && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e));
		if (n.length) {
			Q(A, `Not an address: ${n.join(", ")}`);
			return;
		}
		let r = !H(D) && H(w) !== C ? te() : void 0, i = {
			summary: x.summary,
			start: e,
			end: t,
			all_day: x.all_day,
			location: x.location,
			description: x.description,
			rrule: x.rrule,
			attendees: r
		};
		if (!s()) {
			a.onclose(), await a.cal.create({
				...i,
				calendar: x.calendar || void 0
			});
			return;
		}
		let o = await a.cal.askScope(s(), "Change");
		o && (a.onclose(), await a.cal.change(s(), {
			...i,
			move_to: x.calendar && x.calendar !== s().calendar ? x.calendar : void 0,
			from_start: s().start
		}, o, "Saved"));
	}
	function L(e) {
		e.key === "Escape" ? (e.stopPropagation(), a.onclose()) : e.key === "Enter" && (e.ctrlKey || e.metaKey) && (e.preventDefault(), I());
	}
	function ie(e, t) {
		let n = e.trim().toLowerCase().match(/^(\d{1,2})(?:[:h.]?(\d{2}))?\s*(am|pm|h)?$/);
		if (!n) return t;
		let r = Number(n[1]), i = Number(n[2] ?? 0);
		return n[3] === "pm" && r < 12 && (r += 12), n[3] === "am" && r === 12 && (r = 0), r > 23 || i > 59 ? t : `${String(r).padStart(2, "0")}:${String(i).padStart(2, "0")}`;
	}
	function ae() {
		if (`${x.eday}T${x.etime}` <= `${x.sday}T${x.stime}` && (x.eday = x.sday, !x.all_day)) {
			let [e, t] = x.stime.split(":").map(Number);
			x.etime = `${String(Math.min(23, e + 1)).padStart(2, "0")}:${String(t).padStart(2, "0")}`;
		}
	}
	var oe = Fn(), se = z(oe), ce = (e) => {
		var t = Dn();
		J("click", t, function(...e) {
			a.onclose?.apply(this, e);
		}), Y(e, t);
	};
	k(se, (e) => {
		y() === "sheet" && e(ce);
	});
	var V = j(se, 2);
	let le;
	var U = W(V), ue = (t) => {
		var n = On(), r = W(n), i = R(r, !0), c = j(r, 2), l = W(c);
		B(l, { name: "x" }), o(c), o(n), F(() => e(i, s() ? "Edit event" : "New event")), J("click", c, function(...e) {
			a.onclose?.apply(this, e);
		}), Y(t, n);
	};
	k(U, (e) => {
		y() === "sheet" && e(ue);
	});
	var G = j(U, 2);
	$(G), l(G, (e) => Q(O, e), () => H(O));
	var de = j(G, 2), K = W(de);
	B(K, { name: "clock" });
	var fe = j(K, 2), pe = W(fe);
	$(pe);
	var he = j(pe, 2), q = (e) => {
		var t = kn();
		$(t), J("change", t, () => {
			x.stime = ie(x.stime, "09:00"), ae();
		}), S(t, () => x.stime, (e) => x.stime = e), Y(e, t);
	};
	k(he, (e) => {
		x.all_day || e(q);
	});
	var ge = j(he, 4), _e = (e) => {
		var t = An();
		$(t), J("change", t, () => x.etime = ie(x.etime, "10:00")), S(t, () => x.etime, (e) => x.etime = e), Y(e, t);
	};
	k(ge, (e) => {
		x.all_day || e(_e);
	});
	var ve = j(ge, 2);
	$(ve);
	var ye = j(ve, 2), be = W(ye);
	$(be), c(), o(ye), o(fe), o(de);
	var Ce = j(de, 2), we = W(Ce);
	B(we, { name: "repeat" });
	var Te = j(we, 2);
	p(Te, 21, () => H(ne), (e) => e.value, (t, n) => {
		var r = jn(), i = R(r, !0), a = {};
		F(() => {
			e(i, H(n).label), a !== (a = H(n).value) && (r.value = (r.__value = a) ?? "");
		}), Y(t, r);
	}), o(Te), ee(Te), o(Ce);
	var Ee = j(Ce, 2), De = W(Ee);
	B(De, { name: "pin" });
	var Oe = j(De);
	$(Oe), o(Ee);
	var ke = j(Ee, 2), Ae = W(ke);
	B(Ae, { name: "calendar" });
	var je = j(Ae, 2);
	{
		let e = Z(() => !!s() && s().recurring);
		qt(je, {
			get cal() {
				return a.cal;
			},
			get disabled() {
				return H(e);
			},
			get value() {
				return x.calendar;
			},
			set value(e) {
				x.calendar = e;
			}
		});
	}
	o(ke);
	var Me = j(ke, 2), Ne = (t) => {
		var n = Mn(), r = W(n);
		B(r, { name: "people" });
		var i = j(r), a = W(i), c = j(a), l = R(c);
		o(i), o(n), F((t) => {
			e(a, `${t ?? ""} `), e(l, `· organised by ${s()?.organizer?.name ?? s()?.organizer?.email ?? ""}`);
		}, [() => (s()?.attendees ?? []).map((e) => e.name ?? e.email).join(", ")]), Y(t, n);
	}, Pe = (e) => {
		var t = Nn(), n = W(t);
		B(n, { name: "people" });
		var r = j(n);
		$(r), o(t), S(r, () => H(w), (e) => Q(w, e)), Y(e, t);
	};
	k(Me, (e) => {
		H(D) ? e(Ne) : e(Pe, -1);
	});
	var Fe = j(Me, 2), Ie = W(Fe);
	B(Ie, { name: "text" });
	var Le = j(Ie);
	i(Le), o(Fe);
	var Re = j(Fe, 2), ze = R(Re), Be = j(Re, 2), Ve = (t) => {
		var n = Pn(), r = R(n, !0);
		F(() => e(r, H(A))), Y(t, n);
	};
	k(Be, (e) => {
		H(A) && e(Ve);
	});
	var He = j(Be, 2), Ue = j(W(He), 2), We = j(Ue, 2);
	o(He), o(V), F((t) => {
		le = m(V, 1, "ed svelte-aeatm8", null, le, { bare: y() === "dialog" }), n(V, "role", y() === "sheet" ? "dialog" : "form"), n(V, "aria-label", s() ? "Edit event" : "New event"), n(V, "aria-modal", y() === "sheet" ? "true" : void 0), e(ze, `Times in your zone: ${Intl.DateTimeFormat().resolvedOptions().timeZone ?? ""}${t ?? ""}`), We.disabled = !H(re).length;
	}, [() => s()?.tzid && s().tzid !== Intl.DateTimeFormat().resolvedOptions().timeZone ? ` · written in ${s().tzid}` : ""]), J("keydown", V, L), S(G, () => x.summary, (e) => x.summary = e), J("change", pe, ae), S(pe, () => x.sday, (e) => x.sday = e), S(ve, () => x.eday, (e) => x.eday = e), h(be, () => x.all_day, (e) => x.all_day = e), d(Te, () => x.rrule, (e) => x.rrule = e), S(Oe, () => x.location, (e) => x.location = e), S(Le, () => x.description, (e) => x.description = e), J("click", Ue, function(...e) {
		a.onclose?.apply(this, e);
	}), J("click", We, I), Y(t, oe), Se();
}
K([
	"click",
	"keydown",
	"change"
]);
// plugins/stable/dav/ui/src/Toasts.svelte
var Rn = q("<button class=\"svelte-osdry5\"> </button>"), zn = q("<button class=\"svelte-osdry5\">Undo</button>"), Bn = q("<div><span class=\"text svelte-osdry5\"> </span> <!> <!> <button class=\"x svelte-osdry5\" aria-label=\"Close\">×</button></div>"), Vn = q("<div class=\"toasts svelte-osdry5\" aria-live=\"polite\"></div>"), Hn = {
	hash: "svelte-osdry5",
	code: ".toasts.svelte-osdry5 {position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:60;display:grid;gap:8px;justify-items:center;pointer-events:none;width:min(560px, calc(100% - 32px));}.toast.svelte-osdry5 {pointer-events:auto;display:flex;align-items:center;gap:12px;padding:9px 10px 9px 14px;border-radius:var(--radius);background:var(--heading);color:var(--bg);box-shadow:var(--shadow-md, var(--shadow-sm));max-width:100%; animation: svelte-osdry5-in 120ms var(--ease);}.toast.error.svelte-osdry5 {background:var(--red);color:#fff;}.text.svelte-osdry5 {min-width:0;overflow-wrap:anywhere;}button.svelte-osdry5 {all:unset;cursor:pointer;font-weight:700;color:var(--accent);padding:2px 6px;border-radius:var(--radius-sm);}.error.svelte-osdry5 button:where(.svelte-osdry5) {color:#fff;text-decoration:underline;}button.svelte-osdry5:hover {background:color-mix(in srgb, currentColor 14%, transparent);}button.svelte-osdry5:focus-visible {outline:2px solid currentColor;}.x.svelte-osdry5 {color:inherit;opacity:0.7;font-weight:400;}\n  @keyframes svelte-osdry5-in { from { opacity: 0; transform: translateY(6px); } }\n  @media (prefers-reduced-motion: reduce) {.toast.svelte-osdry5 { animation: none;} }"
};
function Un(t, r) {
	E(r, !0), me(t, Hn);
	var i = Vn();
	p(i, 21, () => r.cal.toasts, (e) => e.id, (t, i) => {
		var a = Bn();
		let s;
		var c = W(a), l = R(c, !0), u = j(c, 2), d = (t) => {
			var n = Rn(), a = R(n, !0);
			F(() => e(a, H(i).action.label)), J("click", n, async () => {
				r.cal.dismiss(H(i).id), await H(i).action?.run();
			}), Y(t, n);
		};
		k(u, (e) => {
			H(i).action && e(d);
		});
		var f = j(u, 2), p = (e) => {
			var t = zn();
			J("click", t, async () => {
				r.cal.dismiss(H(i).id), await H(i).undo?.();
			}), Y(e, t);
		};
		k(f, (e) => {
			H(i).undo && e(p);
		});
		var h = j(f, 2);
		o(a), F(() => {
			s = m(a, 1, "toast svelte-osdry5", null, s, { error: H(i).kind === "error" }), n(a, "role", H(i).kind === "error" ? "alert" : "status"), e(l, H(i).text);
		}), J("click", h, () => r.cal.dismiss(H(i).id)), Y(t, a);
	}), o(i), Y(t, i), Se();
}
K(["click"]);
// plugins/stable/dav/ui/src/keys.ts
var Wn = (e) => (t) => t.setView(e), Gn = [
	{
		id: "day",
		title: "Day",
		group: "Views",
		keys: "d, 1",
		run: Wn("day")
	},
	{
		id: "week",
		title: "Week",
		group: "Views",
		keys: "w, 2",
		run: Wn("week")
	},
	{
		id: "workweek",
		title: "Work week",
		group: "Views",
		keys: "x, 3",
		run: Wn("workweek")
	},
	{
		id: "month",
		title: "Month",
		group: "Views",
		keys: "m, 4",
		run: Wn("month")
	},
	{
		id: "agenda",
		title: "Agenda (schedule)",
		group: "Views",
		keys: "a, 5",
		run: Wn("agenda")
	},
	{
		id: "year",
		title: "Year",
		group: "Views",
		keys: "y, 6",
		run: Wn("year")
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
function Kn(e) {
	let t = e.key.toLowerCase(), n = e.key.length === 1 && !/[a-z0-9]/i.test(e.key);
	return [...[
		e.ctrlKey || e.metaKey ? "ctrl" : "",
		e.altKey ? "alt" : "",
		e.shiftKey && !n ? "shift" : ""
	].filter(Boolean), t].join("+");
}
var qn = new Map(Gn.flatMap((e) => (e.keys ?? "").split(",").map((e) => e.trim()).filter(Boolean).map((t) => [t, e])));
function Jn(e) {
	return e ? e.split(",").map((e) => e.trim()).filter(Boolean).slice(0, 2).map((e) => e.replace("ctrl+", "Ctrl+").replace("shift+", "⇧").replace("arrowright", "→").replace("arrowleft", "←").replace("escape", "Esc").replace("enter", "Enter").replace("delete", "Del").replace("backspace", "⌫").replace(/^(⇧)?([a-z])$/, (e, t, n) => t ? `⇧${n.toUpperCase()}` : n)) : [];
}
// plugins/stable/dav/ui/src/Shortcuts.svelte
var Yn = q("<kbd class=\"svelte-17nm084\"> </kbd>"), Xn = q("<div class=\"row svelte-17nm084\"><span> </span><span class=\"keys svelte-17nm084\"></span></div>"), Zn = q("<section><h3 class=\"svelte-17nm084\"> </h3> <!></section>"), Qn = q("<div class=\"scrim svelte-17nm084\" role=\"presentation\"></div> <div class=\"sheet svelte-17nm084\" role=\"dialog\" aria-label=\"Keyboard shortcuts\" aria-modal=\"true\"><header class=\"svelte-17nm084\"><h2 class=\"svelte-17nm084\">Keyboard shortcuts</h2><button class=\"x svelte-17nm084\" aria-label=\"Close\">×</button></header> <div class=\"cols svelte-17nm084\"></div> <p class=\"hint svelte-17nm084\">Drag on the grid to make an event, drag one to move it, its lower edge to resize (15-minute steps). Esc cancels a drag.</p></div>", 1), $n = {
	hash: "svelte-17nm084",
	code: ".scrim.svelte-17nm084 {position:absolute;inset:0;background:color-mix(in srgb, var(--bg) 50%, transparent);z-index:70;}.sheet.svelte-17nm084 {position:absolute;z-index:71;left:50%;top:50%;transform:translate(-50%, -50%);width:min(760px, calc(100% - 32px));max-height:calc(100% - 40px);overflow:auto;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, 0 8px 30px rgba(0,0,0,.3));padding:14px 18px;}header.svelte-17nm084 {display:flex;align-items:center;}h2.svelte-17nm084 {margin:0;flex:1;font-size:1.1em;color:var(--heading);}h3.svelte-17nm084 {margin:10px 0 4px;font-size:0.75em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);}.cols.svelte-17nm084 {display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:4px 24px;}.row.svelte-17nm084 {display:flex;justify-content:space-between;gap:8px;padding:3px 0;color:var(--text-muted);}.keys.svelte-17nm084 {display:flex;gap:4px;}kbd.svelte-17nm084 {font:600 0.85em var(--font-mono);padding:1px 6px;border-radius:var(--radius-sm);border:1px solid var(--border-strong);background:var(--bg);color:var(--text);}.hint.svelte-17nm084 {color:var(--text-faint);font-size:0.86em;margin:12px 0 0;}.x.svelte-17nm084 {all:unset;cursor:pointer;font-size:1.3em;padding:0 6px;color:var(--text-muted);}"
};
function er(t, n) {
	E(n, !0), me(t, $n);
	let r = [...new Set(Gn.map((e) => e.group))];
	var i = Qn(), a = z(i), s = j(a, 2), l = W(s), u = j(W(l));
	o(l);
	var d = j(l, 2);
	p(d, 20, () => r, (e) => e, (t, n) => {
		var r = Zn(), i = W(r), a = R(i, !0), s = j(i, 2);
		p(s, 17, () => Gn.filter((e) => e.group === n && e.keys), (e) => e.id, (t, n) => {
			var r = Xn(), i = W(r), a = R(i, !0), s = j(i);
			p(s, 20, () => Jn(H(n).keys), (e) => e, (t, n) => {
				var r = Yn(), i = R(r, !0);
				F(() => e(i, n)), Y(t, r);
			}), o(s), o(r), F(() => e(a, H(n).title)), Y(t, r);
		}), o(r), F(() => e(a, n)), Y(t, r);
	}), o(d), c(2), o(s), J("click", a, function(...e) {
		n.onclose?.apply(this, e);
	}), J("click", u, function(...e) {
		n.onclose?.apply(this, e);
	}), Y(t, i), Se();
}
K(["click"]);
// plugins/stable/dav/ui/src/App.svelte
var tr = q("<button class=\"tool svelte-1i74804\" title=\"Side panel (s)\" aria-label=\"Side panel\"><!></button>"), nr = q("<span class=\"spin svelte-1i74804\" aria-label=\"Working\"></span>"), rr = q("<option> </option>"), ir = q("<select class=\"vsel svelte-1i74804\" aria-label=\"View\"></select>"), ar = q("<button> </button>"), or = q("<div class=\"seg svelte-1i74804\" role=\"group\" aria-label=\"View\"></div>"), sr = q("<button class=\"tool svelte-1i74804\" title=\"Sync now (r)\" aria-label=\"Sync\"><!></button> <button class=\"tool svelte-1i74804\" title=\"All commands (Ctrl+K)\" aria-label=\"All commands\"><!></button>", 1), cr = q("<span class=\"qprev svelte-1i74804\"><b class=\"svelte-1i74804\"> </b> </span>"), lr = q("<div class=\"quick svelte-1i74804\"><!> <input placeholder=\"lunch with Ana tomorrow 13:00 · examen 15 nov · réunion lundi à 10h @ D3\" aria-label=\"Quick add\" class=\"svelte-1i74804\"/> <!> <!> <button class=\"atlas-btn primary\">Add</button> <button class=\"tool qclose svelte-1i74804\" title=\"Hide quick add (Esc)\" aria-label=\"Hide quick add\"><!></button></div>"), ur = q("<div class=\"placing svelte-1i74804\" role=\"status\"><span class=\"tbox svelte-1i74804\" aria-hidden=\"true\"></span> <span class=\"ptext svelte-1i74804\">Time-block <b> </b>: drag over the hours it takes, or click where it starts</span> <button class=\"atlas-btn\">Cancel</button></div>"), dr = q("<aside class=\"side svelte-1i74804\" aria-label=\"Calendars\"><!></aside>"), fr = q("<div class=\"atlas-notice error\"> <div class=\"actions\"><button class=\"atlas-btn\">Try again</button><button class=\"atlas-btn\">Settings…</button></div></div>"), pr = q("<div class=\"atlas-notice\">No calendar account yet: add one in Settings (its server address, user name and app password; as many as you have) — or subscribe to a public calendar there.<div class=\"actions\"><button class=\"atlas-btn primary\">Settings…</button></div></div>"), mr = q("<button class=\"fab svelte-1i74804\" aria-label=\"New event\" title=\"New event (c)\"><!></button>"), hr = q("<div class=\"popscrim svelte-1i74804\" role=\"presentation\"></div> <!>", 1), gr = q("<div tabindex=\"-1\" role=\"application\" aria-label=\"Calendar\"><header class=\"top svelte-1i74804\"><!> <button class=\"atlas-btn today svelte-1i74804\" title=\"Today (t)\">Today</button> <div class=\"nav svelte-1i74804\"><button class=\"tool svelte-1i74804\" title=\"Previous (k)\" aria-label=\"Previous\"><!></button> <button class=\"tool svelte-1i74804\" title=\"Next (j)\" aria-label=\"Next\"><!></button></div> <h1 class=\"svelte-1i74804\"> </h1> <!> <span class=\"grow svelte-1i74804\"></span> <div><!> <input aria-label=\"Search events\" class=\"svelte-1i74804\"/></div> <!> <button aria-label=\"Quick add\"><!></button> <!></header> <!> <!> <div class=\"body svelte-1i74804\"><!> <main class=\"view svelte-1i74804\"><!> <!></main></div> <!> <!> <!> <!> <!></div>"), _r = {
	hash: "svelte-1i74804",
	code: ".calendar.svelte-1i74804:focus {outline:none;}.calendar.svelte-1i74804 {position:relative;height:100%;display:grid;grid-template-rows:auto auto 1fr;color:var(--text);background:var(--bg);font-size:calc(14px * var(--ui-scale, 1));container-type:inline-size;overflow:hidden;}.top.svelte-1i74804 {grid-row:1;display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--border);min-width:0;}h1.svelte-1i74804 {margin:0 0 0 4px;font-size:1.2em;font-weight:600;color:var(--heading);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:6em;flex:0 1 auto;}.nav.svelte-1i74804 {display:flex;}.grow.svelte-1i74804 {flex:1;}.today.svelte-1i74804 {flex:none;}.tool.svelte-1i74804 {all:unset;cursor:pointer;padding:6px;border-radius:var(--radius-sm);color:var(--text-muted);display:grid;place-items:center;min-width:24px;min-height:24px;flex:none;}.tool.svelte-1i74804:hover {background:var(--bg-hover);color:var(--text);}.tool.on.svelte-1i74804 {background:var(--bg-hover);color:var(--accent);}.qclose.svelte-1i74804 {margin-left:-4px;}.tool.svelte-1i74804:focus-visible, .seg.svelte-1i74804 button:where(.svelte-1i74804):focus-visible, .fab.svelte-1i74804:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}.search.svelte-1i74804 {display:flex;align-items:center;gap:6px;background:var(--bg-hover);border:1px solid transparent;border-radius:var(--radius);padding:0 8px;color:var(--text-faint);width:200px;flex:0 1 auto;min-width:70px;}.search.svelte-1i74804:focus-within, .search.on.svelte-1i74804 {border-color:var(--accent);background:var(--bg);color:var(--text);}.search.svelte-1i74804 input:where(.svelte-1i74804) {all:unset;flex:1;min-width:0;padding:6px 0;color:var(--text);}.search.svelte-1i74804 input:where(.svelte-1i74804)::placeholder {color:var(--text-faint);}.seg.svelte-1i74804 {display:flex;border:1px solid var(--border-strong);border-radius:var(--radius-sm);overflow:hidden;flex:none;}.seg.svelte-1i74804 button:where(.svelte-1i74804) {all:unset;cursor:pointer;padding:4px 10px;font-size:0.86em;color:var(--text-muted);}.seg.svelte-1i74804 button:where(.svelte-1i74804) + button:where(.svelte-1i74804) {border-left:1px solid var(--border);}.seg.svelte-1i74804 button:where(.svelte-1i74804):hover {background:var(--bg-hover);color:var(--text);}.seg.svelte-1i74804 button.on:where(.svelte-1i74804) {background:var(--accent-soft);color:var(--accent-strong);font-weight:600;}.vsel.svelte-1i74804 {appearance:none;-webkit-appearance:none;font:inherit;color:var(--text);background-color:var(--bg);border:1px solid var(--border-strong);border-radius:var(--radius-sm);padding:4px 26px 4px 8px;flex:none;background-image:linear-gradient(45deg, transparent 50%, var(--text-muted) 50%), linear-gradient(135deg, var(--text-muted) 50%, transparent 50%);background-position:calc(100% - 14px) 50%, calc(100% - 9px) 50%;background-size:5px 5px;background-repeat:no-repeat;}.spin.svelte-1i74804 {width:12px;height:12px;border-radius:50%;border:2px solid var(--border-strong);border-top-color:var(--accent); animation: svelte-1i74804-spin 0.8s linear infinite;flex:none;}\n  @keyframes svelte-1i74804-spin { to { transform: rotate(360deg); } }\n  @media (prefers-reduced-motion: reduce) {.spin.svelte-1i74804 { animation: none;} }.quick.svelte-1i74804 {grid-row:2;display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--border);background:var(--bg-alt);color:var(--accent-strong);min-width:0;flex-wrap:wrap;}.quick.svelte-1i74804 input:where(.svelte-1i74804) {all:unset;flex:1 1 260px;min-width:0;color:var(--text);font-size:1.02em;padding:4px 0;}.quick.svelte-1i74804 input:where(.svelte-1i74804)::placeholder {color:var(--text-faint);}.qprev.svelte-1i74804 {color:var(--text-muted);font-size:0.9em;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.qprev.svelte-1i74804 b:where(.svelte-1i74804) {color:var(--text);}.body.svelte-1i74804 {grid-row:3;display:flex;min-height:0;}.placing.svelte-1i74804 {grid-row:2;display:flex;align-items:center;gap:10px;padding:8px 14px;border-bottom:1px solid var(--border);background:var(--accent-soft);color:var(--text);min-width:0;flex-wrap:wrap;}.ptext.svelte-1i74804 {flex:1 1 240px;min-width:0;overflow-wrap:anywhere;}.placing.svelte-1i74804 .tbox:where(.svelte-1i74804) {width:11px;height:11px;border:1.5px solid var(--accent-strong);border-radius:3px;flex:none;box-sizing:border-box;}.side.svelte-1i74804 {flex:none;width:248px;border-right:1px solid var(--border);background:var(--bg-alt);min-height:0;}.view.svelte-1i74804 {flex:1;min-width:0;min-height:0;position:relative;display:flex;flex-direction:column;}.view.svelte-1i74804 > * {flex:1;min-height:0;}.view.svelte-1i74804 > .atlas-notice {flex:none;margin:10px 14px;}.popscrim.svelte-1i74804 {position:absolute;inset:0;z-index:49;}.fab.svelte-1i74804 {all:unset;cursor:pointer;position:absolute;right:18px;bottom:22px;z-index:40;width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:var(--accent);color:var(--accent-fg);box-shadow:var(--shadow-md, 0 6px 18px rgba(0,0,0,.3));}.narrow.svelte-1i74804 .top:where(.svelte-1i74804) {flex-wrap:wrap;row-gap:6px;padding:8px;}.narrow.svelte-1i74804 h1:where(.svelte-1i74804) {order:10;flex-basis:100%;margin:0;font-size:1.05em;}.narrow.svelte-1i74804 .search:where(.svelte-1i74804) {width:auto;flex:1 1 60px;min-width:60px;}\n  @container (max-width: 1100px) {.seg.svelte-1i74804 button:where(.svelte-1i74804) {padding:4px 7px;} }"
};
function vr(r, i) {
	E(i, !0), me(r, _r);
	let s = new je(i.atlas), u = M(1200), d = M(void 0);
	ie(() => H(d) ? s.steps.attach(H(d)) : void 0);
	let h = M(!0), v = M(!1), b = M(void 0), x = M(""), w = M(!1), T = M(""), O = M(void 0), A = M(null), ne = M(""), P = M(null), I = M(null), ae = Z(() => H(u) < 700), oe = Z(() => !H(ae) && H(u) >= 900 && H(h)), se = Z(() => s.shown());
	ie(() => {
		s.narrow !== H(ae) && (s.narrow = H(ae), s.load());
	});
	let ce = [
		["day", "Day"],
		["week", "Week"],
		["workweek", "Work week"],
		["month", "Month"],
		["agenda", "Agenda"],
		["year", "Year"]
	], le = Z(() => H(P)?.e ?? null), U = () => H(d)?.getBoundingClientRect() ?? new DOMRect(0, 0, H(u), 800);
	function ue(e, t) {
		Q(P, {
			e,
			at: t
		}, !0), Q(I, null);
	}
	function de(e, t) {
		if (typeof i.atlas.shell.popMenu != "function") return;
		let n = t.currentTarget.getBoundingClientRect(), r = e.task?.path ?? C(e) ?? void 0, a = e.task, o = a && a.line != null && a.props.from !== "note" ? [
			...s.canTick ? [{
				label: "Done",
				icon: "check",
				run: () => void s.tick(a)
			}] : [],
			{
				label: "Time-block…",
				icon: "clock",
				run: () => s.startPlacing(a)
			},
			...s.canDeleteTask ? [null, {
				label: "Delete the task",
				icon: "trash",
				danger: !0,
				run: () => void s.deleteTask(a)
			}] : []
		] : [], c = a ? o : [
			{
				label: "Show",
				icon: "calendar",
				run: () => ue(e, n)
			},
			{
				label: "Edit…",
				icon: "pen",
				disabled: !e.writable,
				run: () => he(e)
			},
			{
				label: "Duplicate",
				icon: "copy",
				run: () => void s.duplicate(e)
			},
			null,
			{
				label: "Delete",
				icon: "trash",
				danger: !0,
				disabled: !e.writable,
				run: () => void s.remove(e)
			}
		];
		i.atlas.shell.popMenu(t, c, {
			path: r,
			openLabel: "Open its note"
		});
	}
	function K(e, t, n, r) {
		s.newCalendar() ? Q(P, {
			draft: {
				start: e,
				end: t,
				all_day: n
			},
			at: r
		}, !0) : s.toast(s.configured ? "No calendar of your accounts takes new events (all read-only?)" : "Add a calendar account in Settings first", "error");
	}
	function fe() {
		let e = new Date(s.cursor), n = /* @__PURE__ */ new Date(), r = new Date(e.getFullYear(), e.getMonth(), e.getDate(), n.getHours() + 1, 0);
		Q(I, {
			start: t(r),
			end: t(new Date(r.getTime() + 36e5)),
			allDay: !1
		}, !0), Q(P, null);
	}
	function he(e = H(P)?.e) {
		if (!e) return;
		if (!e.writable) {
			s.toast(`${e.calendar_name || "This calendar"} is read-only`, "error");
			return;
		}
		let t = je.fields(e);
		Q(I, {
			e,
			start: t.start,
			end: t.end,
			allDay: e.all_day
		}, !0), Q(P, null);
	}
	function q(e, n) {
		let r = H(P)?.draft;
		r && (Q(I, r.all_day ? {
			start: g(r.start),
			end: g(N(r.end, -1)),
			allDay: !0,
			title: e,
			calendar: n
		} : {
			start: t(r.start),
			end: t(r.end),
			allDay: !1,
			title: e,
			calendar: n
		}, !0), Q(P, null));
	}
	function ge() {
		H(v) ? Q(v, !1) : s.placing ? s.placing = null : H(I) ? Q(I, null) : H(P) ? Q(P, null) : H(w) ? Q(w, !1) : s.results && (Q(x, ""), s.search(""));
	}
	function _e() {
		i.atlas.pick({
			placeholder: "Go to a date… (2026-12-01, 15 nov, next monday)",
			tag: "Calendar",
			items: [{
				value: g(/* @__PURE__ */ new Date()),
				title: "Today"
			}, {
				value: g(N(/* @__PURE__ */ new Date(), 7)),
				title: "In a week"
			}],
			typed: (e) => `Go to “${e}”`,
			onpick: async (e, t) => {
				if (!t) s.go(/* @__PURE__ */ new Date(`${e}T12:00`));
				else try {
					let t = await L(i.atlas, "quick", { text: e });
					s.go(/* @__PURE__ */ new Date(`${t.start.slice(0, 10)}T12:00`));
				} catch (e) {
					s.toast(e.message, "error");
				}
			}
		});
	}
	function ve() {
		i.atlas.pick({
			placeholder: "Do what? (every command of the Calendar pane)",
			tag: "Calendar",
			items: Gn.filter((e) => e.id !== "palette").map((e) => ({
				value: e.id,
				title: e.title,
				detail: Jn(e.keys).join("  ·  ") || void 0,
				section: e.group
			})),
			onpick: (e) => Gn.find((t) => t.id === e)?.run(s, xe)
		});
	}
	function ye() {
		Q(w, !0), Q(ne, s.newCalendar() ?? "", !0), Q(P, null), setTimeout(() => H(O)?.focus(), 0);
	}
	function be() {
		Q(w, !1), Q(T, ""), Q(A, null), H(d)?.focus({ preventScroll: !0 });
	}
	function X() {
		H(w) ? be() : ye();
	}
	let xe = {
		create: fe,
		quick: X,
		edit: () => he(),
		remove: () => {
			let e = H(P)?.e;
			e?.task ? (Q(P, null), s.deleteTask(e.task)) : e?.writable && (Q(P, null), s.remove(e));
		},
		focusSearch: () => {
			H(b)?.focus(), H(b)?.select();
		},
		help: () => Q(v, !H(v)),
		palette: ve,
		goto: _e,
		back: ge,
		sidebar: () => Q(h, !H(h))
	};
	function Ce(e) {
		let t = e.target;
		if (t.closest("input, textarea, select, [contenteditable=true]")) return;
		if (e.key === "Escape" && H(w) && H(d)?.contains(t)) {
			e.preventDefault(), e.stopPropagation(), be();
			return;
		}
		if (!H(d) || !(H(d).contains(t) || t === document.body || t.classList.contains("dv-content-container") && t.contains(H(d))) || [
			"shift",
			"control",
			"alt",
			"meta"
		].includes(e.key.toLowerCase())) return;
		let n = qn.get(Kn(e));
		n && (n.id !== "delete" && n.id !== "edit" || H(P)?.e) && (e.preventDefault(), e.stopPropagation(), n.run(s, xe));
	}
	let we;
	function Te() {
		clearTimeout(we), we = setTimeout(async () => {
			if (!H(T).trim()) Q(A, null);
			else try {
				Q(A, await L(i.atlas, "quick", { text: H(T) }), !0);
			} catch {
				Q(A, null);
			}
		}, 120);
	}
	async function Ee() {
		if (!H(T).trim()) return;
		let e = H(A) ?? await L(i.atlas, "quick", { text: H(T) });
		Q(w, !1), Q(T, ""), Q(A, null), await s.create({
			summary: e.title || "(no title)",
			start: e.start,
			end: e.end,
			all_day: e.all_day,
			rrule: e.rrule,
			location: e.location,
			calendar: H(ne) || void 0
		}) && s.go(/* @__PURE__ */ new Date(`${e.start.slice(0, 10)}T12:00`));
	}
	let De = Z(() => {
		let e = H(A);
		if (!e) return "";
		let t = new Date(e.all_day ? `${e.start}T00:00` : e.start), n = new Date(e.all_day ? `${e.end}T00:00` : e.end), r = t.toLocaleDateString(void 0, {
			weekday: "short",
			day: "numeric",
			month: "short"
		}), i = (e) => V(e, s.h12);
		return e.all_day ? `${r} · all day` : `${r} · ${i(t)} – ${i(n)}`;
	}), Oe;
	function ke() {
		clearTimeout(Oe), Oe = setTimeout(() => void s.search(H(x)), 160);
	}
	_(() => {
		H(d)?.focus({ preventScroll: !0 }), (async () => {
			await s.loadSources(), await s.load(), s.sync(!1);
		})();
		let e = [i.atlas.helper.on("changed", () => {
			s.loadSources(), s.later();
		}), i.atlas.helper.on("moved", (e) => {
			for (let t of e.moved ?? []) s.offerMove(t);
		})], t = setInterval(() => s.now = /* @__PURE__ */ new Date(), 3e4), n = (e) => {
			let t = e.detail ?? {};
			t.date ? s.go(/* @__PURE__ */ new Date(`${t.date}T12:00`), t.view) : t.view && s.setView(t.view), t.quick && ye(), t.create && fe(), t.place && s.startPlacing(t.place);
		};
		window.addEventListener("atlas-calendar:show", n);
		let r = window.__atlasCalendarShow;
		return r && (n(new CustomEvent("x", { detail: r })), window.__atlasCalendarShow = void 0), () => {
			e.forEach((e) => e()), clearInterval(t), window.removeEventListener("atlas-calendar:show", n);
		};
	});
	var Ae = gr();
	re("keydown", pe, Ce);
	let Me;
	var Ne = W(Ae), Pe = W(Ne), Fe = (e) => {
		var t = tr(), n = W(t);
		B(n, { name: "menu" }), o(t), J("click", t, () => Q(h, !H(h))), Y(e, t);
	};
	k(Pe, (e) => {
		H(ae) || e(Fe);
	});
	var Ie = j(Pe, 2), Le = j(Ie, 2), Re = W(Le), ze = W(Re);
	B(ze, { name: "back" }), o(Re);
	var Be = j(Re, 2), Ve = W(Be);
	B(Ve, { name: "right" }), o(Be), o(Le);
	var He = j(Le, 2), Ue = R(He, !0), We = j(He, 2), Ge = (e) => {
		var t = nr();
		F(() => n(t, "title", s.syncing ? "Syncing with the server" : "Reading")), Y(e, t);
	};
	k(We, (e) => {
		(s.loading || s.syncing) && e(Ge);
	});
	var Ke = j(We, 4);
	let qe;
	var Je = W(Ke);
	B(Je, {
		name: "search",
		size: 15
	});
	var Ye = j(Je, 2);
	$(Ye), l(Ye, (e) => Q(b, e), () => H(b)), o(Ke);
	var Ze = j(Ke, 2), Qe = (t) => {
		var n = ir();
		p(n, 21, () => ce, ([e, t]) => e, (t, n) => {
			var r = Z(() => y(H(n), 2));
			let i = () => H(r)[0], a = () => H(r)[1];
			var o = rr(), s = R(o, !0), c = {};
			F(() => {
				e(s, a()), c !== (c = i()) && (o.value = (o.__value = c) ?? "");
			}), Y(t, o);
		}), o(n);
		var r;
		ee(n), F(() => {
			r !== (r = s.view) && (n.value = (n.__value = r) ?? "", D(n, r));
		}), J("change", n, (e) => s.setView(e.currentTarget.value)), Y(t, n);
	}, $e = (t) => {
		var r = or();
		p(r, 21, () => ce, ([e, t]) => e, (t, r) => {
			var i = Z(() => y(H(r), 2));
			let a = () => H(i)[0], o = () => H(i)[1];
			var c = ar();
			let l;
			var u = R(c, !0);
			F((t) => {
				n(c, "title", `${o() ?? ""} (${t ?? ""})`), l = m(c, 1, "svelte-1i74804", null, l, { on: s.view === a() }), e(u, o());
			}, [() => Gn.find((e) => e.id === a())?.keys?.split(",")[0]]), J("click", c, () => s.setView(a())), Y(t, c);
		}), o(r), Y(t, r);
	};
	k(Ze, (e) => {
		H(u) < 980 ? e(Qe) : e($e, -1);
	});
	var et = j(Ze, 2);
	let tt;
	var nt = W(et);
	B(nt, { name: "sparkle" }), o(et);
	var rt = j(et, 2), it = (e) => {
		var t = sr(), n = z(t), r = W(n);
		B(r, { name: "refresh" }), o(n);
		var i = j(n, 2), a = W(i);
		B(a, { name: "keyboard" }), o(i), J("click", n, () => s.sync(!0)), J("click", i, ve), Y(e, t);
	};
	k(rt, (e) => {
		H(ae) || e(it);
	}), o(Ne);
	var at = j(Ne, 2), ot = (t) => {
		var n = lr(), r = W(n);
		B(r, {
			name: "sparkle",
			size: 15
		});
		var i = j(r, 2);
		$(i), l(i, (e) => Q(O, e), () => H(O));
		var a = j(i, 2), c = (t) => {
			var n = cr(), r = W(n), i = R(r, !0), a = j(r);
			o(n), F(() => {
				e(i, H(A).title || "(no title)"), e(a, ` · ${H(De) ?? ""}${H(A).rrule ? " · repeats" : ""}${H(A).location ? ` · ${H(A).location}` : ""}`);
			}), Y(t, n);
		};
		k(a, (e) => {
			H(A) && e(c);
		});
		var u = j(a, 2), d = (e) => {
			qt(e, {
				get cal() {
					return s;
				},
				compact: !0,
				get value() {
					return H(ne);
				},
				set value(e) {
					Q(ne, e, !0);
				}
			});
		};
		k(u, (e) => {
			H(ne) && e(d);
		});
		var f = j(u, 2), p = j(f, 2), m = W(p);
		B(m, {
			name: "x",
			size: 14
		}), o(p), o(n), F((e) => f.disabled = e, [() => !H(T).trim()]), J("input", i, Te), J("keydown", i, (e) => {
			e.key === "Enter" ? (e.preventDefault(), Ee()) : e.key === "Escape" && (e.stopPropagation(), be());
		}), S(i, () => H(T), (e) => Q(T, e)), J("click", f, Ee), J("click", p, be), Y(t, n);
	};
	k(at, (e) => {
		H(w) && e(ot);
	});
	var st = j(at, 2), ct = (t) => {
		var n = ur(), r = j(W(n), 2), i = j(W(r)), a = R(i, !0);
		c(), o(r);
		var l = j(r, 2);
		o(n), F(() => e(a, s.placing.title)), J("click", l, () => s.placing = null), Y(t, n);
	};
	k(st, (e) => {
		s.placing && e(ct);
	});
	var lt = j(st, 2), ut = W(lt), ft = (e) => {
		var t = dr();
		Xe(W(t), {
			get cal() {
				return s;
			},
			oncreate: fe
		}), o(t), Y(e, t);
	};
	k(ut, (e) => {
		H(oe) && e(ft);
	});
	var pt = j(ut, 2), mt = W(pt), ht = (t) => {
		var n = fr(), r = W(n, !0), a = j(r), c = W(a), l = j(c);
		o(a), o(n), F(() => e(r, s.error)), J("click", c, () => s.load()), J("click", l, () => i.atlas.plugin.openSettings()), Y(t, n);
	}, gt = (e) => {
		var t = pr(), n = j(W(t)), r = R(n);
		o(t), J("click", r, () => i.atlas.plugin.openSettings()), Y(e, t);
	};
	k(mt, (e) => {
		s.error ? e(ht) : !s.configured && !s.sources.length && e(gt, 1);
	});
	var _t = j(mt, 2), vt = (e) => {
		{
			let t = Z(() => a(/* @__PURE__ */ new Date())), n = Z(() => a(/* @__PURE__ */ new Date()));
			Ft(e, {
				get cal() {
					return s;
				},
				get events() {
					return s.results;
				},
				get from() {
					return H(t);
				},
				get to() {
					return H(n);
				},
				get selected() {
					return H(le);
				},
				onselect: ue,
				onmenu: de,
				search: !0
			});
		}
	}, yt = (e) => {
		{
			let t = Z(() => s.days());
			St(e, {
				get cal() {
					return s;
				},
				get days() {
					return H(t);
				},
				get selected() {
					return H(le);
				},
				onselect: ue,
				onmenu: de,
				oncreate: K
			});
		}
	}, bt = (e) => {
		{
			let t = Z(() => s.shownEvents()), n = Z(() => s.range().from), r = Z(() => s.range().to);
			Ft(e, {
				get cal() {
					return s;
				},
				get events() {
					return H(t);
				},
				get from() {
					return H(n);
				},
				get to() {
					return H(r);
				},
				get selected() {
					return H(le);
				},
				onselect: ue,
				onmenu: de
			});
		}
	}, xt = (e) => {
		Ht(e, { get cal() {
			return s;
		} });
	}, Ct = (e) => {
		var t = G(), n = z(t);
		te(n, () => H(se) + s.range().from.getTime(), (e) => {
			{
				let t = Z(() => s.days());
				dt(e, {
					get cal() {
						return s;
					},
					get days() {
						return H(t);
					},
					get selected() {
						return H(le);
					},
					onselect: ue,
					onmenu: de,
					oncreate: K
				});
			}
		}), Y(e, t);
	};
	k(_t, (e) => {
		s.results ? e(vt) : H(se) === "month" ? e(yt, 1) : H(se) === "agenda" ? e(bt, 2) : H(se) === "year" ? e(xt, 3) : e(Ct, -1);
	}), o(pt), o(lt);
	var wt = j(lt, 2), Tt = (e) => {
		var t = mr(), n = W(t);
		B(n, {
			name: "plus",
			size: 22
		}), o(t), J("click", t, fe), Y(e, t);
	};
	k(wt, (e) => {
		H(ae) && e(Tt);
	});
	var Et = j(wt, 2), Dt = (e) => {
		var t = hr(), n = z(t), r = j(n, 2);
		te(r, () => H(P), (e) => {
			{
				let t = Z(() => H(P).e ?? null), n = Z(() => H(P).draft ?? null), r = Z(U);
				En(e, {
					get cal() {
						return s;
					},
					get e() {
						return H(t);
					},
					get draft() {
						return H(n);
					},
					get at() {
						return H(P).at;
					},
					get box() {
						return H(r);
					},
					onedit: () => he(),
					onmore: q,
					onclose: () => Q(P, null)
				});
			}
		}), J("click", n, () => Q(P, null)), Y(e, t);
	};
	k(Et, (e) => {
		H(P) && e(Dt);
	});
	var Ot = j(Et, 2), kt = (e) => {
		{
			let t = Z(() => H(I).e ?? null), n = Z(() => H(I).title ?? ""), r = Z(() => H(I).calendar ?? "");
			Ln(e, {
				get cal() {
					return s;
				},
				get e() {
					return H(t);
				},
				get start() {
					return H(I).start;
				},
				get end() {
					return H(I).end;
				},
				get allDay() {
					return H(I).allDay;
				},
				get title() {
					return H(n);
				},
				get calendar() {
					return H(r);
				},
				onclose: () => Q(I, null)
			});
		}
	};
	k(Ot, (e) => {
		H(I) && e(kt);
	});
	var At = j(Ot, 2), jt = (e) => {
		er(e, { onclose: () => Q(v, !1) });
	};
	k(At, (e) => {
		H(v) && e(jt);
	}), Un(j(At, 2), { get cal() {
		return s;
	} }), o(Ae), l(Ae, (e) => Q(d, e), () => H(d)), F((t, r) => {
		Me = m(Ae, 1, "calendar svelte-1i74804", null, Me, { narrow: H(ae) }), n(He, "title", t), e(Ue, r), qe = m(Ke, 1, "search svelte-1i74804", null, qe, { on: !!H(x) }), n(Ye, "placeholder", H(ae) ? "" : "Search events"), tt = m(et, 1, "tool svelte-1i74804", null, tt, { on: H(w) }), n(et, "title", H(w) ? "Hide quick add (Esc)" : "Quick add in words (q)"), n(et, "aria-pressed", H(w));
	}, [() => s.title(), () => s.title()]), J("pointerdown", Ae, (e) => {
		e.target.closest("input, textarea, select, button, [tabindex='0']") || H(d)?.focus({ preventScroll: !0 });
	}), J("click", Ie, () => s.today()), J("click", Re, () => s.step(-1)), J("click", Be, () => s.step(1)), J("input", Ye, ke), J("keydown", Ye, (e) => {
		e.key === "Escape" && (Q(x, ""), s.search(""), H(b)?.blur());
	}), S(Ye, () => H(x), (e) => Q(x, e)), J("click", et, X), f(Ae, "clientWidth", (e) => Q(u, e)), Y(r, Ae), Se();
}
K([
	"pointerdown",
	"click",
	"input",
	"keydown",
	"change"
]);
// plugins/stable/dav/ui/src/NewEvent.svelte
var yr = q("<div class=\"none svelte-19uhe47\"><p class=\"svelte-19uhe47\">No calendar to write to: add an account (CalDAV, or Outlook / Microsoft 365) in the Calendar's settings.</p> <button class=\"atlas-btn\">Open its settings</button></div>"), br = q("<p class=\"none svelte-19uhe47\">Loading the calendars…</p>"), xr = {
	hash: "svelte-19uhe47",
	code: ".none.svelte-19uhe47 {padding:16px;display:grid;gap:10px;justify-items:start;color:var(--text-muted);margin:0;}.none.svelte-19uhe47 p:where(.svelte-19uhe47) {margin:0;}"
};
function Sr(e, n) {
	E(n, !0), me(e, xr);
	let r = b(n, "seed", 19, () => ({})), i = ye(() => new je(n.atlas));
	i.toast = (e, t) => n.atlas.toast("Calendar", e, t === "error" ? "error" : "success");
	let a = M(!1);
	i.loadSources().then(() => Q(a, !0));
	let s = /* @__PURE__ */ new Date(), c = new Date(s.getFullYear(), s.getMonth(), s.getDate(), s.getHours() + 1, 0);
	var l = G(), u = z(l), d = (e) => {
		var a = G(), s = z(a), l = (e) => {
			{
				let a = Z(() => t(c)), o = Z(() => t(new Date(c.getTime() + 36e5))), s = Z(() => r().title ?? ""), l = Z(() => r().guests ?? []), u = Z(() => r().description ?? "");
				Ln(e, {
					get cal() {
						return i;
					},
					get start() {
						return H(a);
					},
					get end() {
						return H(o);
					},
					allDay: !1,
					get title() {
						return H(s);
					},
					get guests() {
						return H(l);
					},
					get description() {
						return H(u);
					},
					frame: "dialog",
					get onclose() {
						return n.onclose;
					}
				});
			}
		}, u = Z(() => i.writable().length), d = (e) => {
			var t = yr(), r = j(W(t), 2);
			o(t), J("click", r, () => n.atlas.plugin.openSettings()), Y(e, t);
		};
		k(s, (e) => {
			H(u) ? e(l) : e(d, -1);
		}), Y(e, a);
	}, f = (e) => {
		var t = br();
		Y(e, t);
	};
	k(u, (e) => {
		H(a) ? e(d) : e(f, -1);
	}), Y(e, l), Se();
}
K(["click"]);
// plugins/stable/dav/ui/src/view.ts
function Cr(e, t) {
	let n = Ce(t.arg);
	if (n) {
		let r = x(Sr, {
			target: e,
			props: {
				atlas: t,
				seed: n,
				onclose: () => t.pane?.close?.()
			}
		});
		return () => I(r);
	}
	e.style.height = "100%";
	let r = x(vr, {
		target: e,
		props: { atlas: t }
	});
	return () => I(r);
}
export { Cr as default };
