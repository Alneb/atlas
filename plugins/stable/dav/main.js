import { A as e, At as t, C as n, Ct as r, E as i, Et as a, G as o, H as s, I as c, L as l, Mt as u, N as d, Q as f, S as p, St as m, Tt as h, U as g, W as _, X as v, Y as y, Z as b, _ as x, at as S, bt as C, dt as w, ft as T, g as E, ht as D, i as O, it as k, j as A, jt as j, k as M, kt as N, l as P, m as F, nt as I, o as L, ot as R, p as z, pt as B, r as V, rt as H, st as U, tt as W, ut as G, v as K, vt as q, w as ee, wt as J, xt as Y, y as te, yt as X } from "./ui-lib/layout.js";
// plugins/stable/dav/ui/src/Upcoming.svelte
var ne = U("<div class=\"atlas-notice error\"> <div class=\"actions\"><button class=\"atlas-btn\">Settings…</button></div></div>"), Z = U("<div class=\"atlas-empty\">Reading the calendar…</div>"), re = U("<div class=\"atlas-empty\">Nothing.</div>"), ie = U("<button class=\"ev svelte-10ncuqf\"><span class=\"bar svelte-10ncuqf\" aria-hidden=\"true\"></span> <span class=\"t svelte-10ncuqf\"> </span> <span class=\"s svelte-10ncuqf\"> </span></button>"), ae = U("<button class=\"more svelte-10ncuqf\"> </button>"), Q = U("<section class=\"svelte-10ncuqf\"><button class=\"day svelte-10ncuqf\"> </button> <!> <!> <!></section>"), oe = U("<div class=\"up svelte-10ncuqf\"><!></div>"), se = {
	hash: "svelte-10ncuqf",
	code: ".up.svelte-10ncuqf {display:grid;gap:8px;container-type:inline-size;}section.svelte-10ncuqf {display:grid;gap:1px;}.day.svelte-10ncuqf {all:unset;cursor:pointer;font-size:0.75em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);font-weight:600;padding:2px 0;}.day.svelte-10ncuqf:hover {color:var(--text);}.ev.svelte-10ncuqf, .more.svelte-10ncuqf {all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:8px;padding:3px 6px;border-radius:var(--radius-sm);min-width:0;}.ev.svelte-10ncuqf:hover, .more.svelte-10ncuqf:hover {background:var(--bg-hover);}.ev.svelte-10ncuqf:focus-visible, .day.svelte-10ncuqf:focus-visible, .more.svelte-10ncuqf:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}.bar.svelte-10ncuqf {width:3px;align-self:stretch;border-radius:2px;background:var(--c);flex:none;}.t.svelte-10ncuqf {width:4.6em;flex:none;color:var(--text-muted);font-variant-numeric:tabular-nums;font-size:0.9em;}.s.svelte-10ncuqf {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.more.svelte-10ncuqf {color:var(--text-muted);font-size:0.85em;}"
};
function ce(e, n) {
	t(n, !0), b(e, se);
	let o = J(m([])), s = J(""), p = J(!1), h = Math.max(1, Math.min(31, Number(n.options.days ?? 7) || 7)), g = A(/* @__PURE__ */ new Date()), v = a(() => K(n.atlas.plugin.settings.time_format));
	async function T() {
		try {
			let e = await z(n.atlas, "range", {
				from: c(g),
				to: c(P(g, h - 1)),
				notes: n.atlas.plugin.settings.show_notes !== !1
			}, 30);
			r(o, F(e.events), !0), r(s, "");
		} catch (e) {
			r(s, e.message, !0);
		}
		r(p, !0);
	}
	l(() => {
		T(), z(n.atlas, "watch", {}, 30).then(T, () => {});
		let e, t = n.atlas.helper.on("changed", () => {
			clearTimeout(e), e = setTimeout(() => void T(), 250);
		});
		return () => {
			clearTimeout(e), t();
		};
	});
	let O = a(() => Array.from({ length: h }, (e, t) => P(g, t)).map((e) => ({
		d: e,
		evs: V(B(o), e).sort((e, t) => Number(!e.all_day) - Number(!t.all_day) || x(e).getTime() - x(t).getTime())
	})).filter((e, t) => t < 2 || e.evs.length)), k = (e) => M(e, g) ? "Today" : M(e, P(g, 1)) ? "Tomorrow" : e.toLocaleDateString(void 0, {
		weekday: "long",
		day: "numeric",
		month: "short"
	});
	function j(e, t) {
		let r = e ? i(e) : null;
		r ? n.atlas.open(r) : n.onopen(c(t));
	}
	var I = oe(), L = q(I), U = (e) => {
		var t = ne(), r = q(t, !0), i = Y(r), a = C(i);
		u(t), D(() => H(r, B(s))), w("click", a, () => n.atlas.plugin.openSettings()), S(e, t);
	}, G = (e) => {
		var t = Z();
		S(e, t);
	}, ee = (e) => {
		var t = R(), n = X(t);
		f(n, 17, () => B(O), (e) => e.d.getTime(), (e, t) => {
			var n = Q(), r = q(n), i = C(r, !0), a = Y(r, 2), o = (e) => {
				var t = re();
				S(e, t);
			};
			W(a, (e) => {
				B(t).evs.length || e(o);
			});
			var s = Y(a, 2);
			f(s, 17, () => B(t).evs.slice(0, 6), (e) => E(e), (e, n) => {
				var r = ie();
				let i;
				var a = Y(q(r), 2), o = C(a, !0), s = Y(a, 2), c = C(s, !0);
				u(r), D((e) => {
					_(r, "title", B(n).calendar_name), i = y(r, "", i, { "--c": B(n).color ?? "var(--accent)" }), H(o, e), H(c, B(n).summary || "(no title)");
				}, [() => B(n).all_day ? "all day" : d(x(B(n)), B(v))]), w("click", r, () => j(B(n), B(t).d)), S(e, r);
			});
			var c = Y(s, 2), l = (e) => {
				var n = ae(), r = C(n);
				D(() => H(r, `+${B(t).evs.length - 6} more`)), w("click", n, () => j(null, B(t).d)), S(e, n);
			};
			W(c, (e) => {
				B(t).evs.length > 6 && e(l);
			}), u(n), D((e) => H(i, e), [() => k(B(t).d)]), w("click", r, () => j(null, B(t).d)), S(e, n);
		}), S(e, t);
	};
	W(L, (e) => {
		B(s) ? e(U) : B(p) ? e(ee, -1) : e(G, 1);
	}), u(I), S(e, I), N();
}
G(["click"]);
// plugins/stable/dav/ui/src/EventBlock.svelte
var le = U("<div class=\"atlas-notice error\"> </div>"), ue = U("<div class=\"atlas-empty\">Reading the calendar…</div>"), de = U("<div class=\"atlas-empty\"> </div>"), fe = U("<span class=\"warn svelte-1bk2mts\">Cancelled</span>"), pe = U("<span class=\"line svelte-1bk2mts\"><!> </span>"), me = U("<a class=\"atlas-btn join svelte-1bk2mts\" target=\"_blank\" rel=\"noreferrer\" data-outside=\"\"><!>Join</a>"), he = U("<span class=\"sq svelte-1bk2mts\" aria-hidden=\"true\"></span> <div class=\"main svelte-1bk2mts\"><button title=\"Open this day in the calendar\"> </button> <!> <!> <!> <span class=\"line faint svelte-1bk2mts\"><!> </span></div> <!>", 1), ge = U("<div class=\"evb svelte-1bk2mts\"><!></div>"), $ = {
	hash: "svelte-1bk2mts",
	code: ".evb.svelte-1bk2mts {display:flex;gap:10px;align-items:flex-start;container-type:inline-size;min-width:0;}.sq.svelte-1bk2mts {width:12px;height:12px;border-radius:3px;background:var(--c);flex:none;margin-top:4px;}.main.svelte-1bk2mts {display:grid;gap:2px;flex:1;min-width:0;}.when.svelte-1bk2mts {all:unset;cursor:pointer;font-weight:600;color:var(--heading);overflow-wrap:anywhere;border-radius:var(--radius-sm);}.when.svelte-1bk2mts:hover {text-decoration:underline;}.when.svelte-1bk2mts:focus-visible {outline:2px solid var(--accent);}.cancel.svelte-1bk2mts {text-decoration:line-through;}.warn.svelte-1bk2mts {color:var(--red);font-size:0.88em;}.line.svelte-1bk2mts {display:flex;gap:6px;align-items:center;color:var(--text);font-size:0.9em;min-width:0;overflow-wrap:anywhere;}.line.svelte-1bk2mts .icon {color:var(--text-faint);flex:none;}.faint.svelte-1bk2mts {color:var(--text-muted);}.join.svelte-1bk2mts {display:inline-flex;align-items:center;gap:6px;text-decoration:none;flex:none;}"
};
function _e(i, o) {
	t(o, !0), b(i, $);
	let s = J(null), c = J(""), d = J(""), f = a(() => K(o.atlas.plugin.settings.time_format)), p = a(() => B(s)?.event ?? null), m = a(() => B(p) ? n(B(p)) : null);
	async function h() {
		try {
			let e = await o.props(), t = (t) => e[t] === void 0 || e[t] === null ? "" : String(e[t]);
			if (!t("uid")) {
				r(c, "This note names no event (its uid property is empty).");
				return;
			}
			r(d, t("start"), !0), r(s, await z(o.atlas, "event", {
				uid: t("uid"),
				rid: t("recurrence_id") || void 0,
				start: B(d)
			}, 30), !0), r(c, "");
		} catch (e) {
			r(c, e.message, !0);
		}
	}
	l(() => {
		h();
		let e, t = o.atlas.helper.on("changed", () => {
			clearTimeout(e), e = setTimeout(() => void h(), 300);
		});
		return () => {
			clearTimeout(e), t();
		};
	});
	let g = a(() => B(p)?.status === "CANCELLED" || !B(p) && !!B(s)?.note?.cancelled);
	var x = ge();
	let T;
	var E = q(x), k = (e) => {
		var t = le(), n = C(t, !0);
		D(() => H(n, B(c))), S(e, t);
	}, A = (e) => {
		var t = ue();
		S(e, t);
	}, M = (e) => {
		var t = de(), n = C(t, !0);
		D(() => H(n, B(g) ? "This event was deleted from its calendar; the note is kept." : "This event is not in the calendar's cache (not synced yet, or its calendar is hidden).")), S(e, t);
	}, P = (t) => {
		var n = he(), r = Y(X(n), 2), i = q(r);
		let a;
		var s = C(i, !0), c = Y(i, 2), l = (e) => {
			var t = fe();
			S(e, t);
		};
		W(c, (e) => {
			B(g) && e(l);
		});
		var h = Y(c, 2), y = (e) => {
			var t = pe(), n = q(t);
			O(n, {
				name: "pin",
				size: 13
			});
			var r = Y(n, 1, !0);
			u(t), D(() => H(r, B(p).location)), S(e, t);
		};
		W(h, (e) => {
			B(p).location && e(y);
		});
		var b = Y(h, 2), x = (e) => {
			var t = pe(), n = q(t);
			O(n, {
				name: "people",
				size: 13
			});
			var r = Y(n);
			u(t), D((e) => H(r, `${e ?? ""}${B(p).attendees.length > 4 ? ` and ${B(p).attendees.length - 4} more` : ""}`), [() => B(p).attendees.slice(0, 4).map((e) => e.name ?? e.email).join(", ")]), S(e, t);
		};
		W(b, (e) => {
			B(p).attendees?.length && e(x);
		});
		var T = Y(b, 2), E = q(T);
		O(E, {
			name: "calendar",
			size: 13
		});
		var k = Y(E, 1, !0);
		u(T), u(r);
		var A = Y(r, 2), M = (e) => {
			var t = me(), n = q(t);
			O(n, {
				name: "video",
				size: 14
			}), j(), u(t), D(() => _(t, "href", B(m))), S(e, t);
		};
		W(A, (e) => {
			B(m) && e(M);
		}), D((e) => {
			a = v(i, 1, "when svelte-1bk2mts", null, a, { cancel: B(g) }), H(s, e), H(k, B(p).calendar_name);
		}, [() => e(B(p), B(f))]), w("click", i, () => o.onopen((B(p).start ?? B(d)).slice(0, 10))), S(t, n);
	};
	W(E, (e) => {
		B(c) ? e(k) : B(s) ? B(p) ? e(P, -1) : e(M, 2) : e(A, 1);
	}), u(x), D(() => T = y(x, "", T, { "--c": B(p)?.color ?? "var(--accent)" })), S(i, x), N();
}
G(["click"]);
// plugins/stable/dav/ui/src/CalendarsSection.svelte
var ve = U("<p class=\"none svelte-1ajrurb\"> </p>"), ye = U("<p class=\"none svelte-1ajrurb\">Reading your calendars…</p>"), be = U("<p class=\"none svelte-1ajrurb\">No calendar yet. Make one in the vault (nothing to set up), or connect the calendar you already use.</p>"), xe = U("<span class=\"err svelte-1ajrurb\"> </span>"), Se = U("<span class=\"acts svelte-1ajrurb\"><button class=\"link svelte-1ajrurb\">Test</button> <button class=\"link svelte-1ajrurb\">Details</button></span>"), Ce = U("<span class=\"err svelte-1ajrurb\">!</span>"), we = U("<small class=\"svelte-1ajrurb\">· read-only</small>"), Te = U("<label title=\"New events, invitations and agents' events go here unless they say otherwise\"><input type=\"radio\" name=\"dav-target\" class=\"svelte-1ajrurb\"/>New events here</label>"), Ee = U("<button class=\"pc svelte-1ajrurb\" role=\"radio\"></button>"), De = U("<span class=\"pal svelte-1ajrurb\" role=\"radiogroup\"></span>"), Oe = U("<li><input type=\"checkbox\" title=\"Shown in the pane\"/> <button class=\"sq svelte-1ajrurb\" title=\"Colour\"></button> <span class=\"cname svelte-1ajrurb\"> <!><!></span> <span class=\"opts svelte-1ajrurb\"><!> <label title=\"Its events join dated tasks on Home's deadlines and the Deadlines page\"><input type=\"checkbox\" class=\"svelte-1ajrurb\"/>Deadlines</label></span> <!></li>"), ke = U("<ul class=\"cals svelte-1ajrurb\"></ul>"), Ae = U("<p class=\"none small svelte-1ajrurb\"> </p>"), je = U("<label class=\"svelte-1ajrurb\">Server address <input placeholder=\"https://cloud.example.org/remote.php/dav/\" class=\"svelte-1ajrurb\"/></label> <label class=\"svelte-1ajrurb\">User name <input class=\"svelte-1ajrurb\"/></label> <label class=\"svelte-1ajrurb\">App password <input type=\"password\" placeholder=\"unchanged\" autocomplete=\"new-password\" class=\"svelte-1ajrurb\"/></label>", 1), Me = U("<label class=\"svelte-1ajrurb\">Address <input type=\"email\" class=\"svelte-1ajrurb\"/></label> <p class=\"svelte-1ajrurb\"> </p>", 1), Ne = U("<label class=\"svelte-1ajrurb\">Folder <input placeholder=\"calendars\" class=\"svelte-1ajrurb\"/></label>"), Pe = U("<label class=\"svelte-1ajrurb\">Address <input class=\"svelte-1ajrurb\"/></label> <label class=\"svelte-1ajrurb\">Fetch every (minutes) <input type=\"number\" min=\"5\" placeholder=\"60\" class=\"svelte-1ajrurb\"/></label>", 1), Fe = U("<form class=\"form svelte-1ajrurb\"><!> <label class=\"svelte-1ajrurb\">Colour <input placeholder=\"#hex for calendars without their own\" class=\"svelte-1ajrurb\"/></label> <div class=\"row svelte-1ajrurb\"><button class=\"atlas-btn primary\">Save</button> <button type=\"button\" class=\"atlas-btn\">Cancel</button> <button type=\"button\" class=\"atlas-btn danger svelte-1ajrurb\">Remove…</button></div></form>"), Ie = U("<section class=\"place svelte-1ajrurb\"><header class=\"svelte-1ajrurb\"><span> </span> <b class=\"pname svelte-1ajrurb\"> </b> <span class=\"where svelte-1ajrurb\"> </span> <!> <!></header> <!> <!></section>"), Le = U("<button class=\"atlas-btn\">Sync now</button>"), Re = U("<p class=\"svelte-1ajrurb\">A calendar kept as a <code>.ics</code> file in the vault's <code>calendars/</code> folder: synced with the vault, readable by any calendar app.</p> <label class=\"svelte-1ajrurb\">Name <input placeholder=\"Personal\" class=\"svelte-1ajrurb\"/></label>", 1), ze = U("<label class=\"svelte-1ajrurb\">Server address <input placeholder=\"https://cloud.example.org/remote.php/dav/\" class=\"svelte-1ajrurb\"/></label> <label class=\"svelte-1ajrurb\">User name <input class=\"svelte-1ajrurb\"/></label> <label class=\"svelte-1ajrurb\">App password <input type=\"password\" autocomplete=\"new-password\" placeholder=\"made on the server, not your sign-in password\" class=\"svelte-1ajrurb\"/></label> <label class=\"svelte-1ajrurb\">Name (optional) <input placeholder=\"home\" class=\"svelte-1ajrurb\"/></label>", 1), Be = U("<p class=\"svelte-1ajrurb\">A public calendar by its address. Read-only.</p> <label class=\"svelte-1ajrurb\">Address <input placeholder=\"https://… .ics or webcal://…\" class=\"svelte-1ajrurb\"/></label> <label class=\"svelte-1ajrurb\">Name (optional) <input placeholder=\"holidays\" class=\"svelte-1ajrurb\"/></label>", 1), Ve = U("<label class=\"svelte-1ajrurb\">Address <input type=\"email\" placeholder=\"you@example.org\" class=\"svelte-1ajrurb\"/></label>"), He = U("<form class=\"form svelte-1ajrurb\"><div class=\"kinds svelte-1ajrurb\" role=\"radiogroup\" aria-label=\"Kind of calendar\"><button type=\"button\" role=\"radio\"><b>In the vault</b><small class=\"svelte-1ajrurb\">an .ics file, no account</small></button> <button type=\"button\" role=\"radio\"><b>Google Calendar</b><small class=\"svelte-1ajrurb\">through Email's Gmail sign-in</small></button> <button type=\"button\" role=\"radio\"><b>Outlook / Microsoft 365</b><small class=\"svelte-1ajrurb\">through Email's Outlook sign-in</small></button> <button type=\"button\" role=\"radio\"><b>CalDAV server</b><small class=\"svelte-1ajrurb\">Nextcloud, RustiCal, iCloud, Fastmail…</small></button> <button type=\"button\" role=\"radio\"><b>Subscribe by address</b><small class=\"svelte-1ajrurb\">holidays, a seminar series</small></button></div> <!> <div class=\"row svelte-1ajrurb\"><button class=\"atlas-btn primary\"> </button></div></form>"), Ue = U("<p class=\"said svelte-1ajrurb\" role=\"status\"> </p>"), We = U("<div class=\"hub svelte-1ajrurb\"><!> <!> <div class=\"adds svelte-1ajrurb\"><button>+ Add a calendar</button> <!></div> <!> <!></div>"), Ge = {
	hash: "svelte-1ajrurb",
	code: ".hub.svelte-1ajrurb {display:flex;flex-direction:column;gap:10px;}.place.svelte-1ajrurb {border:1px solid var(--border);border-radius:var(--radius-sm, 6px);background:var(--bg);padding:8px 10px;display:flex;flex-direction:column;gap:6px;min-width:0;}header.svelte-1ajrurb {display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;min-width:0;}.kind.svelte-1ajrurb {font-size:0.72em;text-transform:uppercase;letter-spacing:.04em;color:var(--text-muted);border:1px solid var(--border);border-radius:999px;padding:0 7px;}.k-local.svelte-1ajrurb {color:var(--accent-strong, var(--accent));border-color:color-mix(in srgb, var(--accent) 40%, var(--border));}.pname.svelte-1ajrurb {color:var(--text);}.where.svelte-1ajrurb {color:var(--text-faint);font-size:0.86em;min-width:0;flex:1 1 8em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.acts.svelte-1ajrurb {display:flex;gap:10px;margin-left:auto;}.link.svelte-1ajrurb {all:unset;cursor:pointer;color:var(--accent-strong, var(--accent));font-size:0.88em;}.link.svelte-1ajrurb:disabled {opacity:.5;cursor:default;}.link.svelte-1ajrurb:focus-visible {outline:2px solid var(--accent);outline-offset:2px;}.cals.svelte-1ajrurb {list-style:none;margin:0;padding:0;display:flex;flex-direction:column;}.cals.svelte-1ajrurb li:where(.svelte-1ajrurb) {display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:4px 0;border-top:1px solid var(--border);min-width:0;}.cals.svelte-1ajrurb li:where(.svelte-1ajrurb):first-child {border-top:0;}.cals.svelte-1ajrurb li.off:where(.svelte-1ajrurb) .cname:where(.svelte-1ajrurb) {color:var(--text-faint);}.cname.svelte-1ajrurb {flex:1 1 8em;min-width:0;color:var(--text);overflow-wrap:anywhere;}.cname.svelte-1ajrurb small:where(.svelte-1ajrurb) {color:var(--text-faint);}.opts.svelte-1ajrurb {display:flex;gap:6px;flex-wrap:wrap;}.opt.svelte-1ajrurb {display:inline-flex;align-items:center;gap:4px;font-size:0.86em;color:var(--text-muted);border:1px solid var(--border);border-radius:999px;padding:1px 8px 1px 4px;cursor:pointer;}.opt.on.svelte-1ajrurb {color:var(--text);border-color:color-mix(in srgb, var(--accent) 50%, var(--border));background:color-mix(in srgb, var(--accent) 10%, var(--bg));}.opt.svelte-1ajrurb input:where(.svelte-1ajrurb) {margin:0;}.err.svelte-1ajrurb {color:var(--red);font-size:0.88em;}.sq.svelte-1ajrurb {all:unset;cursor:pointer;width:12px;height:12px;border-radius:4px;background:var(--c);flex:none;}.sq.svelte-1ajrurb:focus-visible, .pc.svelte-1ajrurb:focus-visible {outline:2px solid var(--accent);outline-offset:2px;}.pal.svelte-1ajrurb {display:flex;gap:4px;flex-basis:100%;padding-left:26px;}.pc.svelte-1ajrurb {all:unset;cursor:pointer;width:16px;height:16px;border-radius:50%;background:var(--c);}.pc[aria-checked=\"true\"].svelte-1ajrurb {box-shadow:0 0 0 2px var(--bg-elev, var(--bg)), 0 0 0 4px var(--c);}.adds.svelte-1ajrurb, .row.svelte-1ajrurb {display:flex;gap:8px;flex-wrap:wrap;}.form.svelte-1ajrurb {display:flex;flex-direction:column;gap:8px;padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-alt);}.form.svelte-1ajrurb p:where(.svelte-1ajrurb) {margin:0;color:var(--text-muted);font-size:0.92em;}.form.svelte-1ajrurb label:where(.svelte-1ajrurb) {display:flex;align-items:center;gap:8px;color:var(--text-muted);flex-wrap:wrap;}.form.svelte-1ajrurb input:where(.svelte-1ajrurb) {flex:1;min-width:10em;padding:4px 8px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg);color:var(--text);font:inherit;}.kinds.svelte-1ajrurb {display:grid;grid-template-columns:repeat(auto-fit, minmax(150px, 1fr));gap:6px;}.kinds.svelte-1ajrurb button:where(.svelte-1ajrurb) {all:unset;cursor:pointer;display:flex;flex-direction:column;gap:2px;padding:8px 10px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg);}.kinds.svelte-1ajrurb button.on:where(.svelte-1ajrurb) {border-color:var(--accent);background:color-mix(in srgb, var(--accent) 10%, var(--bg));}.kinds.svelte-1ajrurb small:where(.svelte-1ajrurb) {color:var(--text-faint);}.danger.svelte-1ajrurb {color:var(--red);}.said.svelte-1ajrurb {margin:0;color:var(--text-muted);white-space:pre-line;}.none.svelte-1ajrurb {color:var(--text-faint);margin:4px 0;}.none.small.svelte-1ajrurb {font-size:0.88em;margin:0;}"
};
function Ke(e, n) {
	t(n, !0), b(e, Ge);
	let i = [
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
	], c = J(m([])), d = J(m([])), x = J(!0), E = J(""), O = J(m([])), k = J(m({})), A = J(""), M = J(m([])), P = J(null), F = J(!1), I = J("local"), L = J(m({
		name: "",
		address: "",
		url: "",
		user: "",
		password: ""
	})), R = J(null), z = J(m({})), V = J(!1), U = J(""), G = J(0);
	function K() {
		let e = n.ctx.settings();
		r(O, (e.hidden ?? []).slice(), !0), r(k, Object.fromEntries((e.colors ?? []).flatMap((e) => {
			let t = e.lastIndexOf(":");
			return t > 0 ? [[e.slice(0, t).trim(), e.slice(t + 1).trim()]] : [];
		})), !0), r(A, String(e.calendar ?? ""), !0), r(M, (e.deadline_calendars ?? []).slice(), !0), h(G);
	}
	async function ee() {
		r(x, !0);
		try {
			let e = await n.ctx.call("sources", {}, 30);
			r(c, e.sources, !0), r(d, e.accounts ?? [], !0), r(E, "");
		} catch (e) {
			r(E, String(e?.message ?? e), !0);
		} finally {
			r(x, !1);
		}
	}
	l(() => {
		K(), ee();
	});
	let ne = () => (B(G), n.ctx.settings().accounts ?? []), Z = () => (B(G), n.ctx.settings().subscriptions ?? []), re = (e) => e.server === "local" ? "local" : e.server === "google" ? "google" : e.server === "exchange" ? "exchange" : "caldav", ie = {
		local: "In the vault",
		google: "Google",
		exchange: "Outlook",
		caldav: "CalDAV",
		subscribe: "Subscription"
	}, ae = (e) => e.id.replace(/^sub:/, ""), Q = a(() => {
		let e = [];
		for (let t of ne()) {
			let n = re(t);
			e.push({
				key: `a:${t.name}`,
				sub: !1,
				card: t,
				kind: n,
				calendars: B(c).filter((e) => e.kind !== "ics" && e.account === t.name),
				error: B(d).find((e) => e.name === t.name)?.error
			});
		}
		e.sort((e, t) => Number(t.kind === "local") - Number(e.kind === "local"));
		for (let t of Z()) e.push({
			key: `s:${t.name}`,
			sub: !0,
			card: t,
			kind: "subscribe",
			calendars: B(c).filter((e) => e.kind === "ics" && ae(e) === t.name)
		});
		let t = new Set(e.flatMap((e) => e.calendars.map((e) => e.id))), n = B(c).filter((e) => !t.has(e.id));
		return n.length && e.push({
			key: "other",
			sub: !1,
			card: { name: "Other" },
			kind: "caldav",
			calendars: n
		}), e;
	}), oe = a(() => B(Q).flatMap((e) => e.calendars).filter((e) => e.writable));
	function se(e) {
		if (e.kind === "local") return `.ics files in ${e.card.folder || "calendars"}/`;
		if (e.kind === "subscribe") return String(e.card.url ?? "");
		if (e.kind === "caldav") try {
			return `${e.card.user ?? ""} · ${new URL(String(e.card.url)).host}`;
		} catch {
			return String(e.card.user ?? "");
		}
		return String(e.card.user ?? "");
	}
	let ce = (e) => !B(O).includes(e.id) && !B(O).includes(e.name), le = (e) => B(k)[e.id] ?? B(k)[e.name] ?? e.shown_color ?? e.color ?? te(e.id), ue = (e) => B(A) === e.id || B(A) === e.name || !B(A) && e === B(oe)[0], de = (e) => B(M).includes(e.id) || B(M).includes(e.name);
	function fe(e) {
		r(O, ce(e) ? [...B(O), e.id] : B(O).filter((t) => t !== e.id && t !== e.name), !0), n.ctx.save({ hidden: B(O) });
	}
	function pe(e, t) {
		let i = Object.fromEntries(Object.entries(B(k)).filter(([t]) => t !== e.name));
		r(k, {
			...i,
			[e.id]: t
		}, !0), r(P, null), n.ctx.save({ colors: Object.entries(B(k)).map(([e, t]) => `${e}: ${t}`) });
	}
	function me(e) {
		r(A, e.id, !0), n.ctx.save({ calendar: e.id });
	}
	function he(e) {
		r(M, de(e) ? B(M).filter((t) => t !== e.id && t !== e.name) : [...B(M), e.id], !0), n.ctx.save({ deadline_calendars: B(M) });
	}
	function ge(e, t) {
		let n = e.trim().replace(/@.*$/, "").replace(/[^A-Za-z0-9.@_ -]+/g, "-").replace(/^[-. ]+|[-. ]+$/g, "") || "calendar", r = n;
		for (let e = 2; t.includes(r); e++) r = `${n}-${e}`;
		return r;
	}
	async function $(e, t) {
		r(V, !0), r(U, "");
		try {
			r(U, await e(), !0), t?.(), K(), await ee();
		} catch (e) {
			r(U, `Not done: ${e?.message ?? e}`);
		} finally {
			r(V, !1);
		}
	}
	function _e() {
		r(F, !B(F)), r(R, null), r(L, {
			name: "",
			address: "",
			url: "",
			user: "",
			password: ""
		}, !0), r(U, "");
	}
	let Ke = () => $(async () => {
		if (B(I) === "local") {
			let e = B(L).name.trim();
			if (!e) throw Error("give it a name");
			let t = await p(n.ctx.settings(), n.ctx.save);
			return `“${e}” made: ${(await n.ctx.call("new_calendar", {
				account: t,
				name: e
			}, 60)).path}`;
		}
		if (B(I) === "subscribe") {
			let e = B(L).url.trim();
			if (!/^(https?|webcal):\/\//.test(e)) throw Error("an address starting with https:// or webcal://");
			let t = ge(B(L).name || new URL(e.replace(/^webcal:/, "https:")).hostname.split(".")[0], Z().map((e) => String(e.name)));
			return await n.ctx.save({ subscriptions: [...Z(), {
				name: t,
				url: e
			}] }), n.ctx.call("refresh", { force: !0 }, 120).catch(() => {}), `Subscribed to “${t}”.`;
		}
		let e = ne();
		if (B(I) === "caldav") {
			if (!B(L).url.trim() || !B(L).user.trim()) throw Error("give the server's address and your user name");
			let t = ge(B(L).name || new URL(B(L).url.trim()).hostname.split(".")[0], e.map((e) => String(e.name)));
			return B(L).password && n.secrets && await n.secrets.set(`accounts.${t}.password`, B(L).password), await n.ctx.save({ accounts: [...e, {
				name: t,
				server: "caldav",
				url: B(L).url.trim(),
				user: B(L).user.trim()
			}] }), n.ctx.call("refresh", { force: !0 }, 300).catch(() => {}), B(L).password ? `“${t}” added.` : `“${t}” added. Give its app password in its card (Details).`;
		}
		if (!B(L).address.includes("@")) throw Error("give the account's address");
		let t = ge(B(L).address, e.map((e) => String(e.name)));
		return await n.ctx.save({ accounts: [...e, {
			name: t,
			server: B(I),
			user: B(L).address.trim()
		}] }), n.ctx.call("refresh", { force: !0 }, 300).catch(() => {}), `“${t}” added: it signs in through the Email plugin's ${B(I) === "google" ? "Gmail" : "Outlook"} account of ${B(L).address.trim()}.`;
	}, () => r(F, !1));
	function qe(e) {
		B(R) === e.key ? r(R, null) : (r(R, e.key, !0), r(F, !1), r(U, ""), r(z, {
			...e.card,
			password: ""
		}, !0));
	}
	let Je = (e) => $(async () => {
		let { password: t, ...r } = B(z), i = Object.fromEntries(Object.entries(r).filter(([, e]) => e !== "" && e != null));
		return e.sub ? await n.ctx.save({ subscriptions: Z().map((t) => t.name === e.card.name ? i : t) }) : (t && n.secrets && await n.secrets.set(`accounts.${e.card.name}.password`, String(t)), await n.ctx.save({ accounts: ne().map((t) => t.name === e.card.name ? i : t) })), n.ctx.call("refresh", { force: !0 }, 300).catch(() => {}), `“${e.card.name}” saved.`;
	}, () => r(R, null)), Ye = (e) => $(async () => {
		if (e.sub) {
			let t = await n.ctx.call("test_subscription", { record: e.card }, 60);
			return `${e.card.name}: ${t.summary}`;
		}
		let t = B(R) === e.key ? { ...B(z) } : { ...e.card }, r = await n.ctx.call("test_account", { record: t }, 60);
		if (!r.ok) throw Error(`${e.card.name}: ${r.text}`);
		return `${e.card.name}: ${r.text}`;
	}), Xe = () => $(async () => {
		let e = await n.ctx.call("refresh", { force: !0 }, 300);
		return e.errors.length ? e.errors.join("\n") : "Every account and subscription is up to date.";
	}), Ze = (e) => $(async () => {
		let t = e.kind === "local" ? "Its .ics files stay in the vault." : "Nothing on the server is touched.";
		return await n.ask(`Remove “${e.card.name}” from Atlas?`, {
			ok: "Remove",
			hint: t,
			danger: !0
		}) ? (e.sub ? await n.ctx.save({ subscriptions: Z().filter((t) => t.name !== e.card.name) }) : await n.ctx.save({ accounts: ne().filter((t) => t.name !== e.card.name) }), `“${e.card.name}” removed.`) : "";
	}, () => r(R, null));
	var Qe = We(), $e = q(Qe), et = (e) => {
		var t = ve(), n = C(t);
		D(() => H(n, `Calendars not read: ${B(E) ?? ""}`)), S(e, t);
	}, tt = (e) => {
		var t = ye();
		S(e, t);
	}, nt = (e) => {
		var t = be();
		S(e, t);
	};
	W($e, (e) => {
		B(E) ? e(et) : B(x) && !B(c).length && !B(Q).length ? e(tt, 1) : B(Q).length || e(nt, 2);
	});
	var rt = Y($e, 2);
	f(rt, 17, () => B(Q), (e) => e.key, (e, t) => {
		var n = Ie(), a = q(n), c = q(a), l = C(c, !0), d = Y(c, 2), p = C(d, !0), m = Y(d, 2), h = C(m, !0), b = Y(m, 2), x = (e) => {
			var n = xe(), r = C(n);
			D(() => {
				_(n, "title", B(t).error), H(r, `! ${B(t).error ?? ""}`);
			}), S(e, n);
		};
		W(b, (e) => {
			B(t).error && e(x);
		});
		var E = Y(b, 2), O = (e) => {
			var n = Se(), r = q(n), i = Y(r, 2);
			u(n), D(() => {
				r.disabled = B(V), _(i, "aria-expanded", B(R) === B(t).key);
			}), w("click", r, () => void Ye(B(t))), w("click", i, () => qe(B(t))), S(e, n);
		};
		W(E, (e) => {
			B(t).key !== "other" && e(O);
		}), u(a);
		var k = Y(a, 2), A = (e) => {
			var n = ke();
			f(n, 21, () => B(t).calendars, (e) => e.id, (e, t) => {
				var n = Oe();
				let a;
				var s = q(n);
				g(s);
				var c = Y(s, 2);
				let l;
				var d = Y(c, 2), p = q(d, !0), m = Y(p), h = (e) => {
					var n = Ce();
					D(() => _(n, "title", B(t).error)), S(e, n);
				};
				W(m, (e) => {
					B(t).error && e(h);
				});
				var b = Y(m), x = (e) => {
					var t = we();
					S(e, t);
				};
				W(b, (e) => {
					!B(t).writable && B(t).kind !== "ics" && e(x);
				}), u(d);
				var C = Y(d, 2), T = q(C), E = (e) => {
					var n = Te();
					let r;
					var i = q(n);
					g(i), j(), u(n), D((e, t) => {
						r = v(n, 1, "opt svelte-1ajrurb", null, r, { on: e }), o(i, t);
					}, [() => ue(B(t)), () => ue(B(t))]), w("change", i, () => me(B(t))), S(e, n);
				};
				W(T, (e) => {
					B(t).writable && e(E);
				});
				var O = Y(T, 2);
				let k;
				var A = q(O);
				g(A), j(), u(O), u(C);
				var M = Y(C, 2), N = (e) => {
					var n = De();
					f(n, 20, () => i, (e) => e, (e, n) => {
						var r = Ee();
						let i;
						D((e) => {
							_(r, "aria-checked", e), _(r, "aria-label", n), i = y(r, "", i, { "--c": n });
						}, [() => le(B(t)) === n]), w("click", r, () => pe(B(t), n)), S(e, r);
					}), u(n), D(() => _(n, "aria-label", `Colour of ${B(t).name ?? ""}`)), S(e, n);
				};
				W(M, (e) => {
					B(P) === B(t).id && e(N);
				}), u(n), D((e, r, i, u, d) => {
					a = v(n, 1, "svelte-1ajrurb", null, a, { off: e }), o(s, r), _(s, "aria-label", `Show ${B(t).name ?? ""} in the pane`), _(c, "aria-label", `Colour of ${B(t).name ?? ""}`), l = y(c, "", l, { "--c": i }), H(p, B(t).name), k = v(O, 1, "opt svelte-1ajrurb", null, k, { on: u }), o(A, d);
				}, [
					() => !ce(B(t)),
					() => ce(B(t)),
					() => le(B(t)),
					() => de(B(t)),
					() => de(B(t))
				]), w("change", s, () => fe(B(t))), w("click", c, () => r(P, B(P) === B(t).id ? null : B(t).id, !0)), w("change", A, () => he(B(t))), S(e, n);
			}), u(n), S(e, n);
		}, M = (e) => {
			var n = Ae(), r = C(n, !0);
			D(() => H(r, B(t).error ? "Not reached yet." : B(t).kind === "local" ? "No calendar in it yet: add one with “Add a calendar”." : "No calendar read yet — Test it, or Sync now.")), S(e, n);
		};
		W(k, (e) => {
			B(t).calendars.length ? e(A) : B(t).key !== "other" && e(M, 1);
		});
		var N = Y(k, 2), F = (e) => {
			var n = Fe(), i = q(n), a = (e) => {
				var t = je(), n = X(t), r = Y(q(n));
				g(r), u(n);
				var i = Y(n, 2), a = Y(q(i));
				g(a), u(i);
				var o = Y(i, 2), c = Y(q(o));
				g(c), u(o), s(r, () => B(z).url, (e) => B(z).url = e), s(a, () => B(z).user, (e) => B(z).user = e), s(c, () => B(z).password, (e) => B(z).password = e), S(e, t);
			}, o = (e) => {
				var n = Me(), r = X(n), i = Y(q(r));
				g(i), u(r);
				var a = Y(r, 2), o = C(a);
				D(() => H(o, `Signed in through the Email plugin's ${B(t).kind === "google" ? "Gmail" : "Outlook"} account of this address.`)), s(i, () => B(z).user, (e) => B(z).user = e), S(e, n);
			}, c = (e) => {
				var t = Ne(), n = Y(q(t));
				g(n), u(t), s(n, () => B(z).folder, (e) => B(z).folder = e), S(e, t);
			}, l = (e) => {
				var t = Pe(), n = X(t), r = Y(q(n));
				g(r), u(n);
				var i = Y(n, 2), a = Y(q(i));
				g(a), u(i), s(r, () => B(z).url, (e) => B(z).url = e), s(a, () => B(z).refresh, (e) => B(z).refresh = e), S(e, t);
			};
			W(i, (e) => {
				B(t).kind === "caldav" ? e(a) : B(t).kind === "google" || B(t).kind === "exchange" ? e(o, 1) : B(t).kind === "local" ? e(c, 2) : e(l, -1);
			});
			var d = Y(i, 2), f = Y(q(d));
			g(f), u(d);
			var p = Y(d, 2), m = q(p), h = Y(m, 2), _ = Y(h, 2);
			u(p), u(n), D(() => {
				m.disabled = B(V), _.disabled = B(V);
			}), T("submit", n, (e) => {
				e.preventDefault(), Je(B(t));
			}), s(f, () => B(z).color, (e) => B(z).color = e), w("click", h, () => r(R, null)), w("click", _, () => void Ze(B(t))), S(e, n);
		};
		W(N, (e) => {
			B(R) === B(t).key && e(F);
		}), u(n), D((e, r) => {
			_(n, "aria-label", B(t).card.name), v(c, 1, `kind k-${B(t).kind ?? ""}`, "svelte-1ajrurb"), H(l, ie[B(t).kind]), H(p, B(t).card.name), _(m, "title", e), H(h, r);
		}, [() => se(B(t)), () => se(B(t))]), S(e, n);
	});
	var it = Y(rt, 2), at = q(it);
	let ot;
	var st = Y(at, 2), ct = (e) => {
		var t = Le();
		D(() => t.disabled = B(V)), w("click", t, () => void Xe()), S(e, t);
	}, lt = a(() => B(Q).some((e) => !e.sub && e.kind !== "local") || Z().length);
	W(st, (e) => {
		B(lt) && e(ct);
	}), u(it);
	var ut = Y(it, 2), dt = (e) => {
		var t = He(), n = q(t), i = q(n);
		let a;
		var o = Y(i, 2);
		let c;
		var l = Y(o, 2);
		let d;
		var f = Y(l, 2);
		let p;
		var m = Y(f, 2);
		let h;
		u(n);
		var y = Y(n, 2), b = (e) => {
			var t = Re(), n = Y(X(t), 2), r = Y(q(n));
			g(r), u(n), s(r, () => B(L).name, (e) => B(L).name = e), S(e, t);
		}, x = (e) => {
			var t = ze(), n = X(t), r = Y(q(n));
			g(r), u(n);
			var i = Y(n, 2), a = Y(q(i));
			g(a), u(i);
			var o = Y(i, 2), c = Y(q(o));
			g(c), u(o);
			var l = Y(o, 2), d = Y(q(l));
			g(d), u(l), s(r, () => B(L).url, (e) => B(L).url = e), s(a, () => B(L).user, (e) => B(L).user = e), s(c, () => B(L).password, (e) => B(L).password = e), s(d, () => B(L).name, (e) => B(L).name = e), S(e, t);
		}, E = (e) => {
			var t = Be(), n = Y(X(t), 2), r = Y(q(n));
			g(r), u(n);
			var i = Y(n, 2), a = Y(q(i));
			g(a), u(i), s(r, () => B(L).url, (e) => B(L).url = e), s(a, () => B(L).name, (e) => B(L).name = e), S(e, t);
		}, O = (e) => {
			var t = Ve(), n = Y(q(t));
			g(n), u(t), s(n, () => B(L).address, (e) => B(L).address = e), S(e, t);
		};
		W(y, (e) => {
			B(I) === "local" ? e(b) : B(I) === "caldav" ? e(x, 1) : B(I) === "subscribe" ? e(E, 2) : e(O, -1);
		});
		var k = Y(y, 2), A = q(k), j = C(A, !0);
		u(k), u(t), D(() => {
			_(i, "aria-checked", B(I) === "local"), a = v(i, 1, "svelte-1ajrurb", null, a, { on: B(I) === "local" }), _(o, "aria-checked", B(I) === "google"), c = v(o, 1, "svelte-1ajrurb", null, c, { on: B(I) === "google" }), _(l, "aria-checked", B(I) === "exchange"), d = v(l, 1, "svelte-1ajrurb", null, d, { on: B(I) === "exchange" }), _(f, "aria-checked", B(I) === "caldav"), p = v(f, 1, "svelte-1ajrurb", null, p, { on: B(I) === "caldav" }), _(m, "aria-checked", B(I) === "subscribe"), h = v(m, 1, "svelte-1ajrurb", null, h, { on: B(I) === "subscribe" }), A.disabled = B(V), H(j, B(I) === "local" ? "Make it" : B(I) === "subscribe" ? "Subscribe" : "Connect");
		}), T("submit", t, (e) => {
			e.preventDefault(), Ke();
		}), w("click", i, () => r(I, "local")), w("click", o, () => r(I, "google")), w("click", l, () => r(I, "exchange")), w("click", f, () => r(I, "caldav")), w("click", m, () => r(I, "subscribe")), S(e, t);
	};
	W(ut, (e) => {
		B(F) && e(dt);
	});
	var ft = Y(ut, 2), pt = (e) => {
		var t = Ue(), n = C(t, !0);
		D(() => H(n, B(U))), S(e, t);
	};
	W(ft, (e) => {
		B(U) && e(pt);
	}), u(Qe), D(() => {
		ot = v(at, 1, "atlas-btn", null, ot, { primary: !B(Q).length }), _(at, "aria-expanded", B(F));
	}), w("click", at, _e), S(e, Qe), N();
}
G(["click", "change"]);
// ui/src/lib/local-day.ts
var qe = (e = /* @__PURE__ */ new Date()) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
// plugins/stable/dav/ui/src/main.ts
function Je(t) {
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
			date: qe(),
			view: "day"
		})
	}), t.registerCommand({
		id: "new",
		title: "Calendar: new event",
		run: () => typeof t.openDialog == "function" ? void t.openDialog(L, {
			title: "New event",
			width: 640,
			height: 560
		}) : i({ create: !0 })
	}), window.addEventListener("atlas-calendar:new", (e) => {
		let { ack: n, ...r } = e.detail ?? {};
		n && window.dispatchEvent(new CustomEvent("atlas-calendar:heard")), typeof t.openDialog == "function" ? t.openDialog(ee(r), {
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
					let e = await z(t, "sync", {}, 300), n = (e.events ?? []).filter((e) => e.outcome === "failed").map((e) => `${e.title}: ${e.why}`);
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
				await z(t, "refresh", { force: !0 }, 300);
				let e = await z(t, "calendars");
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
				let e = await z(t, "test_account", { record: n }, 60);
				t.toast(String(n.name ?? "Account"), e.text, e.ok ? "success" : "error"), e.ok && z(t, "refresh", { force: !0 }, 300).catch(() => {});
			} catch (e) {
				t.toast("Calendar", e.message, "error");
			}
		}
	}), t.registerCommand({
		id: "sync-now",
		title: "Calendar: sync now",
		run: async () => {
			try {
				let e = await z(t, "refresh", { force: !0 }, 300);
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
				let e = await z(t, "test_subscription", { record: n }, 60);
				t.toast("Subscription", e.summary, "success"), z(t, "refresh", { force: !0 }, 120).catch(() => {});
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
	let a = (n) => {
		let r = /* @__PURE__ */ new Date();
		t.pick({
			placeholder: "Link to which event? (type to filter)",
			tag: "Link to event",
			icon: "calendar",
			items: async () => {
				let n = await z(t, "range", {
					from: c(P(r, -14)),
					to: c(P(r, 60))
				}, 60), i = (e) => Math.abs(new Date(e.start.length === 10 ? `${e.start}T12:00` : e.start).getTime() - r.getTime());
				return n.events.filter((e) => e.calendar !== "notes").sort((e, t) => i(e) - i(t)).slice(0, 200).map((n) => ({
					value: JSON.stringify({
						uid: n.uid,
						rid: n.rid,
						start: n.start
					}),
					title: n.summary || "(no title)",
					detail: `${e(n, K(t.plugin.settings.time_format))} · ${n.calendar_name}`
				}));
			},
			onpick: async (e) => {
				try {
					let r = await z(t, "link_event", {
						...JSON.parse(e),
						link: n
					}, 60);
					t.toast("Linked to the event", `${n.replace(/\.md$/, "")} → ${r.note.replace(/\.md$/, "").split("/").pop()}`, "success", {
						label: "Open",
						run: () => t.open(r.note)
					});
				} catch (e) {
					t.toast("Not linked", e.message, "error");
				}
			}
		});
	}, o = () => {
		let e = t.context().active;
		return e?.path && /\.md$/i.test(e.path) ? e.path : null;
	}, s = null, l = async () => {
		if (s && Date.now() - s.at < 6e4) return s.events;
		let e = /* @__PURE__ */ new Date(), n = await z(t, "range", {
			from: c(P(e, -30)),
			to: c(P(e, 60))
		}, 30);
		return s = {
			at: Date.now(),
			events: n.events.filter((e) => e.uid && !e.task && e.calendar !== "notes")
		}, s.events;
	}, u = /\[\[([^\]\n|#]{2,})$/;
	t.editor.registerCompletion({
		where: "note",
		trigger: u,
		async complete({ before: n }) {
			if (!r()) return null;
			let i = u.exec(n)?.[1].trim().toLowerCase() ?? "";
			if (i.length < 2) return null;
			let a = Date.now(), o = (e) => Math.abs(new Date(e.start.length === 10 ? `${e.start}T12:00` : e.start).getTime() - a);
			return (await l().catch(() => [])).filter((e) => (e.summary ?? "").toLowerCase().includes(i)).sort((e, t) => o(e) - o(t)).slice(0, 5).map((n) => ({
				label: n.summary,
				kind: "event",
				detail: `event · ${e(n, K(t.plugin.settings.time_format))}`,
				apply(e, r, i) {
					let a = e.state.sliceDoc(r, i);
					z(t, "event_note", {
						uid: n.uid,
						rid: n.rid,
						start: n.start
					}, 60).then((t) => {
						if (e.state.sliceDoc(r, i) !== a) return;
						let n = e.state.sliceDoc(i, i + 2) === "]]" ? "" : "]]", o = `[[${t.note.replace(/\.md$/, "").split("/").pop()}${n}`;
						e.dispatch({
							changes: {
								from: r,
								to: i,
								insert: o
							},
							selection: { anchor: r + o.length + (n ? 0 : 2) }
						});
					}, (e) => t.toast("No event note", e.message, "error"));
				}
			}));
		}
	}), t.registerCommand({
		id: "link",
		title: "Calendar: link this note to an event…",
		run: () => {
			let e = o();
			e ? a(e) : t.toast("Calendar", "Open the note to link first.", "error");
		}
	}), window.addEventListener("atlas-calendar:link", (e) => {
		let { link: t, ack: n } = e.detail ?? {};
		n && window.dispatchEvent(new CustomEvent("atlas-calendar:heard")), t && a(t);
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
	}), t.registerBlock("calendar.event", (e, n) => {
		let r = I(_e, {
			target: e,
			props: {
				atlas: t,
				props: n.props,
				onopen: (e) => i({
					date: e,
					view: "day"
				})
			}
		});
		return () => k(r);
	}, { title: "Calendar: the event of this note" }), t.registerBlock("dav.upcoming", (e, n) => {
		let r = I(ce, {
			target: e,
			props: {
				atlas: t,
				options: n.options ?? {},
				onopen: (e) => i({
					date: e,
					view: "day"
				})
			}
		});
		return () => k(r);
	}, {
		title: "Calendar: upcoming",
		options: [{
			key: "days",
			label: "Days",
			kind: "number"
		}]
	}), t.plugin.settings.url && t.plugin.settings.user && !n().length && (async () => {
		let e = await z(t, "migrate", {}, 60);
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
		hint: "Where your calendars come from — the vault, each account, each subscription — with its calendars inside: shown or not, its colour, where new events go, which hold deadlines. Add any kind with “Add a calendar”.",
		place: "before",
		mount(e, n) {
			let r = I(Ke, {
				target: e,
				props: {
					ctx: n,
					secrets: t.secrets,
					ask: (e, n) => t.confirm(e, n)
				}
			});
			return () => k(r);
		}
	}), f = setTimeout(() => {
		z(t, "watch", {}, 60).catch(() => {});
	}, 5e3);
	return () => {
		clearTimeout(f), d?.();
	};
}
export { Je as register };
