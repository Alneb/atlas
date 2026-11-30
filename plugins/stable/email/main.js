import { $ as e, A as t, B as n, C as r, E as i, F as a, H as o, I as s, J as c, K as l, O as u, P as d, R as f, T as p, U as m, V as h, W as g, Y as _, Z as v, _ as y, at as b, b as x, c as S, ct as C, d as w, dt as ee, et as te, ft as T, gt as ne, h as re, ht as E, it as D, lt as O, m as ie, mt as k, n as A, nt as j, o as M, ot as N, pt as P, r as F, rt as I, s as L, st as R, t as z, ut as ae, v as oe, x as se, z as ce } from "./ui-lib/Rules.js";
// plugins/stable/email/ui/src/Inbox.svelte
var le = l("<span class=\"cnt svelte-uoex8y\"> </span>"), ue = l("<span class=\"snip svelte-uoex8y\"> </span>"), de = l("<button role=\"menuitem\" class=\"svelte-uoex8y\"> </button>"), fe = l("<div class=\"snooze svelte-uoex8y\" role=\"menu\"></div>"), pe = l("<div class=\"reply svelte-uoex8y\"><textarea rows=\"3\" class=\"svelte-uoex8y\"></textarea> <div class=\"rbar svelte-uoex8y\"><button class=\"ghost svelte-uoex8y\">Open in Email</button> <span class=\"grow svelte-uoex8y\"></span> <button class=\"ghost svelte-uoex8y\">Cancel</button> <button class=\"primary svelte-uoex8y\"><!> Send</button></div></div>"), me = l("<div role=\"option\" tabindex=\"-1\"><button class=\"open svelte-uoex8y\"><span class=\"av svelte-uoex8y\"> </span> <span class=\"main svelte-uoex8y\"><span class=\"l1 svelte-uoex8y\"><span class=\"who svelte-uoex8y\"> <!></span><!><time class=\"svelte-uoex8y\"> </time></span> <span class=\"l2 svelte-uoex8y\"><span class=\"subj svelte-uoex8y\"> </span><!></span></span></button> <span class=\"acts svelte-uoex8y\"><button title=\"Archive (e)\" class=\"svelte-uoex8y\"><!></button> <button class=\"svelte-uoex8y\"><!></button> <button title=\"Snooze (h)\" class=\"svelte-uoex8y\"><!></button> <button title=\"Reply (r)\" class=\"svelte-uoex8y\"><!></button></span></div> <!> <!>", 1), he = l("<b class=\"svelte-uoex8y\">!</b>"), ge = l("<b class=\"svelte-uoex8y\"> </b>"), _e = l("<button><i></i><span class=\"svelte-uoex8y\"> </span><!></button>"), ve = l("<span class=\"svelte-uoex8y\"><b class=\"svelte-uoex8y\"> </b> </span>"), B = l("<span class=\"faint svelte-uoex8y\"> </span>"), ye = l("<div class=\"today svelte-uoex8y\" title=\"Today, from your calendar\"><!> <!> <!></div>"), V = l("<p class=\"quiet svelte-uoex8y\"> </p>"), be = l("<p class=\"quiet zero svelte-uoex8y\">Inbox zero — nothing waiting for you.</p>"), H = l("<div class=\"section svelte-uoex8y\"><!> Important</div> <!>", 1), xe = l("<span class=\"n svelte-uoex8y\"> </span>"), Se = l("<div class=\"section svelte-uoex8y\">People<!></div> <!>", 1), Ce = l("<button class=\"svelte-uoex8y\"><!> <b class=\"svelte-uoex8y\"> </b></button>"), we = l("<div class=\"folded svelte-uoex8y\"></div>"), Te = l("<button class=\"svelte-uoex8y\">Undo</button>"), Ee = l("<div class=\"note svelte-uoex8y\" role=\"status\"> <!></div>"), De = l("<div class=\"card svelte-uoex8y\" tabindex=\"0\" role=\"listbox\" aria-label=\"Mail to answer\"><header class=\"svelte-uoex8y\"><!> <span class=\"grow svelte-uoex8y\"></span> <button class=\"icon svelte-uoex8y\" title=\"New message (c)\"><!></button> <button class=\"icon svelte-uoex8y\" title=\"Open the Email pane\"><!></button></header> <!> <!> <!> <!> <!> <!></div>"), Oe = {
	hash: "svelte-uoex8y",
	code: ".card.svelte-uoex8y {display:grid;grid-template-columns:minmax(0, 1fr);gap:1px;font-size:calc(13px * var(--ui-scale, 1));container-type:inline-size;outline:none;position:relative;}.card.svelte-uoex8y:focus-visible {box-shadow:0 0 0 2px var(--accent);border-radius:var(--radius-sm);}header.svelte-uoex8y {display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:4px;}.grow.svelte-uoex8y {flex:1;}.acct.svelte-uoex8y {all:unset;cursor:pointer;display:inline-flex;gap:6px;align-items:center;padding:2px 9px;border-radius:999px;border:1px solid var(--border-strong);font-size:0.9em;}.acct.svelte-uoex8y:hover {background:var(--bg-hover);}.acct.svelte-uoex8y i:where(.svelte-uoex8y) {width:7px;height:7px;border-radius:50%;background:hsl(var(--h) 55% 50%);}.acct.svelte-uoex8y i.spin:where(.svelte-uoex8y) { animation: svelte-uoex8y-pulse 1.2s ease-in-out infinite;}\n  @keyframes svelte-uoex8y-pulse { 50% { opacity: 0.3; } }\n  @media (prefers-reduced-motion: reduce) {.acct.svelte-uoex8y i.spin:where(.svelte-uoex8y) { animation: none;} }.acct.bad.svelte-uoex8y {border-color:var(--red);}.acct.off.svelte-uoex8y {opacity:0.6;border-style:dashed;}.acct.svelte-uoex8y b:where(.svelte-uoex8y) {font-weight:650;}.icon.svelte-uoex8y {all:unset;cursor:pointer;display:grid;place-items:center;width:26px;height:26px;border-radius:var(--radius-sm);color:var(--text-muted);}.icon.svelte-uoex8y:hover {background:var(--bg-hover);color:var(--text);}.section.svelte-uoex8y {display:flex;align-items:center;gap:5px;font-size:0.72em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);margin:8px 0 2px;font-weight:600;}.section.svelte-uoex8y .n:where(.svelte-uoex8y) {text-transform:none;letter-spacing:0;font-weight:500;margin-left:4px;color:var(--accent);}.row.svelte-uoex8y {position:relative;display:flex;align-items:center;border-radius:var(--radius-sm);min-width:0;}.row.svelte-uoex8y:hover, .row.cursor.svelte-uoex8y {background:var(--bg-hover);}.card.svelte-uoex8y:focus-within .row.cursor:where(.svelte-uoex8y) {box-shadow:inset 2px 0 0 var(--accent);}.open.svelte-uoex8y {all:unset;box-sizing:border-box;cursor:pointer;flex:1;min-width:0;display:flex;gap:9px;align-items:center;padding:5px 6px;}.open.svelte-uoex8y:focus-visible {outline:2px solid var(--accent);border-radius:var(--radius-sm);}.av.svelte-uoex8y {flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:10px;font-weight:600;background:hsl(var(--h) 45% 46%);}.main.svelte-uoex8y {flex:1;min-width:0;display:grid;grid-template-columns:minmax(0, 1fr);}.l1.svelte-uoex8y {display:flex;gap:6px;align-items:center;color:var(--text);}.who.svelte-uoex8y {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.cnt.svelte-uoex8y {color:var(--text-faint);font-size:0.88em;margin-left:5px;}time.svelte-uoex8y {flex:none;color:var(--text-faint);font-size:0.88em;font-variant-numeric:tabular-nums;}.l2.svelte-uoex8y {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text-muted);}.snip.svelte-uoex8y {color:var(--text-faint);}.unread.svelte-uoex8y .who:where(.svelte-uoex8y), .unread.svelte-uoex8y .subj:where(.svelte-uoex8y) {font-weight:650;color:var(--heading, var(--text));}.acts.svelte-uoex8y {display:none;gap:1px;padding-right:4px;background:var(--bg-hover);}.row.svelte-uoex8y:hover .acts:where(.svelte-uoex8y), .row.cursor.svelte-uoex8y .acts:where(.svelte-uoex8y) {display:flex;}.row.svelte-uoex8y:hover time:where(.svelte-uoex8y), .row.cursor.svelte-uoex8y time:where(.svelte-uoex8y) {visibility:hidden;}.acts.svelte-uoex8y {position:absolute;right:0;top:4px;}.acts.svelte-uoex8y button:where(.svelte-uoex8y) {all:unset;cursor:pointer;display:grid;place-items:center;width:26px;height:26px;border-radius:var(--radius-sm);color:var(--text-muted);}.acts.svelte-uoex8y button:where(.svelte-uoex8y):hover {background:var(--bg-active, var(--bg));color:var(--text);}\n  @media (hover: none) {.acts.svelte-uoex8y {display:flex;position:static;background:none;}.row.svelte-uoex8y time:where(.svelte-uoex8y) {visibility:visible !important;} }.snooze.svelte-uoex8y {display:flex;flex-wrap:wrap;gap:4px;padding:4px 6px 6px 41px;}.snooze.svelte-uoex8y button:where(.svelte-uoex8y), .folded.svelte-uoex8y button:where(.svelte-uoex8y), .note.svelte-uoex8y button:where(.svelte-uoex8y), .rbar.svelte-uoex8y button:where(.svelte-uoex8y) {all:unset;cursor:pointer;padding:3px 9px;border-radius:999px;border:1px solid var(--border-strong);font-size:0.9em;display:inline-flex;gap:6px;align-items:center;}.snooze.svelte-uoex8y button:where(.svelte-uoex8y):hover, .folded.svelte-uoex8y button:where(.svelte-uoex8y):hover {background:var(--bg-hover);}.reply.svelte-uoex8y {display:grid;gap:6px;padding:4px 6px 8px 41px;}.reply.svelte-uoex8y textarea:where(.svelte-uoex8y) {box-sizing:border-box;width:100%;resize:vertical;font:inherit;padding:6px 8px;border-radius:var(--radius-sm);border:1px solid var(--border-strong);background:var(--bg);color:var(--text);}.reply.svelte-uoex8y textarea:where(.svelte-uoex8y):focus {outline:2px solid var(--accent);outline-offset:-1px;}.rbar.svelte-uoex8y {display:flex;gap:6px;align-items:center;}.rbar.svelte-uoex8y .ghost:where(.svelte-uoex8y) {border-color:transparent;color:var(--text-muted);}.rbar.svelte-uoex8y .primary:where(.svelte-uoex8y) {background:var(--accent);color:var(--accent-fg);border-color:transparent;}.rbar.svelte-uoex8y .primary:where(.svelte-uoex8y):disabled {opacity:0.5;cursor:default;}.folded.svelte-uoex8y {display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;}.folded.svelte-uoex8y b:where(.svelte-uoex8y) {font-weight:650;color:var(--accent);}.note.svelte-uoex8y {display:flex;gap:10px;align-items:center;margin-top:6px;color:var(--text-muted);font-size:0.92em;}.note.svelte-uoex8y button:where(.svelte-uoex8y) {color:var(--accent);border-color:transparent;padding:1px 6px;}.quiet.svelte-uoex8y {color:var(--text-faint);margin:4px 0;}.today.svelte-uoex8y {display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;padding:4px 6px;margin-bottom:2px;color:var(--text-muted);font-size:0.92em;border-radius:var(--radius-sm);background:var(--accent-soft);}.today.svelte-uoex8y b:where(.svelte-uoex8y) {font-weight:600;color:var(--text);font-variant-numeric:tabular-nums;}.today.svelte-uoex8y .faint:where(.svelte-uoex8y) {color:var(--text-faint);}.zero.svelte-uoex8y {padding:6px 0;}\n  @container (max-width: 360px) {.snip.svelte-uoex8y {display:none;}.acct.svelte-uoex8y span:where(.svelte-uoex8y) {display:none;} }"
};
function ke(c, l) {
	P(l, !0), s(c, Oe);
	let m = (i, s = ne) => {
		var c = me(), p = I(c);
		let m;
		var h = j(p), S = j(h);
		let C;
		var w = D(S, !0), te = b(S, 2), T = j(te), O = j(T), A = j(O, !0), M = b(A), N = (t) => {
			var n = le(), r = D(n, !0);
			e(() => o(r, s().count)), g(t, n);
		};
		n(M, (e) => {
			s().count > 1 && e(N);
		}), E(O);
		var P = b(O), F = (e) => {
			r(e, {
				name: "star",
				size: 12,
				filled: !0
			});
		};
		n(P, (e) => {
			s().flagged && e(F);
		});
		var L = b(P), z = D(L, !0);
		E(T);
		var oe = b(T, 2), ce = j(oe), he = D(ce, !0), ge = b(ce), _e = (t) => {
			var n = ue(), r = D(n);
			e(() => o(r, ` — ${s().snippet ?? ""}`)), g(t, n);
		};
		n(ge, (e) => {
			s().snippet && e(_e);
		}), E(oe), E(te), E(h);
		var ve = b(h, 2), B = j(ve), ye = j(B);
		r(ye, {
			name: "archive",
			size: 15
		}), E(B);
		var V = b(B, 2), be = j(V);
		r(be, {
			name: "star",
			size: 15,
			get filled() {
				return s().flagged;
			}
		}), E(V);
		var H = b(V, 2), xe = j(H);
		r(xe, {
			name: "clock",
			size: 15
		}), E(H);
		var Se = b(H, 2), Ce = j(Se);
		r(Ce, {
			name: "reply",
			size: 15
		}), E(Se), E(ve), E(p);
		var we = b(p, 2), Te = (t) => {
			var n = fe();
			f(n, 21, x, (e) => e.label, (t, n) => {
				var r = de(), i = D(r, !0);
				e(() => o(i, v(n).label)), _("click", r, () => Pe(s(), v(n).at, v(n).label.split(" · ")[0])), g(t, r);
			}), E(n), g(t, n);
		};
		n(we, (e) => {
			v(q) === s().id && e(Te);
		});
		var Ee = b(we, 2), De = (n) => {
			var i = pe(), a = j(i);
			ee(a), ae(a, !0);
			var o = b(a, 2), c = j(o), d = b(c, 4), f = b(d, 2), p = j(f);
			r(p, {
				name: "send",
				size: 13
			}), k(), E(f), E(o), E(i), e((e, n) => {
				t(a, "placeholder", e), a.disabled = !v(J).draft, f.disabled = n;
			}, [() => v(J).draft ? `Reply to ${(v(J).draft.to ?? "").replace(/<.*?>/g, "").trim()}…  (Ctrl+Enter sends)` : "…", () => !v(J).draft || !v(J).text.trim()]), u(a, () => v(J).text, (e) => v(J).text = e), _("click", c, () => {
				l.onopen({ reply: {
					id: s().id,
					mode: "reply"
				} }), R(J, null);
			}), _("click", d, () => R(J, null)), _("click", f, Le), g(n, i);
		};
		n(Ee, (e) => {
			v(J)?.id === s().id && e(De);
		}), e((e, n, r, i) => {
			m = a(p, 1, "row svelte-uoex8y", null, m, {
				unread: s().unread > 0,
				cursor: v(W) === s().id
			}), t(p, "aria-selected", v(W) === s().id), t(h, "title", s().subject), C = d(S, "", C, { "--h": e }), o(w, n), o(A, r), o(z, i), o(he, s().subject || "(no subject)"), t(V, "title", s().flagged ? "Unstar (s)" : "Star (s)");
		}, [
			() => ie(s().from.at(-1)?.addr ?? ""),
			() => re(s().from.at(-1)),
			() => y(s().from, v(ke)),
			() => se(s().date)
		]), _("click", h, () => {
			R(W, s().id, !0), l.onopen({ id: s().id });
		}), _("click", B, () => Ne(s())), _("click", V, () => Fe(s(), "starred", !s().flagged)), _("click", H, () => R(q, v(q) === s().id ? null : s().id, !0)), _("click", Se, () => Ie(s())), g(i, c);
	}, h = p(l, "options", 19, () => ({})), S = O(() => Number(h().limit ?? 8) || 8), A = O(() => String(h().account ?? "")), M = C(N([])), F = C(N([])), L = C(N({})), z = C(N([])), ke = C(N([])), U = C(""), Ae = C(!1), W = C(null), G = C(N([])), K = C(null), q = C(null), J = C(null), je = C(void 0), Y = O(() => [...v(M), ...v(F)]), X = /* @__PURE__ */ new Set();
	async function Z() {
		try {
			let e = {
				view: "inbox",
				account: v(A)
			}, [t, n, r, i, a] = await Promise.all([
				w(l.atlas, "accounts", {}, 30),
				w(l.atlas, "list", {
					...e,
					quick: "starred",
					limit: 6
				}, 30),
				w(l.atlas, "list", {
					...e,
					kind: "person",
					quick: "unread",
					limit: v(S)
				}, 30),
				w(l.atlas, "list", {
					...e,
					kind: "person",
					limit: v(S)
				}, 30),
				w(l.atlas, "count", { account: v(A) }, 30)
			]);
			R(z, v(A) ? t.accounts.filter((e) => e.name === v(A)) : t.accounts, !0), R(ke, t.own, !0), R(M, n.rows.filter((e) => !X.has(e.id)), !0);
			let o = new Set(v(M).map((e) => e.thread)), s = (e) => e.filter((e) => !o.has(e.thread) && !X.has(e.id) && (o.add(e.thread), !0));
			R(F, [...s(r.rows), ...s(i.rows)].slice(0, v(S)), !0), R(L, a, !0), R(U, ""), w(l.atlas, "agenda", { days: 1 }, 20).then((e) => {
				R(G, e?.events ?? [], !0);
			}).catch(() => {}), v(W) !== null && !v(Y).some((e) => e.id === v(W)) && R(W, null);
		} catch (e) {
			R(U, e.message, !0);
		}
		R(Ae, !0);
	}
	te(() => {
		Z();
		let e, t = () => {
			clearTimeout(e), e = setTimeout(() => void Z(), 250);
		}, n = [l.atlas.helper.on("changed", t), l.atlas.helper.on("new", t)];
		return () => {
			clearTimeout(e), n.forEach((e) => e());
		};
	});
	function Q(e, t) {
		R(K, {
			text: e,
			undo: t
		}, !0);
		let n = v(K);
		setTimeout(() => {
			v(K) === n && R(K, null);
		}, 6e3);
	}
	async function Me(e, t, n) {
		X.add(e.id);
		let r = {
			important: v(M).slice(),
			people: v(F).slice()
		};
		R(M, v(M).filter((t) => t.id !== e.id), !0), R(F, v(F).filter((t) => t.id !== e.id), !0);
		try {
			let { moved: e } = await n();
			Q(t, e?.length ? async () => {
				await w(l.atlas, "undo", { moved: e }), Z();
			} : void 0);
		} catch (e) {
			R(M, r.important, !0), R(F, r.people, !0), Q(`${t} failed: ${e.message}`);
		} finally {
			X.delete(e.id);
		}
	}
	let Ne = (e) => Me(e, "Archived", () => w(l.atlas, "archive", { ids: [e.id] })), Pe = (e, t, n) => (R(q, null), Me(e, `Snoozed until ${n}`, () => w(l.atlas, "snooze", {
		ids: [e.id],
		until: t
	})));
	async function Fe(e, t, n) {
		let r = {
			unread: e.unread,
			flagged: e.flagged
		};
		t === "read" ? e.unread = +!n : e.flagged = n;
		try {
			await w(l.atlas, "mark", {
				ids: [e.id],
				[t]: n
			}), Q(t === "read" ? n ? "Marked read" : "Marked unread" : n ? "Starred" : "Unstarred", async () => {
				await w(l.atlas, "mark", {
					ids: [e.id],
					[t]: !n
				}), Z();
			}), t === "starred" && Z();
		} catch (t) {
			e.unread = r.unread, e.flagged = r.flagged, Q(`Failed: ${t.message}`);
		}
	}
	async function Ie(e) {
		R(J, {
			id: e.id,
			text: "",
			draft: null,
			sending: !1
		}, !0);
		try {
			let t = await w(l.atlas, "compose_for", {
				id: e.id,
				mode: "reply"
			});
			v(J)?.id === e.id && (v(J).draft = t);
		} catch (e) {
			Q(`Cannot answer: ${e.message}`), R(J, null);
		}
	}
	async function Le() {
		if (!v(J)?.draft || !v(J).text.trim()) return;
		let e = {
			...v(J).draft,
			body: v(J).text
		}, t = v(J).draft.to ?? "";
		v(J).sending = !0;
		let n = Number(oe(l.atlas, "undo_send", 10)) * 1e3, r = !1, i = v(J);
		R(J, null), Q(`Sending to ${t.replace(/<.*?>/g, "").trim() || t}…`, async () => {
			r = !0, R(J, {
				...i,
				sending: !1
			}, !0);
		}), setTimeout(async () => {
			if (!r) try {
				await w(l.atlas, "send", e, 300), Q("Sent"), Z();
			} catch (e) {
				R(J, {
					...i,
					sending: !1
				}, !0), Q(`Not sent: ${e.message}`);
			}
		}, n);
	}
	function Re(e) {
		if (e.target.closest("textarea, input")) {
			e.key === "Enter" && (e.ctrlKey || e.metaKey) ? (e.preventDefault(), Le()) : e.key === "Escape" && (R(J, null), v(je)?.focus()), e.stopPropagation();
			return;
		}
		if (e.ctrlKey || e.metaKey || e.altKey || (e.key === "Enter" || e.key === " ") && e.target.closest("button, a, select, [role=menuitem]")) return;
		let t = v(Y).findIndex((e) => e.id === v(W)), n = v(Y)[t], r = (e) => {
			let n = v(Y)[Math.max(0, Math.min(v(Y).length - 1, (t < 0 ? -1 : t) + e))];
			n && R(W, n.id, !0);
		}, i = {
			j: () => r(1),
			ArrowDown: () => r(1),
			k: () => r(-1),
			ArrowUp: () => r(-1),
			Enter: () => n && l.onopen({ id: n.id }),
			o: () => n && l.onopen({ id: n.id }),
			e: () => n && Ne(n),
			s: () => n && Fe(n, "starred", !n.flagged),
			u: () => n && Fe(n, "read", n.unread > 0),
			h: () => n && R(q, n.id, !0),
			r: () => n && Ie(n),
			c: () => l.onopen({ compose: {} })
		}[e.key];
		i && (e.preventDefault(), e.stopPropagation(), i());
	}
	let ze = O(() => [[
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
		n: v(L)[e]?.unread ?? 0
	})).filter((e) => e.n > 0)), Be = O(() => v(L).person?.unread ?? 0);
	var $ = De(), Ve = j($), He = j(Ve);
	f(He, 17, () => v(z), (e) => e.name, (r, i) => {
		var s = _e();
		let c;
		var u = j(s);
		let f, p;
		var m = b(u), h = D(m, !0), y = b(m), x = (e) => {
			var t = he();
			g(e, t);
		}, S = (t) => {
			var n = ge(), r = D(n, !0);
			e(() => o(r, v(i).unread)), g(t, n);
		};
		n(y, (e) => {
			v(i).error ? e(x) : v(i).unread && e(S, 1);
		}), E(s), e((e) => {
			c = a(s, 1, "acct svelte-uoex8y", null, c, {
				bad: !!v(i).error || v(i).status?.state === "error",
				off: v(i).status?.state === "offline"
			}), t(s, "title", v(i).error ?? v(i).status?.error ?? v(i).user), f = a(u, 1, "svelte-uoex8y", null, f, { spin: v(i).status?.state === "syncing" }), p = d(u, "", p, { "--h": e }), o(h, v(i).name);
		}, [() => ie(v(i).user ?? v(i).name)]), _("click", s, () => l.onopen({
			view: "inbox",
			account: v(i).name
		})), g(r, s);
	});
	var Ue = b(He, 4), We = j(Ue);
	r(We, {
		name: "pen",
		size: 15
	}), E(Ue);
	var Ge = b(Ue, 2), Ke = j(Ge);
	r(Ke, {
		name: "open",
		size: 15
	}), E(Ge), E(Ve);
	var qe = b(Ve, 2), Je = (t) => {
		var i = ye(), a = j(i);
		r(a, {
			name: "calendar",
			size: 13
		});
		var s = b(a, 2);
		f(s, 17, () => v(G).slice(0, 4), ce, (t, n) => {
			var r = ve(), i = j(r), a = D(i, !0), s = b(i);
			E(r), e(() => {
				o(a, v(n).time), o(s, ` ${v(n).summary ?? v(n).line ?? ""}`);
			}), g(t, r);
		});
		var c = b(s, 2), l = (t) => {
			var n = B(), r = D(n);
			e(() => o(r, `+${v(G).length - 4}`)), g(t, n);
		};
		n(c, (e) => {
			v(G).length > 4 && e(l);
		}), E(i), g(t, i);
	};
	n(qe, (e) => {
		v(G).length && e(Je);
	});
	var Ye = b(qe, 2), Xe = (t) => {
		var n = V(), r = D(n, !0);
		e(() => o(r, v(U))), g(t, n);
	}, Ze = (e) => {
		var t = be();
		g(e, t);
	};
	n(Ye, (e) => {
		v(U) ? e(Xe) : v(Ae) && !v(Y).length && !v(ze).length && e(Ze, 1);
	});
	var Qe = b(Ye, 2), $e = (e) => {
		var t = H(), n = I(t), i = j(n);
		r(i, {
			name: "star",
			size: 11,
			filled: !0
		}), k(), E(n);
		var a = b(n, 2);
		f(a, 17, () => v(M), (e) => e.thread, (e, t) => {
			m(e, () => v(t));
		}), g(e, t);
	};
	n(Qe, (e) => {
		v(M).length && e($e);
	});
	var et = b(Qe, 2), tt = (t) => {
		var r = Se(), i = I(r), a = b(j(i)), s = (t) => {
			var n = xe(), r = D(n);
			e(() => o(r, `${v(Be) ?? ""} unread`)), g(t, n);
		};
		n(a, (e) => {
			v(Be) && e(s);
		}), E(i);
		var c = b(i, 2);
		f(c, 17, () => v(F), (e) => e.thread, (e, t) => {
			m(e, () => v(t));
		}), g(t, r);
	};
	n(et, (e) => {
		v(F).length && e(tt);
	});
	var nt = b(et, 2), rt = (t) => {
		var n = we();
		f(n, 21, () => v(ze), (e) => e.k, (t, n) => {
			var i = Ce(), a = j(i);
			r(a, {
				get name() {
					return v(n).icon;
				},
				size: 14
			});
			var s = b(a, 1, !0), c = b(s), u = D(c, !0);
			E(i), e(() => {
				o(s, v(n).label), o(u, v(n).n);
			}), _("click", i, () => l.onopen({
				view: "inbox",
				kind: v(n).k
			})), g(t, i);
		}), E(n), g(t, n);
	};
	n(nt, (e) => {
		v(ze).length && e(rt);
	});
	var it = b(nt, 2), at = (t) => {
		var r = Ee(), i = j(r, !0), a = b(i), s = (e) => {
			var t = Te();
			_("click", t, () => {
				let e = v(K)?.undo;
				R(K, null), e?.();
			}), g(e, t);
		};
		n(a, (e) => {
			v(K).undo && e(s);
		}), E(r), e(() => o(i, v(K).text)), g(t, r);
	};
	n(it, (e) => {
		v(K) && e(at);
	}), E($), i($, (e) => R(je, e), () => v(je)), _("keydown", $, Re), _("click", Ue, () => l.onopen({ compose: {} })), _("click", Ge, () => l.onopen({})), g(c, $), T();
}
c(["click", "keydown"]);
// plugins/stable/email/ui/src/NoteView.svelte
var U = l("<div class=\"meta svelte-cekzj3\"> </div>"), Ae = l("<div class=\"text svelte-cekzj3\"> </div>"), W = l("<button class=\"file svelte-cekzj3\"><!> </button>"), G = l("<div class=\"files svelte-cekzj3\"></div>"), K = l("<div class=\"acts svelte-cekzj3\"><button class=\"atlas-btn svelte-cekzj3\"><!> Reply</button> <button class=\"atlas-btn svelte-cekzj3\"><!> Reply all</button> <button class=\"atlas-btn svelte-cekzj3\"><!> Forward</button></div>"), q = l("<div class=\"body svelte-cekzj3\"><!> <!> <!> <!></div>"), J = l("<article><button class=\"head svelte-cekzj3\"><span class=\"av svelte-cekzj3\"> </span> <b class=\"svelte-cekzj3\"> </b> <span class=\"date svelte-cekzj3\"> </span></button> <!></article>"), je = l("<div class=\"nv svelte-cekzj3\"><h1 class=\"svelte-cekzj3\"> </h1> <div class=\"where svelte-cekzj3\"> <button class=\"link svelte-cekzj3\">Show as a note</button></div> <!></div>"), Y = {
	hash: "svelte-cekzj3",
	code: ".nv.svelte-cekzj3 {max-width:980px;margin:0 auto;padding:18px 22px 48px;font-size:calc(14px * var(--ui-scale, 1));color:var(--text);}h1.svelte-cekzj3 {font-size:1.35em;margin:0 0 4px;color:var(--heading);font-weight:650;}.where.svelte-cekzj3 {color:var(--text-faint);font-size:0.88em;margin-bottom:12px;display:flex;gap:12px;flex-wrap:wrap;}.link.svelte-cekzj3 {all:unset;cursor:pointer;color:var(--accent);}.msg.svelte-cekzj3 {border:1px solid var(--border);border-radius:var(--radius);margin:0 0 10px;background:var(--bg);}.head.svelte-cekzj3 {all:unset;box-sizing:border-box;width:100%;display:flex;gap:10px;align-items:center;padding:10px 14px;cursor:pointer;}.head.svelte-cekzj3:hover {background:var(--bg-hover);}.unread.svelte-cekzj3 b:where(.svelte-cekzj3)::after {content:\" ●\";color:var(--accent);}.av.svelte-cekzj3 {flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:600;color:#fff;background:hsl(var(--h) 45% 46%);}.date.svelte-cekzj3 {margin-left:auto;color:var(--text-faint);font-size:0.86em;}.body.svelte-cekzj3 {padding:0 14px 14px 52px;display:grid;gap:10px;}.meta.svelte-cekzj3 {color:var(--text-muted);font-size:0.88em;}.text.svelte-cekzj3 {white-space:pre-wrap;line-height:1.55;}.files.svelte-cekzj3, .acts.svelte-cekzj3 {display:flex;flex-wrap:wrap;gap:8px;}.file.svelte-cekzj3 {all:unset;cursor:pointer;display:inline-flex;gap:6px;align-items:center;padding:5px 10px;border:1px solid var(--border-strong);border-radius:var(--radius);}.file.svelte-cekzj3:hover {color:var(--accent);}.acts.svelte-cekzj3 .atlas-btn:where(.svelte-cekzj3) {display:inline-flex;gap:6px;align-items:center;}"
};
function X(i, c) {
	P(c, !0), s(i, Y);
	let l = /^<!-- mail (\{.*\}) -->$/gm, u = /^- !\[\[([^\]]+)\]\]$/gm, p = O(() => c.note.path.replace(/[^/]*$/, ""));
	function m(e, t) {
		let n = [...t.matchAll(u)].map((e) => e[1].includes("/") ? e[1] : v(p) + e[1]), r = t.replace(u, "").replace(/^## Attachments\s*$/m, "").trim(), i = r.startsWith("<div class=\"email-html\">") ? r.replace(/\sdata-remote-src=/gi, " data-src=") : "";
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
	let h = O(() => {
		if (c.note.props.type === "email-thread") {
			let e = [...c.note.text.matchAll(l)];
			return e.flatMap((t, n) => {
				try {
					let r = JSON.parse(t[1]), i = c.note.text.slice(t.index + t[0].length, n + 1 < e.length ? e[n + 1].index : c.note.text.length), a = /^## /m.exec(i);
					return a && (i = i.slice(0, a.index)), [m(r, i)];
				} catch {
					return [];
				}
			});
		}
		let e = c.note.text.replace(/^---\n[\s\S]*?\n---\n/, "").replace(/^# .*\n+/, "");
		return [m({
			...c.note.props,
			seen: !0
		}, e)];
	}), y = C(null), x = O(() => v(y) ?? v(h).map((e, t) => t === v(h).length - 1 || !e.seen ? t : -1).filter((e) => e >= 0)), S = O(() => String(c.note.props.subject ?? c.note.text.match(/^# (.+)$/m)?.[1] ?? "")), ee = (e) => e.replace(/<[^>]+>/, "").replace(/"/g, "").trim() || e, te = (e) => e ? new Date(e).toLocaleString(void 0, {
		day: "numeric",
		month: "short",
		year: "numeric",
		hour: "2-digit",
		hourCycle: "h23",
		minute: "2-digit"
	}) : "";
	async function ne(e, t) {
		try {
			let n = await w(c.atlas, "find", {
				message_id: t.message_id,
				account: c.note.props.account
			});
			n.id ? c.onmail({ reply: {
				id: n.id,
				mode: e
			} }) : c.atlas.toast("Email", "That message is not in the mail index (it may be gone from the server).", "error");
		} catch (e) {
			c.atlas.toast("Email", e.message, "error");
		}
	}
	var A = je(), M = j(A), N = D(M, !0), I = b(M, 2), L = j(I), z = b(L);
	E(I);
	var ae = b(I, 2);
	f(ae, 17, () => v(h), ce, (i, s, l) => {
		var u = J();
		let p;
		var m = j(u), h = j(m);
		let S;
		var C = D(h, !0), w = b(h, 2), T = D(w, !0), A = b(w, 2), M = D(A, !0);
		E(m);
		var N = b(m, 2), P = (t) => {
			var i = q(), a = j(i), l = (t) => {
				var n = U(), r = D(n);
				e(() => o(r, `to ${v(s).to ?? ""}${v(s).cc ? ` · cc ${v(s).cc}` : ""}`)), g(t, n);
			};
			n(a, (e) => {
				v(s).to && e(l);
			});
			var u = b(a, 2), d = (e) => {
				F(e, {
					get html() {
						return v(s).html;
					},
					get atlas() {
						return c.atlas;
					}
				});
			}, p = (t) => {
				var n = Ae(), r = D(n, !0);
				e(() => o(r, v(s).text)), g(t, n);
			};
			n(u, (e) => {
				v(s).html ? e(d) : e(p, -1);
			});
			var m = b(u, 2), h = (t) => {
				var n = G();
				f(n, 20, () => v(s).files, (e) => e, (t, n) => {
					var i = W(), a = j(i);
					r(a, {
						name: "attach",
						size: 13
					});
					var s = b(a, 1, !0);
					E(i), e((e) => o(s, e), [() => n.split("/").at(-1)]), _("click", i, () => c.atlas.open(n, void 0, { beside: !0 })), g(t, i);
				}), E(n), g(t, n);
			};
			n(m, (e) => {
				v(s).files.length && e(h);
			});
			var y = b(m, 2), x = (e) => {
				var t = K(), n = j(t), i = j(n);
				r(i, {
					name: "reply",
					size: 14
				}), k(), E(n);
				var a = b(n, 2), o = j(a);
				r(o, {
					name: "replyall",
					size: 14
				}), k(), E(a);
				var c = b(a, 2), l = j(c);
				r(l, {
					name: "forward",
					size: 14
				}), k(), E(c), E(t), _("click", n, () => ne("reply", v(s))), _("click", a, () => ne("all", v(s))), _("click", c, () => ne("forward", v(s))), g(e, t);
			};
			n(y, (e) => {
				v(s).message_id && e(x);
			}), E(i), g(t, i);
		}, I = O(() => v(x).includes(l));
		n(N, (e) => {
			v(I) && e(P);
		}), E(u), e((e, n, r, i, c) => {
			p = a(u, 1, "msg svelte-cekzj3", null, p, { unread: !v(s).seen }), t(m, "aria-expanded", e), S = d(h, "", S, { "--h": n }), o(C, r), o(T, i), o(M, c);
		}, [
			() => v(x).includes(l),
			() => ie(v(s).from),
			() => re({
				name: ee(v(s).from),
				addr: v(s).from
			}),
			() => ee(v(s).from),
			() => te(v(s).date)
		]), _("click", m, () => R(y, v(x).includes(l) ? v(x).filter((e) => e !== l) : [...v(x), l], !0)), g(i, u);
	}), E(A), e(() => {
		o(N, v(S) || "(no subject)"), o(L, `${c.note.props.account ?? "" ?? ""}${c.note.props.folder ? ` · ${c.note.props.folder}` : ""} · ${v(h).length ?? ""} message${v(h).length === 1 ? "" : "s"} `);
	}), _("click", z, () => c.note.showNote()), g(i, A), T();
}
c(["click"]);
// plugins/stable/email/ui/src/main.ts
function Z(e) {
	let t = () => (e.plugin.settings.accounts ?? []).filter((e) => e?.name), n = (t = {}) => S(e, t);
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
				await w(e, "sync", {}, 600);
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
			let t = await e.noteProps(r).catch(() => ({})), i = await w(e, "find", {
				message_id: t.message_id,
				account: t.account
			}).catch(() => ({ id: null }));
			i.id ? n({ id: i.id }) : e.open(r);
		})());
	}), window.addEventListener("atlas-email:pick", (t) => {
		let { seed: n, reply: r } = t.detail ?? {};
		if (window.dispatchEvent(new CustomEvent("atlas-email:heard")), !r) return;
		let i = async (t) => t.trim() ? (await w(e, "vault_search", {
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
					let n = await w(e, "agent_save_note", JSON.parse(t));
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
		run: (t) => void A(e, t?.record)
	});
	let r = () => M(e);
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
	i.__atlasEmailSignin && window.removeEventListener("atlas-email:signin", i.__atlasEmailSignin), i.__atlasEmailSignin = (t) => void A(e, t.detail), window.addEventListener("atlas-email:signin", i.__atlasEmailSignin), e.plugin.registerSettingsSection?.({
		id: "rules",
		title: "Rules",
		hint: "What happens to new mail by itself: important, archive, a label, kept as a note.",
		mount: (t) => {
			let n = h(z, {
				target: t,
				props: {
					frame: "page",
					mail: L(e)
				}
			});
			return () => m(n);
		}
	}), e.registerNoteView?.("mail", {
		title: "Mail",
		types: ["email-thread", "email"],
		render: (t, r) => {
			let i = h(X, {
				target: t,
				props: {
					atlas: e,
					note: r,
					onmail: n
				}
			});
			return () => m(i);
		}
	}), e.registerBlock("email.inbox", (t, r) => {
		let i = h(ke, {
			target: t,
			props: {
				atlas: e,
				options: r.options ?? {},
				onopen: n
			}
		});
		return () => m(i);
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
			let r = h(ke, {
				target: t,
				props: {
					atlas: e,
					options: { limit: 12 },
					onopen: n
				}
			});
			return () => m(r);
		}
	});
	let a = e.shell.statusItem({
		id: "unread",
		text: "",
		title: "Unread mail — open Email",
		run: () => n()
	}), o, s = () => {
		clearTimeout(o), o = setTimeout(async () => {
			try {
				let { unread: t } = await w(e, "unread_count", {}, 20);
				a.set(t ? `✉ ${t}` : "", `${t} unread — open Email`);
			} catch {
				a.set("", "Email");
			}
		}, 400);
	};
	e.helper.on("changed", s), e.helper.on("new", (t) => {
		if (s(), e.plugin.settings.notify === !1) return;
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
		n?.key === "accounts" && w(e, "rename_account", {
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
	let c = setTimeout(() => {
		w(e, "watch", {}, 60).then(s, () => {});
	}, 4e3);
	return () => clearTimeout(c);
}
export { Z as register };
