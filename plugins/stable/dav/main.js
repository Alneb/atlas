import { $ as e, At as t, B as n, Ct as r, D as i, Dt as a, F as o, H as s, J as c, O as l, Ot as u, P as d, S as f, St as p, U as m, V as h, X as g, Y as _, _ as v, _t as y, at as b, b as x, bt as S, ct as C, dt as w, et as T, g as E, gt as D, h as O, i as k, it as A, j, k as M, kt as ee, l as N, lt as P, nt as F, o as I, p as L, pt as R, q as z, r as B, rt as V, tt as H, ut as te, vt as U, w as W, wt as G, x as K, xt as q, yt as J } from "./ui-lib/layout.js";
// plugins/stable/dav/ui/src/Upcoming.svelte
var ne = b("<div class=\"atlas-notice error\"> <div class=\"actions\"><button class=\"atlas-btn\">Settings…</button></div></div>"), re = b("<div class=\"atlas-empty\">Reading the calendar…</div>"), Y = b("<div class=\"atlas-empty\">Nothing.</div>"), X = b("<button class=\"ev svelte-10ncuqf\"><span class=\"bar svelte-10ncuqf\" aria-hidden=\"true\"></span> <span class=\"t svelte-10ncuqf\"> </span> <span class=\"s svelte-10ncuqf\"> </span></button>"), ie = b("<button class=\"more svelte-10ncuqf\"> </button>"), ae = b("<section class=\"svelte-10ncuqf\"><button class=\"day svelte-10ncuqf\"> </button> <!> <!> <!></section>"), oe = b("<div class=\"up svelte-10ncuqf\"><!></div>"), Z = {
	hash: "svelte-10ncuqf",
	code: ".up.svelte-10ncuqf {display:grid;gap:8px;container-type:inline-size;}section.svelte-10ncuqf {display:grid;gap:1px;}.day.svelte-10ncuqf {all:unset;cursor:pointer;font-size:0.75em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);font-weight:600;padding:2px 0;}.day.svelte-10ncuqf:hover {color:var(--text);}.ev.svelte-10ncuqf, .more.svelte-10ncuqf {all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:8px;padding:3px 6px;border-radius:var(--radius-sm);min-width:0;}.ev.svelte-10ncuqf:hover, .more.svelte-10ncuqf:hover {background:var(--bg-hover);}.ev.svelte-10ncuqf:focus-visible, .day.svelte-10ncuqf:focus-visible, .more.svelte-10ncuqf:focus-visible {outline:2px solid var(--accent);outline-offset:-1px;}.bar.svelte-10ncuqf {width:3px;align-self:stretch;border-radius:2px;background:var(--c);flex:none;}.t.svelte-10ncuqf {width:4.6em;flex:none;color:var(--text-muted);font-variant-numeric:tabular-nums;font-size:0.9em;}.s.svelte-10ncuqf {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.more.svelte-10ncuqf {color:var(--text-muted);font-size:0.85em;}"
};
function se(n, r) {
	u(r, !0), _(n, Z);
	let c = p(S([])), l = p(""), f = p(!1), m = Math.max(1, Math.min(31, Number(r.options.days ?? 7) || 7)), h = M(/* @__PURE__ */ new Date()), v = G(() => E(r.atlas.plugin.settings.time_format));
	async function b() {
		try {
			let e = await L(r.atlas, "range", {
				from: d(h),
				to: d(N(h, m - 1)),
				notes: r.atlas.plugin.settings.show_notes !== !1
			}, 30);
			q(c, e.events, !0), q(l, "");
		} catch (e) {
			q(l, e.message, !0);
		}
		q(f, !0);
	}
	o(() => {
		b(), L(r.atlas, "watch", {}, 30).then(b, () => {});
		let e, t = r.atlas.helper.on("changed", () => {
			clearTimeout(e), e = setTimeout(() => void b(), 250);
		});
		return () => {
			clearTimeout(e), t();
		};
	});
	let x = G(() => Array.from({ length: m }, (e, t) => N(h, t)).map((e) => ({
		d: e,
		evs: B(w(c), e).sort((e, t) => Number(!e.all_day) - Number(!t.all_day) || O(e).getTime() - O(t).getTime())
	})).filter((e, t) => t < 2 || e.evs.length)), C = (e) => i(e, h) ? "Today" : i(e, N(h, 1)) ? "Tomorrow" : e.toLocaleDateString(void 0, {
		weekday: "long",
		day: "numeric",
		month: "short"
	});
	function T(e, t) {
		let n = e ? W(e) : null;
		n ? r.atlas.open(n) : r.onopen(d(t));
	}
	var k = oe(), ee = D(k), F = (e) => {
		var n = ne(), i = D(n, !0), a = J(i), o = U(a);
		t(n), R(() => H(i, w(l))), P("click", o, () => r.atlas.plugin.openSettings()), V(e, n);
	}, I = (e) => {
		var t = re();
		V(e, t);
	}, te = (n) => {
		var r = A(), i = y(r);
		g(i, 17, () => w(x), (e) => e.d.getTime(), (n, r) => {
			var i = ae(), a = D(i), o = U(a, !0), c = J(a, 2), l = (e) => {
				var t = Y();
				V(e, t);
			};
			e(c, (e) => {
				w(r).evs.length || e(l);
			});
			var u = J(c, 2);
			g(u, 17, () => w(r).evs.slice(0, 6), (e) => e.calendar + e.uid + (e.rid ?? ""), (e, n) => {
				var i = X();
				let a;
				var o = J(D(i), 2), c = U(o, !0), l = J(o, 2), u = U(l, !0);
				t(i), R((e) => {
					s(i, "title", w(n).calendar_name), a = z(i, "", a, { "--c": w(n).color ?? "var(--accent)" }), H(c, e), H(u, w(n).summary || "(no title)");
				}, [() => w(n).all_day ? "all day" : j(O(w(n)), w(v))]), P("click", i, () => T(w(n), w(r).d)), V(e, i);
			});
			var d = J(u, 2), f = (e) => {
				var t = ie(), n = U(t);
				R(() => H(n, `+${w(r).evs.length - 6} more`)), P("click", t, () => T(null, w(r).d)), V(e, t);
			};
			e(d, (e) => {
				w(r).evs.length > 6 && e(f);
			}), t(i), R((e) => H(o, e), [() => C(w(r).d)]), P("click", a, () => T(null, w(r).d)), V(n, i);
		}), V(n, r);
	};
	e(ee, (e) => {
		w(l) ? e(F) : w(f) ? e(te, -1) : e(I, 1);
	}), t(k), V(n, k), a();
}
C(["click"]);
// plugins/stable/dav/ui/src/EventBlock.svelte
var ce = b("<div class=\"atlas-notice error\"> </div>"), le = b("<div class=\"atlas-empty\">Reading the calendar…</div>"), ue = b("<div class=\"atlas-empty\"> </div>"), de = b("<span class=\"warn svelte-1bk2mts\">Cancelled</span>"), Q = b("<span class=\"line svelte-1bk2mts\"><!> </span>"), fe = b("<a class=\"atlas-btn join svelte-1bk2mts\" target=\"_blank\" rel=\"noreferrer\" data-outside=\"\"><!>Join</a>"), pe = b("<span class=\"sq svelte-1bk2mts\" aria-hidden=\"true\"></span> <div class=\"main svelte-1bk2mts\"><button title=\"Open this day in the calendar\"> </button> <!> <!> <!> <span class=\"line faint svelte-1bk2mts\"><!> </span></div> <!>", 1), me = b("<div class=\"evb svelte-1bk2mts\"><!></div>"), he = {
	hash: "svelte-1bk2mts",
	code: ".evb.svelte-1bk2mts {display:flex;gap:10px;align-items:flex-start;container-type:inline-size;min-width:0;}.sq.svelte-1bk2mts {width:12px;height:12px;border-radius:3px;background:var(--c);flex:none;margin-top:4px;}.main.svelte-1bk2mts {display:grid;gap:2px;flex:1;min-width:0;}.when.svelte-1bk2mts {all:unset;cursor:pointer;font-weight:600;color:var(--heading);overflow-wrap:anywhere;border-radius:var(--radius-sm);}.when.svelte-1bk2mts:hover {text-decoration:underline;}.when.svelte-1bk2mts:focus-visible {outline:2px solid var(--accent);}.cancel.svelte-1bk2mts {text-decoration:line-through;}.warn.svelte-1bk2mts {color:var(--red);font-size:0.88em;}.line.svelte-1bk2mts {display:flex;gap:6px;align-items:center;color:var(--text);font-size:0.9em;min-width:0;overflow-wrap:anywhere;}.line.svelte-1bk2mts .icon {color:var(--text-faint);flex:none;}.faint.svelte-1bk2mts {color:var(--text-muted);}.join.svelte-1bk2mts {display:inline-flex;align-items:center;gap:6px;text-decoration:none;flex:none;}"
};
function ge(n, r) {
	u(r, !0), _(n, he);
	let i = p(null), d = p(""), f = p(""), m = G(() => E(r.atlas.plugin.settings.time_format)), h = G(() => w(i)?.event ?? null), g = G(() => w(h) ? K(w(h)) : null);
	async function v() {
		try {
			let e = await r.props(), t = (t) => e[t] === void 0 || e[t] === null ? "" : String(e[t]);
			if (!t("uid")) {
				q(d, "This note names no event (its uid property is empty).");
				return;
			}
			q(f, t("start"), !0), q(i, await L(r.atlas, "event", {
				uid: t("uid"),
				rid: t("recurrence_id") || void 0,
				start: w(f)
			}, 30), !0), q(d, "");
		} catch (e) {
			q(d, e.message, !0);
		}
	}
	o(() => {
		v();
		let e, t = r.atlas.helper.on("changed", () => {
			clearTimeout(e), e = setTimeout(() => void v(), 300);
		});
		return () => {
			clearTimeout(e), t();
		};
	});
	let b = G(() => w(h)?.status === "CANCELLED" || !w(h) && !!w(i)?.note?.cancelled);
	var x = me();
	let S;
	var C = D(x), T = (e) => {
		var t = ce(), n = U(t, !0);
		R(() => H(n, w(d))), V(e, t);
	}, O = (e) => {
		var t = le();
		V(e, t);
	}, A = (e) => {
		var t = ue(), n = U(t, !0);
		R(() => H(n, w(b) ? "This event was deleted from its calendar; the note is kept." : "This event is not in the calendar's cache (not synced yet, or its calendar is hidden).")), V(e, t);
	}, j = (n) => {
		var i = pe(), a = J(y(i), 2), o = D(a);
		let u;
		var d = U(o, !0), p = J(o, 2), _ = (e) => {
			var t = de();
			V(e, t);
		};
		e(p, (e) => {
			w(b) && e(_);
		});
		var v = J(p, 2), x = (e) => {
			var n = Q(), r = D(n);
			k(r, {
				name: "pin",
				size: 13
			});
			var i = J(r, 1, !0);
			t(n), R(() => H(i, w(h).location)), V(e, n);
		};
		e(v, (e) => {
			w(h).location && e(x);
		});
		var S = J(v, 2), C = (e) => {
			var n = Q(), r = D(n);
			k(r, {
				name: "people",
				size: 13
			});
			var i = J(r);
			t(n), R((e) => H(i, `${e ?? ""}${w(h).attendees.length > 4 ? ` and ${w(h).attendees.length - 4} more` : ""}`), [() => w(h).attendees.slice(0, 4).map((e) => e.name ?? e.email).join(", ")]), V(e, n);
		};
		e(S, (e) => {
			w(h).attendees?.length && e(C);
		});
		var T = J(S, 2), E = D(T);
		k(E, {
			name: "calendar",
			size: 13
		});
		var O = J(E, 1, !0);
		t(T), t(a);
		var A = J(a, 2), j = (e) => {
			var n = fe(), r = D(n);
			k(r, {
				name: "video",
				size: 14
			}), ee(), t(n), R(() => s(n, "href", w(g))), V(e, n);
		};
		e(A, (e) => {
			w(g) && e(j);
		}), R((e) => {
			u = c(o, 1, "when svelte-1bk2mts", null, u, { cancel: w(b) }), H(d, e), H(O, w(h).calendar_name);
		}, [() => l(w(h), w(m))]), P("click", o, () => r.onopen((w(h).start ?? w(f)).slice(0, 10))), V(n, i);
	};
	e(C, (e) => {
		w(d) ? e(T) : w(i) ? w(h) ? e(j, -1) : e(A, 2) : e(O, 1);
	}), t(x), R(() => S = z(x, "", S, { "--c": w(h)?.color ?? "var(--accent)" })), V(n, x), a();
}
C(["click"]);
// plugins/stable/dav/ui/src/CalendarsSection.svelte
var _e = b("<p class=\"none svelte-1ajrurb\"> </p>"), ve = b("<p class=\"none svelte-1ajrurb\">Reading your calendars…</p>"), ye = b("<p class=\"none svelte-1ajrurb\">No calendar yet. Make one in the vault (nothing to set up), or connect the calendar you already use.</p>"), be = b("<span class=\"err svelte-1ajrurb\"> </span>"), xe = b("<span class=\"acts svelte-1ajrurb\"><button class=\"link svelte-1ajrurb\">Test</button> <button class=\"link svelte-1ajrurb\">Details</button></span>"), Se = b("<span class=\"err svelte-1ajrurb\">!</span>"), Ce = b("<small class=\"svelte-1ajrurb\">· read-only</small>"), we = b("<label title=\"New events, invitations and agents' events go here unless they say otherwise\"><input type=\"radio\" name=\"dav-target\" class=\"svelte-1ajrurb\"/>New events here</label>"), Te = b("<button class=\"pc svelte-1ajrurb\" role=\"radio\"></button>"), Ee = b("<span class=\"pal svelte-1ajrurb\" role=\"radiogroup\"></span>"), De = b("<li><input type=\"checkbox\" title=\"Shown in the pane\"/> <button class=\"sq svelte-1ajrurb\" title=\"Colour\"></button> <span class=\"cname svelte-1ajrurb\"> <!><!></span> <span class=\"opts svelte-1ajrurb\"><!> <label title=\"Its events join dated tasks on Home's deadlines and the Deadlines page\"><input type=\"checkbox\" class=\"svelte-1ajrurb\"/>Deadlines</label></span> <!></li>"), Oe = b("<ul class=\"cals svelte-1ajrurb\"></ul>"), ke = b("<p class=\"none small svelte-1ajrurb\"> </p>"), Ae = b("<label class=\"svelte-1ajrurb\">Server address <input placeholder=\"https://cloud.example.org/remote.php/dav/\" class=\"svelte-1ajrurb\"/></label> <label class=\"svelte-1ajrurb\">User name <input class=\"svelte-1ajrurb\"/></label> <label class=\"svelte-1ajrurb\">App password <input type=\"password\" placeholder=\"unchanged\" autocomplete=\"new-password\" class=\"svelte-1ajrurb\"/></label>", 1), je = b("<label class=\"svelte-1ajrurb\">Address <input type=\"email\" class=\"svelte-1ajrurb\"/></label> <p class=\"svelte-1ajrurb\"> </p>", 1), Me = b("<label class=\"svelte-1ajrurb\">Folder <input placeholder=\"calendars\" class=\"svelte-1ajrurb\"/></label>"), Ne = b("<label class=\"svelte-1ajrurb\">Address <input class=\"svelte-1ajrurb\"/></label> <label class=\"svelte-1ajrurb\">Fetch every (minutes) <input type=\"number\" min=\"5\" placeholder=\"60\" class=\"svelte-1ajrurb\"/></label>", 1), Pe = b("<form class=\"form svelte-1ajrurb\"><!> <label class=\"svelte-1ajrurb\">Colour <input placeholder=\"#hex for calendars without their own\" class=\"svelte-1ajrurb\"/></label> <div class=\"row svelte-1ajrurb\"><button class=\"atlas-btn primary\">Save</button> <button type=\"button\" class=\"atlas-btn\">Cancel</button> <button type=\"button\" class=\"atlas-btn danger svelte-1ajrurb\">Remove…</button></div></form>"), Fe = b("<section class=\"place svelte-1ajrurb\"><header class=\"svelte-1ajrurb\"><span> </span> <b class=\"pname svelte-1ajrurb\"> </b> <span class=\"where svelte-1ajrurb\"> </span> <!> <!></header> <!> <!></section>"), Ie = b("<button class=\"atlas-btn\">Sync now</button>"), Le = b("<p class=\"svelte-1ajrurb\">A calendar kept as a <code>.ics</code> file in the vault's <code>calendars/</code> folder: synced with the vault, readable by any calendar app.</p> <label class=\"svelte-1ajrurb\">Name <input placeholder=\"Personal\" class=\"svelte-1ajrurb\"/></label>", 1), Re = b("<label class=\"svelte-1ajrurb\">Server address <input placeholder=\"https://cloud.example.org/remote.php/dav/\" class=\"svelte-1ajrurb\"/></label> <label class=\"svelte-1ajrurb\">User name <input class=\"svelte-1ajrurb\"/></label> <label class=\"svelte-1ajrurb\">App password <input type=\"password\" autocomplete=\"new-password\" placeholder=\"made on the server, not your sign-in password\" class=\"svelte-1ajrurb\"/></label> <label class=\"svelte-1ajrurb\">Name (optional) <input placeholder=\"home\" class=\"svelte-1ajrurb\"/></label>", 1), ze = b("<p class=\"svelte-1ajrurb\">A public calendar by its address. Read-only.</p> <label class=\"svelte-1ajrurb\">Address <input placeholder=\"https://… .ics or webcal://…\" class=\"svelte-1ajrurb\"/></label> <label class=\"svelte-1ajrurb\">Name (optional) <input placeholder=\"holidays\" class=\"svelte-1ajrurb\"/></label>", 1), Be = b("<label class=\"svelte-1ajrurb\">Address <input type=\"email\" placeholder=\"you@example.org\" class=\"svelte-1ajrurb\"/></label>"), Ve = b("<form class=\"form svelte-1ajrurb\"><div class=\"kinds svelte-1ajrurb\" role=\"radiogroup\" aria-label=\"Kind of calendar\"><button type=\"button\" role=\"radio\"><b>In the vault</b><small class=\"svelte-1ajrurb\">an .ics file, no account</small></button> <button type=\"button\" role=\"radio\"><b>Google Calendar</b><small class=\"svelte-1ajrurb\">through Email's Gmail sign-in</small></button> <button type=\"button\" role=\"radio\"><b>Outlook / Microsoft 365</b><small class=\"svelte-1ajrurb\">through Email's Outlook sign-in</small></button> <button type=\"button\" role=\"radio\"><b>CalDAV server</b><small class=\"svelte-1ajrurb\">Nextcloud, RustiCal, iCloud, Fastmail…</small></button> <button type=\"button\" role=\"radio\"><b>Subscribe by address</b><small class=\"svelte-1ajrurb\">holidays, a seminar series</small></button></div> <!> <div class=\"row svelte-1ajrurb\"><button class=\"atlas-btn primary\"> </button></div></form>"), He = b("<p class=\"said svelte-1ajrurb\" role=\"status\"> </p>"), Ue = b("<div class=\"hub svelte-1ajrurb\"><!> <!> <div class=\"adds svelte-1ajrurb\"><button>+ Add a calendar</button> <!></div> <!> <!></div>"), We = {
	hash: "svelte-1ajrurb",
	code: ".hub.svelte-1ajrurb {display:flex;flex-direction:column;gap:10px;}.place.svelte-1ajrurb {border:1px solid var(--border);border-radius:var(--radius-sm, 6px);background:var(--bg);padding:8px 10px;display:flex;flex-direction:column;gap:6px;min-width:0;}header.svelte-1ajrurb {display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;min-width:0;}.kind.svelte-1ajrurb {font-size:0.72em;text-transform:uppercase;letter-spacing:.04em;color:var(--text-muted);border:1px solid var(--border);border-radius:999px;padding:0 7px;}.k-local.svelte-1ajrurb {color:var(--accent-strong, var(--accent));border-color:color-mix(in srgb, var(--accent) 40%, var(--border));}.pname.svelte-1ajrurb {color:var(--text);}.where.svelte-1ajrurb {color:var(--text-faint);font-size:0.86em;min-width:0;flex:1 1 8em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.acts.svelte-1ajrurb {display:flex;gap:10px;margin-left:auto;}.link.svelte-1ajrurb {all:unset;cursor:pointer;color:var(--accent-strong, var(--accent));font-size:0.88em;}.link.svelte-1ajrurb:disabled {opacity:.5;cursor:default;}.link.svelte-1ajrurb:focus-visible {outline:2px solid var(--accent);outline-offset:2px;}.cals.svelte-1ajrurb {list-style:none;margin:0;padding:0;display:flex;flex-direction:column;}.cals.svelte-1ajrurb li:where(.svelte-1ajrurb) {display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:4px 0;border-top:1px solid var(--border);min-width:0;}.cals.svelte-1ajrurb li:where(.svelte-1ajrurb):first-child {border-top:0;}.cals.svelte-1ajrurb li.off:where(.svelte-1ajrurb) .cname:where(.svelte-1ajrurb) {color:var(--text-faint);}.cname.svelte-1ajrurb {flex:1 1 8em;min-width:0;color:var(--text);overflow-wrap:anywhere;}.cname.svelte-1ajrurb small:where(.svelte-1ajrurb) {color:var(--text-faint);}.opts.svelte-1ajrurb {display:flex;gap:6px;flex-wrap:wrap;}.opt.svelte-1ajrurb {display:inline-flex;align-items:center;gap:4px;font-size:0.86em;color:var(--text-muted);border:1px solid var(--border);border-radius:999px;padding:1px 8px 1px 4px;cursor:pointer;}.opt.on.svelte-1ajrurb {color:var(--text);border-color:color-mix(in srgb, var(--accent) 50%, var(--border));background:color-mix(in srgb, var(--accent) 10%, var(--bg));}.opt.svelte-1ajrurb input:where(.svelte-1ajrurb) {margin:0;}.err.svelte-1ajrurb {color:var(--red);font-size:0.88em;}.sq.svelte-1ajrurb {all:unset;cursor:pointer;width:12px;height:12px;border-radius:4px;background:var(--c);flex:none;}.sq.svelte-1ajrurb:focus-visible, .pc.svelte-1ajrurb:focus-visible {outline:2px solid var(--accent);outline-offset:2px;}.pal.svelte-1ajrurb {display:flex;gap:4px;flex-basis:100%;padding-left:26px;}.pc.svelte-1ajrurb {all:unset;cursor:pointer;width:16px;height:16px;border-radius:50%;background:var(--c);}.pc[aria-checked=\"true\"].svelte-1ajrurb {box-shadow:0 0 0 2px var(--bg-elev, var(--bg)), 0 0 0 4px var(--c);}.adds.svelte-1ajrurb, .row.svelte-1ajrurb {display:flex;gap:8px;flex-wrap:wrap;}.form.svelte-1ajrurb {display:flex;flex-direction:column;gap:8px;padding:10px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-alt);}.form.svelte-1ajrurb p:where(.svelte-1ajrurb) {margin:0;color:var(--text-muted);font-size:0.92em;}.form.svelte-1ajrurb label:where(.svelte-1ajrurb) {display:flex;align-items:center;gap:8px;color:var(--text-muted);flex-wrap:wrap;}.form.svelte-1ajrurb input:where(.svelte-1ajrurb) {flex:1;min-width:10em;padding:4px 8px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg);color:var(--text);font:inherit;}.kinds.svelte-1ajrurb {display:grid;grid-template-columns:repeat(auto-fit, minmax(150px, 1fr));gap:6px;}.kinds.svelte-1ajrurb button:where(.svelte-1ajrurb) {all:unset;cursor:pointer;display:flex;flex-direction:column;gap:2px;padding:8px 10px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg);}.kinds.svelte-1ajrurb button.on:where(.svelte-1ajrurb) {border-color:var(--accent);background:color-mix(in srgb, var(--accent) 10%, var(--bg));}.kinds.svelte-1ajrurb small:where(.svelte-1ajrurb) {color:var(--text-faint);}.danger.svelte-1ajrurb {color:var(--red);}.said.svelte-1ajrurb {margin:0;color:var(--text-muted);white-space:pre-line;}.none.svelte-1ajrurb {color:var(--text-faint);margin:4px 0;}.none.small.svelte-1ajrurb {font-size:0.88em;margin:0;}"
};
function $(i, l) {
	u(l, !0), _(i, We);
	let d = [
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
	], f = p(S([])), b = p(S([])), C = p(!0), T = p(""), E = p(S([])), O = p(S({})), k = p(""), A = p(S([])), j = p(null), M = p(!1), N = p("local"), F = p(S({
		name: "",
		address: "",
		url: "",
		user: "",
		password: ""
	})), I = p(null), L = p(S({})), B = p(!1), W = p(""), K = p(0);
	function ne() {
		let e = l.ctx.settings();
		q(E, (e.hidden ?? []).slice(), !0), q(O, Object.fromEntries((e.colors ?? []).flatMap((e) => {
			let t = e.lastIndexOf(":");
			return t > 0 ? [[e.slice(0, t).trim(), e.slice(t + 1).trim()]] : [];
		})), !0), q(k, String(e.calendar ?? ""), !0), q(A, (e.deadline_calendars ?? []).slice(), !0), r(K);
	}
	async function re() {
		q(C, !0);
		try {
			let e = await l.ctx.call("sources", {}, 30);
			q(f, e.sources, !0), q(b, e.accounts ?? [], !0), q(T, "");
		} catch (e) {
			q(T, String(e?.message ?? e), !0);
		} finally {
			q(C, !1);
		}
	}
	o(() => {
		ne(), re();
	});
	let Y = () => (w(K), l.ctx.settings().accounts ?? []), X = () => (w(K), l.ctx.settings().subscriptions ?? []), ie = (e) => e.server === "local" ? "local" : e.server === "google" ? "google" : e.server === "exchange" ? "exchange" : "caldav", ae = {
		local: "In the vault",
		google: "Google",
		exchange: "Outlook",
		caldav: "CalDAV",
		subscribe: "Subscription"
	}, oe = (e) => e.id.replace(/^sub:/, ""), Z = G(() => {
		let e = [];
		for (let t of Y()) {
			let n = ie(t);
			e.push({
				key: `a:${t.name}`,
				sub: !1,
				card: t,
				kind: n,
				calendars: w(f).filter((e) => e.kind !== "ics" && e.account === t.name),
				error: w(b).find((e) => e.name === t.name)?.error
			});
		}
		e.sort((e, t) => Number(t.kind === "local") - Number(e.kind === "local"));
		for (let t of X()) e.push({
			key: `s:${t.name}`,
			sub: !0,
			card: t,
			kind: "subscribe",
			calendars: w(f).filter((e) => e.kind === "ics" && oe(e) === t.name)
		});
		let t = new Set(e.flatMap((e) => e.calendars.map((e) => e.id))), n = w(f).filter((e) => !t.has(e.id));
		return n.length && e.push({
			key: "other",
			sub: !1,
			card: { name: "Other" },
			kind: "caldav",
			calendars: n
		}), e;
	}), se = G(() => w(Z).flatMap((e) => e.calendars).filter((e) => e.writable));
	function ce(e) {
		if (e.kind === "local") return `.ics files in ${e.card.folder || "calendars"}/`;
		if (e.kind === "subscribe") return String(e.card.url ?? "");
		if (e.kind === "caldav") try {
			return `${e.card.user ?? ""} · ${new URL(String(e.card.url)).host}`;
		} catch {
			return String(e.card.user ?? "");
		}
		return String(e.card.user ?? "");
	}
	let le = (e) => !w(E).includes(e.id) && !w(E).includes(e.name), ue = (e) => w(O)[e.id] ?? w(O)[e.name] ?? e.shown_color ?? e.color ?? v(e.id), de = (e) => w(k) === e.id || w(k) === e.name || !w(k) && e === w(se)[0], Q = (e) => w(A).includes(e.id) || w(A).includes(e.name);
	function fe(e) {
		q(E, le(e) ? [...w(E), e.id] : w(E).filter((t) => t !== e.id && t !== e.name), !0), l.ctx.save({ hidden: w(E) });
	}
	function pe(e, t) {
		let n = Object.fromEntries(Object.entries(w(O)).filter(([t]) => t !== e.name));
		q(O, {
			...n,
			[e.id]: t
		}, !0), q(j, null), l.ctx.save({ colors: Object.entries(w(O)).map(([e, t]) => `${e}: ${t}`) });
	}
	function me(e) {
		q(k, e.id, !0), l.ctx.save({ calendar: e.id });
	}
	function he(e) {
		q(A, Q(e) ? w(A).filter((t) => t !== e.id && t !== e.name) : [...w(A), e.id], !0), l.ctx.save({ deadline_calendars: w(A) });
	}
	function ge(e, t) {
		let n = e.trim().replace(/@.*$/, "").replace(/[^A-Za-z0-9.@_ -]+/g, "-").replace(/^[-. ]+|[-. ]+$/g, "") || "calendar", r = n;
		for (let e = 2; t.includes(r); e++) r = `${n}-${e}`;
		return r;
	}
	async function $(e, t) {
		q(B, !0), q(W, "");
		try {
			q(W, await e(), !0), t?.(), ne(), await re();
		} catch (e) {
			q(W, `Not done: ${e?.message ?? e}`);
		} finally {
			q(B, !1);
		}
	}
	function Ge() {
		q(M, !w(M)), q(I, null), q(F, {
			name: "",
			address: "",
			url: "",
			user: "",
			password: ""
		}, !0), q(W, "");
	}
	let Ke = () => $(async () => {
		if (w(N) === "local") {
			let e = w(F).name.trim();
			if (!e) throw Error("give it a name");
			let t = await x(l.ctx.settings(), l.ctx.save);
			return `“${e}” made: ${(await l.ctx.call("new_calendar", {
				account: t,
				name: e
			}, 60)).path}`;
		}
		if (w(N) === "subscribe") {
			let e = w(F).url.trim();
			if (!/^(https?|webcal):\/\//.test(e)) throw Error("an address starting with https:// or webcal://");
			let t = ge(w(F).name || new URL(e.replace(/^webcal:/, "https:")).hostname.split(".")[0], X().map((e) => String(e.name)));
			return await l.ctx.save({ subscriptions: [...X(), {
				name: t,
				url: e
			}] }), l.ctx.call("refresh", { force: !0 }, 120).catch(() => {}), `Subscribed to “${t}”.`;
		}
		let e = Y();
		if (w(N) === "caldav") {
			if (!w(F).url.trim() || !w(F).user.trim()) throw Error("give the server's address and your user name");
			let t = ge(w(F).name || new URL(w(F).url.trim()).hostname.split(".")[0], e.map((e) => String(e.name)));
			return w(F).password && l.secrets && await l.secrets.set(`accounts.${t}.password`, w(F).password), await l.ctx.save({ accounts: [...e, {
				name: t,
				server: "caldav",
				url: w(F).url.trim(),
				user: w(F).user.trim()
			}] }), l.ctx.call("refresh", { force: !0 }, 300).catch(() => {}), w(F).password ? `“${t}” added.` : `“${t}” added. Give its app password in its card (Details).`;
		}
		if (!w(F).address.includes("@")) throw Error("give the account's address");
		let t = ge(w(F).address, e.map((e) => String(e.name)));
		return await l.ctx.save({ accounts: [...e, {
			name: t,
			server: w(N),
			user: w(F).address.trim()
		}] }), l.ctx.call("refresh", { force: !0 }, 300).catch(() => {}), `“${t}” added: it signs in through the Email plugin's ${w(N) === "google" ? "Gmail" : "Outlook"} account of ${w(F).address.trim()}.`;
	}, () => q(M, !1));
	function qe(e) {
		w(I) === e.key ? q(I, null) : (q(I, e.key, !0), q(M, !1), q(W, ""), q(L, {
			...e.card,
			password: ""
		}, !0));
	}
	let Je = (e) => $(async () => {
		let { password: t, ...n } = w(L), r = Object.fromEntries(Object.entries(n).filter(([, e]) => e !== "" && e != null));
		return e.sub ? await l.ctx.save({ subscriptions: X().map((t) => t.name === e.card.name ? r : t) }) : (t && l.secrets && await l.secrets.set(`accounts.${e.card.name}.password`, String(t)), await l.ctx.save({ accounts: Y().map((t) => t.name === e.card.name ? r : t) })), l.ctx.call("refresh", { force: !0 }, 300).catch(() => {}), `“${e.card.name}” saved.`;
	}, () => q(I, null)), Ye = (e) => $(async () => {
		if (e.sub) {
			let t = await l.ctx.call("test_subscription", { record: e.card }, 60);
			return `${e.card.name}: ${t.summary}`;
		}
		let t = w(I) === e.key ? { ...w(L) } : { ...e.card }, n = await l.ctx.call("test_account", { record: t }, 60);
		if (!n.ok) throw Error(`${e.card.name}: ${n.text}`);
		return `${e.card.name}: ${n.text}`;
	}), Xe = () => $(async () => {
		let e = await l.ctx.call("refresh", { force: !0 }, 300);
		return e.errors.length ? e.errors.join("\n") : "Every account and subscription is up to date.";
	}), Ze = (e) => $(async () => {
		let t = e.kind === "local" ? "Its .ics files stay in the vault." : "Nothing on the server is touched.";
		return confirm(`Remove “${e.card.name}” from Atlas? ${t}`) ? (e.sub ? await l.ctx.save({ subscriptions: X().filter((t) => t.name !== e.card.name) }) : await l.ctx.save({ accounts: Y().filter((t) => t.name !== e.card.name) }), `“${e.card.name}” removed.`) : "";
	}, () => q(I, null));
	var Qe = Ue(), $e = D(Qe), et = (e) => {
		var t = _e(), n = U(t);
		R(() => H(n, `Calendars not read: ${w(T) ?? ""}`)), V(e, t);
	}, tt = (e) => {
		var t = ve();
		V(e, t);
	}, nt = (e) => {
		var t = ye();
		V(e, t);
	};
	e($e, (e) => {
		w(T) ? e(et) : w(C) && !w(f).length && !w(Z).length ? e(tt, 1) : w(Z).length || e(nt, 2);
	});
	var rt = J($e, 2);
	g(rt, 17, () => w(Z), (e) => e.key, (r, i) => {
		var a = Fe(), o = D(a), l = D(o), u = U(l, !0), f = J(l, 2), p = U(f, !0), _ = J(f, 2), v = U(_, !0), b = J(_, 2), x = (e) => {
			var t = be(), n = U(t);
			R(() => {
				s(t, "title", w(i).error), H(n, `! ${w(i).error ?? ""}`);
			}), V(e, t);
		};
		e(b, (e) => {
			w(i).error && e(x);
		});
		var S = J(b, 2), C = (e) => {
			var n = xe(), r = D(n), a = J(r, 2);
			t(n), R(() => {
				r.disabled = w(B), s(a, "aria-expanded", w(I) === w(i).key);
			}), P("click", r, () => void Ye(w(i))), P("click", a, () => qe(w(i))), V(e, n);
		};
		e(S, (e) => {
			w(i).key !== "other" && e(C);
		}), t(o);
		var T = J(o, 2), E = (n) => {
			var r = Oe();
			g(r, 21, () => w(i).calendars, (e) => e.id, (n, r) => {
				var i = De();
				let a;
				var o = D(i);
				h(o);
				var l = J(o, 2);
				let u;
				var f = J(l, 2), p = D(f, !0), _ = J(p), v = (e) => {
					var t = Se();
					R(() => s(t, "title", w(r).error)), V(e, t);
				};
				e(_, (e) => {
					w(r).error && e(v);
				});
				var y = J(_), b = (e) => {
					var t = Ce();
					V(e, t);
				};
				e(y, (e) => {
					!w(r).writable && w(r).kind !== "ics" && e(b);
				}), t(f);
				var x = J(f, 2), S = D(x), C = (e) => {
					var n = we();
					let i;
					var a = D(n);
					h(a), ee(), t(n), R((e, t) => {
						i = c(n, 1, "opt svelte-1ajrurb", null, i, { on: e }), m(a, t);
					}, [() => de(w(r)), () => de(w(r))]), P("change", a, () => me(w(r))), V(e, n);
				};
				e(S, (e) => {
					w(r).writable && e(C);
				});
				var T = J(S, 2);
				let E;
				var O = D(T);
				h(O), ee(), t(T), t(x);
				var k = J(x, 2), A = (e) => {
					var n = Ee();
					g(n, 20, () => d, (e) => e, (e, t) => {
						var n = Te();
						let i;
						R((e) => {
							s(n, "aria-checked", e), s(n, "aria-label", t), i = z(n, "", i, { "--c": t });
						}, [() => ue(w(r)) === t]), P("click", n, () => pe(w(r), t)), V(e, n);
					}), t(n), R(() => s(n, "aria-label", `Colour of ${w(r).name ?? ""}`)), V(e, n);
				};
				e(k, (e) => {
					w(j) === w(r).id && e(A);
				}), t(i), R((e, t, n, d, f) => {
					a = c(i, 1, "svelte-1ajrurb", null, a, { off: e }), m(o, t), s(o, "aria-label", `Show ${w(r).name ?? ""} in the pane`), s(l, "aria-label", `Colour of ${w(r).name ?? ""}`), u = z(l, "", u, { "--c": n }), H(p, w(r).name), E = c(T, 1, "opt svelte-1ajrurb", null, E, { on: d }), m(O, f);
				}, [
					() => !le(w(r)),
					() => le(w(r)),
					() => ue(w(r)),
					() => Q(w(r)),
					() => Q(w(r))
				]), P("change", o, () => fe(w(r))), P("click", l, () => q(j, w(j) === w(r).id ? null : w(r).id, !0)), P("change", O, () => he(w(r))), V(n, i);
			}), t(r), V(n, r);
		}, O = (e) => {
			var t = ke(), n = U(t, !0);
			R(() => H(n, w(i).error ? "Not reached yet." : w(i).kind === "local" ? "No calendar in it yet: add one with “Add a calendar”." : "No calendar read yet — Test it, or Sync now.")), V(e, t);
		};
		e(T, (e) => {
			w(i).calendars.length ? e(E) : w(i).key !== "other" && e(O, 1);
		});
		var k = J(T, 2), A = (r) => {
			var a = Pe(), o = D(a), s = (e) => {
				var r = Ae(), i = y(r), a = J(D(i));
				h(a), t(i);
				var o = J(i, 2), s = J(D(o));
				h(s), t(o);
				var c = J(o, 2), l = J(D(c));
				h(l), t(c), n(a, () => w(L).url, (e) => w(L).url = e), n(s, () => w(L).user, (e) => w(L).user = e), n(l, () => w(L).password, (e) => w(L).password = e), V(e, r);
			}, c = (e) => {
				var r = je(), a = y(r), o = J(D(a));
				h(o), t(a);
				var s = J(a, 2), c = U(s);
				R(() => H(c, `Signed in through the Email plugin's ${w(i).kind === "google" ? "Gmail" : "Outlook"} account of this address.`)), n(o, () => w(L).user, (e) => w(L).user = e), V(e, r);
			}, l = (e) => {
				var r = Me(), i = J(D(r));
				h(i), t(r), n(i, () => w(L).folder, (e) => w(L).folder = e), V(e, r);
			}, u = (e) => {
				var r = Ne(), i = y(r), a = J(D(i));
				h(a), t(i);
				var o = J(i, 2), s = J(D(o));
				h(s), t(o), n(a, () => w(L).url, (e) => w(L).url = e), n(s, () => w(L).refresh, (e) => w(L).refresh = e), V(e, r);
			};
			e(o, (e) => {
				w(i).kind === "caldav" ? e(s) : w(i).kind === "google" || w(i).kind === "exchange" ? e(c, 1) : w(i).kind === "local" ? e(l, 2) : e(u, -1);
			});
			var d = J(o, 2), f = J(D(d));
			h(f), t(d);
			var p = J(d, 2), m = D(p), g = J(m, 2), _ = J(g, 2);
			t(p), t(a), R(() => {
				m.disabled = w(B), _.disabled = w(B);
			}), te("submit", a, (e) => {
				e.preventDefault(), Je(w(i));
			}), n(f, () => w(L).color, (e) => w(L).color = e), P("click", g, () => q(I, null)), P("click", _, () => void Ze(w(i))), V(r, a);
		};
		e(k, (e) => {
			w(I) === w(i).key && e(A);
		}), t(a), R((e, t) => {
			s(a, "aria-label", w(i).card.name), c(l, 1, `kind k-${w(i).kind ?? ""}`, "svelte-1ajrurb"), H(u, ae[w(i).kind]), H(p, w(i).card.name), s(_, "title", e), H(v, t);
		}, [() => ce(w(i)), () => ce(w(i))]), V(r, a);
	});
	var it = J(rt, 2), at = D(it);
	let ot;
	var st = J(at, 2), ct = (e) => {
		var t = Ie();
		R(() => t.disabled = w(B)), P("click", t, () => void Xe()), V(e, t);
	}, lt = G(() => w(Z).some((e) => !e.sub && e.kind !== "local") || X().length);
	e(st, (e) => {
		w(lt) && e(ct);
	}), t(it);
	var ut = J(it, 2), dt = (r) => {
		var i = Ve(), a = D(i), o = D(a);
		let l;
		var u = J(o, 2);
		let d;
		var f = J(u, 2);
		let p;
		var m = J(f, 2);
		let g;
		var _ = J(m, 2);
		let v;
		t(a);
		var b = J(a, 2), x = (e) => {
			var r = Le(), i = J(y(r), 2), a = J(D(i));
			h(a), t(i), n(a, () => w(F).name, (e) => w(F).name = e), V(e, r);
		}, S = (e) => {
			var r = Re(), i = y(r), a = J(D(i));
			h(a), t(i);
			var o = J(i, 2), s = J(D(o));
			h(s), t(o);
			var c = J(o, 2), l = J(D(c));
			h(l), t(c);
			var u = J(c, 2), d = J(D(u));
			h(d), t(u), n(a, () => w(F).url, (e) => w(F).url = e), n(s, () => w(F).user, (e) => w(F).user = e), n(l, () => w(F).password, (e) => w(F).password = e), n(d, () => w(F).name, (e) => w(F).name = e), V(e, r);
		}, C = (e) => {
			var r = ze(), i = J(y(r), 2), a = J(D(i));
			h(a), t(i);
			var o = J(i, 2), s = J(D(o));
			h(s), t(o), n(a, () => w(F).url, (e) => w(F).url = e), n(s, () => w(F).name, (e) => w(F).name = e), V(e, r);
		}, T = (e) => {
			var r = Be(), i = J(D(r));
			h(i), t(r), n(i, () => w(F).address, (e) => w(F).address = e), V(e, r);
		};
		e(b, (e) => {
			w(N) === "local" ? e(x) : w(N) === "caldav" ? e(S, 1) : w(N) === "subscribe" ? e(C, 2) : e(T, -1);
		});
		var E = J(b, 2), O = D(E), k = U(O, !0);
		t(E), t(i), R(() => {
			s(o, "aria-checked", w(N) === "local"), l = c(o, 1, "svelte-1ajrurb", null, l, { on: w(N) === "local" }), s(u, "aria-checked", w(N) === "google"), d = c(u, 1, "svelte-1ajrurb", null, d, { on: w(N) === "google" }), s(f, "aria-checked", w(N) === "exchange"), p = c(f, 1, "svelte-1ajrurb", null, p, { on: w(N) === "exchange" }), s(m, "aria-checked", w(N) === "caldav"), g = c(m, 1, "svelte-1ajrurb", null, g, { on: w(N) === "caldav" }), s(_, "aria-checked", w(N) === "subscribe"), v = c(_, 1, "svelte-1ajrurb", null, v, { on: w(N) === "subscribe" }), O.disabled = w(B), H(k, w(N) === "local" ? "Make it" : w(N) === "subscribe" ? "Subscribe" : "Connect");
		}), te("submit", i, (e) => {
			e.preventDefault(), Ke();
		}), P("click", o, () => q(N, "local")), P("click", u, () => q(N, "google")), P("click", f, () => q(N, "exchange")), P("click", m, () => q(N, "caldav")), P("click", _, () => q(N, "subscribe")), V(r, i);
	};
	e(ut, (e) => {
		w(M) && e(dt);
	});
	var ft = J(ut, 2), pt = (e) => {
		var t = He(), n = U(t, !0);
		R(() => H(n, w(W))), V(e, t);
	};
	e(ft, (e) => {
		w(W) && e(pt);
	}), t(Qe), R(() => {
		ot = c(at, 1, "atlas-btn", null, ot, { primary: !w(Z).length }), s(at, "aria-expanded", w(M));
	}), P("click", at, Ge), V(i, Qe), a();
}
C(["click", "change"]);
// ui/src/lib/local-day.ts
var Ge = (e = /* @__PURE__ */ new Date()) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
// plugins/stable/dav/ui/src/main.ts
function Ke(e) {
	let t = () => e.plugin.settings.accounts ?? [], n = () => t().some((e) => e.name && e.user && (e.url || e.server === "exchange")) || !!(e.plugin.settings.url && e.plugin.settings.user), r = (t = {}) => {
		window.__atlasCalendarShow = t, e.openView(void 0, {
			title: "Calendar",
			icon: "calendar"
		}), setTimeout(() => {
			window.dispatchEvent(new CustomEvent("atlas-calendar:show", { detail: t })), window.__atlasCalendarShow = void 0;
		}, 300);
	};
	e.registerCommand({
		id: "open",
		title: "Calendar: open",
		run: () => r()
	}), e.registerCommand({
		id: "today",
		title: "Calendar: today",
		run: () => r({
			date: Ge(),
			view: "day"
		})
	}), e.registerCommand({
		id: "new",
		title: "Calendar: new event",
		run: () => typeof e.openDialog == "function" ? void e.openDialog(I, {
			title: "New event",
			width: 640,
			height: 560
		}) : r({ create: !0 })
	}), window.addEventListener("atlas-calendar:new", (t) => {
		let { ack: n, ...i } = t.detail ?? {};
		n && window.dispatchEvent(new CustomEvent("atlas-calendar:heard")), typeof e.openDialog == "function" ? e.openDialog(f(i), {
			title: i.guests?.length ? "New meeting" : "New event",
			width: 640,
			height: 600
		}) : r({ create: !0 });
	}), e.registerCommand({
		id: "quick",
		title: "Calendar: quick add (in words)…",
		run: () => r({ quick: !0 })
	}), e.registerCommand({
		id: "sync",
		title: "Calendar: put important notes on the server",
		run: async () => {
			if (!n()) e.toast("Calendar", "Add a calendar account first.", "error"), e.plugin.openSettings();
			else {
				e.toast("Calendar", "Looking for important notes…");
				try {
					let t = await L(e, "sync", {}, 300), n = (t.events ?? []).filter((e) => e.outcome === "failed").map((e) => `${e.title}: ${e.why}`);
					e.toast("Calendar", [t.summary, ...n.slice(0, 3)].join("\n"), n.length ? "error" : void 0);
				} catch (t) {
					e.toast("Calendar", t.message, "error");
				}
			}
		}
	}), e.registerCommand({
		id: "calendars",
		title: "Calendar: test the accounts",
		run: async () => {
			try {
				await L(e, "refresh", { force: !0 }, 300);
				let t = await L(e, "calendars");
				if (!t.accounts.length) {
					e.toast("Calendar", "No account yet.", "error"), e.plugin.openSettings();
					return;
				}
				let n = t.accounts.map((e) => `${e.account}: ${e.status?.state === "ok" ? e.calendars.map((e) => `${e.name}${e.id === t.default ? " (new events)" : ""}${e.writable ? "" : " (read-only)"}`).join(", ") || "no calendar" : e.status?.text ?? "?"}`);
				e.toast("Calendar", n.join("\n"), t.accounts.some((e) => e.status?.state === "error") ? "error" : void 0);
			} catch (t) {
				e.toast("Calendar", t.message, "error");
			}
		}
	}), e.registerCommand({
		id: "test-account",
		title: "Calendar: test an account",
		run: async (t) => {
			let n = t?.record;
			if (!n) e.plugin.openSettings();
			else try {
				let t = await L(e, "test_account", { record: n }, 60);
				e.toast(String(n.name ?? "Account"), t.text, t.ok ? "success" : "error"), t.ok && L(e, "refresh", { force: !0 }, 300).catch(() => {});
			} catch (t) {
				e.toast("Calendar", t.message, "error");
			}
		}
	}), e.registerCommand({
		id: "sync-now",
		title: "Calendar: sync now",
		run: async () => {
			try {
				let t = await L(e, "refresh", { force: !0 }, 300);
				e.toast("Calendar", t.errors.length ? t.errors.join("\n") : "Every account and subscription is up to date.", t.errors.length ? "error" : "success");
			} catch (t) {
				e.toast("Calendar", t.message, "error");
			}
		}
	}), e.registerCommand({
		id: "test-subscription",
		title: "Calendar: test a subscription",
		run: async (t) => {
			let n = t?.record;
			if (!n) e.plugin.openSettings();
			else try {
				let t = await L(e, "test_subscription", { record: n }, 60);
				e.toast("Subscription", t.summary, "success"), L(e, "refresh", { force: !0 }, 120).catch(() => {});
			} catch (t) {
				e.toast("Subscription", t.message, "error");
			}
		}
	}), e.helper.on("added", (t) => {
		let n = t;
		e.toast(n.outcome === "updated" ? "Updated in your calendar" : "Added to your calendar", `${n.title} — ${n.start}`, "info", { run: () => r({
			date: n.start.slice(0, 10),
			view: "day"
		}) });
	});
	let i = (t) => {
		let n = /* @__PURE__ */ new Date();
		e.pick({
			placeholder: "Link to which event? (type to filter)",
			tag: "Link to event",
			icon: "calendar",
			items: async () => {
				let t = await L(e, "range", {
					from: d(N(n, -14)),
					to: d(N(n, 60))
				}, 60), r = (e) => Math.abs(new Date(e.start.length === 10 ? `${e.start}T12:00` : e.start).getTime() - n.getTime());
				return t.events.filter((e) => e.calendar !== "notes").sort((e, t) => r(e) - r(t)).slice(0, 200).map((t) => ({
					value: JSON.stringify({
						uid: t.uid,
						rid: t.rid,
						start: t.start
					}),
					title: t.summary || "(no title)",
					detail: `${l(t, E(e.plugin.settings.time_format))} · ${t.calendar_name}`
				}));
			},
			onpick: async (n) => {
				try {
					let r = await L(e, "link_event", {
						...JSON.parse(n),
						link: t
					}, 60);
					e.toast("Linked to the event", `${t.replace(/\.md$/, "")} → ${r.note.replace(/\.md$/, "").split("/").pop()}`, "success", {
						label: "Open",
						run: () => e.open(r.note)
					});
				} catch (t) {
					e.toast("Not linked", t.message, "error");
				}
			}
		});
	}, a = () => {
		let t = e.context().active;
		return t?.path && /\.md$/i.test(t.path) ? t.path : null;
	}, o = null, s = async () => {
		if (o && Date.now() - o.at < 6e4) return o.events;
		let t = /* @__PURE__ */ new Date(), n = await L(e, "range", {
			from: d(N(t, -30)),
			to: d(N(t, 60))
		}, 30);
		return o = {
			at: Date.now(),
			events: n.events.filter((e) => e.uid && !e.task && e.calendar !== "notes")
		}, o.events;
	}, c = /\[\[([^\]\n|#]{2,})$/;
	e.editor.registerCompletion({
		where: "note",
		trigger: c,
		async complete({ before: t }) {
			if (!n()) return null;
			let r = c.exec(t)?.[1].trim().toLowerCase() ?? "";
			if (r.length < 2) return null;
			let i = Date.now(), a = (e) => Math.abs(new Date(e.start.length === 10 ? `${e.start}T12:00` : e.start).getTime() - i);
			return (await s().catch(() => [])).filter((e) => (e.summary ?? "").toLowerCase().includes(r)).sort((e, t) => a(e) - a(t)).slice(0, 5).map((t) => ({
				label: t.summary,
				kind: "event",
				detail: `event · ${l(t, E(e.plugin.settings.time_format))}`,
				apply(n, r, i) {
					let a = n.state.sliceDoc(r, i);
					L(e, "event_note", {
						uid: t.uid,
						rid: t.rid,
						start: t.start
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
					}, (t) => e.toast("No event note", t.message, "error"));
				}
			}));
		}
	}), e.registerCommand({
		id: "link",
		title: "Calendar: link this note to an event…",
		run: () => {
			let t = a();
			t ? i(t) : e.toast("Calendar", "Open the note to link first.", "error");
		}
	}), window.addEventListener("atlas-calendar:link", (e) => {
		let { link: t, ack: n } = e.detail ?? {};
		n && window.dispatchEvent(new CustomEvent("atlas-calendar:heard")), t && i(t);
	}), (e.version ?? 0) >= 35 && e.shell.menu?.("task", (e) => {
		if (!e.path || !e.line || e.done || !e.selection) return [];
		let t = e.selection.replace(/\s+\^[\w-]+\s*$/, "");
		return [{
			label: "Time-block…",
			icon: "calendar",
			hint: "Pick the slot on the calendar's hours",
			run: () => r({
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
	}), e.registerCommand({
		id: "time-block",
		title: "Calendar: time-block the task at the caret…",
		run: async () => {
			let t = e.context().selection, n = t ? (await e.readText(t.path)).split("\n")[t.from_line - 1] ?? "" : "", i = /^\s*(?:[-*+]|\d+[.)])\s+\[ \]\s+(.*)$/.exec(n);
			if (!t || !i) {
				e.toast("Calendar", "Put the caret on an open task (- [ ] …) first.", "error");
				return;
			}
			let a = i[1].replace(/\s+\^[\w-]+\s*$/, "").replace(/\s+(?:[⏫🔺🔼🔽⏬]|[📅⏳🛫➕✅]\s*\d{4}-\d{2}-\d{2}|🔁.*).*$/u, "").trim();
			r({
				view: "week",
				place: {
					path: t.path,
					line: t.from_line,
					title: a,
					date: "",
					done: !1,
					props: { from: "task" }
				}
			});
		}
	}), e.registerBlock("calendar.event", (t, n) => {
		let i = T(ge, {
			target: t,
			props: {
				atlas: e,
				props: n.props,
				onopen: (e) => r({
					date: e,
					view: "day"
				})
			}
		});
		return () => F(i);
	}, { title: "Calendar: the event of this note" }), e.registerBlock("dav.upcoming", (t, n) => {
		let i = T(se, {
			target: t,
			props: {
				atlas: e,
				options: n.options ?? {},
				onopen: (e) => r({
					date: e,
					view: "day"
				})
			}
		});
		return () => F(i);
	}, {
		title: "Calendar: upcoming",
		options: [{
			key: "days",
			label: "Days",
			kind: "number"
		}]
	}), e.plugin.settings.url && e.plugin.settings.user && !t().length && (async () => {
		let t = await L(e, "migrate", {}, 60);
		t.values && (await e.plugin.saveSettings(t.values), e.toast("Calendar", `Your calendar account is now the card “${t.name}” (Settings → Calendar → Accounts); add more there.`, "success"));
	})().catch((t) => e.toast("Calendar: account not moved", String(t.message ?? t), "error")), e.helper.on("settings:renamed", (t) => {
		let { key: n, from: r, to: i } = t;
		if (n !== "accounts") return;
		let a = (e) => typeof e == "string" && e.startsWith(`${r}/`) ? `${i}/${e.slice(r.length + 1)}` : e, o = e.plugin.settings;
		e.plugin.saveSettings({
			calendar: a(o.calendar) || null,
			hidden: (o.hidden ?? []).map(a),
			colors: (o.colors ?? []).map(a)
		}).catch((t) => e.toast("Calendar", `The renamed account's calendars kept their old ids: ${t.message}`, "error"));
	});
	let u = e.plugin.registerSettingsSection?.({
		id: "calendars",
		title: "Your calendars",
		hint: "Where your calendars come from — the vault, each account, each subscription — with its calendars inside: shown or not, its colour, where new events go, which hold deadlines. Add any kind with “Add a calendar”.",
		place: "before",
		mount(t, n) {
			let r = T($, {
				target: t,
				props: {
					ctx: n,
					secrets: e.secrets
				}
			});
			return () => F(r);
		}
	}), p = setTimeout(() => {
		L(e, "watch", {}, 60).catch(() => {});
	}, 5e3);
	return () => {
		clearTimeout(p), u?.();
	};
}
export { Ke as register };
