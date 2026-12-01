import { $ as e, A as t, B as n, C as r, Ct as i, D as a, Dt as o, E as s, Et as c, H as l, J as u, K as d, N as f, O as p, Ot as m, P as h, Q as g, St as _, Tt as v, V as y, Y as b, _t as x, a as S, b as C, bt as w, c as T, ct as E, et as D, f as O, ft as k, g as A, gt as j, h as M, ht as N, i as P, it as F, lt as I, m as L, nt as R, ot as z, q as B, r as V, rt as ee, st as H, tt as U, ut as W, vt as G, x as te, xt as K, y as ne, yt as q, z as J } from "./ui-lib/layout.js";
// plugins/stable/dav/ui/src/Upcoming.svelte
var re = F("<div class=\"atlas-notice error\"> <div class=\"actions\"><button class=\"atlas-btn\">Settings…</button></div></div>"), ie = F("<div class=\"atlas-empty\">Reading the calendar…</div>"), Y = F("<div class=\"atlas-empty\">Nothing.</div>"), ae = F("<button class=\"ev svelte-10ncuqf\"><span class=\"bar svelte-10ncuqf\" aria-hidden=\"true\"></span> <span class=\"t svelte-10ncuqf\"> </span> <span class=\"s svelte-10ncuqf\"> </span></button>"), X = F("<button class=\"more svelte-10ncuqf\"> </button>"), oe = F("<section class=\"svelte-10ncuqf\"><button class=\"day svelte-10ncuqf\"> </button> <!> <!> <!></section>"), se = F("<div class=\"up svelte-10ncuqf\"><!></div>"), ce = {
	hash: "svelte-10ncuqf",
	code: ".up.svelte-10ncuqf {display:grid;gap:8px;container-type:inline-size;}section.svelte-10ncuqf {display:grid;gap:1px;}.day.svelte-10ncuqf {all:unset;cursor:pointer;font-size:0.75em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);font-weight:600;padding:2px 0;}.day.svelte-10ncuqf:hover {color:var(--text);}.ev.svelte-10ncuqf, .more.svelte-10ncuqf {all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:8px;padding:3px 6px;border-radius:var(--radius-sm);min-width:0;}.ev.svelte-10ncuqf:hover, .more.svelte-10ncuqf:hover {background:var(--bg-hover);}.ev.svelte-10ncuqf:focus-visible, .day.svelte-10ncuqf:focus-visible, .more.svelte-10ncuqf:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}.bar.svelte-10ncuqf {width:3px;align-self:stretch;border-radius:2px;background:var(--c);flex:none;}.t.svelte-10ncuqf {width:4.6em;flex:none;color:var(--text-muted);font-variant-numeric:tabular-nums;font-size:0.9em;}.s.svelte-10ncuqf {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.more.svelte-10ncuqf {color:var(--text-muted);font-size:0.85em;}"
};
function le(e, n) {
	c(n, !0), u(e, ce);
	let i = K(q([])), a = K(""), o = K(!1), l = Math.max(1, Math.min(31, Number(n.options.days ?? 7) || 7)), S = p(/* @__PURE__ */ new Date()), C = _(() => M(n.atlas.plugin.settings.time_format));
	async function A() {
		try {
			let e = await O(n.atlas, "range", {
				from: f(S),
				to: f(T(S, l - 1)),
				notes: n.atlas.plugin.settings.show_notes !== !1
			}, 30);
			w(i, e.events, !0), w(a, "");
		} catch (e) {
			w(a, e.message, !0);
		}
		w(o, !0);
	}
	h(() => {
		A(), O(n.atlas, "watch", {}, 30).then(A, () => {});
		let e, t = n.atlas.helper.on("changed", () => {
			clearTimeout(e), e = setTimeout(() => void A(), 250);
		});
		return () => {
			clearTimeout(e), t();
		};
	});
	let P = _(() => Array.from({ length: l }, (e, t) => T(S, t)).map((e) => ({
		d: e,
		evs: V(W(i), e).sort((e, t) => Number(!e.all_day) - Number(!t.all_day) || L(e).getTime() - L(t).getTime())
	})).filter((e, t) => t < 2 || e.evs.length)), F = (e) => s(e, S) ? "Today" : s(e, T(S, 1)) ? "Tomorrow" : e.toLocaleDateString(void 0, {
		weekday: "long",
		day: "numeric",
		month: "short"
	});
	function I(e, t) {
		let i = e ? r(e) : null;
		i ? n.atlas.open(i) : n.onopen(f(t));
	}
	var z = se(), B = N(z), H = (e) => {
		var t = re(), r = N(t, !0), i = G(r), o = x(i);
		m(t), k(() => D(r, W(a))), E("click", o, () => n.atlas.plugin.openSettings()), R(e, t);
	}, U = (e) => {
		var t = ie();
		R(e, t);
	}, te = (e) => {
		var n = ee(), r = j(n);
		b(r, 17, () => W(P), (e) => e.d.getTime(), (e, n) => {
			var r = oe(), i = N(r), a = x(i, !0), o = G(i, 2), s = (e) => {
				var t = Y();
				R(e, t);
			};
			g(o, (e) => {
				W(n).evs.length || e(s);
			});
			var c = G(o, 2);
			b(c, 17, () => W(n).evs.slice(0, 6), (e) => e.calendar + e.uid + (e.rid ?? ""), (e, r) => {
				var i = ae();
				let a;
				var o = G(N(i), 2), s = x(o, !0), c = G(o, 2), l = x(c, !0);
				m(i), k((e) => {
					y(i, "title", W(r).calendar_name), a = d(i, "", a, { "--c": W(r).color ?? "var(--accent)" }), D(s, e), D(l, W(r).summary || "(no title)");
				}, [() => W(r).all_day ? "all day" : t(L(W(r)), W(C))]), E("click", i, () => I(W(r), W(n).d)), R(e, i);
			});
			var l = G(c, 2), u = (e) => {
				var t = X(), r = x(t);
				k(() => D(r, `+${W(n).evs.length - 6} more`)), E("click", t, () => I(null, W(n).d)), R(e, t);
			};
			g(l, (e) => {
				W(n).evs.length > 6 && e(u);
			}), m(r), k((e) => D(a, e), [() => F(W(n).d)]), E("click", i, () => I(null, W(n).d)), R(e, r);
		}), R(e, n);
	};
	g(B, (e) => {
		W(a) ? e(H) : W(o) ? e(te, -1) : e(U, 1);
	}), m(z), R(e, z), v();
}
H(["click"]);
// plugins/stable/dav/ui/src/EventBlock.svelte
var ue = F("<div class=\"atlas-notice error\"> </div>"), de = F("<div class=\"atlas-empty\">Reading the calendar…</div>"), fe = F("<div class=\"atlas-empty\"> </div>"), Z = F("<span class=\"warn svelte-1bk2mts\">Cancelled</span>"), Q = F("<span class=\"line svelte-1bk2mts\"><!> </span>"), $ = F("<a class=\"atlas-btn join svelte-1bk2mts\" target=\"_blank\" rel=\"noreferrer\" data-outside=\"\"><!>Join</a>"), pe = F("<span class=\"sq svelte-1bk2mts\" aria-hidden=\"true\"></span> <div class=\"main svelte-1bk2mts\"><button title=\"Open this day in the calendar\"> </button> <!> <!> <!> <span class=\"line faint svelte-1bk2mts\"><!> </span></div> <!>", 1), me = F("<div class=\"evb svelte-1bk2mts\"><!></div>"), he = {
	hash: "svelte-1bk2mts",
	code: ".evb.svelte-1bk2mts {display:flex;gap:10px;align-items:flex-start;container-type:inline-size;min-width:0;}.sq.svelte-1bk2mts {width:12px;height:12px;border-radius:3px;background:var(--c);flex:none;margin-top:4px;}.main.svelte-1bk2mts {display:grid;gap:2px;flex:1;min-width:0;}.when.svelte-1bk2mts {all:unset;cursor:pointer;font-weight:600;color:var(--heading);overflow-wrap:anywhere;border-radius:var(--radius-sm);}.when.svelte-1bk2mts:hover {text-decoration:underline;}.when.svelte-1bk2mts:focus-visible {outline:2px solid var(--accent);}.cancel.svelte-1bk2mts {text-decoration:line-through;}.warn.svelte-1bk2mts {color:var(--red);font-size:0.88em;}.line.svelte-1bk2mts {display:flex;gap:6px;align-items:center;color:var(--text);font-size:0.9em;min-width:0;overflow-wrap:anywhere;}.line.svelte-1bk2mts .icon {color:var(--text-faint);flex:none;}.faint.svelte-1bk2mts {color:var(--text-muted);}.join.svelte-1bk2mts {display:inline-flex;align-items:center;gap:6px;text-decoration:none;flex:none;}"
};
function ge(e, t) {
	c(t, !0), u(e, he);
	let n = K(null), r = K(""), i = K(""), s = _(() => M(t.atlas.plugin.settings.time_format)), l = _(() => W(n)?.event ?? null), f = _(() => W(l) ? C(W(l)) : null);
	async function p() {
		try {
			let e = await t.props(), a = (t) => e[t] === void 0 || e[t] === null ? "" : String(e[t]);
			if (!a("uid")) {
				w(r, "This note names no event (its uid property is empty).");
				return;
			}
			w(i, a("start"), !0), w(n, await O(t.atlas, "event", {
				uid: a("uid"),
				rid: a("recurrence_id") || void 0,
				start: W(i)
			}, 30), !0), w(r, "");
		} catch (e) {
			w(r, e.message, !0);
		}
	}
	h(() => {
		p();
		let e, n = t.atlas.helper.on("changed", () => {
			clearTimeout(e), e = setTimeout(() => void p(), 300);
		});
		return () => {
			clearTimeout(e), n();
		};
	});
	let b = _(() => W(l)?.status === "CANCELLED" || !W(l) && !!W(n)?.note?.cancelled);
	var S = me();
	let T;
	var A = N(S), F = (e) => {
		var t = ue(), n = x(t, !0);
		k(() => D(n, W(r))), R(e, t);
	}, I = (e) => {
		var t = de();
		R(e, t);
	}, L = (e) => {
		var t = fe(), n = x(t, !0);
		k(() => D(n, W(b) ? "This event was deleted from its calendar; the note is kept." : "This event is not in the calendar's cache (not synced yet, or its calendar is hidden).")), R(e, t);
	}, z = (e) => {
		var n = pe(), r = G(j(n), 2), c = N(r);
		let u;
		var d = x(c, !0), p = G(c, 2), h = (e) => {
			var t = Z();
			R(e, t);
		};
		g(p, (e) => {
			W(b) && e(h);
		});
		var _ = G(p, 2), v = (e) => {
			var t = Q(), n = N(t);
			P(n, {
				name: "pin",
				size: 13
			});
			var r = G(n, 1, !0);
			m(t), k(() => D(r, W(l).location)), R(e, t);
		};
		g(_, (e) => {
			W(l).location && e(v);
		});
		var S = G(_, 2), C = (e) => {
			var t = Q(), n = N(t);
			P(n, {
				name: "people",
				size: 13
			});
			var r = G(n);
			m(t), k((e) => D(r, `${e ?? ""}${W(l).attendees.length > 4 ? ` and ${W(l).attendees.length - 4} more` : ""}`), [() => W(l).attendees.slice(0, 4).map((e) => e.name ?? e.email).join(", ")]), R(e, t);
		};
		g(S, (e) => {
			W(l).attendees?.length && e(C);
		});
		var w = G(S, 2), T = N(w);
		P(T, {
			name: "calendar",
			size: 13
		});
		var O = G(T, 1, !0);
		m(w), m(r);
		var A = G(r, 2), M = (e) => {
			var t = $(), n = N(t);
			P(n, {
				name: "video",
				size: 14
			}), o(), m(t), k(() => y(t, "href", W(f))), R(e, t);
		};
		g(A, (e) => {
			W(f) && e(M);
		}), k((e) => {
			u = B(c, 1, "when svelte-1bk2mts", null, u, { cancel: W(b) }), D(d, e), D(O, W(l).calendar_name);
		}, [() => a(W(l), W(s))]), E("click", c, () => t.onopen((W(l).start ?? W(i)).slice(0, 10))), R(e, n);
	};
	g(A, (e) => {
		W(r) ? e(F) : W(n) ? W(l) ? e(z, -1) : e(L, 2) : e(I, 1);
	}), m(S), k(() => T = d(S, "", T, { "--c": W(l)?.color ?? "var(--accent)" })), R(e, S), v();
}
H(["click"]);
// plugins/stable/dav/ui/src/CalendarsSection.svelte
var _e = F("<p class=\"none svelte-1ajrurb\"> </p>"), ve = F("<p class=\"none svelte-1ajrurb\">Reading your calendars…</p>"), ye = F("<p class=\"none svelte-1ajrurb\">No calendar yet. Make one in the vault (nothing to set up), or connect the calendar you already use.</p>"), be = F("<span class=\"err svelte-1ajrurb\">!</span>"), xe = F("<button class=\"pc svelte-1ajrurb\" role=\"radio\"></button>"), Se = F("<span class=\"pal svelte-1ajrurb\" role=\"radiogroup\"></span>"), Ce = F("<input type=\"radio\" name=\"dav-target\"/>"), we = F("<tr><td class=\"svelte-1ajrurb\"><input type=\"checkbox\" title=\"Shown in the pane\"/></td><td class=\"name svelte-1ajrurb\"><button class=\"sq svelte-1ajrurb\" title=\"Colour\"></button> <span class=\"svelte-1ajrurb\"> </span><!> <!></td><td class=\"from svelte-1ajrurb\"> <!></td><td class=\"svelte-1ajrurb\"><!></td><td class=\"svelte-1ajrurb\"><input type=\"checkbox\"/></td></tr>"), Te = F("<table class=\"svelte-1ajrurb\"><thead><tr><th class=\"svelte-1ajrurb\"></th><th class=\"svelte-1ajrurb\">Calendar</th><th class=\"svelte-1ajrurb\">From</th><th title=\"New events, invitations and agents' events go here unless they say otherwise\" class=\"svelte-1ajrurb\">New events</th><th title=\"Its events join dated tasks on Home's deadlines and the Deadlines page\" class=\"svelte-1ajrurb\">Deadlines</th></tr></thead><tbody></tbody></table>"), Ee = F("<form class=\"form svelte-1ajrurb\"><p class=\"svelte-1ajrurb\">A calendar kept as a <code>.ics</code> file in the vault's <code>calendars/</code> folder: synced with the vault, readable by any calendar app. No account or server.</p> <label class=\"svelte-1ajrurb\">Name <input placeholder=\"Personal\" class=\"svelte-1ajrurb\"/></label> <button class=\"atlas-btn primary svelte-1ajrurb\">Make it</button></form>"), De = F("<label class=\"svelte-1ajrurb\">Server address <input placeholder=\"https://cloud.example.org/remote.php/dav/\" class=\"svelte-1ajrurb\"/></label> <label class=\"svelte-1ajrurb\">User name <input class=\"svelte-1ajrurb\"/></label> <label class=\"svelte-1ajrurb\">Name (optional) <input placeholder=\"home\" class=\"svelte-1ajrurb\"/></label>", 1), Oe = F("<label class=\"svelte-1ajrurb\">Address <input type=\"email\" placeholder=\"you@example.org\" class=\"svelte-1ajrurb\"/></label>"), ke = F("<form class=\"form svelte-1ajrurb\"><div class=\"kinds svelte-1ajrurb\" role=\"radiogroup\" aria-label=\"Kind of account\"><button type=\"button\" role=\"radio\"><b>Google Calendar</b><small class=\"svelte-1ajrurb\">through Email's Gmail sign-in</small></button> <button type=\"button\" role=\"radio\"><b>Outlook / Microsoft 365</b><small class=\"svelte-1ajrurb\">through Email's Outlook sign-in</small></button> <button type=\"button\" role=\"radio\"><b>CalDAV server</b><small class=\"svelte-1ajrurb\">Nextcloud, RustiCal, iCloud, Fastmail…</small></button></div> <!> <button class=\"atlas-btn primary svelte-1ajrurb\">Connect</button></form>"), Ae = F("<form class=\"form svelte-1ajrurb\"><p class=\"svelte-1ajrurb\">A public calendar by its address — holidays, a seminar series. Read-only.</p> <label class=\"svelte-1ajrurb\">Address <input placeholder=\"https://… .ics or webcal://…\" class=\"svelte-1ajrurb\"/></label> <label class=\"svelte-1ajrurb\">Name (optional) <input placeholder=\"holidays\" class=\"svelte-1ajrurb\"/></label> <button class=\"atlas-btn primary svelte-1ajrurb\">Subscribe</button></form>"), je = F("<p class=\"said svelte-1ajrurb\" role=\"status\"> </p>"), Me = F("<div class=\"hub svelte-1ajrurb\"><!> <div class=\"adds svelte-1ajrurb\"><button>+ New calendar in the vault</button> <button class=\"atlas-btn\">+ Connect an account</button> <button class=\"atlas-btn\">+ Subscribe by address</button></div> <!> <!></div>"), Ne = {
	hash: "svelte-1ajrurb",
	code: ".hub.svelte-1ajrurb {display:flex;flex-direction:column;gap:10px;}table.svelte-1ajrurb {width:100%;border-collapse:collapse;}th.svelte-1ajrurb {text-align:left;font-weight:500;font-size:0.78em;color:var(--text-faint);padding:2px 6px;white-space:nowrap;}td.svelte-1ajrurb {padding:4px 6px;border-top:1px solid var(--border);vertical-align:middle;}tr.off.svelte-1ajrurb .name:where(.svelte-1ajrurb) span:where(.svelte-1ajrurb) {color:var(--text-faint);}.name.svelte-1ajrurb {display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0;color:var(--text);}.from.svelte-1ajrurb {color:var(--text-muted);font-size:0.88em;white-space:nowrap;}.err.svelte-1ajrurb {color:var(--red);}.sq.svelte-1ajrurb {all:unset;cursor:pointer;width:12px;height:12px;border-radius:4px;background:var(--c);flex:none;}.sq.svelte-1ajrurb:focus-visible, .pc.svelte-1ajrurb:focus-visible {outline:2px solid var(--accent);outline-offset:2px;}.pal.svelte-1ajrurb {display:flex;gap:4px;flex-basis:100%;}.pc.svelte-1ajrurb {all:unset;cursor:pointer;width:16px;height:16px;border-radius:50%;background:var(--c);}.pc[aria-checked=\"true\"].svelte-1ajrurb {box-shadow:0 0 0 2px var(--bg-elev, var(--bg)), 0 0 0 4px var(--c);}.adds.svelte-1ajrurb {display:flex;gap:8px;flex-wrap:wrap;}.form.svelte-1ajrurb {display:flex;flex-direction:column;gap:8px;padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-alt);}.form.svelte-1ajrurb p:where(.svelte-1ajrurb) {margin:0;color:var(--text-muted);font-size:0.92em;}.form.svelte-1ajrurb label:where(.svelte-1ajrurb) {display:flex;align-items:center;gap:8px;color:var(--text-muted);}.form.svelte-1ajrurb input:where(.svelte-1ajrurb) {flex:1;min-width:0;padding:4px 8px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg);color:var(--text);font:inherit;}.form.svelte-1ajrurb > .atlas-btn:where(.svelte-1ajrurb) {align-self:flex-start;}.kinds.svelte-1ajrurb {display:grid;grid-template-columns:repeat(auto-fit, minmax(150px, 1fr));gap:6px;}.kinds.svelte-1ajrurb button:where(.svelte-1ajrurb) {all:unset;cursor:pointer;display:flex;flex-direction:column;gap:2px;padding:8px 10px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg);}.kinds.svelte-1ajrurb button.on:where(.svelte-1ajrurb) {border-color:var(--accent);background:color-mix(in srgb, var(--accent) 10%, var(--bg));}.kinds.svelte-1ajrurb small:where(.svelte-1ajrurb) {color:var(--text-faint);}.said.svelte-1ajrurb {margin:0;color:var(--text-muted);}.none.svelte-1ajrurb {color:var(--text-faint);margin:4px 0;}"
};
function Pe(e, t) {
	c(t, !0), u(e, Ne);
	let r = [
		"#3b82f6",
		"#0ea5e9",
		"#14b8a6",
		"#22c55e",
		"#eab308",
		"#f97316",
		"#ef4444",
		"#ec4899",
		"#a855f7",
		"#64748b"
	], a = K(q([])), o = K(q([])), s = K(!0), f = K(""), p = K(q([])), S = K(q({})), C = K(""), T = K(q([])), O = K(null), M = K(""), P = K("google"), F = K(q({
		name: "",
		address: "",
		url: "",
		user: ""
	})), L = K(!1), V = K("");
	function ee() {
		let e = t.ctx.settings();
		w(p, (e.hidden ?? []).slice(), !0), w(S, Object.fromEntries((e.colors ?? []).flatMap((e) => {
			let t = e.lastIndexOf(":");
			return t > 0 ? [[e.slice(0, t).trim(), e.slice(t + 1).trim()]] : [];
		})), !0), w(C, String(e.calendar ?? ""), !0), w(T, (e.deadline_calendars ?? []).slice(), !0);
	}
	async function H() {
		w(s, !0);
		try {
			let e = await t.ctx.call("sources", {}, 30);
			w(a, e.sources, !0), w(o, e.accounts ?? [], !0), w(f, "");
		} catch (e) {
			w(f, String(e?.message ?? e), !0);
		} finally {
			w(s, !1);
		}
	}
	h(() => {
		ee(), H();
	});
	let U = () => t.ctx.settings().accounts ?? [], te = (e) => String(U().find((t) => t.name === e)?.server ?? "caldav"), re = {
		local: "in the vault",
		google: "Google",
		exchange: "Outlook",
		caldav: "CalDAV"
	};
	function ie(e) {
		return e.kind === "ics" ? "subscription" : W(o).find((t) => t.name === e.account)?.local ? "in the vault" : `${re[te(e.account)] ?? "server"} · ${e.account}`;
	}
	let Y = _(() => [...W(a)].sort((e, t) => ae(e) - ae(t)));
	function ae(e) {
		return e.kind === "ics" ? 2 : +!W(o).find((t) => t.name === e.account)?.local;
	}
	let X = (e) => !W(p).includes(e.id) && !W(p).includes(e.name), oe = (e) => W(S)[e.id] ?? W(S)[e.name] ?? e.shown_color ?? e.color ?? A(e.id), se = (e) => W(C) === e.id || W(C) === e.name || !W(C) && e === W(Y).find((e) => e.writable), ce = (e) => W(T).includes(e.id) || W(T).includes(e.name);
	function le(e) {
		w(p, X(e) ? [...W(p), e.id] : W(p).filter((t) => t !== e.id && t !== e.name), !0), t.ctx.save({ hidden: W(p) });
	}
	function ue(e, n) {
		let r = Object.fromEntries(Object.entries(W(S)).filter(([t]) => t !== e.name));
		w(S, {
			...r,
			[e.id]: n
		}, !0), w(O, null), t.ctx.save({ colors: Object.entries(W(S)).map(([e, t]) => `${e}: ${t}`) });
	}
	function de(e) {
		w(C, e.id, !0), t.ctx.save({ calendar: e.id });
	}
	function fe(e) {
		w(T, ce(e) ? W(T).filter((t) => t !== e.id && t !== e.name) : [...W(T), e.id], !0), t.ctx.save({ deadline_calendars: W(T) });
	}
	function Z(e, t) {
		let n = e.trim().replace(/@.*$/, "").replace(/[^A-Za-z0-9.@_ -]+/g, "-").replace(/^[-. ]+|[-. ]+$/g, "") || "calendar", r = n;
		for (let e = 2; t.includes(r); e++) r = `${n}-${e}`;
		return r;
	}
	function Q(e) {
		w(M, W(M) === e ? "" : e, !0), w(F, {
			name: "",
			address: "",
			url: "",
			user: ""
		}, !0), w(V, "");
	}
	async function $(e) {
		w(L, !0), w(V, "");
		try {
			w(V, await e(), !0), w(M, ""), ee(), await H();
		} catch (e) {
			w(V, `Not done: ${e?.message ?? e}`);
		} finally {
			w(L, !1);
		}
	}
	let pe = () => $(async () => {
		let e = W(F).name.trim();
		if (!e) throw Error("give it a name");
		let n = await ne(t.ctx.settings(), t.ctx.save);
		return `“${e}” made: ${(await t.ctx.call("new_calendar", {
			account: n,
			name: e
		}, 60)).path}`;
	}), me = () => $(async () => {
		let e = U();
		if (W(P) === "caldav") {
			if (!W(F).url.trim() || !W(F).user.trim()) throw Error("give the server's address and your user name");
			let n = Z(W(F).name || new URL(W(F).url.trim()).hostname.split(".")[0], e.map((e) => String(e.name)));
			return await t.ctx.save({ accounts: [...e, {
				name: n,
				server: "caldav",
				url: W(F).url.trim(),
				user: W(F).user.trim()
			}] }), `“${n}” added. Now give its app password in its card under Accounts below (made on the server, not your sign-in password).`;
		}
		if (!W(F).address.includes("@")) throw Error("give the account's address");
		let n = Z(W(F).address, e.map((e) => String(e.name)));
		return await t.ctx.save({ accounts: [...e, {
			name: n,
			server: W(P),
			user: W(F).address.trim()
		}] }), `“${n}” added: it signs in through the Email plugin's ${W(P) === "google" ? "Gmail" : "Outlook"} account of ${W(F).address.trim()}.`;
	}), he = () => $(async () => {
		let e = W(F).url.trim();
		if (!/^(https?|webcal):\/\//.test(e)) throw Error("an address starting with https:// or webcal://");
		let n = t.ctx.settings().subscriptions ?? [], r = Z(W(F).name || new URL(e.replace(/^webcal:/, "https:")).hostname.split(".")[0], n.map((e) => String(e.name)));
		return await t.ctx.save({ subscriptions: [...n, {
			name: r,
			url: e
		}] }), `Subscribed to “${r}”.`;
	});
	var ge = Me(), Pe = N(ge), Fe = (e) => {
		var t = _e(), n = x(t);
		k(() => D(n, `Calendars not read: ${W(f) ?? ""}`)), R(e, t);
	}, Ie = (e) => {
		var t = ve();
		R(e, t);
	}, Le = (e) => {
		var t = ye();
		R(e, t);
	}, Re = (e) => {
		var t = Te(), i = G(N(t));
		b(i, 21, () => W(Y), (e) => e.id, (e, t) => {
			var i = we();
			let a;
			var o = N(i), s = N(o);
			n(s), m(o);
			var c = G(o), u = N(c);
			let f;
			var p = G(u, 2), h = x(p, !0), _ = G(p), v = (e) => {
				var n = be();
				k(() => y(n, "title", W(t).error)), R(e, n);
			};
			g(_, (e) => {
				W(t).error && e(v);
			});
			var S = G(_, 2), C = (e) => {
				var n = Se();
				b(n, 20, () => r, (e) => e, (e, n) => {
					var r = xe();
					let i;
					k((e) => {
						y(r, "aria-checked", e), y(r, "aria-label", n), i = d(r, "", i, { "--c": n });
					}, [() => oe(W(t)) === n]), E("click", r, () => ue(W(t), n)), R(e, r);
				}), m(n), k(() => y(n, "aria-label", `Colour of ${W(t).name ?? ""}`)), R(e, n);
			};
			g(S, (e) => {
				W(O) === W(t).id && e(C);
			}), m(c);
			var T = G(c), A = N(T, !0), j = G(A), M = (e) => {
				var t = z("· read-only");
				R(e, t);
			};
			g(j, (e) => {
				!W(t).writable && W(t).kind !== "ics" && e(M);
			}), m(T);
			var P = G(T), F = N(P), I = (e) => {
				var r = Ce();
				n(r), k((e) => {
					l(r, e), y(r, "aria-label", `New events go to ${W(t).name ?? ""}`);
				}, [() => se(W(t))]), E("change", r, () => de(W(t))), R(e, r);
			};
			g(F, (e) => {
				W(t).writable && e(I);
			}), m(P);
			var L = G(P), V = N(L);
			n(V), m(L), m(i), k((e, n, r, o, c) => {
				a = B(i, 1, "svelte-1ajrurb", null, a, { off: e }), l(s, n), y(s, "aria-label", `Show ${W(t).name ?? ""} in the pane`), y(u, "aria-label", `Colour of ${W(t).name ?? ""}`), f = d(u, "", f, { "--c": r }), D(h, W(t).name), D(A, o), l(V, c), y(V, "aria-label", `${W(t).name ?? ""} holds deadlines`);
			}, [
				() => !X(W(t)),
				() => X(W(t)),
				() => oe(W(t)),
				() => ie(W(t)),
				() => ce(W(t))
			]), E("change", s, () => le(W(t))), E("click", u, () => w(O, W(O) === W(t).id ? null : W(t).id, !0)), E("change", V, () => fe(W(t))), R(e, i);
		}), m(i), m(t), R(e, t);
	};
	g(Pe, (e) => {
		W(f) ? e(Fe) : W(s) && !W(a).length ? e(Ie, 1) : W(Y).length ? e(Re, -1) : e(Le, 2);
	});
	var ze = G(Pe, 2), Be = N(ze);
	let Ve;
	var He = G(Be, 2), Ue = G(He, 2);
	m(ze);
	var We = G(ze, 2), Ge = (e) => {
		var t = Ee(), r = G(N(t), 2), a = G(N(r));
		n(a), i(a, !0), m(r);
		var o = G(r, 2);
		m(t), k((e) => o.disabled = e, [() => W(L) || !W(F).name.trim()]), I("submit", t, (e) => {
			e.preventDefault(), pe();
		}), J(a, () => W(F).name, (e) => W(F).name = e), R(e, t);
	}, Ke = (e) => {
		var t = ke(), r = N(t), i = N(r);
		let a;
		var o = G(i, 2);
		let s;
		var c = G(o, 2);
		let l;
		m(r);
		var u = G(r, 2), d = (e) => {
			var t = De(), r = j(t), i = G(N(r));
			n(i), m(r);
			var a = G(r, 2), o = G(N(a));
			n(o), m(a);
			var s = G(a, 2), c = G(N(s));
			n(c), m(s), J(i, () => W(F).url, (e) => W(F).url = e), J(o, () => W(F).user, (e) => W(F).user = e), J(c, () => W(F).name, (e) => W(F).name = e), R(e, t);
		}, f = (e) => {
			var t = Oe(), r = G(N(t));
			n(r), m(t), J(r, () => W(F).address, (e) => W(F).address = e), R(e, t);
		};
		g(u, (e) => {
			W(P) === "caldav" ? e(d) : e(f, -1);
		});
		var p = G(u, 2);
		m(t), k(() => {
			y(i, "aria-checked", W(P) === "google"), a = B(i, 1, "svelte-1ajrurb", null, a, { on: W(P) === "google" }), y(o, "aria-checked", W(P) === "exchange"), s = B(o, 1, "svelte-1ajrurb", null, s, { on: W(P) === "exchange" }), y(c, "aria-checked", W(P) === "caldav"), l = B(c, 1, "svelte-1ajrurb", null, l, { on: W(P) === "caldav" }), p.disabled = W(L);
		}), I("submit", t, (e) => {
			e.preventDefault(), me();
		}), E("click", i, () => w(P, "google")), E("click", o, () => w(P, "exchange")), E("click", c, () => w(P, "caldav")), R(e, t);
	}, qe = (e) => {
		var t = Ae(), r = G(N(t), 2), i = G(N(r));
		n(i), m(r);
		var a = G(r, 2), o = G(N(a));
		n(o), m(a);
		var s = G(a, 2);
		m(t), k((e) => s.disabled = e, [() => W(L) || !W(F).url.trim()]), I("submit", t, (e) => {
			e.preventDefault(), he();
		}), J(i, () => W(F).url, (e) => W(F).url = e), J(o, () => W(F).name, (e) => W(F).name = e), R(e, t);
	};
	g(We, (e) => {
		W(M) === "local" ? e(Ge) : W(M) === "account" ? e(Ke, 1) : W(M) === "subscribe" && e(qe, 2);
	});
	var Je = G(We, 2), Ye = (e) => {
		var t = je(), n = x(t, !0);
		k(() => D(n, W(V))), R(e, t);
	};
	g(Je, (e) => {
		W(V) && e(Ye);
	}), m(ge), k(() => {
		Ve = B(Be, 1, "atlas-btn", null, Ve, { primary: !W(Y).length }), y(Be, "aria-expanded", W(M) === "local"), y(He, "aria-expanded", W(M) === "account"), y(Ue, "aria-expanded", W(M) === "subscribe");
	}), E("click", Be, () => Q("local")), E("click", He, () => Q("account")), E("click", Ue, () => Q("subscribe")), R(e, ge), v();
}
H(["change", "click"]);
// ui/src/lib/local-day.ts
var Fe = (e = /* @__PURE__ */ new Date()) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
// plugins/stable/dav/ui/src/main.ts
function Ie(t) {
	let n = () => t.plugin.settings.accounts ?? [], r = () => n().some((e) => e.name && e.user && (e.url || e.server === "exchange")) || !!(t.plugin.settings.url && t.plugin.settings.user), i = (e = {}) => {
		window.__atlasCalendarShow = e, t.openView(void 0, {
			title: "Calendar",
			icon: "calendar"
		}), setTimeout(() => {
			window.dispatchEvent(new CustomEvent("atlas-calendar:show", { detail: e })), window.__atlasCalendarShow = void 0;
		}, 300);
	};
	t.registerCommand({
		id: "open",
		title: "Calendar: open",
		run: () => i()
	}), t.registerCommand({
		id: "today",
		title: "Calendar: today",
		run: () => i({
			date: Fe(),
			view: "day"
		})
	}), t.registerCommand({
		id: "new",
		title: "Calendar: new event",
		run: () => typeof t.openDialog == "function" ? void t.openDialog(S, {
			title: "New event",
			width: 640,
			height: 560
		}) : i({ create: !0 })
	}), window.addEventListener("atlas-calendar:new", (e) => {
		let { ack: n, ...r } = e.detail ?? {};
		n && window.dispatchEvent(new CustomEvent("atlas-calendar:heard")), typeof t.openDialog == "function" ? t.openDialog(te(r), {
			title: r.guests?.length ? "New meeting" : "New event",
			width: 640,
			height: 600
		}) : i({ create: !0 });
	}), t.registerCommand({
		id: "quick",
		title: "Calendar: quick add (in words)…",
		run: () => i({ quick: !0 })
	}), t.registerCommand({
		id: "sync",
		title: "Calendar: put important notes on the server",
		run: async () => {
			if (!r()) t.toast("Calendar", "Add a calendar account first.", "error"), t.plugin.openSettings();
			else {
				t.toast("Calendar", "Looking for important notes…");
				try {
					let e = await O(t, "sync", {}, 300), n = (e.events ?? []).filter((e) => e.outcome === "failed").map((e) => `${e.title}: ${e.why}`);
					t.toast("Calendar", [e.summary, ...n.slice(0, 3)].join("\n"), n.length ? "error" : void 0);
				} catch (e) {
					t.toast("Calendar", e.message, "error");
				}
			}
		}
	}), t.registerCommand({
		id: "calendars",
		title: "Calendar: test the accounts",
		run: async () => {
			try {
				await O(t, "refresh", { force: !0 }, 300);
				let e = await O(t, "calendars");
				if (!e.accounts.length) {
					t.toast("Calendar", "No account yet.", "error"), t.plugin.openSettings();
					return;
				}
				let n = e.accounts.map((t) => `${t.account}: ${t.status?.state === "ok" ? t.calendars.map((t) => `${t.name}${t.id === e.default ? " (new events)" : ""}${t.writable ? "" : " (read-only)"}`).join(", ") || "no calendar" : t.status?.text ?? "?"}`);
				t.toast("Calendar", n.join("\n"), e.accounts.some((e) => e.status?.state === "error") ? "error" : void 0);
			} catch (e) {
				t.toast("Calendar", e.message, "error");
			}
		}
	}), t.registerCommand({
		id: "test-account",
		title: "Calendar: test an account",
		run: async (e) => {
			let n = e?.record;
			if (!n) t.plugin.openSettings();
			else try {
				let e = await O(t, "test_account", { record: n }, 60);
				t.toast(String(n.name ?? "Account"), e.text, e.ok ? "success" : "error"), e.ok && O(t, "refresh", { force: !0 }, 300).catch(() => {});
			} catch (e) {
				t.toast("Calendar", e.message, "error");
			}
		}
	}), t.registerCommand({
		id: "sync-now",
		title: "Calendar: sync now",
		run: async () => {
			try {
				let e = await O(t, "refresh", { force: !0 }, 300);
				t.toast("Calendar", e.errors.length ? e.errors.join("\n") : "Every account and subscription is up to date.", e.errors.length ? "error" : "success");
			} catch (e) {
				t.toast("Calendar", e.message, "error");
			}
		}
	}), t.registerCommand({
		id: "test-subscription",
		title: "Calendar: test a subscription",
		run: async (e) => {
			let n = e?.record;
			if (!n) t.plugin.openSettings();
			else try {
				let e = await O(t, "test_subscription", { record: n }, 60);
				t.toast("Subscription", e.summary, "success"), O(t, "refresh", { force: !0 }, 120).catch(() => {});
			} catch (e) {
				t.toast("Subscription", e.message, "error");
			}
		}
	}), t.helper.on("added", (e) => {
		let n = e;
		t.toast(n.outcome === "updated" ? "Updated in your calendar" : "Added to your calendar", `${n.title} — ${n.start}`, "info", { run: () => i({
			date: n.start.slice(0, 10),
			view: "day"
		}) });
	});
	let o = (e) => {
		let n = /* @__PURE__ */ new Date();
		t.pick({
			placeholder: "Link to which event? (type to filter)",
			tag: "Link to event",
			icon: "calendar",
			items: async () => {
				let e = await O(t, "range", {
					from: f(T(n, -14)),
					to: f(T(n, 60))
				}, 60), r = (e) => Math.abs(new Date(e.start.length === 10 ? `${e.start}T12:00` : e.start).getTime() - n.getTime());
				return e.events.filter((e) => e.calendar !== "notes").sort((e, t) => r(e) - r(t)).slice(0, 200).map((e) => ({
					value: JSON.stringify({
						uid: e.uid,
						rid: e.rid,
						start: e.start
					}),
					title: e.summary || "(no title)",
					detail: `${a(e, M(t.plugin.settings.time_format))} · ${e.calendar_name}`
				}));
			},
			onpick: async (n) => {
				try {
					let r = await O(t, "link_event", {
						...JSON.parse(n),
						link: e
					}, 60);
					t.toast("Linked to the event", `${e.replace(/\.md$/, "")} → ${r.note.replace(/\.md$/, "").split("/").pop()}`, "success", {
						label: "Open",
						run: () => t.open(r.note)
					});
				} catch (e) {
					t.toast("Not linked", e.message, "error");
				}
			}
		});
	}, s = () => {
		let e = t.context().active;
		return e?.path && /\.md$/i.test(e.path) ? e.path : null;
	}, c = null, l = async () => {
		if (c && Date.now() - c.at < 6e4) return c.events;
		let e = /* @__PURE__ */ new Date(), n = await O(t, "range", {
			from: f(T(e, -30)),
			to: f(T(e, 60))
		}, 30);
		return c = {
			at: Date.now(),
			events: n.events.filter((e) => e.uid && !e.task && e.calendar !== "notes")
		}, c.events;
	}, u = /\[\[([^\]\n|#]{2,})$/;
	t.editor.registerCompletion({
		where: "note",
		trigger: u,
		async complete({ before: e }) {
			if (!r()) return null;
			let n = u.exec(e)?.[1].trim().toLowerCase() ?? "";
			if (n.length < 2) return null;
			let i = Date.now(), o = (e) => Math.abs(new Date(e.start.length === 10 ? `${e.start}T12:00` : e.start).getTime() - i);
			return (await l().catch(() => [])).filter((e) => (e.summary ?? "").toLowerCase().includes(n)).sort((e, t) => o(e) - o(t)).slice(0, 5).map((e) => ({
				label: e.summary,
				kind: "event",
				detail: `event · ${a(e, M(t.plugin.settings.time_format))}`,
				apply(n, r, i) {
					let a = n.state.sliceDoc(r, i);
					O(t, "event_note", {
						uid: e.uid,
						rid: e.rid,
						start: e.start
					}, 60).then((e) => {
						if (n.state.sliceDoc(r, i) !== a) return;
						let t = n.state.sliceDoc(i, i + 2) === "]]" ? "" : "]]", o = `[[${e.note.replace(/\.md$/, "").split("/").pop()}${t}`;
						n.dispatch({
							changes: {
								from: r,
								to: i,
								insert: o
							},
							selection: { anchor: r + o.length + (t ? 0 : 2) }
						});
					}, (e) => t.toast("No event note", e.message, "error"));
				}
			}));
		}
	}), t.registerCommand({
		id: "link",
		title: "Calendar: link this note to an event…",
		run: () => {
			let e = s();
			e ? o(e) : t.toast("Calendar", "Open the note to link first.", "error");
		}
	}), window.addEventListener("atlas-calendar:link", (e) => {
		let { link: t, ack: n } = e.detail ?? {};
		n && window.dispatchEvent(new CustomEvent("atlas-calendar:heard")), t && o(t);
	}), (t.version ?? 0) >= 35 && t.shell.menu?.("task", (e) => {
		if (!e.path || !e.line || e.done || !e.selection) return [];
		let t = e.selection.replace(/\s+\^[\w-]+\s*$/, "");
		return [{
			label: "Time-block…",
			icon: "calendar",
			hint: "Pick the slot on the calendar's hours",
			run: () => i({
				view: "week",
				place: {
					path: e.path,
					line: e.line,
					title: t,
					date: "",
					done: !1,
					props: { from: "task" }
				}
			})
		}];
	}), t.registerCommand({
		id: "time-block",
		title: "Calendar: time-block the task at the caret…",
		run: async () => {
			let e = t.context().selection, n = e ? (await t.readText(e.path)).split("\n")[e.from_line - 1] ?? "" : "", r = /^\s*(?:[-*+]|\d+[.)])\s+\[ \]\s+(.*)$/.exec(n);
			if (!e || !r) {
				t.toast("Calendar", "Put the caret on an open task (- [ ] …) first.", "error");
				return;
			}
			let a = r[1].replace(/\s+\^[\w-]+\s*$/, "").replace(/\s+(?:[⏫🔺🔼🔽⏬]|[📅⏳🛫➕✅]\s*\d{4}-\d{2}-\d{2}|🔁.*).*$/u, "").trim();
			i({
				view: "week",
				place: {
					path: e.path,
					line: e.from_line,
					title: a,
					date: "",
					done: !1,
					props: { from: "task" }
				}
			});
		}
	}), t.registerBlock("calendar.event", (n, r) => {
		let a = e(ge, {
			target: n,
			props: {
				atlas: t,
				props: r.props,
				onopen: (e) => i({
					date: e,
					view: "day"
				})
			}
		});
		return () => U(a);
	}, { title: "Calendar: the event of this note" }), t.registerBlock("dav.upcoming", (n, r) => {
		let a = e(le, {
			target: n,
			props: {
				atlas: t,
				options: r.options ?? {},
				onopen: (e) => i({
					date: e,
					view: "day"
				})
			}
		});
		return () => U(a);
	}, {
		title: "Calendar: upcoming",
		options: [{
			key: "days",
			label: "Days",
			kind: "number"
		}]
	}), t.plugin.settings.url && t.plugin.settings.user && !n().length && (async () => {
		let e = await O(t, "migrate", {}, 60);
		e.values && (await t.plugin.saveSettings(e.values), t.toast("Calendar", `Your calendar account is now the card “${e.name}” (Settings → Calendar → Accounts); add more there.`, "success"));
	})().catch((e) => t.toast("Calendar: account not moved", String(e.message ?? e), "error")), t.helper.on("settings:renamed", (e) => {
		let { key: n, from: r, to: i } = e;
		if (n !== "accounts") return;
		let a = (e) => typeof e == "string" && e.startsWith(`${r}/`) ? `${i}/${e.slice(r.length + 1)}` : e, o = t.plugin.settings;
		t.plugin.saveSettings({
			calendar: a(o.calendar) || null,
			hidden: (o.hidden ?? []).map(a),
			colors: (o.colors ?? []).map(a)
		}).catch((e) => t.toast("Calendar", `The renamed account's calendars kept their old ids: ${e.message}`, "error"));
	});
	let d = t.plugin.registerSettingsSection?.({
		id: "calendars",
		title: "Your calendars",
		hint: "Every calendar: shown or not, its colour, where new events go, which hold deadlines. Add one in the vault, connect an account, or subscribe.",
		place: "before",
		mount(t, n) {
			let r = e(Pe, {
				target: t,
				props: { ctx: n }
			});
			return () => U(r);
		}
	}), p = setTimeout(() => {
		O(t, "watch", {}, 60).catch(() => {});
	}, 5e3);
	return () => {
		clearTimeout(p), d?.();
	};
}
export { Ie as register };
