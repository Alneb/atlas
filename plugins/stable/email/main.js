import { B as e, D as t, E as n, F as r, G as i, H as a, I as o, L as s, Q as c, S as l, U as u, V as d, W as f, X as p, Y as m, _t as h, at as g, c as _, ct as v, d as y, dt as b, et as x, ft as ee, g as te, gt as S, h as ne, ht as C, it as w, j as T, k as re, lt as E, mt as D, n as O, o as k, ot as A, pt as j, q as M, r as N, rt as P, s as F, st as I, t as L, tt as ie, ut as R, v as ae, w as z, x as oe, y as se, z as B } from "./ui-lib/Rules.js";
// plugins/stable/email/ui/src/Inbox.svelte
var ce = M("<span class=\"cnt svelte-uoex8y\"> </span>"), le = M("<span class=\"snip svelte-uoex8y\"> </span>"), ue = M("<button class=\"atlas-btn svelte-uoex8y\" role=\"menuitem\"> </button>"), de = M("<div class=\"snooze svelte-uoex8y\" role=\"menu\"></div>"), fe = M("<div class=\"reply svelte-uoex8y\"><textarea rows=\"3\" class=\"svelte-uoex8y\"></textarea> <div class=\"rbar svelte-uoex8y\"><button class=\"atlas-btn svelte-uoex8y\">Open in Email</button> <span class=\"grow svelte-uoex8y\"></span> <button class=\"atlas-btn svelte-uoex8y\">Cancel</button> <button class=\"atlas-btn primary svelte-uoex8y\"><!> Send</button></div></div>"), pe = M("<div role=\"option\" tabindex=\"-1\"><button class=\"open svelte-uoex8y\"><span class=\"av svelte-uoex8y\"> </span> <span class=\"main svelte-uoex8y\"><span class=\"l1 svelte-uoex8y\"><span class=\"who svelte-uoex8y\"> <!></span><!><time class=\"svelte-uoex8y\"> </time></span> <span class=\"l2 svelte-uoex8y\"><span class=\"subj svelte-uoex8y\"> </span><!></span></span></button> <span class=\"acts svelte-uoex8y\"><button class=\"icon-btn svelte-uoex8y\" title=\"Archive (e)\"><!></button> <button class=\"icon-btn svelte-uoex8y\"><!></button> <button class=\"icon-btn svelte-uoex8y\" title=\"Snooze (h)\"><!></button> <button class=\"icon-btn svelte-uoex8y\" title=\"Reply (r)\"><!></button></span></div> <!> <!>", 1), me = M("<b class=\"svelte-uoex8y\">!</b>"), he = M("<b class=\"svelte-uoex8y\"> </b>"), ge = M("<button><i></i><span class=\"svelte-uoex8y\"> </span><!></button>"), _e = M("<span class=\"svelte-uoex8y\"><b class=\"svelte-uoex8y\"> </b> </span>"), V = M("<span class=\"faint svelte-uoex8y\"> </span>"), ve = M("<div class=\"today svelte-uoex8y\" title=\"Today, from your calendar\"><!> <!> <!></div>"), H = M("<p class=\"quiet svelte-uoex8y\"> </p>"), ye = M("<p class=\"quiet zero svelte-uoex8y\">Inbox zero — nothing waiting for you.</p>"), U = M("<div class=\"section svelte-uoex8y\"><!> Important</div> <!>", 1), be = M("<span class=\"n svelte-uoex8y\"> </span>"), xe = M("<div class=\"section svelte-uoex8y\">People<!></div> <!>", 1), Se = M("<button class=\"atlas-btn svelte-uoex8y\"><!> <b class=\"svelte-uoex8y\"> </b></button>"), Ce = M("<div class=\"folded svelte-uoex8y\"></div>"), we = M("<button class=\"link svelte-uoex8y\">Undo</button>"), Te = M("<div class=\"note svelte-uoex8y\" role=\"status\"> <!></div>"), Ee = M("<div class=\"card svelte-uoex8y\" tabindex=\"0\" role=\"listbox\" aria-label=\"Mail to answer\"><header class=\"svelte-uoex8y\"><!> <span class=\"grow svelte-uoex8y\"></span> <button class=\"icon-btn svelte-uoex8y\" title=\"New message (c)\"><!></button> <button class=\"icon-btn svelte-uoex8y\" title=\"Open the Email pane\"><!></button></header> <!> <!> <!> <!> <!> <!></div>"), De = {
	hash: "svelte-uoex8y",
	code: ".card.svelte-uoex8y {display:grid;grid-template-columns:minmax(0, 1fr);gap:1px;font-size:calc(13px * var(--ui-scale, 1));container-type:inline-size;outline:none;position:relative;}.card.svelte-uoex8y:focus-visible {box-shadow:0 0 0 2px var(--accent);border-radius:var(--radius-sm);}header.svelte-uoex8y {display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:4px;}.grow.svelte-uoex8y {flex:1;}.acct.svelte-uoex8y {all:unset;cursor:pointer;display:inline-flex;gap:6px;align-items:center;padding:2px 9px;border-radius:999px;border:1px solid var(--border-strong);font-size:0.9em;}.acct.svelte-uoex8y:hover {background:var(--bg-hover);}.acct.svelte-uoex8y i:where(.svelte-uoex8y) {width:7px;height:7px;border-radius:50%;background:hsl(var(--h) 55% 50%);}.acct.svelte-uoex8y i.spin:where(.svelte-uoex8y) { animation: svelte-uoex8y-pulse 1.2s ease-in-out infinite;}\n  @keyframes svelte-uoex8y-pulse { 50% { opacity: 0.3; } }\n  @media (prefers-reduced-motion: reduce) {.acct.svelte-uoex8y i.spin:where(.svelte-uoex8y) { animation: none;} }.acct.bad.svelte-uoex8y {border-color:var(--red);}.acct.off.svelte-uoex8y {opacity:0.6;border-style:dashed;}.acct.svelte-uoex8y b:where(.svelte-uoex8y) {font-weight:650;}.section.svelte-uoex8y {display:flex;align-items:center;gap:5px;font-size:0.72em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);margin:8px 0 2px;font-weight:600;}.section.svelte-uoex8y .n:where(.svelte-uoex8y) {text-transform:none;letter-spacing:0;font-weight:500;margin-left:4px;color:var(--accent);}.row.svelte-uoex8y {position:relative;display:flex;align-items:center;border-radius:var(--radius-sm);min-width:0;}.row.svelte-uoex8y:hover, .row.cursor.svelte-uoex8y {background:var(--bg-hover);}.card.svelte-uoex8y:focus-within .row.cursor:where(.svelte-uoex8y) {box-shadow:inset 2px 0 0 var(--accent);}.open.svelte-uoex8y {all:unset;box-sizing:border-box;cursor:pointer;flex:1;min-width:0;display:flex;gap:9px;align-items:center;padding:5px 6px;}.open.svelte-uoex8y:focus-visible {outline:2px solid var(--accent);border-radius:var(--radius-sm);}.av.svelte-uoex8y {flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:10px;font-weight:600;background:hsl(var(--h) 45% 46%);}.main.svelte-uoex8y {flex:1;min-width:0;display:grid;grid-template-columns:minmax(0, 1fr);}.l1.svelte-uoex8y {display:flex;gap:6px;align-items:center;color:var(--text);}.who.svelte-uoex8y {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.cnt.svelte-uoex8y {color:var(--text-faint);font-size:0.88em;margin-left:5px;}time.svelte-uoex8y {flex:none;color:var(--text-faint);font-size:0.88em;font-variant-numeric:tabular-nums;}.l2.svelte-uoex8y {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text-muted);}.snip.svelte-uoex8y {color:var(--text-faint);}.unread.svelte-uoex8y .who:where(.svelte-uoex8y), .unread.svelte-uoex8y .subj:where(.svelte-uoex8y) {font-weight:650;color:var(--heading, var(--text));}.acts.svelte-uoex8y {display:none;gap:1px;padding-right:4px;background:var(--bg-hover);}.row.svelte-uoex8y:hover .acts:where(.svelte-uoex8y), .row.cursor.svelte-uoex8y .acts:where(.svelte-uoex8y) {display:flex;}.row.svelte-uoex8y:hover time:where(.svelte-uoex8y), .row.cursor.svelte-uoex8y time:where(.svelte-uoex8y) {visibility:hidden;}.acts.svelte-uoex8y {position:absolute;right:0;top:4px;}.acts.svelte-uoex8y button:where(.svelte-uoex8y):hover {background:var(--bg-active, var(--bg));color:var(--text);}\n  @media (hover: none) {.acts.svelte-uoex8y {display:flex;position:static;background:none;}.row.svelte-uoex8y time:where(.svelte-uoex8y) {visibility:visible !important;} }.snooze.svelte-uoex8y {display:flex;flex-wrap:wrap;gap:4px;padding:4px 6px 6px 41px;}.reply.svelte-uoex8y {display:grid;gap:6px;padding:4px 6px 8px 41px;}.reply.svelte-uoex8y textarea:where(.svelte-uoex8y) {box-sizing:border-box;width:100%;resize:vertical;font:inherit;padding:6px 8px;border-radius:var(--radius-sm);border:1px solid var(--border-strong);background:var(--bg);color:var(--text);}.reply.svelte-uoex8y textarea:where(.svelte-uoex8y):focus {outline:2px solid var(--accent);outline-offset:-1px;}.rbar.svelte-uoex8y {display:flex;gap:6px;align-items:center;}.folded.svelte-uoex8y {display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;}.folded.svelte-uoex8y .atlas-btn:where(.svelte-uoex8y), .rbar.svelte-uoex8y .atlas-btn:where(.svelte-uoex8y) {display:inline-flex;gap:6px;align-items:center;}.folded.svelte-uoex8y b:where(.svelte-uoex8y) {font-weight:650;color:var(--accent);}.note.svelte-uoex8y {display:flex;gap:10px;align-items:center;margin-top:6px;color:var(--text-muted);font-size:0.92em;}.quiet.svelte-uoex8y {color:var(--text-faint);margin:4px 0;}.today.svelte-uoex8y {display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;padding:4px 6px;margin-bottom:2px;color:var(--text-muted);font-size:0.92em;border-radius:var(--radius-sm);background:var(--accent-soft);}.today.svelte-uoex8y b:where(.svelte-uoex8y) {font-weight:600;color:var(--text);font-variant-numeric:tabular-nums;}.today.svelte-uoex8y .faint:where(.svelte-uoex8y) {color:var(--text-faint);}.zero.svelte-uoex8y {padding:6px 0;}\n  @container (max-width: 360px) {.snip.svelte-uoex8y {display:none;}.acct.svelte-uoex8y span:where(.svelte-uoex8y) {display:none;} }"
};
function Oe(a, f) {
	D(f, !0), s(a, De);
	let m = (e, t = h) => {
		var n = pe(), a = w(n);
		let s;
		var m = P(a), _ = P(m);
		let y;
		var E = g(_, !0), D = A(_, 2), O = P(D), k = P(O), j = P(k, !0), M = A(j), N = (e) => {
			var n = ce(), r = g(n, !0);
			x(() => u(r, t().count)), i(e, n);
		};
		d(M, (e) => {
			t().count > 1 && e(N);
		}), S(k);
		var F = A(k), I = (e) => {
			z(e, {
				name: "star",
				size: 12,
				filled: !0
			});
		};
		d(F, (e) => {
			t().flagged && e(I);
		});
		var L = A(F), ie = g(L, !0);
		S(O);
		var R = A(O, 2), se = P(R), me = g(se, !0), he = A(se), ge = (e) => {
			var n = le(), r = g(n);
			x(() => u(r, ` — ${t().snippet ?? ""}`)), i(e, n);
		};
		d(he, (e) => {
			t().snippet && e(ge);
		}), S(R), S(D), S(m);
		var _e = A(m, 2), V = P(_e), ve = P(V);
		z(ve, {
			name: "archive",
			size: 15
		}), S(V);
		var H = A(V, 2), ye = P(H);
		z(ye, {
			name: "star",
			size: 15,
			get filled() {
				return t().flagged;
			}
		}), S(H);
		var U = A(H, 2), be = P(U);
		z(be, {
			name: "clock",
			size: 15
		}), S(U);
		var xe = A(U, 2), Se = P(xe);
		z(Se, {
			name: "reply",
			size: 15
		}), S(xe), S(_e), S(a);
		var Ce = A(a, 2), we = (e) => {
			var n = de();
			B(n, 21, oe, (e) => e.label, (e, n) => {
				var r = ue(), a = g(r, !0);
				x(() => u(a, c(n).label)), p("click", r, () => Ne(t(), c(n).at, c(n).label.split(" · ")[0])), i(e, r);
			}), S(n), i(e, n);
		};
		d(Ce, (e) => {
			c(J) === t().id && e(we);
		});
		var Te = A(Ce, 2), Ee = (e) => {
			var n = fe(), r = P(n);
			ee(r), b(r, !0);
			var a = A(r, 2), o = P(a), s = A(o, 4), l = A(s, 2), u = P(l);
			z(u, {
				name: "send",
				size: 13
			}), C(), S(l), S(a), S(n), x((e, t) => {
				T(r, "placeholder", e), r.disabled = !c(Y).draft, l.disabled = t;
			}, [() => c(Y).draft ? `Reply to ${(c(Y).draft.to ?? "").replace(/<.*?>/g, "").trim()}…  (Ctrl+Enter sends)` : "…", () => !c(Y).draft || !c(Y).text.trim()]), re(r, () => c(Y).text, (e) => c(Y).text = e), p("click", o, () => {
				f.onopen({ reply: {
					id: t().id,
					mode: "reply"
				} }), v(Y, null);
			}), p("click", s, () => v(Y, null)), p("click", l, Ie), i(e, n);
		};
		d(Te, (e) => {
			c(Y)?.id === t().id && e(Ee);
		}), x((e, n, i, l) => {
			s = o(a, 1, "row svelte-uoex8y", null, s, {
				unread: t().unread > 0,
				cursor: c(G) === t().id
			}), T(a, "aria-selected", c(G) === t().id), T(m, "title", t().subject), y = r(_, "", y, { "--h": e }), u(E, n), u(j, i), u(ie, l), u(me, t().subject || "(no subject)"), T(H, "title", t().flagged ? "Unstar (s)" : "Star (s)");
		}, [
			() => ne(t().from.at(-1)?.addr ?? ""),
			() => te(t().from.at(-1)),
			() => ae(t().from, c(Oe)),
			() => l(t().date)
		]), p("click", m, () => {
			v(G, t().id, !0), f.onopen({ id: t().id });
		}), p("click", V, () => Me(t())), p("click", H, () => Pe(t(), "starred", !t().flagged)), p("click", U, () => v(J, c(J) === t().id ? null : t().id, !0)), p("click", xe, () => Fe(t())), i(e, n);
	}, _ = n(f, "options", 19, () => ({})), O = R(() => Number(_().limit ?? 8) || 8), k = R(() => String(_().account ?? "")), M = E(I([])), N = E(I([])), F = E(I({})), L = E(I([])), Oe = E(I([])), W = E(""), ke = E(!1), G = E(null), K = E(I([])), q = E(null), J = E(null), Y = E(null), Ae = E(void 0), X = R(() => [...c(M), ...c(N)]), Z = /* @__PURE__ */ new Set();
	async function Q() {
		try {
			let e = {
				view: "inbox",
				account: c(k)
			}, [t, n, r, i, a] = await Promise.all([
				y(f.atlas, "accounts", {}, 30),
				y(f.atlas, "list", {
					...e,
					quick: "starred",
					limit: 6
				}, 30),
				y(f.atlas, "list", {
					...e,
					kind: "person",
					quick: "unread",
					limit: c(O)
				}, 30),
				y(f.atlas, "list", {
					...e,
					kind: "person",
					limit: c(O)
				}, 30),
				y(f.atlas, "count", { account: c(k) }, 30)
			]);
			v(L, c(k) ? t.accounts.filter((e) => e.name === c(k)) : t.accounts, !0), v(Oe, t.own, !0), v(M, n.rows.filter((e) => !Z.has(e.id)), !0);
			let o = new Set(c(M).map((e) => e.thread)), s = (e) => e.filter((e) => !o.has(e.thread) && !Z.has(e.id) && (o.add(e.thread), !0));
			v(N, [...s(r.rows), ...s(i.rows)].slice(0, c(O)), !0), v(F, a, !0), v(W, ""), y(f.atlas, "agenda", { days: 1 }, 20).then((e) => {
				v(K, e?.events ?? [], !0);
			}).catch(() => {}), c(G) !== null && !c(X).some((e) => e.id === c(G)) && v(G, null);
		} catch (e) {
			v(W, e.message, !0);
		}
		v(ke, !0);
	}
	ie(() => {
		Q();
		let e, t = () => {
			clearTimeout(e), e = setTimeout(() => void Q(), 250);
		}, n = [f.atlas.helper.on("changed", t), f.atlas.helper.on("new", t)];
		return () => {
			clearTimeout(e), n.forEach((e) => e());
		};
	});
	function $(e, t) {
		v(q, {
			text: e,
			undo: t
		}, !0);
		let n = c(q);
		setTimeout(() => {
			c(q) === n && v(q, null);
		}, 6e3);
	}
	async function je(e, t, n) {
		Z.add(e.id);
		let r = {
			important: c(M).slice(),
			people: c(N).slice()
		};
		v(M, c(M).filter((t) => t.id !== e.id), !0), v(N, c(N).filter((t) => t.id !== e.id), !0);
		try {
			let { moved: e } = await n();
			$(t, e?.length ? async () => {
				await y(f.atlas, "undo", { moved: e }), Q();
			} : void 0);
		} catch (e) {
			v(M, r.important, !0), v(N, r.people, !0), $(`${t} failed: ${e.message}`);
		} finally {
			Z.delete(e.id);
		}
	}
	let Me = (e) => je(e, "Archived", () => y(f.atlas, "archive", { ids: [e.id] })), Ne = (e, t, n) => (v(J, null), je(e, `Snoozed until ${n}`, () => y(f.atlas, "snooze", {
		ids: [e.id],
		until: t
	})));
	async function Pe(e, t, n) {
		let r = {
			unread: e.unread,
			flagged: e.flagged
		};
		t === "read" ? e.unread = +!n : e.flagged = n;
		try {
			await y(f.atlas, "mark", {
				ids: [e.id],
				[t]: n
			}), $(t === "read" ? n ? "Marked read" : "Marked unread" : n ? "Starred" : "Unstarred", async () => {
				await y(f.atlas, "mark", {
					ids: [e.id],
					[t]: !n
				}), Q();
			}), t === "starred" && Q();
		} catch (t) {
			e.unread = r.unread, e.flagged = r.flagged, $(`Failed: ${t.message}`);
		}
	}
	async function Fe(e) {
		v(Y, {
			id: e.id,
			text: "",
			draft: null,
			sending: !1
		}, !0);
		try {
			let t = await y(f.atlas, "compose_for", {
				id: e.id,
				mode: "reply"
			});
			c(Y)?.id === e.id && (c(Y).draft = t);
		} catch (e) {
			$(`Cannot answer: ${e.message}`), v(Y, null);
		}
	}
	async function Ie() {
		if (!c(Y)?.draft || !c(Y).text.trim()) return;
		let e = {
			...c(Y).draft,
			body: c(Y).text
		}, t = c(Y).draft.to ?? "";
		c(Y).sending = !0;
		let n = Number(se(f.atlas, "undo_send", 10)) * 1e3, r = !1, i = c(Y);
		v(Y, null), $(`Sending to ${t.replace(/<.*?>/g, "").trim() || t}…`, async () => {
			r = !0, v(Y, {
				...i,
				sending: !1
			}, !0);
		}), setTimeout(async () => {
			if (!r) try {
				await y(f.atlas, "send", e, 300), $("Sent"), Q();
			} catch (e) {
				v(Y, {
					...i,
					sending: !1
				}, !0), $(`Not sent: ${e.message}`);
			}
		}, n);
	}
	function Le(e) {
		if (e.target.closest("textarea, input")) {
			e.key === "Enter" && (e.ctrlKey || e.metaKey) ? (e.preventDefault(), Ie()) : e.key === "Escape" && (v(Y, null), c(Ae)?.focus()), e.stopPropagation();
			return;
		}
		if (e.ctrlKey || e.metaKey || e.altKey || (e.key === "Enter" || e.key === " ") && e.target.closest("button, a, select, [role=menuitem]")) return;
		let t = c(X).findIndex((e) => e.id === c(G)), n = c(X)[t], r = (e) => {
			let n = c(X)[Math.max(0, Math.min(c(X).length - 1, (t < 0 ? -1 : t) + e))];
			n && v(G, n.id, !0);
		}, i = {
			j: () => r(1),
			ArrowDown: () => r(1),
			k: () => r(-1),
			ArrowUp: () => r(-1),
			Enter: () => n && f.onopen({ id: n.id }),
			o: () => n && f.onopen({ id: n.id }),
			e: () => n && Me(n),
			s: () => n && Pe(n, "starred", !n.flagged),
			u: () => n && Pe(n, "read", n.unread > 0),
			h: () => n && v(J, n.id, !0),
			r: () => n && Fe(n),
			c: () => f.onopen({ compose: {} })
		}[e.key];
		i && (e.preventDefault(), e.stopPropagation(), i());
	}
	let Re = R(() => [[
		"newsletter",
		"Newsletters",
		"news"
	], [
		"notification",
		"Notifications",
		"bell"
	]].map(([e, t, n]) => ({
		k: e,
		label: t,
		icon: n,
		n: c(F)[e]?.unread ?? 0
	})).filter((e) => e.n > 0)), ze = R(() => c(F).person?.unread ?? 0);
	var Be = Ee(), Ve = P(Be), He = P(Ve);
	B(He, 17, () => c(L), (e) => e.name, (e, t) => {
		var n = ge();
		let a;
		var s = P(n);
		let l, m;
		var h = A(s), _ = g(h, !0), v = A(h), y = (e) => {
			var t = me();
			i(e, t);
		}, b = (e) => {
			var n = he(), r = g(n, !0);
			x(() => u(r, c(t).unread)), i(e, n);
		};
		d(v, (e) => {
			c(t).error ? e(y) : c(t).unread && e(b, 1);
		}), S(n), x((e) => {
			a = o(n, 1, "acct svelte-uoex8y", null, a, {
				bad: !!c(t).error || c(t).status?.state === "error",
				off: c(t).status?.state === "offline"
			}), T(n, "title", c(t).error ?? c(t).status?.error ?? c(t).user), l = o(s, 1, "svelte-uoex8y", null, l, { spin: c(t).status?.state === "syncing" }), m = r(s, "", m, { "--h": e }), u(_, c(t).name);
		}, [() => ne(c(t).user ?? c(t).name)]), p("click", n, () => f.onopen({
			view: "inbox",
			account: c(t).name
		})), i(e, n);
	});
	var Ue = A(He, 4), We = P(Ue);
	z(We, {
		name: "pen",
		size: 15
	}), S(Ue);
	var Ge = A(Ue, 2), Ke = P(Ge);
	z(Ke, {
		name: "open",
		size: 15
	}), S(Ge), S(Ve);
	var qe = A(Ve, 2), Je = (t) => {
		var n = ve(), r = P(n);
		z(r, {
			name: "calendar",
			size: 13
		});
		var a = A(r, 2);
		B(a, 17, () => c(K).slice(0, 4), e, (e, t) => {
			var n = _e(), r = P(n), a = g(r, !0), o = A(r);
			S(n), x(() => {
				u(a, c(t).time), u(o, ` ${c(t).summary ?? c(t).line ?? ""}`);
			}), i(e, n);
		});
		var o = A(a, 2), s = (e) => {
			var t = V(), n = g(t);
			x(() => u(n, `+${c(K).length - 4}`)), i(e, t);
		};
		d(o, (e) => {
			c(K).length > 4 && e(s);
		}), S(n), i(t, n);
	};
	d(qe, (e) => {
		c(K).length && e(Je);
	});
	var Ye = A(qe, 2), Xe = (e) => {
		var t = H(), n = g(t, !0);
		x(() => u(n, c(W))), i(e, t);
	}, Ze = (e) => {
		var t = ye();
		i(e, t);
	};
	d(Ye, (e) => {
		c(W) ? e(Xe) : c(ke) && !c(X).length && !c(Re).length && e(Ze, 1);
	});
	var Qe = A(Ye, 2), $e = (e) => {
		var t = U(), n = w(t), r = P(n);
		z(r, {
			name: "star",
			size: 11,
			filled: !0
		}), C(), S(n);
		var a = A(n, 2);
		B(a, 17, () => c(M), (e) => e.thread, (e, t) => {
			m(e, () => c(t));
		}), i(e, t);
	};
	d(Qe, (e) => {
		c(M).length && e($e);
	});
	var et = A(Qe, 2), tt = (e) => {
		var t = xe(), n = w(t), r = A(P(n)), a = (e) => {
			var t = be(), n = g(t);
			x(() => u(n, `${c(ze) ?? ""} unread`)), i(e, t);
		};
		d(r, (e) => {
			c(ze) && e(a);
		}), S(n);
		var o = A(n, 2);
		B(o, 17, () => c(N), (e) => e.thread, (e, t) => {
			m(e, () => c(t));
		}), i(e, t);
	};
	d(et, (e) => {
		c(N).length && e(tt);
	});
	var nt = A(et, 2), rt = (e) => {
		var t = Ce();
		B(t, 21, () => c(Re), (e) => e.k, (e, t) => {
			var n = Se(), r = P(n);
			z(r, {
				get name() {
					return c(t).icon;
				},
				size: 14
			});
			var a = A(r, 1, !0), o = A(a), s = g(o, !0);
			S(n), x(() => {
				u(a, c(t).label), u(s, c(t).n);
			}), p("click", n, () => f.onopen({
				view: "inbox",
				kind: c(t).k
			})), i(e, n);
		}), S(t), i(e, t);
	};
	d(nt, (e) => {
		c(Re).length && e(rt);
	});
	var it = A(nt, 2), at = (e) => {
		var t = Te(), n = P(t, !0), r = A(n), a = (e) => {
			var t = we();
			p("click", t, () => {
				let e = c(q)?.undo;
				v(q, null), e?.();
			}), i(e, t);
		};
		d(r, (e) => {
			c(q).undo && e(a);
		}), S(t), x(() => u(n, c(q).text)), i(e, t);
	};
	d(it, (e) => {
		c(q) && e(at);
	}), S(Be), t(Be, (e) => v(Ae, e), () => c(Ae)), p("keydown", Be, Le), p("click", Ue, () => f.onopen({ compose: {} })), p("click", Ge, () => f.onopen({})), i(a, Be), j();
}
m(["click", "keydown"]);
// plugins/stable/email/ui/src/NoteView.svelte
var W = M("<div class=\"meta svelte-cekzj3\"> </div>"), ke = M("<div class=\"text svelte-cekzj3\"> </div>"), G = M("<button class=\"file svelte-cekzj3\"><!> </button>"), K = M("<div class=\"files svelte-cekzj3\"></div>"), q = M("<div class=\"acts svelte-cekzj3\"><button class=\"atlas-btn svelte-cekzj3\"><!> Reply</button> <button class=\"atlas-btn svelte-cekzj3\"><!> Reply all</button> <button class=\"atlas-btn svelte-cekzj3\"><!> Forward</button></div>"), J = M("<div class=\"body svelte-cekzj3\"><!> <!> <!> <!></div>"), Y = M("<article><button class=\"head svelte-cekzj3\"><span class=\"av svelte-cekzj3\"> </span> <b class=\"svelte-cekzj3\"> </b> <span class=\"date svelte-cekzj3\"> </span></button> <!></article>"), Ae = M("<div class=\"nv svelte-cekzj3\"><h1 class=\"svelte-cekzj3\"> </h1> <div class=\"where svelte-cekzj3\"> <button class=\"link svelte-cekzj3\">Show as a note</button></div> <!></div>"), X = {
	hash: "svelte-cekzj3",
	code: ".nv.svelte-cekzj3 {max-width:980px;margin:0 auto;padding:18px 22px 48px;font-size:calc(14px * var(--ui-scale, 1));color:var(--text);}h1.svelte-cekzj3 {font-size:1.35em;margin:0 0 4px;color:var(--heading);font-weight:650;}.where.svelte-cekzj3 {color:var(--text-faint);font-size:0.88em;margin-bottom:12px;display:flex;gap:12px;flex-wrap:wrap;}.link.svelte-cekzj3 {all:unset;cursor:pointer;color:var(--accent);}.msg.svelte-cekzj3 {border:1px solid var(--border);border-radius:var(--radius);margin:0 0 10px;background:var(--bg);}.head.svelte-cekzj3 {all:unset;box-sizing:border-box;width:100%;display:flex;gap:10px;align-items:center;padding:10px 14px;cursor:pointer;}.head.svelte-cekzj3:hover {background:var(--bg-hover);}.unread.svelte-cekzj3 b:where(.svelte-cekzj3)::after {content:\" ●\";color:var(--accent);}.av.svelte-cekzj3 {flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:600;color:#fff;background:hsl(var(--h) 45% 46%);}.date.svelte-cekzj3 {margin-left:auto;color:var(--text-faint);font-size:0.86em;}.body.svelte-cekzj3 {padding:0 14px 14px 52px;display:grid;gap:10px;}.meta.svelte-cekzj3 {color:var(--text-muted);font-size:0.88em;}.text.svelte-cekzj3 {white-space:pre-wrap;line-height:1.55;}.files.svelte-cekzj3, .acts.svelte-cekzj3 {display:flex;flex-wrap:wrap;gap:8px;}.file.svelte-cekzj3 {all:unset;cursor:pointer;display:inline-flex;gap:6px;align-items:center;padding:5px 10px;border:1px solid var(--border-strong);border-radius:var(--radius);}.file.svelte-cekzj3:hover {color:var(--accent);}.acts.svelte-cekzj3 .atlas-btn:where(.svelte-cekzj3) {display:inline-flex;gap:6px;align-items:center;}"
};
function Z(t, n) {
	D(n, !0), s(t, X);
	let a = /^<!-- mail (\{.*\}) -->$/gm, l = /^- !\[\[([^\]]+)\]\]$/gm, f = R(() => n.note.path.replace(/[^/]*$/, ""));
	function m(e, t) {
		let n = [...t.matchAll(l)].map((e) => e[1].includes("/") ? e[1] : c(f) + e[1]), r = t.replace(l, "").replace(/^## Attachments\s*$/m, "").trim(), i = r.startsWith("<div class=\"email-html\">") ? r.replace(/\sdata-remote-src=/gi, " data-src=") : "";
		return {
			from: String(e.from ?? ""),
			to: e.to,
			cc: e.cc,
			date: String(e.date ?? ""),
			message_id: e.message_id,
			seen: e.seen !== !1,
			html: i,
			text: i ? "" : r,
			files: n
		};
	}
	let h = R(() => {
		if (n.note.props.type === "email-thread") {
			let e = [...n.note.text.matchAll(a)];
			return e.flatMap((t, r) => {
				try {
					let i = JSON.parse(t[1]), a = n.note.text.slice(t.index + t[0].length, r + 1 < e.length ? e[r + 1].index : n.note.text.length), o = /^## /m.exec(a);
					return o && (a = a.slice(0, o.index)), [m(i, a)];
				} catch {
					return [];
				}
			});
		}
		let e = n.note.text.replace(/^---\n[\s\S]*?\n---\n/, "").replace(/^# .*\n+/, "");
		return [m({
			...n.note.props,
			seen: !0
		}, e)];
	}), _ = E(null), b = R(() => c(_) ?? c(h).map((e, t) => t === c(h).length - 1 || !e.seen ? t : -1).filter((e) => e >= 0)), ee = R(() => String(n.note.props.subject ?? n.note.text.match(/^# (.+)$/m)?.[1] ?? "")), w = (e) => e.replace(/<[^>]+>/, "").replace(/"/g, "").trim() || e, re = (e) => e ? new Date(e).toLocaleString(void 0, {
		day: "numeric",
		month: "short",
		year: "numeric",
		hour: "2-digit",
		hourCycle: "h23",
		minute: "2-digit"
	}) : "";
	async function O(e, t) {
		try {
			let r = await y(n.atlas, "find", {
				message_id: t.message_id,
				account: n.note.props.account
			});
			r.id ? n.onmail({ reply: {
				id: r.id,
				mode: e
			} }) : n.atlas.toast("Email", "That message is not in the mail index (it may be gone from the server).", "error");
		} catch (e) {
			n.atlas.toast("Email", e.message, "error");
		}
	}
	var k = Ae(), M = P(k), F = g(M, !0), I = A(M, 2), L = P(I), ie = A(L);
	S(I);
	var ae = A(I, 2);
	B(ae, 17, () => c(h), e, (t, a, s) => {
		var l = Y();
		let f;
		var m = P(l), h = P(m);
		let y;
		var ee = g(h, !0), E = A(h, 2), D = g(E, !0), k = A(E, 2), j = g(k, !0);
		S(m);
		var M = A(m, 2), F = (t) => {
			var r = J(), o = P(r), s = (e) => {
				var t = W(), n = g(t);
				x(() => u(n, `to ${c(a).to ?? ""}${c(a).cc ? ` · cc ${c(a).cc}` : ""}`)), i(e, t);
			};
			d(o, (e) => {
				c(a).to && e(s);
			});
			var l = A(o, 2), f = (e) => {
				N(e, {
					get html() {
						return c(a).html;
					},
					get atlas() {
						return n.atlas;
					}
				});
			}, m = (e) => {
				var t = ke(), n = g(t, !0);
				x(() => u(n, c(a).text)), i(e, t);
			};
			d(l, (e) => {
				c(a).html ? e(f) : e(m, -1);
			});
			var h = A(l, 2), _ = (t) => {
				var r = K();
				B(r, 21, () => c(a).files, e, (e, t, r, a) => {
					var o = G(), s = P(o);
					z(s, {
						name: "attach",
						size: 13
					});
					var l = A(s, 1, !0);
					S(o), x((e) => u(l, e), [() => c(t).split("/").at(-1)]), p("click", o, () => n.atlas.open(c(t), void 0, { beside: !0 })), i(e, o);
				}), S(r), i(t, r);
			};
			d(h, (e) => {
				c(a).files.length && e(_);
			});
			var v = A(h, 2), y = (e) => {
				var t = q(), n = P(t), r = P(n);
				z(r, {
					name: "reply",
					size: 14
				}), C(), S(n);
				var o = A(n, 2), s = P(o);
				z(s, {
					name: "replyall",
					size: 14
				}), C(), S(o);
				var l = A(o, 2), u = P(l);
				z(u, {
					name: "forward",
					size: 14
				}), C(), S(l), S(t), p("click", n, () => O("reply", c(a))), p("click", o, () => O("all", c(a))), p("click", l, () => O("forward", c(a))), i(e, t);
			};
			d(v, (e) => {
				c(a).message_id && e(y);
			}), S(r), i(t, r);
		}, I = R(() => c(b).includes(s));
		d(M, (e) => {
			c(I) && e(F);
		}), S(l), x((e, t, n, i, s) => {
			f = o(l, 1, "msg svelte-cekzj3", null, f, { unread: !c(a).seen }), T(m, "aria-expanded", e), y = r(h, "", y, { "--h": t }), u(ee, n), u(D, i), u(j, s);
		}, [
			() => c(b).includes(s),
			() => ne(c(a).from),
			() => te({
				name: w(c(a).from),
				addr: c(a).from
			}),
			() => w(c(a).from),
			() => re(c(a).date)
		]), p("click", m, () => v(_, c(b).includes(s) ? c(b).filter((e) => e !== s) : [...c(b), s], !0)), i(t, l);
	}), S(k), x(() => {
		u(F, c(ee) || "(no subject)"), u(L, `${n.note.props.account ?? "" ?? ""}${n.note.props.folder ? ` · ${n.note.props.folder}` : ""} · ${c(h).length ?? ""} message${c(h).length === 1 ? "" : "s"} `);
	}), p("click", ie, () => n.note.showNote()), i(t, k), j();
}
m(["click"]);
// plugins/stable/email/ui/src/main.ts
function Q(e) {
	let t = () => (e.plugin.settings.accounts ?? []).filter((e) => e?.name), n = (t = {}) => _(e, t);
	e.registerCommand({
		id: "open",
		title: "Email: open mail",
		run: () => n()
	}), e.registerCommand({
		id: "compose",
		title: "Email: new message",
		run: () => n({ compose: {} })
	}), e.registerCommand({
		id: "check",
		title: "Email: check for new mail",
		run: async () => {
			e.toast("Email", "Checking for new mail…");
			try {
				await y(e, "sync", {}, 600);
			} catch (t) {
				e.toast("Email", t.message, "error");
			}
		}
	}), e.registerCommand({
		id: "send",
		title: "Email: send this note…",
		run: () => {
			let t = e.context().active?.path;
			t?.endsWith(".md") ? e.readText(t).then((e) => {
				let r = e.replace(/^---\n[\s\S]*?\n---\n/, ""), i = r.match(/^# (.+)$/m)?.[1] ?? t.split("/").pop().replace(/\.md$/, "");
				n({ compose: {
					subject: i,
					body: r.replace(/^# .+\n+/, "")
				} });
			}) : e.toast("Email", "Open the note to send first.");
		}
	}), window.addEventListener("atlas-email:open-note", (t) => {
		let { path: r } = t.detail ?? {};
		r && (window.dispatchEvent(new CustomEvent("atlas-email:heard")), (async () => {
			let t = await e.noteProps(r).catch(() => ({})), i = await y(e, "find", {
				message_id: t.message_id,
				account: t.account
			}).catch(() => ({ id: null }));
			i.id ? n({ id: i.id }) : e.open(r);
		})());
	}), window.addEventListener("atlas-email:pick", (t) => {
		let { seed: n, reply: r } = t.detail ?? {};
		if (window.dispatchEvent(new CustomEvent("atlas-email:heard")), !r) return;
		let i = async (t) => t.trim() ? (await y(e, "vault_search", {
			q: t,
			limit: 20
		})).hits.map((e) => ({
			value: JSON.stringify(e.open.args),
			title: e.title || "(no subject)",
			detail: `${e.date.slice(0, 10)} · ${e.detail}`,
			icon: "mail"
		})) : [], a = !1, o = (e) => {
			a || (a = !0, r(e));
		};
		e.pick({
			placeholder: "Which mail? Words, from:, to:, subject:…",
			tag: "Link a mail",
			icon: "mail",
			seed: n,
			items: () => i(n ?? ""),
			search: i,
			onpick: async (t) => {
				try {
					let n = await y(e, "agent_save_note", JSON.parse(t));
					o(n.path);
				} catch (t) {
					e.toast("Email", `The mail was not saved: ${t.message}`, "error"), o(null);
				}
			},
			oncancel: () => o(null)
		});
	}), e.registerCommand({
		id: "accounts",
		title: "Email: accounts…",
		run: () => e.plugin.openSettings()
	}), e.registerCommand({
		id: "signin",
		title: "Email: sign in to Outlook or Gmail…",
		run: (t) => void O(e, t?.record)
	});
	let r = () => k(e);
	e.registerCommand({
		id: "thunderbird",
		title: "Email: import an account from Thunderbird…",
		run: r
	}), e.registerCommand({
		id: "thunderbird-mail",
		title: "Email: put Thunderbird's local mail on the server…",
		run: r
	});
	let i = window;
	i.__atlasEmailSignin && window.removeEventListener("atlas-email:signin", i.__atlasEmailSignin), i.__atlasEmailSignin = (t) => void O(e, t.detail), window.addEventListener("atlas-email:signin", i.__atlasEmailSignin), e.plugin.registerSettingsSection?.({
		id: "rules",
		title: "Rules",
		hint: "What happens to new mail by itself: important, archive, a label, kept as a note.",
		mount: (t) => {
			let n = a(L, {
				target: t,
				props: {
					frame: "page",
					mail: F(e)
				}
			});
			return () => f(n);
		}
	}), e.registerNoteView?.("mail", {
		title: "Mail",
		types: ["email-thread", "email"],
		render: (t, r) => {
			let i = a(Z, {
				target: t,
				props: {
					atlas: e,
					note: r,
					onmail: n
				}
			});
			return () => f(i);
		}
	}), e.registerBlock("email.inbox", (t, r) => {
		let i = a(Oe, {
			target: t,
			props: {
				atlas: e,
				options: r.options ?? {},
				onopen: n
			}
		});
		return () => f(i);
	}, {
		title: "Mail",
		options: [
			{
				key: "limit",
				label: "At most",
				kind: "number"
			},
			{
				key: "unseen",
				label: "Only unread",
				kind: "toggle"
			},
			{
				key: "folder",
				label: "Folder",
				kind: "text"
			},
			{
				key: "account",
				label: "Account",
				kind: "text",
				hint: "an account's name in Email's settings; empty: every account"
			}
		]
	}), e.shell.sideTool({
		id: "mail",
		title: "Email",
		icon: "inbox",
		mount: (t) => {
			let r = a(Oe, {
				target: t,
				props: {
					atlas: e,
					options: { limit: 12 },
					onopen: n
				}
			});
			return () => f(r);
		}
	});
	let o = e.shell.statusItem({
		id: "unread",
		text: "",
		title: "Unread mail — open Email",
		run: () => n()
	}), s, c = () => {
		clearTimeout(s), s = setTimeout(async () => {
			try {
				let { unread: t } = await y(e, "unread_count", {}, 20);
				o.set(t ? `✉ ${t}` : "", `${t} unread — open Email`);
			} catch {
				o.set("", "Email");
			}
		}, 400);
	};
	e.helper.on("changed", c), e.helper.on("new", (t) => {
		if (c(), e.plugin.settings.notify === !1) return;
		let r = t;
		for (let t of r.messages.slice(0, 3)) e.toast(t.from[0]?.name || t.from[0]?.addr || "New mail", t.subject || "(no subject)", "info", { run: () => n({ id: t.id }) });
		r.count > 3 && e.toast("Email", `${r.count - 3} more new messages`, "info", { run: () => n() });
	}), e.helper.on("sent", (t) => {
		let n = t;
		n.later && e.toast("Sent (scheduled)", n.subject, "success");
	}), e.helper.on("notify", (t) => {
		let r = t;
		e.toast("Email", `New mail for the rule “${r.rule}”`, "info", { run: () => n({ id: r.ids[0] }) });
	}), e.helper.on("settings:renamed", (t) => {
		let n = t;
		n?.key === "accounts" && y(e, "rename_account", {
			from: n.from,
			to: n.to
		}).catch((t) => e.toast("Email", `The account's mail kept its old name: ${t.message}`, "error"));
	}), e.helper.on("open", (t) => {
		let r = t, i = "no";
		try {
			n({ id: r.message }), i = "opened";
		} finally {
			e.helper.call("consent_answer", {
				id: r.id,
				allow: i,
				settings: e.plugin.settings
			});
		}
	}), e.helper.on("consent", (n) => {
		let r = n, i = (t) => e.helper.call("consent_answer", {
			id: r.id,
			allow: t,
			settings: e.plugin.settings
		});
		e.pick({
			placeholder: `Claude asks to read ${r.account}${r.user ? ` (${r.user})` : ""}: ${r.what}`,
			tag: "Email",
			items: [
				{
					value: "once",
					title: "Allow this once"
				},
				{
					value: "always",
					title: `Always allow for ${r.account}`,
					detail: "its card's “Claude may read it” becomes always"
				},
				{
					value: "no",
					title: "Don't allow"
				}
			],
			onpick: async (n) => {
				await i(n), n === "always" && await e.plugin.saveSettings({ accounts: t().map((e) => e.name === r.account ? {
					...e,
					claude: "always"
				} : e) });
			}
		});
	});
	let l = setTimeout(() => {
		y(e, "watch", {}, 60).then(c, () => {});
	}, 4e3);
	return () => clearTimeout(l);
}
export { Q as register };
