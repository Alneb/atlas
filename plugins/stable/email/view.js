import { $ as e, A as t, B as n, C as r, D as i, E as a, F as o, G as s, H as c, I as l, J as u, K as d, L as f, M as p, N as m, O as h, P as g, Q as _, R as v, S as y, T as b, U as x, V as S, W as C, X as w, Y as T, Z as E, _ as D, _t as O, a as k, at as A, b as j, ct as M, d as N, dt as P, et as F, f as I, ft as L, g as R, h as z, ht as B, i as V, it as H, j as U, k as W, l as ee, lt as G, m as te, mt as K, n as q, nt as J, o as Y, ot as X, p as ne, pt as re, q as ie, r as ae, rt as Z, s as oe, st as Q, t as se, tt as ce, u as le, v as ue, w as de, x as fe, y as pe, z as me } from "./ui-lib/Rules.js";
// plugins/stable/email/ui/src/Sidebar.svelte
var $ = d("<span>New message</span>"), he = d("<span class=\"name svelte-t2e5ba\"> </span>"), ge = d("<span> </span>"), _e = d("<button><!> <!> <!></button>"), ve = d("<span class=\"ini acct-ini svelte-t2e5ba\"> </span><span></span>", 1), ye = d("<span class=\"spin svelte-t2e5ba\" title=\"Checking for mail…\"></span>"), be = d("<span class=\"faint svelte-t2e5ba\">offline</span>"), xe = d("<!> <span class=\"acct svelte-t2e5ba\"> </span> <!> <!>", 1), Se = d("<b>Sign-in needed.</b>"), Ce = d("<button class=\"link svelte-t2e5ba\">Sign in…</button>"), we = d("<div class=\"err svelte-t2e5ba\" role=\"alert\"><span class=\"svelte-t2e5ba\"><!> </span> <!> <button class=\"link svelte-t2e5ba\">Settings…</button></div>"), Te = d("<span class=\"ini svelte-t2e5ba\" aria-hidden=\"true\"> </span>"), Ee = d("<button class=\"twist svelte-t2e5ba\"><!></button>"), De = d("<div class=\"frow svelte-t2e5ba\"><button><!> <!> <!></button> <!></div>"), Oe = d("<button><!><span class=\"name svelte-t2e5ba\"> </span></button>"), ke = d("<button class=\"row faint svelte-t2e5ba\"><!><span class=\"name svelte-t2e5ba\"> </span></button> <!>", 1), Ae = d("<button class=\"row faint add svelte-t2e5ba\"><!><span class=\"name svelte-t2e5ba\">New folder…</span></button>"), je = d("<!> <!> <!>", 1), Me = d("<div class=\"group svelte-t2e5ba\"><button class=\"head svelte-t2e5ba\"><!></button> <!> <!></div>"), Ne = d("<div class=\"empty svelte-t2e5ba\"><p class=\"svelte-t2e5ba\">No mail account yet.</p> <button class=\"atlas-btn\">Add an account…</button> <button class=\"link svelte-t2e5ba\">From Thunderbird…</button></div>"), Pe = d("<nav aria-label=\"Mail folders\"><button class=\"compose svelte-t2e5ba\" title=\"New message (c)\"><!><!></button> <div class=\"group svelte-t2e5ba\"></div> <!></nav>"), Fe = {
	hash: "svelte-t2e5ba",
	code: ".side.svelte-t2e5ba {display:flex;flex-direction:column;gap:10px;padding:10px 8px 16px;overflow-y:auto;height:100%;box-sizing:border-box;font-size:0.95em;}.compose.svelte-t2e5ba {all:unset;box-sizing:border-box;display:flex;align-items:center;gap:10px;cursor:pointer;padding:9px 14px;border-radius:var(--radius);background:var(--accent);color:var(--accent-fg);font-weight:600;box-shadow:var(--shadow-sm);}.compose.svelte-t2e5ba:hover {filter:brightness(1.06);}.compose.svelte-t2e5ba:focus-visible {outline:2px solid var(--accent-strong);outline-offset:2px;}.rail.svelte-t2e5ba .compose:where(.svelte-t2e5ba) {justify-content:center;padding:9px;}.group.svelte-t2e5ba {display:flex;flex-direction:column;gap:1px;}.row.svelte-t2e5ba {all:unset;box-sizing:border-box;display:flex;align-items:center;gap:9px;cursor:pointer;padding:5px 8px 5px calc(8px + var(--depth, 0) * 14px);border-radius:var(--radius-sm);color:var(--text-muted);min-height:28px;flex:1;min-width:0;}.row.svelte-t2e5ba:hover {background:var(--bg-hover);color:var(--text);}.row.on.svelte-t2e5ba {background:var(--accent-soft);color:var(--accent-strong);font-weight:600;}.row.over.svelte-t2e5ba {outline:2px dashed var(--accent);background:var(--accent-soft);}.row.svelte-t2e5ba:focus-visible, .head.svelte-t2e5ba:focus-visible, .twist.svelte-t2e5ba:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}.rail.svelte-t2e5ba .row:where(.svelte-t2e5ba) {justify-content:center;padding:6px;}.frow.svelte-t2e5ba {display:flex;align-items:center;}.twist.svelte-t2e5ba {all:unset;cursor:pointer;padding:6px;border-radius:var(--radius-sm);color:var(--text-faint);}.twist.svelte-t2e5ba:hover {background:var(--bg-hover);color:var(--text);}.name.svelte-t2e5ba {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.n.svelte-t2e5ba {font-size:0.85em;color:var(--text-faint);font-variant-numeric:tabular-nums;}.n.strong.svelte-t2e5ba {color:var(--text);font-weight:600;}.rail.svelte-t2e5ba .n:where(.svelte-t2e5ba) {display:none;}.head.svelte-t2e5ba {all:unset;display:flex;align-items:center;gap:6px;cursor:pointer;padding:8px 8px 4px;color:var(--text-faint);font-size:0.78em;text-transform:uppercase;letter-spacing:0.06em;font-weight:600;min-width:0;}.head.svelte-t2e5ba:hover {color:var(--text-muted);}.rail.svelte-t2e5ba .head:where(.svelte-t2e5ba) {justify-content:center;padding:8px 0 4px;}.acct.svelte-t2e5ba {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-transform:none;letter-spacing:0;font-size:1.15em;}.faint.svelte-t2e5ba {color:var(--text-faint);font-weight:400;}.add.svelte-t2e5ba {font-size:0.9em;}\n  /* the rail's letter for a folder with no role of its own (and for an account): plain folders all drew the same\n     icon there, and two accounts' Inbox / Trash looked alike, with nothing to tell them apart but the tooltip */.ini.svelte-t2e5ba {width:18px;height:18px;display:inline-grid;place-items:center;border-radius:5px;border:1px solid var(--border);font-size:0.78em;font-weight:600;line-height:1;color:inherit;text-transform:uppercase;}.acct-ini.svelte-t2e5ba {border:none;background:var(--bg-hover);color:var(--text-muted);letter-spacing:0;font-size:1em;}.dot.svelte-t2e5ba {width:8px;height:8px;border-radius:50%;background:var(--text-faint);}.dot.busy.svelte-t2e5ba {background:var(--accent);}.dot.bad.svelte-t2e5ba {background:var(--red);}.dot.off.svelte-t2e5ba {background:transparent;border:1px solid var(--text-faint);}.spin.svelte-t2e5ba {width:9px;height:9px;border-radius:50%;border:2px solid var(--accent);border-right-color:transparent; animation: svelte-t2e5ba-spin 0.8s linear infinite;}\n  @keyframes svelte-t2e5ba-spin { to { transform: rotate(360deg); } }\n  @media (prefers-reduced-motion: reduce) {.spin.svelte-t2e5ba { animation: none;} }.err.svelte-t2e5ba {margin:2px 6px 6px;padding:8px 10px;border-radius:var(--radius-sm);background:color-mix(in srgb, var(--red) 12%, transparent);color:var(--text);font-size:0.88em;display:flex;flex-wrap:wrap;gap:6px 10px;}.err.svelte-t2e5ba span:where(.svelte-t2e5ba) {flex-basis:100%;overflow-wrap:anywhere;}.link.svelte-t2e5ba {all:unset;cursor:pointer;color:var(--accent);}.empty.svelte-t2e5ba {padding:14px 8px;color:var(--text-muted);display:grid;gap:8px;justify-items:start;}.empty.svelte-t2e5ba p:where(.svelte-t2e5ba) {margin:0;}"
};
function Ie(i, a) {
	re(a, !0), l(i, Fe);
	let u = b(a, "rail", 3, !1), d = [
		[
			"inbox",
			"Inbox",
			"inbox"
		],
		[
			"unimportant",
			"Not important",
			"down"
		],
		[
			"starred",
			"Starred",
			"star"
		],
		[
			"snoozed",
			"Snoozed",
			"clock"
		],
		[
			"drafts",
			"Drafts",
			"draft"
		],
		[
			"sent",
			"Sent",
			"send"
		],
		[
			"scheduled",
			"Scheduled",
			"clock"
		],
		[
			"all",
			"All mail",
			"all"
		]
	], f = {
		inbox: "inbox",
		sent: "send",
		drafts: "draft",
		archive: "archive",
		junk: "spam",
		trash: "trash",
		snoozed: "clock",
		unimportant: "down",
		all: "all"
	}, p = {
		inbox: 0,
		unimportant: 1,
		snoozed: 2,
		drafts: 3,
		sent: 4,
		archive: 5,
		junk: 6,
		trash: 7,
		all: 8
	}, m = G(() => a.mail.accounts.filter((e) => !e.error).length > 1), h = M(X(y())), _ = M(null);
	function y() {
		try {
			return JSON.parse(localStorage.getItem("atlas-email-folded") ?? "{}");
		} catch {
			return {};
		}
	}
	function x(e) {
		Q(h, {
			...E(h),
			[e]: !E(h)[e]
		}, !0);
		try {
			localStorage.setItem("atlas-email-folded", JSON.stringify(E(h)));
		} catch {}
	}
	function S(e) {
		let t = a.mail.folders.filter((t) => t.account === e), n = t.filter((e) => e.role === "other" || e.role === "view"), r = t.filter((e) => e.role !== "other" && e.role !== "view"), i = r.filter((e) => e.role && p[e.role] !== void 0).sort((e, t) => p[e.role] - p[t.role]), o = r.filter((e) => !i.includes(e)).sort((e, t) => e.label.localeCompare(t.label)), s = i.map((e) => ({
			f: e,
			depth: 0,
			children: 0
		})), c = (e) => e.label.split(e.delimiter ?? "/");
		for (let t of o) {
			let n = c(t).length - 1, r = o.filter((e) => e !== t && e.label.startsWith(t.label + (t.delimiter ?? "/"))).length;
			o.some((n) => n !== t && t.label.startsWith(n.label + (n.delimiter ?? "/")) && E(h)[`${e}:${n.path}`]) || s.push({
				f: t,
				depth: n,
				children: r
			});
		}
		return {
			main: s,
			other: n
		};
	}
	let D = (e) => e.label.split(e.delimiter ?? "/").at(-1) ?? e.label, k = (e) => /[\p{L}\p{N}]/u.exec(e)?.[0] ?? "·";
	function j(e) {
		a.mail.go(e), a.onpicked?.();
	}
	let N = (e, t = null) => a.mail.view.name === e && a.mail.view.account === t, P = (e) => a.mail.view.name === "folder" && a.mail.view.account === e.account && a.mail.view.folder === e.path, F = (e) => [
		"inbox",
		"snoozed",
		"drafts",
		"scheduled",
		"unimportant"
	].includes(e) ? a.mail.counts[e] : void 0;
	function I(e, t) {
		e.preventDefault(), Q(_, null);
		let n = JSON.parse(e.dataTransfer?.getData("application/x-atlas-mail") || "[]"), r = a.mail.rows.filter((e) => n.includes(e.id) && e.account === t.account), i = r.filter((e) => e.folder !== t.path);
		(!r.length || i.length) && (i.length ? a.mail.moveTo(t.path, t.label, i) : n.length && a.mail.toast("Mail moves within its own account", "error"));
	}
	var R = Pe();
	let z;
	var V = J(R), U = J(V);
	r(U, {
		name: "pen",
		size: 17
	});
	var W = A(U), ee = (e) => {
		var t = $();
		C(e, t);
	};
	n(W, (e) => {
		u() || e(ee);
	}), B(V);
	var te = A(V, 2);
	v(te, 21, () => d, ([e, t, n]) => e, (i, a) => {
		var l = G(() => O(E(a), 3));
		let d = () => E(l)[0], f = () => E(l)[1], p = () => E(l)[2], h = G(() => F(d()));
		var g = s(), _ = Z(g), v = (i) => {
			var a = _e();
			let s;
			var l = J(a);
			r(l, { get name() {
				return p();
			} });
			var g = A(l, 2), _ = (t) => {
				var n = he(), r = H(n, !0);
				e(() => c(r, E(m) && d() === "inbox" ? "All inboxes" : f())), C(t, n);
			};
			n(g, (e) => {
				u() || e(_);
			});
			var v = A(g, 2), y = (t) => {
				var n = ge();
				let r;
				var i = H(n, !0);
				e(() => {
					r = o(n, 1, "n svelte-t2e5ba", null, r, { strong: d() === "inbox" }), c(i, d() === "inbox" ? E(h).unread : E(h).total);
				}), C(t, n);
			};
			n(v, (e) => {
				E(h) && (d() === "inbox" ? E(h).unread : E(h).total) && e(y);
			}), B(a), e((e) => {
				s = o(a, 1, "row svelte-t2e5ba", null, s, { on: e }), t(a, "title", f());
			}, [() => N(d())]), T("click", a, () => j({
				name: d(),
				account: null,
				folder: null,
				label: E(m) && d() === "inbox" ? "All inboxes" : f()
			})), C(i, a);
		};
		n(_, (e) => {
			(d() !== "scheduled" && d() !== "unimportant" || (E(h)?.total ?? 0) > 0) && e(v);
		}), C(i, g);
	}), B(te);
	var q = A(te, 2);
	v(q, 17, () => a.mail.accounts, (e) => e.name, (i, l) => {
		let d = G(() => `acct:${E(l).name}`), p = G(() => S(E(l).name));
		var m = Me(), y = J(m), b = J(y), O = (t) => {
			var n = ve(), r = Z(n), i = H(r, !0), a = A(r);
			let s;
			e((e) => {
				c(i, e), s = o(a, 1, "dot svelte-t2e5ba", null, s, {
					busy: E(l).syncing,
					bad: E(l).error || E(l).status?.state === "error",
					off: E(l).status?.state === "offline"
				});
			}, [() => k(E(l).name)]), C(t, n);
		}, M = (i) => {
			var a = xe(), o = Z(a);
			{
				let e = G(() => E(h)[E(d)] ? "right" : "down");
				r(o, {
					get name() {
						return E(e);
					},
					size: 12
				});
			}
			var s = A(o, 2), u = H(s, !0), f = A(s, 2), p = (e) => {
				var t = ye();
				C(e, t);
			};
			n(f, (e) => {
				(E(l).syncing || E(l).status?.state === "syncing") && e(p);
			});
			var m = A(f, 2), g = (n) => {
				var r = be();
				e(() => t(r, "title", E(l).status.error)), C(n, r);
			};
			n(m, (e) => {
				E(l).status?.state === "offline" && e(g);
			}), e(() => c(u, E(l).name)), C(i, a);
		};
		n(b, (e) => {
			u() ? e(O) : e(M, -1);
		}), B(y);
		var N = A(y, 2), F = (t) => {
			var r = we(), i = J(r), o = J(i), s = (e) => {
				var t = Se();
				C(e, t);
			};
			n(o, (e) => {
				!E(l).error && E(l).status?.trouble === "sign-in" && e(s);
			});
			var u = A(o, 1, !0);
			B(i);
			var d = A(i, 2), f = (e) => {
				var t = Ce();
				T("click", t, () => window.dispatchEvent(new CustomEvent("atlas-email:signin", { detail: E(l).name }))), C(e, t);
			};
			n(d, (e) => {
				(E(l).outlook || E(l).google) && e(f);
			});
			var p = A(d, 2);
			B(r), e(() => c(u, E(l).error ?? E(l).status?.error)), T("click", p, () => a.mail.atlas.plugin.openSettings()), C(t, r);
		};
		n(N, (e) => {
			(E(l).error || E(l).status?.state === "error") && e(F);
		});
		var L = A(N, 2), R = (i) => {
			var a = je(), m = Z(a);
			v(m, 17, () => E(p).main, ({ f: e, depth: t, children: n }) => e.path, (i, a) => {
				let s = () => E(a).f, d = () => E(a).depth, p = () => E(a).children;
				var m = De();
				let v;
				var y = J(m);
				let b;
				var S = J(y), O = (t) => {
					var n = Te(), r = H(n, !0);
					e((e) => c(r, e), [() => k(D(s()))]), C(t, n);
				}, M = (e) => {
					{
						let t = G(() => f[s().role ?? ""] ?? "folder");
						r(e, { get name() {
							return E(t);
						} });
					}
				};
				n(S, (e) => {
					u() && !f[s().role ?? ""] ? e(O) : e(M, -1);
				});
				var N = A(S, 2), F = (t) => {
					var n = he(), r = H(n, !0);
					e((e) => c(r, e), [() => D(s())]), C(t, n);
				};
				n(N, (e) => {
					u() || e(F);
				});
				var L = A(N, 2), R = (t) => {
					var n = ge();
					let r;
					var i = H(n, !0);
					e(() => {
						r = o(n, 1, "n svelte-t2e5ba", null, r, { strong: s().role === "inbox" }), c(i, s().unread);
					}), C(t, n);
				};
				n(L, (e) => {
					s().unread && s().role !== "sent" && s().role !== "trash" && s().role !== "junk" && s().role !== "drafts" && e(R);
				}), B(y);
				var z = A(y, 2), V = (n) => {
					var i = Ee(), a = J(i);
					{
						let e = G(() => E(h)[`${E(l).name}:${s().path}`] ? "right" : "down");
						r(a, {
							get name() {
								return E(e);
							},
							size: 12
						});
					}
					B(i), e(() => t(i, "aria-label", E(h)[`${E(l).name}:${s().path}`] ? "Show the folders in it" : "Hide the folders in it")), T("click", i, () => x(`${E(l).name}:${s().path}`)), C(n, i);
				};
				n(z, (e) => {
					p() && !u() && e(V);
				}), B(m), e((e) => {
					v = g(m, "", v, { "--depth": u() ? 0 : d() }), b = o(y, 1, "row svelte-t2e5ba", null, b, {
						on: e,
						over: E(_) === `${E(l).name}:${s().path}`
					}), t(y, "title", u() ? `${s().label} · ${E(l).name}` : s().label);
				}, [() => P(s())]), T("click", y, () => j({
					name: "folder",
					account: E(l).name,
					folder: s().path,
					label: s().label
				})), w("dragover", y, (e) => {
					e.preventDefault(), Q(_, `${E(l).name}:${s().path}`);
				}), w("dragleave", y, () => Q(_, null)), w("drop", y, (e) => I(e, s())), C(i, m);
			});
			var y = A(m, 2), b = (t) => {
				var i = ke(), a = Z(i), u = J(a);
				{
					let e = G(() => E(h)[`${E(d)}:other`] ? "down" : "right");
					r(u, {
						get name() {
							return E(e);
						},
						size: 12
					});
				}
				var f = A(u), m = H(f);
				B(a);
				var _ = A(a, 2), y = (t) => {
					var n = s(), i = Z(n);
					v(i, 17, () => E(p).other, (e) => e.path, (t, n) => {
						var i = Oe();
						let a;
						g(i, "", {}, { "--depth": 1 });
						var s = J(i);
						r(s, { name: "folder" });
						var u = A(s), d = H(u, !0);
						B(i), e((e) => {
							a = o(i, 1, "row svelte-t2e5ba", null, a, { on: e }), c(d, E(n).label);
						}, [() => P(E(n))]), T("click", i, () => j({
							name: "folder",
							account: E(l).name,
							folder: E(n).path,
							label: E(n).label
						})), C(t, i);
					}), C(t, n);
				};
				n(_, (e) => {
					E(h)[`${E(d)}:other`] && e(y);
				}), e(() => c(m, `More (${E(p).other.length ?? ""})`)), T("click", a, () => x(`${E(d)}:other`)), C(t, i);
			};
			n(y, (e) => {
				E(p).other.length && !u() && e(b);
			});
			var S = A(y, 2), O = (e) => {
				var t = Ae(), n = J(t);
				r(n, {
					name: "plus",
					size: 14
				}), K(), B(t), T("click", t, () => window.dispatchEvent(new CustomEvent("atlas-email:new-folder", { detail: E(l).name }))), C(e, t);
			};
			n(S, (e) => {
				u() || e(O);
			}), C(i, a);
		};
		n(L, (e) => {
			!E(h)[E(d)] && !E(l).error && e(R);
		}), B(m), e(() => {
			t(y, "aria-expanded", !E(h)[E(d)]), t(y, "title", E(l).user ?? E(l).name);
		}), T("click", y, () => x(E(d))), C(i, m);
	}, (e) => {
		var t = s(), r = Z(t), i = (e) => {
			var t = Ne(), n = A(J(t), 2), r = A(n, 2);
			B(t), T("click", n, () => a.mail.atlas.plugin.openSettings()), T("click", r, () => Y(a.mail.atlas)), C(e, t);
		};
		n(r, (e) => {
			u() || e(i);
		}), C(e, t);
	}), B(R), e(() => z = o(R, 1, "side svelte-t2e5ba", null, z, { rail: u() })), T("click", V, () => a.mail.compose()), C(i, R), L();
}
u(["click"]);
// plugins/stable/email/ui/src/MessageList.svelte
var Le = d("<div class=\"sect svelte-g4my5v\">Everything else</div>"), Re = d("<div class=\"sect svelte-g4my5v\"><!> Important<span class=\"faint svelte-g4my5v\"> </span></div> <!>", 1), ze = d("<div> </div>"), Be = d("<span></span>"), Ve = d("<span class=\"udot svelte-g4my5v\" aria-label=\"unread\"></span>"), He = d("<span class=\"count svelte-g4my5v\"> </span>"), Ue = d("<span class=\"draftmark svelte-g4my5v\">· Draft</span>"), We = d("<span class=\"subject svelte-g4my5v\"> <span class=\"snip svelte-g4my5v\"> </span></span>"), Ge = d("<span class=\"star svelte-g4my5v\"><!></span>"), Ke = d("<span class=\"chip acct svelte-g4my5v\"> </span>"), qe = d("<span class=\"chip svelte-g4my5v\"> </span>"), Je = d("<div class=\"line2 svelte-g4my5v\"><span class=\"subject svelte-g4my5v\"> </span></div> <div class=\"line3 svelte-g4my5v\"><!> <!> <span class=\"snip svelte-g4my5v\"> </span></div>", 1), Ye = d("<div role=\"option\" tabindex=\"-1\" draggable=\"true\"><!> <button class=\"avatar svelte-g4my5v\"><!></button> <div class=\"main svelte-g4my5v\"><div class=\"line1 svelte-g4my5v\"><!> <span class=\"who svelte-g4my5v\"> <!><!></span> <!> <span class=\"marks svelte-g4my5v\"><!> <!> <!></span> <time class=\"date svelte-g4my5v\"> </time></div> <!></div> <div class=\"hover svelte-g4my5v\" role=\"toolbar\" aria-label=\"Actions\"><button title=\"Archive (e)\" class=\"svelte-g4my5v\"><!></button> <button title=\"Delete (#)\" class=\"svelte-g4my5v\"><!></button> <button class=\"svelte-g4my5v\"><!></button> <button title=\"Snooze (h for when)\" class=\"svelte-g4my5v\"><!></button></div></div>"), Xe = d("<div class=\"ghost svelte-g4my5v\"><span class=\"svelte-g4my5v\"></span><span class=\"svelte-g4my5v\"></span></div>"), Ze = d("<div role=\"listbox\" aria-label=\"Conversations\" aria-multiselectable=\"true\" tabindex=\"-1\"><div class=\"pad svelte-g4my5v\"><!> <!></div> <!></div>"), Qe = {
	hash: "svelte-g4my5v",
	code: ".list.svelte-g4my5v {position:relative;overflow-y:auto;height:100%;outline:none;contain:strict;}.pad.svelte-g4my5v {position:relative;}.row.svelte-g4my5v {position:absolute;left:0;right:0;box-sizing:border-box;display:flex;align-items:center;gap:10px;padding:0 12px 0 10px;border-bottom:1px solid var(--border);cursor:default;user-select:none;transition:transform 120ms var(--ease);}.row.svelte-g4my5v:hover {background:var(--bg-hover);}.row.cursor.svelte-g4my5v {box-shadow:inset 3px 0 0 var(--accent);}.row.open.svelte-g4my5v {background:var(--accent-soft);}.row.checked.svelte-g4my5v {background:var(--accent-sel);}.avatar.svelte-g4my5v {all:unset;flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:600;color:#fff;background:hsl(var(--h) 45% 46%);cursor:pointer;}.compact.svelte-g4my5v .avatar:where(.svelte-g4my5v) {width:20px;height:20px;background:transparent;color:var(--text-faint);}.checked.svelte-g4my5v .avatar:where(.svelte-g4my5v) {background:var(--accent);color:var(--accent-fg);}.avatar.svelte-g4my5v:focus-visible {outline:2px solid var(--accent);outline-offset:2px;}.dotonly.svelte-g4my5v {width:8px;height:8px;border-radius:50%;}.dotonly.on.svelte-g4my5v {background:var(--accent);}.main.svelte-g4my5v {flex:1;min-width:0;display:grid;gap:2px;}.line1.svelte-g4my5v, .line2.svelte-g4my5v, .line3.svelte-g4my5v {display:flex;align-items:center;gap:6px;min-width:0;}.udot.svelte-g4my5v {width:7px;height:7px;border-radius:50%;background:var(--accent);flex:none;}.who.svelte-g4my5v {flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text);}.compact.svelte-g4my5v .who:where(.svelte-g4my5v) {flex:0 0 28%;}.unread.svelte-g4my5v .who:where(.svelte-g4my5v), .unread.svelte-g4my5v .subject:where(.svelte-g4my5v) {font-weight:650;color:var(--heading);}.count.svelte-g4my5v {margin-left:5px;color:var(--text-faint);font-size:0.86em;font-weight:400;}.draftmark.svelte-g4my5v {color:var(--red);font-weight:400;}.marks.svelte-g4my5v {margin-left:auto;display:flex;gap:4px;align-items:center;color:var(--text-faint);}.star.svelte-g4my5v {color:var(--yellow);}.date.svelte-g4my5v {flex:none;color:var(--text-muted);font-size:0.85em;font-variant-numeric:tabular-nums;}.unread.svelte-g4my5v .date:where(.svelte-g4my5v) {color:var(--text);font-weight:600;}.subject.svelte-g4my5v {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text);}.compact.svelte-g4my5v .subject:where(.svelte-g4my5v) {flex:1;}.snip.svelte-g4my5v {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text-muted);font-size:0.92em;}.chip.svelte-g4my5v {flex:none;font-size:0.78em;padding:0 6px;border-radius:999px;background:hsl(var(--h, 220) 60% 50% / 0.16);color:var(--text);line-height:1.6;}.chip.acct.svelte-g4my5v {background:var(--bg-active);color:var(--text-muted);}\n  /* over the date's line (hidden on hover), not over the subject; centred in a one-line compact row */.hover.svelte-g4my5v {position:absolute;right:8px;top:5px;display:none;gap:0;background:var(--bg-elev);border:1px solid var(--border);border-radius:var(--radius-sm);padding:0 1px;box-shadow:var(--shadow-sm);}.row.svelte-g4my5v:hover .hover:where(.svelte-g4my5v) {display:flex;}.compact.svelte-g4my5v .hover:where(.svelte-g4my5v) {top:50%;transform:translateY(-50%);}.row.svelte-g4my5v:hover .date:where(.svelte-g4my5v), .row.svelte-g4my5v:hover .marks:where(.svelte-g4my5v) {visibility:hidden;}.hover.svelte-g4my5v button:where(.svelte-g4my5v) {all:unset;cursor:pointer;padding:2px 5px;border-radius:var(--radius-sm);color:var(--text-muted);min-width:22px;min-height:20px;display:grid;place-items:center;}.hover.svelte-g4my5v button:where(.svelte-g4my5v):hover {background:var(--bg-hover);color:var(--text);}.swipe.svelte-g4my5v {position:absolute;inset:0;display:flex;align-items:center;justify-content:flex-start;padding:0 20px;color:#fff;background:var(--green);font-weight:600;z-index:-1;}.swipe.left.svelte-g4my5v {justify-content:flex-end;background:var(--accent);}.ghost.svelte-g4my5v {position:absolute;left:0;right:0;padding:14px 16px 0 54px;display:grid;gap:8px;border-bottom:1px solid var(--border);}.ghost.svelte-g4my5v span:where(.svelte-g4my5v) {height:10px;border-radius:4px;background:var(--bg-hover);width:40%;}.ghost.svelte-g4my5v span:where(.svelte-g4my5v) + span:where(.svelte-g4my5v) {width:75%;}\n  @media (prefers-reduced-motion: reduce) {.row.svelte-g4my5v {transition:none;} }.sect.svelte-g4my5v {position:absolute;left:0;right:0;height:28px;display:flex;align-items:center;gap:6px;padding:0 14px;font-size:0.78em;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;color:var(--text-muted);background:var(--bg-secondary, var(--bg));border-bottom:1px solid var(--border);}.sect.svelte-g4my5v .faint:where(.svelte-g4my5v) {font-weight:400;margin-left:2px;}\n  @media (hover: none) {.hover.svelte-g4my5v {display:none !important;} }"
};
function $e(u, d) {
	re(d, !0), l(u, Qe);
	let f = b(d, "mail", 7), p = b(d, "compact", 3, !1), m = G(() => p() ? 34 : 76), h = G(() => {
		if (!f().pinning) return 0;
		let e = f().rows.findIndex((e) => !e.flagged);
		return e < 0 ? f().rows.length : e;
	}), y = (e) => e * E(m) + (E(h) ? e < E(h) ? 28 : 56 : 0), x = M(void 0), S = M(0), O = M(600), k = G(() => Math.max(0, Math.floor(E(S) / E(m)) - 8)), N = G(() => Math.min(f().rows.length, Math.ceil((E(S) + E(O)) / E(m)) + 8)), P = G(() => f().rows.slice(E(k), E(N)));
	F(() => {
		f().cursor;
		let e = _(() => f().index());
		if (!E(x) || e < 0) return;
		let t = _(() => y(e));
		t < E(x).scrollTop ? E(x).scrollTop = Math.max(0, t - (e === 0 || e === E(h) ? 28 : 0)) : t + E(m) > E(x).scrollTop + E(x).clientHeight && (E(x).scrollTop = t + E(m) - E(x).clientHeight);
	});
	let I;
	F(() => {
		let e = E(P);
		return clearTimeout(I), I = setTimeout(() => _(() => f().fillSnippets(e)), 250), () => clearTimeout(I);
	});
	function R() {
		E(x) && (Q(S, E(x).scrollTop, !0), E(x).scrollTop + E(x).clientHeight > E(x).scrollHeight - E(m) * 10 && f().more());
	}
	function V(e, t) {
		e.shiftKey ? f().extend(t.id) : e.ctrlKey || e.metaKey ? (f().toggle(t.thread), f().cursor = t.id) : d.onopen(t);
	}
	function U(e, t) {
		let n = f().checked.includes(t.thread) ? f().rows.filter((e) => f().checked.includes(e.thread)).map((e) => e.id) : [t.id];
		e.dataTransfer?.setData("application/x-atlas-mail", JSON.stringify(n)), e.dataTransfer?.setData("text/plain", `${n.length} conversation${n.length === 1 ? "" : "s"}`), e.dataTransfer && (e.dataTransfer.effectAllowed = "move");
	}
	let W = M(null);
	function ee(e, t) {
		e.pointerType === "touch" && Q(W, {
			id: t.id,
			x0: e.clientX,
			dx: 0
		}, !0);
	}
	function K(e) {
		E(W) && (E(W).dx = e.clientX - E(W).x0);
	}
	function q(e, t) {
		if (!E(W) || E(W).id !== t.id) return;
		let n = e.currentTarget.clientWidth, r = E(W).dx;
		Q(W, null), r < -n / 3 ? f().archive([t]) : r > n / 3 && f().toggleRead([t]);
	}
	let Y = (e) => te(e);
	var X = Ze();
	let ne;
	var ae = J(X);
	let oe;
	var se = J(ae), ce = (t) => {
		var i = Re(), a = Z(i);
		g(a, "", {}, { top: "0" });
		var o = J(a);
		r(o, {
			name: "star",
			size: 13,
			filled: !0
		});
		var s = A(o, 2), l = H(s, !0);
		B(a);
		var u = A(a, 2), d = (t) => {
			var n = Le();
			let r;
			e(() => r = g(n, "", r, { top: `${E(h) * E(m) + 28}px` })), C(t, n);
		};
		n(u, (e) => {
			E(h) < f().rows.length && e(d);
		}), e(() => c(l, E(h))), C(t, i);
	};
	n(se, (e) => {
		E(h) && e(ce);
	});
	var le = A(se, 2);
	v(le, 19, () => E(P), (e) => e.thread, (i, a, s) => {
		let l = G(() => E(k) + E(s)), u = G(() => f().checked.includes(E(a).thread)), h = G(() => E(W)?.id === E(a).id ? E(W).dx : 0);
		var _ = Ye();
		let b, x;
		var S = J(_), O = (t) => {
			var n = ze();
			let r;
			var i = H(n, !0);
			e(() => {
				r = o(n, 1, "swipe svelte-g4my5v", null, r, { left: E(h) < 0 }), c(i, E(h) < 0 ? "Archive" : E(a).unread ? "Read" : "Unread");
			}), C(t, n);
		};
		n(S, (e) => {
			E(h) && e(O);
		});
		var M = A(S, 2);
		let N;
		var P = J(M), F = (e) => {
			r(e, {
				name: "check",
				size: 15
			});
		}, I = (t) => {
			var n = Be();
			let r;
			e(() => r = o(n, 1, "dotonly svelte-g4my5v", null, r, { on: E(a).unread > 0 })), C(t, n);
		}, L = (t) => {
			var n = ie();
			e((e) => c(n, e), [() => z(E(a).from.at(-1))]), C(t, n);
		};
		n(P, (e) => {
			E(u) ? e(F) : p() ? e(I, 1) : e(L, -1);
		}), B(M);
		var R = A(M, 2), X = J(R), ne = J(X), re = (e) => {
			var t = Ve();
			C(e, t);
		};
		n(ne, (e) => {
			E(a).unread > 0 && !p() && e(re);
		});
		var ae = A(ne, 2), oe = J(ae, !0), se = A(oe), ce = (t) => {
			var n = He(), r = H(n, !0);
			e(() => c(r, E(a).count)), C(t, n);
		};
		n(se, (e) => {
			E(a).count > 1 && e(ce);
		});
		var le = A(se), ue = (e) => {
			var t = Ue();
			C(e, t);
		};
		n(le, (e) => {
			E(a).draft && E(a).count > 1 && e(ue);
		}), B(ae);
		var de = A(ae, 2), pe = (t) => {
			var n = We(), r = J(n, !0), i = A(r), o = H(i);
			B(n), e(() => {
				c(r, E(a).subject || "(no subject)"), c(o, `— ${E(a).snippet ?? ""}`);
			}), C(t, n);
		};
		n(de, (e) => {
			p() && e(pe);
		});
		var me = A(de, 2), $ = J(me), he = (e) => {
			r(e, {
				name: "attach",
				size: 13,
				title: "has files"
			});
		};
		n($, (e) => {
			E(a).has_attachments && e(he);
		});
		var ge = A($, 2), _e = (e) => {
			r(e, {
				name: "note",
				size: 13,
				title: "saved as a note"
			});
		};
		n(ge, (e) => {
			E(a).saved && e(_e);
		});
		var ve = A(ge, 2), ye = (e) => {
			var t = Ge(), n = J(t);
			r(n, {
				name: "star",
				size: 14,
				filled: !0,
				title: "starred"
			}), B(t), C(e, t);
		};
		n(ve, (e) => {
			E(a).flagged && e(ye);
		}), B(me);
		var be = A(me, 2), xe = H(be, !0);
		B(X);
		var Se = A(X, 2), Ce = (t) => {
			var r = Je(), i = Z(r), o = J(i), s = H(o, !0);
			B(i);
			var l = A(i, 2), u = J(l), d = (t) => {
				var n = Ke(), r = H(n, !0);
				e(() => c(r, E(a).account)), C(t, n);
			};
			n(u, (e) => {
				f().view.name !== "folder" && f().view.account === null && f().accounts.length > 1 && e(d);
			});
			var p = A(u, 2);
			v(p, 16, () => E(a).labels.slice(0, 3), (e) => e, (t, n) => {
				var r = qe();
				let i;
				var a = H(r, !0);
				e((e, t) => {
					i = g(r, "", i, { "--h": e }), c(a, t);
				}, [() => Y(n), () => n.replace(/^\$/, "")]), C(t, r);
			});
			var m = A(p, 2), h = H(m, !0);
			B(l), e(() => {
				c(s, E(a).subject || "(no subject)"), c(h, E(a).snippet_missing ? "…" : E(a).snippet);
			}), C(t, r);
		};
		n(Se, (e) => {
			p() || e(Ce);
		}), B(R);
		var we = A(R, 2), Te = J(we), Ee = J(Te);
		r(Ee, { name: "archive" }), B(Te);
		var De = A(Te, 2), Oe = J(De);
		r(Oe, { name: "trash" }), B(De);
		var ke = A(De, 2), Ae = J(ke);
		{
			let e = G(() => E(a).unread ? "read" : "unread");
			r(Ae, { get name() {
				return E(e);
			} });
		}
		B(ke);
		var je = A(ke, 2), Me = J(je);
		r(Me, { name: "clock" }), B(je), B(we), B(_), e((e, n, r, i, s) => {
			b = o(_, 1, "row svelte-g4my5v", null, b, {
				unread: E(a).unread > 0,
				cursor: f().cursor === E(a).id,
				open: f().openId === E(a).id,
				checked: E(u)
			}), t(_, "aria-selected", E(u) || f().openId === E(a).id), x = g(_, "", x, {
				top: e,
				height: `${E(m) ?? ""}px`,
				transform: E(h) ? `translateX(${E(h)}px)` : void 0
			}), t(M, "aria-label", E(u) ? "Uncheck" : "Check"), t(M, "aria-pressed", E(u)), N = g(M, "", N, { "--h": n }), c(oe, r), t(be, "datetime", i), c(xe, s), t(ke, "title", E(a).unread ? "Mark read" : "Mark unread");
		}, [
			() => `${y(E(l)) ?? ""}px`,
			() => te(E(a).from.at(-1)?.addr ?? E(a).subject),
			() => E(a).draft && E(a).count === 1 ? "Draft" : D(E(a).from, f().own),
			() => (/* @__PURE__ */ new Date(E(a).date * 1e3)).toISOString(),
			() => fe(E(a).date)
		]), T("click", _, (e) => V(e, E(a))), T("contextmenu", _, (e) => d.onmenu?.(e, E(a))), T("keydown", _, () => {}), w("dragstart", _, (e) => U(e, E(a))), T("pointerdown", _, (e) => ee(e, E(a))), T("pointermove", _, K), T("pointerup", _, (e) => q(e, E(a))), w("pointercancel", _, () => Q(W, null)), T("click", M, (e) => {
			e.stopPropagation(), f().toggle(E(a).thread);
		}), T("click", Te, (e) => {
			e.stopPropagation(), f().archive([E(a)]);
		}), T("click", De, (e) => {
			e.stopPropagation(), f().trash([E(a)]);
		}), T("click", ke, (e) => {
			e.stopPropagation(), f().toggleRead([E(a)]);
		}), T("click", je, (e) => {
			e.stopPropagation(), f().snooze(j()[0].at, [E(a)]);
		}), C(i, _);
	}), B(ae);
	var ue = A(ae, 2), de = (t) => {
		var n = s(), r = Z(n);
		v(r, 16, () => Array(8), me, (t, n, r) => {
			var i = Xe();
			let a;
			e(() => a = g(i, "", a, {
				top: `${r * E(m)}px`,
				height: `${E(m) ?? ""}px`
			})), C(t, i);
		}), C(t, n);
	};
	n(ue, (e) => {
		f().loading && !f().rows.length && e(de);
	}), B(X), a(X, (e) => Q(x, e), () => E(x)), e(() => {
		ne = o(X, 1, "list svelte-g4my5v", null, ne, { compact: p() }), oe = g(ae, "", oe, { height: `${f().rows.length * E(m) + (E(h) ? 56 : 0)}px` });
	}), w("scroll", X, R), i(X, "clientHeight", (e) => Q(O, e)), C(u, X), L();
}
u([
	"click",
	"contextmenu",
	"keydown",
	"pointerdown",
	"pointermove",
	"pointerup"
]);
// plugins/stable/email/ui/src/InviteCard.svelte
var et = d("<span class=\"faint svelte-720w0p\"> </span>"), tt = d("<span> </span>"), nt = d("<span class=\"ok svelte-720w0p\"><!> In your calendar</span>"), rt = d("<span class=\"clash svelte-720w0p\"> </span>"), it = d("<span class=\"state svelte-720w0p\"><!> <!></span>"), at = d("<span class=\"given svelte-720w0p\"> </span>"), ot = d("<div class=\"answer svelte-720w0p\" role=\"group\" aria-label=\"Answer the invitation\"><!> <button>Accept</button> <button>Maybe</button> <button>Decline</button></div>"), st = d("<div><!> <div class=\"what svelte-720w0p\"><b class=\"svelte-720w0p\"> </b> <span> <!></span> <!> <!> <!> <!></div> <!></div>"), ct = {
	hash: "svelte-720w0p",
	code: ".invite.svelte-720w0p {display:flex;flex-wrap:wrap;gap:10px 12px;align-items:flex-start;padding:10px 12px;margin-bottom:10px;border-radius:var(--radius);border:1px solid var(--border-strong);background:var(--accent-soft);}.invite.cancelled.svelte-720w0p b:where(.svelte-720w0p) {text-decoration:line-through;}.what.svelte-720w0p {display:grid;gap:2px;flex:1 1 220px;min-width:0;}.faint.svelte-720w0p {color:var(--text-muted);}.state.svelte-720w0p {display:flex;flex-wrap:wrap;gap:4px 10px;font-size:0.9em;margin-top:2px;}.ok.svelte-720w0p {display:inline-flex;align-items:center;gap:4px;color:var(--success, var(--text));}.clash.svelte-720w0p {color:var(--warning, var(--text-muted));}.answer.svelte-720w0p {display:flex;align-items:center;gap:6px;flex-wrap:wrap;}.given.svelte-720w0p {color:var(--text-muted);font-size:0.9em;margin-right:4px;}.answer.svelte-720w0p button:where(.svelte-720w0p) {padding:4px 12px;border-radius:var(--radius-sm);border:1px solid var(--border-strong);background:var(--bg);color:var(--text);cursor:pointer;}.answer.svelte-720w0p button:where(.svelte-720w0p):hover:not(:disabled) {border-color:var(--accent);}.answer.svelte-720w0p button.on:where(.svelte-720w0p) {background:var(--accent);color:var(--accent-fg);border-color:transparent;}.answer.svelte-720w0p button:where(.svelte-720w0p):disabled {opacity:0.6;cursor:default;}"
};
function lt(t, i) {
	re(i, !0), l(t, ct);
	let a = M(null), s = M(null), u = M(!1), d = G(() => E(s) ?? i.invite.answer);
	F(() => {
		let e = i.id;
		Q(a, null), i.mail.call("invite_status", { id: e }).then((t) => {
			e === i.id && Q(a, t, !0);
		}).catch(() => {});
	});
	let f = (e) => /* @__PURE__ */ new Date(`${e}T00:00:00`), p = (e) => e.length > 10 ? new Date(e) : f(e), m = (e) => e.toLocaleDateString(void 0, {
		weekday: "short",
		day: "numeric",
		month: "short",
		year: e.getFullYear() === (/* @__PURE__ */ new Date()).getFullYear() ? void 0 : "numeric"
	}), h = (e, t) => e.toLocaleTimeString(void 0, {
		hour: "2-digit",
		hourCycle: "h23",
		minute: "2-digit",
		timeZone: t
	}), g = (e, t) => e.toDateString() === t.toDateString(), _ = G(() => {
		if (!i.invite.start) return "";
		let e = p(i.invite.start), t = i.invite.end ? p(i.invite.end) : null;
		if (i.invite.all_day) {
			let n = t ? /* @__PURE__ */ new Date(t.getTime() - 864e5) : e;
			return g(e, n) ? `${m(e)} · all day` : `${m(e)} – ${m(n)}`;
		}
		let n = t ? g(e, t) ? `${h(e)} – ${h(t)}` : `${h(e)} – ${m(t)} ${h(t)}` : h(e);
		return `${m(e)} · ${n}`;
	}), y = G(() => {
		if (!i.invite.zone || i.invite.all_day || !i.invite.start) return "";
		try {
			let e = i.invite.zone.split("/").pop().replace(/_/g, " ");
			return `${h(p(i.invite.start), i.invite.zone)} in ${e}`;
		} catch {
			return "";
		}
	}), b = G(() => {
		let e = /FREQ=(\w+)/.exec(i.invite.repeats)?.[1];
		return e ? {
			DAILY: "every day",
			WEEKLY: "every week",
			MONTHLY: "every month",
			YEARLY: "every year"
		}[e] ?? "repeats" : "";
	}), x = (e) => ({
		ACCEPTED: "You accepted",
		TENTATIVE: "You said maybe",
		DECLINED: "You declined"
	})[e] ?? "", S = G(() => i.invite.method === "REQUEST" && !i.invite.mine);
	async function w(e) {
		Q(u, !0);
		try {
			let t = await i.mail.call("answer_invite", {
				id: i.id,
				partstat: e
			});
			Q(s, e, !0);
			let n = t.calendar ? " · in your calendar" : t.calendar_error && e !== "DECLINED" ? " · not filed in a calendar" : "";
			i.mail.toast(`${x(e)}${n}`, "success"), t.calendar && Q(a, {
				...E(a) ?? { conflicts: [] },
				in_calendar: !0
			}, !0);
		} catch (e) {
			i.mail.toast(`Could not answer: ${e.message}`, "error");
		} finally {
			Q(u, !1);
		}
	}
	var D = st();
	let O;
	var k = J(D);
	r(k, {
		name: "calendar",
		size: 22
	});
	var j = A(k, 2), N = J(j), P = H(N), I = A(N, 2), R = J(I, !0), z = A(R), V = (t) => {
		var n = et(), r = H(n);
		e(() => c(r, `· ${E(b) ?? ""}`)), C(t, n);
	};
	n(z, (e) => {
		E(b) && e(V);
	}), B(I);
	var U = A(I, 2), W = (t) => {
		var n = et(), r = H(n, !0);
		e(() => c(r, E(y))), C(t, n);
	};
	n(U, (e) => {
		E(y) && e(W);
	});
	var ee = A(U, 2), te = (t) => {
		var n = tt(), r = H(n, !0);
		e(() => c(r, i.invite.location)), C(t, n);
	};
	n(ee, (e) => {
		i.invite.location && e(te);
	});
	var q = A(ee, 2), Y = (t) => {
		var n = et(), r = H(n);
		e(() => c(r, `from ${i.invite.organizer ?? ""}${i.invite.attendees.length > 1 ? ` · ${i.invite.attendees.length} invited` : ""}`)), C(t, n);
	};
	n(q, (e) => {
		i.invite.organizer && e(Y);
	});
	var X = A(q, 2), ne = (t) => {
		var i = it(), o = J(i), s = (e) => {
			var t = nt(), n = J(t);
			r(n, {
				name: "check",
				size: 13
			}), K(), B(t), C(e, t);
		};
		n(o, (e) => {
			E(a).in_calendar && e(s);
		});
		var l = A(o, 2);
		v(l, 17, () => E(a).conflicts.slice(0, 2), (e) => e.summary + e.start, (t, n) => {
			var r = rt(), i = H(r);
			e((e) => c(i, `Overlaps ${E(n).summary ?? ""} (${e ?? ""})`), [() => h(p(E(n).start))]), C(t, r);
		}), B(i), C(t, i);
	};
	n(X, (e) => {
		E(a) && e(ne);
	}), B(j);
	var ie = A(j, 2), ae = (t) => {
		var r = ot(), i = J(r), a = (t) => {
			var n = at(), r = H(n, !0);
			e((e) => c(r, e), [() => x(E(d))]), C(t, n);
		};
		n(i, (e) => {
			E(d) && e(a);
		});
		var s = A(i, 2);
		let l;
		var f = A(s, 2);
		let p;
		var m = A(f, 2);
		let h;
		B(r), e(() => {
			s.disabled = E(u), l = o(s, 1, "svelte-720w0p", null, l, { on: E(d) === "ACCEPTED" }), f.disabled = E(u), p = o(f, 1, "svelte-720w0p", null, p, { on: E(d) === "TENTATIVE" }), m.disabled = E(u), h = o(m, 1, "svelte-720w0p", null, h, { on: E(d) === "DECLINED" });
		}), T("click", s, () => w("ACCEPTED")), T("click", f, () => w("TENTATIVE")), T("click", m, () => w("DECLINED")), C(t, r);
	};
	n(ie, (e) => {
		E(S) && e(ae);
	}), B(D), e(() => {
		O = o(D, 1, "invite svelte-720w0p", null, O, { cancelled: i.invite.method === "CANCEL" }), c(P, `${i.invite.method === "CANCEL" ? "Cancelled: " : ""}${(i.invite.summary || "An invitation") ?? ""}`), c(R, E(_));
	}), C(t, D), L();
}
u(["click"]);
// plugins/stable/email/ui/src/AddressField.svelte
var ut = d("<span><span class=\"svelte-1y6wl7m\"> </span> <button class=\"svelte-1y6wl7m\">×</button></span>"), dt = d("<span class=\"svelte-1y6wl7m\"> </span>"), ft = d("<li role=\"option\"><button><b> </b><!></button></li>"), pt = d("<ul class=\"offers svelte-1y6wl7m\" role=\"listbox\"></ul>"), mt = d("<div class=\"field svelte-1y6wl7m\"><span class=\"label svelte-1y6wl7m\"> </span> <div class=\"box svelte-1y6wl7m\" role=\"presentation\"><!> <input autocomplete=\"off\" spellcheck=\"false\" class=\"svelte-1y6wl7m\"/></div> <!></div>"), ht = {
	hash: "svelte-1y6wl7m",
	code: ".field.svelte-1y6wl7m {position:relative;display:flex;align-items:flex-start;gap:8px;border-bottom:1px solid var(--border);padding:4px 0;}.label.svelte-1y6wl7m {flex:none;width:3.2em;color:var(--text-faint);padding-top:5px;font-size:0.9em;}.box.svelte-1y6wl7m {flex:1;display:flex;flex-wrap:wrap;gap:4px;align-items:center;min-height:28px;cursor:text;min-width:0;}.chip.svelte-1y6wl7m {display:inline-flex;align-items:center;gap:2px;padding:1px 2px 1px 8px;border-radius:999px;background:hsl(var(--h) 55% 50% / 0.16);max-width:100%;}.chip.svelte-1y6wl7m span:where(.svelte-1y6wl7m) {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.chip.bad.svelte-1y6wl7m {background:color-mix(in srgb, var(--red) 18%, transparent);outline:1px solid var(--red);}.chip.svelte-1y6wl7m button:where(.svelte-1y6wl7m) {all:unset;cursor:pointer;width:18px;height:18px;border-radius:50%;display:grid;place-items:center;color:var(--text-muted);}.chip.svelte-1y6wl7m button:where(.svelte-1y6wl7m):hover {background:var(--bg-active);color:var(--text);}input.svelte-1y6wl7m {all:unset;flex:1;min-width:8em;padding:4px 0;}.offers.svelte-1y6wl7m {position:absolute;z-index:10;left:3.6em;right:0;top:100%;margin:2px 0 0;padding:4px;list-style:none;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, var(--shadow-sm));}.offers.svelte-1y6wl7m button:where(.svelte-1y6wl7m) {all:unset;box-sizing:border-box;width:100%;display:flex;gap:10px;align-items:baseline;padding:6px 10px;border-radius:var(--radius-sm);cursor:pointer;}.offers.svelte-1y6wl7m button.on:where(.svelte-1y6wl7m), .offers.svelte-1y6wl7m button:where(.svelte-1y6wl7m):hover {background:var(--accent-soft);}.offers.svelte-1y6wl7m span:where(.svelte-1y6wl7m) {color:var(--text-muted);font-size:0.9em;overflow:hidden;text-overflow:ellipsis;}"
};
function gt(r, i) {
	re(i, !0), l(r, ht);
	let s = b(i, "value", 15), u = b(i, "autofocus", 3, !1), d = M(""), f = M(X([])), p = M(0), m = M(void 0), _;
	function y(e) {
		let t = [], n = "", r = !1, i = !1;
		for (let a of e) a === "\"" && (r = !r), a === "<" && (i = !0), a === ">" && (i = !1), (a === "," || a === ";") && !r && !i ? (n.trim() && t.push(n.trim()), n = "") : n += a;
		return n.trim() && t.push(n.trim()), t;
	}
	let x = G(() => y(s())), S = (e) => (e.match(/<([^>]+)>/)?.[1] ?? e).trim(), D = (e) => e.replace(/<[^>]+>/, "").replace(/"/g, "").trim() || S(e), O = (e) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(S(e));
	function k(e) {
		let t = e.trim().replace(/,$/, "");
		t && (s([...E(x).filter((e) => S(e).toLowerCase() !== S(t).toLowerCase()), t].join(", ")), Q(d, ""), Q(f, [], !0));
	}
	function j(e) {
		s(E(x).filter((t, n) => n !== e).join(", "));
	}
	function P() {
		if (/[,;]/.test(E(d))) {
			for (let e of y(E(d))) k(e);
			return;
		}
		clearTimeout(_);
		let e = E(d).trim();
		e ? _ = setTimeout(async () => {
			try {
				let t = await N(i.atlas, "contacts", {
					q: e,
					limit: 7
				}, 10);
				E(d).trim() === e && (Q(f, t.contacts.filter((e) => !E(x).some((t) => S(t).toLowerCase() === e.addr)), !0), Q(p, 0));
			} catch {
				Q(f, [], !0);
			}
		}, 90) : Q(f, [], !0);
	}
	let I = (e) => e.name ? `${/[,"<>]/.test(e.name) ? `"${e.name.replace(/"/g, "")}"` : e.name} <${e.addr}>` : e.addr;
	function R(e) {
		E(f).length && (e.key === "ArrowDown" || e.key === "ArrowUp") ? (e.preventDefault(), Q(p, (E(p) + (e.key === "ArrowDown" ? 1 : E(f).length - 1)) % E(f).length)) : e.key === "Enter" && (e.ctrlKey || e.metaKey) ? E(d).trim() && k(E(d)) : e.key === "Enter" || e.key === "Tab" && E(d).trim() ? E(f).length ? (e.preventDefault(), k(I(E(f)[E(p)]))) : E(d).trim() && (e.preventDefault(), k(E(d))) : e.key === "Backspace" && !E(d) && E(x).length ? (e.preventDefault(), Q(d, E(x).at(-1), !0), j(E(x).length - 1)) : e.key === "Escape" && E(f).length && (e.stopPropagation(), Q(f, [], !0));
	}
	F(() => {
		u() && E(m)?.focus();
	});
	var z = mt(), V = J(z), U = H(V, !0), ee = A(V, 2), K = J(ee);
	v(K, 19, () => E(x), (e, t) => e + t, (n, r, i) => {
		var a = ut();
		let s, l;
		var u = J(a), d = H(u, !0), f = A(u, 2);
		B(a), e((e, n, i, u) => {
			s = o(a, 1, "chip svelte-1y6wl7m", null, s, { bad: e }), t(a, "title", E(r)), l = g(a, "", l, { "--h": n }), c(d, i), t(f, "aria-label", u);
		}, [
			() => !O(E(r)),
			() => te(S(E(r))),
			() => D(E(r)),
			() => `Remove ${S(E(r))}`
		]), T("click", f, (e) => {
			e.stopPropagation(), j(E(i));
		}), C(n, a);
	});
	var q = A(K, 2);
	W(q), a(q, (e) => Q(m, e), () => E(m)), B(ee);
	var Y = A(ee, 2), ne = (r) => {
		var i = pt();
		v(i, 23, () => E(f), (e) => e.addr, (r, i, a) => {
			var s = ft(), l = J(s);
			let u;
			var d = J(l), f = H(d, !0), m = A(d), h = (t) => {
				var n = dt(), r = H(n, !0);
				e(() => c(r, E(i).addr)), C(t, n);
			};
			n(m, (e) => {
				E(i).name && e(h);
			}), B(l), B(s), e(() => {
				t(s, "aria-selected", E(a) === E(p)), u = o(l, 1, "svelte-1y6wl7m", null, u, { on: E(a) === E(p) }), c(f, E(i).name || E(i).addr);
			}), T("mousedown", l, (e) => {
				e.preventDefault(), k(I(E(i)));
			}), C(r, s);
		}), B(i), C(r, i);
	};
	n(Y, (e) => {
		E(f).length && e(ne);
	}), B(z), e(() => {
		c(U, i.label), t(q, "aria-label", i.label);
	}), T("click", ee, () => E(m)?.focus()), T("input", q, P), T("keydown", q, R), w("blur", q, () => {
		E(d).trim() && k(E(d)), Q(f, [], !0);
	}), h(q, () => E(d), (e) => Q(d, e)), C(r, z), L();
}
u([
	"click",
	"input",
	"keydown",
	"mousedown"
]);
// plugins/stable/email/ui/src/Composer.svelte
var _t = d("<header class=\"bar svelte-zp5xms\"><b class=\"svelte-zp5xms\"> </b> <span class=\"grow svelte-zp5xms\"></span> <button class=\"tool svelte-zp5xms\"><!></button> <button class=\"tool svelte-zp5xms\" title=\"Close (kept in Drafts)\"><!></button></header>"), vt = d("<option> </option>"), yt = d("<div class=\"from svelte-zp5xms\"><span class=\"label svelte-zp5xms\">From</span> <select class=\"svelte-zp5xms\"></select></div>"), bt = d("<button class=\"link svelte-zp5xms\">Cc</button>"), xt = d("<button class=\"link svelte-zp5xms\">Bcc</button>"), St = d("<input class=\"subject svelte-zp5xms\" placeholder=\"Subject\" aria-label=\"Subject\"/>"), Ct = d("<div class=\"preview svelte-zp5xms\"></div>"), wt = d("<div></div>"), Tt = d("<textarea aria-label=\"The message\" spellcheck=\"true\" class=\"svelte-zp5xms\"></textarea>"), Et = d("<details class=\"quoted svelte-zp5xms\" open=\"\"><summary class=\"svelte-zp5xms\"> </summary> <blockquote class=\"svelte-zp5xms\"> </blockquote></details>"), Dt = d("<img class=\"thumb svelte-zp5xms\" alt=\"\"/>"), Ot = d("<span class=\"faint svelte-zp5xms\">(in the text)</span>"), kt = d("<span class=\"faint svelte-zp5xms\"> </span>"), At = d("<span class=\"faint svelte-zp5xms\">(forwarded)</span>"), jt = d("<span class=\"file svelte-zp5xms\"><!><span class=\"svelte-zp5xms\"> </span><!><!><!><button class=\"svelte-zp5xms\">×</button></span>"), Mt = d("<span class=\"warn svelte-zp5xms\"> </span>"), Nt = d("<div class=\"files svelte-zp5xms\"><!> <!></div>"), Pt = d("<div class=\"error svelte-zp5xms\" role=\"alert\"> </div>"), Ft = d("<div class=\"drop svelte-zp5xms\">Drop to attach</div>"), It = d("<button class=\"svelte-zp5xms\"> <span class=\"faint svelte-zp5xms\"> </span></button>"), Lt = d("<div class=\"later svelte-zp5xms\" role=\"dialog\" aria-label=\"Send later\"><!> <div class=\"custom svelte-zp5xms\"><input placeholder=\"tomorrow 9, mon 14:00, 3h…\" class=\"svelte-zp5xms\"/><button class=\"atlas-btn svelte-zp5xms\">Schedule</button></div></div>"), Rt = d("<button class=\"tool svelte-zp5xms\" title=\"Pop out\"><!></button>"), zt = d("<div role=\"form\"><!> <div class=\"fields svelte-zp5xms\"><!> <div class=\"torow svelte-zp5xms\"><div class=\"grow svelte-zp5xms\"><!></div> <!> <!></div> <!> <!> <!></div> <div class=\"tb svelte-zp5xms\" role=\"toolbar\" aria-label=\"Formatting\"><button title=\"Bold (Ctrl+B)\" class=\"svelte-zp5xms\"><b>B</b></button> <button title=\"Italic (Ctrl+I)\" class=\"svelte-zp5xms\"><i>I</i></button> <button title=\"Strikethrough\" class=\"svelte-zp5xms\"><span class=\"struck svelte-zp5xms\">S</span></button> <button title=\"Link (Ctrl+K)\" class=\"svelte-zp5xms\"><!></button> <button title=\"List\" class=\"svelte-zp5xms\">•</button> <button title=\"Numbered list\" class=\"svelte-zp5xms\">1.</button> <button title=\"Quote\" class=\"svelte-zp5xms\">\"</button> <button title=\"Code\" class=\"svelte-zp5xms\"><code></code></button> <span class=\"grow svelte-zp5xms\"></span> <span class=\"tsep svelte-zp5xms\" aria-hidden=\"true\"></span> <button title=\"How it will look\"> </button></div> <!> <!> <!> <!> <!> <footer class=\"foot svelte-zp5xms\"><div class=\"send svelte-zp5xms\"><button class=\"atlas-btn primary svelte-zp5xms\" title=\"Send (Ctrl+Enter)\">Send</button> <button class=\"atlas-btn primary more svelte-zp5xms\" title=\"Send later…\"><!></button> <!></div> <button class=\"tool svelte-zp5xms\" title=\"Attach files\"><!></button> <button class=\"tool svelte-zp5xms\" title=\"Attach a file of the vault…\"><!></button> <input type=\"file\" multiple=\"\" hidden=\"\"/> <span class=\"status faint svelte-zp5xms\"> </span> <span class=\"grow svelte-zp5xms\"></span> <!> <button class=\"tool svelte-zp5xms\" title=\"Discard\"><!></button></footer></div>"), Bt = {
	hash: "svelte-zp5xms",
	code: ".composer.svelte-zp5xms {position:relative;display:flex;flex-direction:column;gap:6px;background:var(--bg);border:1px solid var(--border-strong);border-radius:var(--radius);padding:0 14px 10px;box-shadow:var(--shadow-sm);min-width:0;}.composer.inline.svelte-zp5xms {margin-left:38px;padding-top:6px;}.composer.over.svelte-zp5xms {outline:2px dashed var(--accent);}.bar.svelte-zp5xms {display:flex;align-items:center;gap:6px;margin:0 -14px;padding:8px 10px 8px 14px;background:var(--bg-alt);border-bottom:1px solid var(--border);border-radius:var(--radius) var(--radius) 0 0;}.bar.svelte-zp5xms b:where(.svelte-zp5xms) {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.grow.svelte-zp5xms {flex:1;min-width:0;}\n  /* one column that may shrink: a long From, subject or address never widens the window */.fields.svelte-zp5xms {display:grid;grid-template-columns:minmax(0, 1fr);}.composer.svelte-zp5xms:not(.inline) .fields:where(.svelte-zp5xms) {padding-top:6px;}.from.svelte-zp5xms {display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--border);padding:4px 0;}.from.svelte-zp5xms select:where(.svelte-zp5xms) {flex:1;min-width:0;background:transparent;color:var(--text);border:0;padding:4px 0;font:inherit;}.label.svelte-zp5xms {flex:none;width:3.2em;color:var(--text-faint);font-size:0.9em;}.torow.svelte-zp5xms {display:flex;align-items:flex-start;gap:8px;}.torow.svelte-zp5xms .link:where(.svelte-zp5xms) {margin-top:9px;}.link.svelte-zp5xms {all:unset;cursor:pointer;color:var(--text-muted);font-size:0.9em;}.link.svelte-zp5xms:hover {color:var(--accent);}.subject.svelte-zp5xms {all:unset;min-width:0;text-overflow:ellipsis;padding:10px 0;border-bottom:1px solid var(--border);font-weight:600;}.tb.svelte-zp5xms {display:flex;gap:2px;align-items:center;padding-top:4px;}.tb.svelte-zp5xms button:where(.svelte-zp5xms) {all:unset;cursor:pointer;min-width:28px;height:28px;display:grid;place-items:center;border-radius:var(--radius-sm);color:var(--text-muted);font-size:0.92em;padding:0 4px;}.tb.svelte-zp5xms button:where(.svelte-zp5xms):hover, .tb.svelte-zp5xms button.on:where(.svelte-zp5xms) {background:var(--bg-hover);color:var(--text);}.tb.svelte-zp5xms .struck:where(.svelte-zp5xms) {text-decoration:line-through;}.tsep.svelte-zp5xms {width:1px;height:16px;background:var(--border-strong);margin:0 4px;flex:none;}textarea.svelte-zp5xms {all:unset;box-sizing:border-box;width:100%;min-height:120px;resize:none;white-space:pre-wrap;line-height:1.55;font-size:15px;font-family:var(--font-prose, var(--font-ui));overflow-y:auto;}.composer.svelte-zp5xms:not(.inline) textarea:where(.svelte-zp5xms) {min-height:200px;}.body.svelte-zp5xms {min-width:0;}.body.svelte-zp5xms .cm-editor {min-height:120px;max-height:520px;font-size:15px;font-family:var(--font-prose, var(--font-ui));background:transparent;}.composer.svelte-zp5xms:not(.inline) .body:where(.svelte-zp5xms) .cm-editor {min-height:220px;}.body.big.svelte-zp5xms .cm-editor {max-height:2000px;}.body.svelte-zp5xms .cm-scroller {overflow-y:auto;line-height:1.55;font-family:inherit;}.body.svelte-zp5xms .cm-content {padding:0;}.body.svelte-zp5xms .cm-editor.cm-focused {outline:none;}.preview.svelte-zp5xms {min-height:120px;padding:4px 0;line-height:1.55;overflow-wrap:anywhere;}.preview.svelte-zp5xms blockquote {margin:0.4em 0;padding-left:0.9em;border-left:3px solid var(--border-strong);color:var(--text-muted);}.quoted.svelte-zp5xms {color:var(--text-muted);font-size:.92em;}.quoted.svelte-zp5xms summary:where(.svelte-zp5xms) {cursor:pointer;color:var(--text-faint);padding:2px 0;}.quoted.svelte-zp5xms blockquote:where(.svelte-zp5xms) {margin:4px 0 0;padding:2px 0 2px 10px;border-left:2px solid var(--border-strong);white-space:pre-wrap;overflow-wrap:anywhere;max-height:40vh;overflow:auto;}.files.svelte-zp5xms {display:flex;flex-wrap:wrap;gap:6px;align-items:center;}.file.svelte-zp5xms {display:inline-flex;gap:6px;align-items:center;padding:3px 4px 3px 8px;border-radius:var(--radius-sm);background:var(--bg-alt);border:1px solid var(--border);font-size:0.9em;max-width:260px;}.file.svelte-zp5xms span:where(.svelte-zp5xms):not(.faint) {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.thumb.svelte-zp5xms {width:22px;height:22px;object-fit:cover;border-radius:3px;flex:none;}.file.svelte-zp5xms button:where(.svelte-zp5xms) {all:unset;cursor:pointer;width:18px;height:18px;display:grid;place-items:center;border-radius:50%;color:var(--text-muted);}.file.svelte-zp5xms button:where(.svelte-zp5xms):hover {background:var(--bg-hover);}.warn.svelte-zp5xms {color:var(--orange);font-size:0.86em;}.faint.svelte-zp5xms {color:var(--text-faint);}.error.svelte-zp5xms {color:var(--red);font-size:0.9em;}.drop.svelte-zp5xms {position:absolute;inset:0;display:grid;place-items:center;background:color-mix(in srgb, var(--accent) 12%, var(--bg));border-radius:var(--radius);font-weight:600;color:var(--accent-strong);pointer-events:none;}.foot.svelte-zp5xms {display:flex;align-items:center;gap:6px;padding-top:4px;}.send.svelte-zp5xms {position:relative;display:flex;}.send.svelte-zp5xms .atlas-btn.primary:where(.svelte-zp5xms) {background:var(--accent);color:var(--accent-fg);border-color:transparent;font-weight:600;}.send.svelte-zp5xms .atlas-btn:where(.svelte-zp5xms):first-child {border-radius:var(--radius-sm) 0 0 var(--radius-sm);padding-inline:18px;}.send.svelte-zp5xms .more:where(.svelte-zp5xms) {border-radius:0 var(--radius-sm) var(--radius-sm) 0;border-left:1px solid color-mix(in srgb, var(--accent-fg) 25%, transparent) !important;padding-inline:6px;display:grid;place-items:center;}.later.svelte-zp5xms {position:absolute;bottom:110%;left:0;z-index:10;width:280px;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, var(--shadow-sm));padding:6px;display:grid;gap:2px;}.later.svelte-zp5xms > button:where(.svelte-zp5xms) {all:unset;cursor:pointer;display:flex;justify-content:space-between;padding:7px 10px;border-radius:var(--radius-sm);}.later.svelte-zp5xms > button:where(.svelte-zp5xms):hover {background:var(--bg-hover);}.custom.svelte-zp5xms {display:flex;gap:6px;padding:6px 4px 2px;border-top:1px solid var(--border);margin-top:4px;}.custom.svelte-zp5xms input:where(.svelte-zp5xms) {flex:1;min-width:0;background:var(--bg);color:var(--text);border:1px solid var(--border-strong);border-radius:var(--radius-sm);padding:4px 8px;font:inherit;}.tool.svelte-zp5xms {all:unset;cursor:pointer;padding:6px;border-radius:var(--radius-sm);color:var(--text-muted);display:grid;place-items:center;min-width:24px;min-height:24px;}.tool.svelte-zp5xms:hover {background:var(--bg-hover);color:var(--text);}.tool.svelte-zp5xms:focus-visible, .tb.svelte-zp5xms button:where(.svelte-zp5xms):focus-visible, .link.svelte-zp5xms:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}.status.svelte-zp5xms {font-size:0.85em;}\n  @container (max-width: 560px) {.composer.inline.svelte-zp5xms {margin-left:0;} }"
};
function Vt(i, u) {
	re(u, !0), l(i, Bt);
	let d = b(u, "c", 7), g = b(u, "inline", 3, !1), y = b(u, "big", 15, !1), x = G(() => d().draft), S = M(!!E(x).cc), D = M(!!E(x).bcc), O = M(null), k = M(void 0), j = u.mail.atlas.editor?.prose, N = M(void 0), I = M(null), z = G(() => E(x).forward ? "Add a note (optional)…" : E(x).reply_to ? "Your reply…" : "Write… (Markdown: **bold**, *italic*, - lists, > quotes)");
	F(() => {
		if (!E(N) || !j) return;
		let e = _(() => j(E(N), {
			text: E(x).body,
			path: "mail-draft.md",
			placeholder: E(z),
			label: "The message",
			onChange: (e) => {
				e !== E(x).body && (E(x).body = e, $());
			},
			keys: [
				{
					key: "Mod-Enter",
					run: () => (Re(), !0)
				},
				{
					key: "Mod-b",
					run: () => (ye("**"), !0)
				},
				{
					key: "Mod-i",
					run: () => (ye("*"), !0)
				},
				{
					key: "Mod-k",
					run: () => (xe(), !0)
				}
			]
		}));
		return Q(I, e, !0), () => {
			e.destroy(), Q(I, null);
		};
	}), F(() => {
		let e = E(x).body;
		_(() => E(I)?.set(e));
	});
	let V = () => !!(E(I) || E(k)), U = () => E(I) ? E(I).focus() : E(k)?.focus(), te = () => {
		if (E(I)) {
			let e = E(I).view.state.selection.main;
			return [e.from, e.to];
		}
		return E(k) ? [E(k).selectionStart, E(k).selectionEnd] : [E(x).body.length, E(x).body.length];
	}, K = (e, t = e) => requestAnimationFrame(() => {
		U(), E(I) ? E(I).view.dispatch({
			selection: {
				anchor: Math.min(e, E(I).view.state.doc.length),
				head: Math.min(t, E(I).view.state.doc.length)
			},
			scrollIntoView: !0
		}) : E(k)?.setSelectionRange(e, t);
	}), q = (e) => e === E(k) || !!E(N) && e instanceof Node && E(N).contains(e), Y = M(!1), X = M(""), ne = M(!1), ie = M(void 0), ae, oe = G(() => u.mail.accounts.find((e) => e.name === E(x).account)), se = G(() => E(oe)?.identities?.filter(Boolean) ?? []), ce = G(() => u.mail.accounts.filter((e) => !e.error)), de = G(() => `${E(x).account}\u0000${E(x).from && E(x).from === E(oe)?.from ? "" : E(x).from}`), fe = !!E(x).to, me = !1;
	F(() => {
		!me && V() && (me = !0, fe && U());
	});
	function $() {
		d().dirty = !0, clearTimeout(ae), ae = setTimeout(_e, 2e3);
	}
	let he = !1;
	F(() => {
		E(x).to, E(x).cc, E(x).bcc, he ? _($) : he = !0;
	});
	let ge = null;
	function _e() {
		return ge ??= ve().finally(() => {
			ge = null;
		});
	}
	async function ve() {
		if (d().dirty && !d().sending && (E(x).body.trim() || E(x).subject.trim() || E(x).to.trim())) {
			d().saving = !0;
			try {
				let e = await u.mail.call("save_draft", { ...E(x) });
				E(x).draft = e.id, d().savedAt = Date.now(), d().dirty = !1, d().error = "";
			} catch (e) {
				d().error = `Not saved: ${e.message}`;
			} finally {
				d().saving = !1;
			}
		}
	}
	function ye(e, t = e, n = "text") {
		if (!V()) return;
		let [r, i] = te(), a = E(x).body, o = a.slice(r, i) || n;
		E(x).body = a.slice(0, r) + e + o + t + a.slice(i), $(), K(r + e.length, r + e.length + o.length);
	}
	function be(e) {
		if (!V()) return;
		let [t, n] = te(), r = E(x).body, i = r.lastIndexOf("\n", t - 1) + 1, a = r.slice(i, n).split("\n").map((t) => e + t).join("\n");
		E(x).body = r.slice(0, i) + a + r.slice(n), $();
	}
	async function xe() {
		let e = await ee(u.mail.atlas, "Link to (address):", "https://");
		e && ye("[", `](${e})`, "link text");
	}
	async function Se() {
		if (E(O) !== null) Q(O, null);
		else try {
			Q(O, Ce((await u.mail.call("preview", { body: E(x).body })).html), !0);
		} catch (e) {
			d().error = e.message;
		}
	}
	function Ce(e) {
		return e.replace(/src="cid:([^"]+)"/g, (e, t) => {
			let n = E(x).files.find((e) => e.name === decodeURIComponent(t) && e.data);
			return n ? `src="data:${n.mime || "image/png"};base64,${n.data}"` : e;
		});
	}
	let we = (e) => new Promise((t, n) => {
		let r = new FileReader();
		r.onload = () => t(String(r.result).replace(/^data:[^,]*,/, "")), r.onerror = () => n(r.error), r.readAsDataURL(e);
	});
	async function Te(e) {
		for (let t of Array.from(e)) E(x).files = [...E(x).files, {
			name: t.name,
			mime: t.type,
			size: t.size,
			data: await we(t)
		}];
		$();
	}
	function Ee(e) {
		for (let t = 1;; t++) if (!E(x).files.some((n) => n.name === `pasted-${t}.${e}`)) return `pasted-${t}.${e}`;
	}
	async function De(e) {
		let t = e.clipboardData, n = Array.from(t?.files ?? []), r = !!t && !n.length && [...t.types].every((e) => e === "text/plain") && !t.getData("text/plain");
		if (!n.length && !r || !V()) return;
		if (e.preventDefault(), r) {
			let e = await fetch("/api/clipboard/image", { headers: { "x-atlas": "1" } }).catch(() => null);
			if (e?.status !== 200) return;
			let t = await e.blob();
			n = [new File([t], "image.png", { type: t.type || "image/png" })];
		}
		let [i, a] = te(), o = "";
		for (let e of n) {
			if (!e.type.startsWith("image/")) {
				await Te([e]);
				continue;
			}
			let t = Ee(e.type.split("/")[1]?.replace("jpeg", "jpg").replace(/\W.*$/, "") || "png");
			E(x).files = [...E(x).files, {
				name: t,
				mime: e.type,
				size: e.size,
				data: await we(e)
			}], o += `![](cid:${t})`;
		}
		if (o) {
			let e = E(x).body, t = `${((e) => e && !e.endsWith("\n") ? "\n" : "")(e.slice(0, i))}${o}\n`;
			E(x).body = e.slice(0, i) + t + e.slice(a), K(i + t.length);
		}
		$();
	}
	function Oe() {
		u.mail.atlas.pick({
			placeholder: "A file of the vault to attach…",
			tag: "Attach",
			items: async () => {
				try {
					return (await (await fetch("/api/files")).json()).filter((e) => !e.startsWith(".atlas/")).slice(0, 5e3).map((e) => ({
						value: e,
						title: e.split("/").at(-1) ?? e,
						detail: e
					}));
				} catch {
					return [];
				}
			},
			typed: (e) => `Attach “${e}”`,
			onpick: (e) => {
				E(x).files = [...E(x).files, {
					name: e.split("/").at(-1) ?? e,
					path: e
				}], $();
			}
		});
	}
	let ke = ["application/x-atlas-path", "text/x-atlas-path"], Ae = (e) => {
		let t = e.dataTransfer?.types ?? [];
		return t.includes("Files") || ke.some((e) => t.includes(e));
	};
	function je(e) {
		if (Q(ne, !1), !Ae(e)) return;
		e.preventDefault(), e.stopPropagation();
		let t = e.dataTransfer?.getData("application/x-atlas-path") || e.dataTransfer?.getData("text/x-atlas-path") || "";
		t ? (E(x).files = [...E(x).files, {
			name: t.split("/").at(-1) ?? t,
			path: t
		}], $()) : e.dataTransfer?.files.length && Te(e.dataTransfer.files);
	}
	let Me = (e) => RegExp(`!\\[[^\\]]*\\]\\(<?cid:${e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}>?\\)\\n?`, "g"), Ne = (e) => {
		E(x).files = E(x).files.filter((t) => t !== e), E(x).body = E(x).body.replace(Me(e.name), ""), $();
	}, Pe = (e) => Me(e.name).test(E(x).body), Fe = G(() => E(x).files.reduce((e, t) => e + (t.size ?? 0), 0)), Ie = /\b(attached|attachment|attaching|enclosed|ci-joint|pi[eè]ce jointe|adjunto|te adjunto|anexo|allegato|anhang|angeh[aä]ngt)\b/i;
	async function Le() {
		if (!E(x).to.trim() && !E(x).cc.trim() && !E(x).bcc.trim()) return d().error = "Who is it for? Fill in To.", !1;
		if (!E(x).subject.trim() && !await le(u.mail.atlas, "Send it without a subject?", { ok: "Send" })) return !1;
		let e = E(x).body.split(/\n\s*>|\nOn .* wrote:/)[0];
		return !(Ie.test(e) && !E(x).files.length && !E(x).forward && !await le(u.mail.atlas, "The text mentions an attachment, but nothing is attached. Send anyway?", { ok: "Send anyway" }));
	}
	async function Re(e = null) {
		if (!await Le()) return;
		clearTimeout(ae), d().sending = !0, await ge;
		let t = {
			...E(x),
			send_at: e
		}, n = d().inline;
		if (u.mail.closeComposer(d().key), e) {
			try {
				await u.mail.call("send", t), u.mail.toast(`Will be sent ${(/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(void 0, {
					weekday: "short",
					day: "numeric",
					month: "short",
					hour: "2-digit",
					hourCycle: "h23",
					minute: "2-digit"
				})}`, "success"), u.mail.later();
			} catch (e) {
				ze(e, t, n);
			}
			return;
		}
		let r = Number(ue(u.mail.atlas, "undo_send", 10)) * 1e3, i = !1, a = setTimeout(async () => {
			if (!i) try {
				let e = await u.mail.call("send", t, 300);
				e.refused?.length ? u.mail.toast(`Sent, but refused for ${e.refused.map((e) => e.address).join(", ")}`, "error") : u.mail.toast("Sent", "success"), u.mail.later();
			} catch (e) {
				ze(e, t, n);
			}
		}, r);
		u.mail.toast("Sending…", "info", {
			until: Date.now() + r,
			undo: async () => {
				i = !0, clearTimeout(a), u.mail.compose({
					...t,
					send_at: null
				}, n);
			}
		});
	}
	function ze(e, t, n) {
		let r = u.mail.compose({
			...t,
			send_at: null
		}, n);
		r.error = `Not sent: ${e.message}`, u.mail.toast(`Not sent: ${e.message}`, "error");
	}
	function Be() {
		let e = R(E(X));
		!e || e * 1e3 < Date.now() ? d().error = "When? e.g. tomorrow 8, mon 14:00, 2026-11-02 09:00, 3h" : (Q(Y, !1), Re(e));
	}
	let Ve = () => {
		let e = (e) => {
			let t = /* @__PURE__ */ new Date();
			return t.setDate(t.getDate() + e), t.setHours(8, 0, 0, 0), Math.floor(t.getTime() / 1e3);
		}, t = (8 - (/* @__PURE__ */ new Date()).getDay()) % 7 || 7;
		return [{
			label: "Tomorrow morning",
			at: e(1)
		}, {
			label: "Monday morning",
			at: e(t)
		}];
	};
	async function He() {
		if ((d().dirty || E(x).draft) && (E(x).body.trim() || E(x).subject.trim()) && !await le(u.mail.atlas, "Discard this message?", {
			ok: "Discard",
			danger: !0
		})) return;
		clearTimeout(ae);
		let e = E(x).draft;
		if (u.mail.closeComposer(d().key), e) try {
			await u.mail.call("discard_draft", { id: e }), u.mail.later();
		} catch {}
	}
	function Ue(e) {
		if (e.stopPropagation(), e.defaultPrevented) return;
		let t = e.ctrlKey || e.metaKey;
		t && e.key === "Enter" ? (e.preventDefault(), Re()) : t && e.key.toLowerCase() === "s" ? (e.preventDefault(), d().dirty = !0, _e()) : t && e.key.toLowerCase() === "b" && q(e.target) ? (e.preventDefault(), ye("**")) : t && e.key.toLowerCase() === "i" && q(e.target) ? (e.preventDefault(), ye("*")) : t && e.key.toLowerCase() === "k" && q(e.target) ? (e.preventDefault(), xe()) : t && e.shiftKey && e.key.toLowerCase() === "c" ? (e.preventDefault(), Q(S, !0)) : t && e.shiftKey && e.key.toLowerCase() === "b" ? (e.preventDefault(), Q(D, !0)) : e.key === "Escape" && !g() && (e.preventDefault(), _e(), u.mail.closeComposer(d().key));
	}
	function We() {
		E(k) && (E(k).style.height = "auto", E(k).style.height = `${Math.min(Math.max(E(k).scrollHeight, g() ? 120 : 220), y() ? 2e3 : 520)}px`);
	}
	F(() => {
		E(x).body, We();
	});
	var Ge = zt();
	let Ke;
	var qe = J(Ge), Je = (n) => {
		var i = _t(), a = J(i), o = H(a, !0), s = A(a, 4), l = J(s);
		r(l, {
			name: "layout",
			size: 15
		}), B(s);
		var f = A(s, 2), p = J(f);
		r(p, {
			name: "x",
			size: 15
		}), B(f), B(i), e(() => {
			c(o, E(x).subject || (E(x).reply_to ? "Reply" : E(x).forward ? "Forward" : "New message")), t(s, "title", y() ? "Smaller" : "Full size");
		}), T("click", s, () => y(!y())), T("click", f, () => {
			_e(), u.mail.closeComposer(d().key);
		}), C(n, i);
	};
	n(qe, (e) => {
		g() || e(Je);
	});
	var Ye = A(qe, 2), Xe = J(Ye), Ze = (t) => {
		var n = yt(), r = A(J(n), 2);
		v(r, 21, () => E(ce), (e) => e.name, (t, n) => {
			var r = s(), i = Z(r);
			v(i, 16, () => E(n).identities?.length ? E(n).identities : [E(n).from ?? E(n).user ?? E(n).name], (e) => e, (t, r) => {
				var i = vt(), a = H(i), o = {};
				e(() => {
					c(a, `${r ?? ""}${E(ce).length > 1 ? ` · ${E(n).name}` : ""}`), o !== (o = `${E(n).name}\u0000${r === E(n).from ? "" : r}`) && (i.value = i.__value = o);
				}), C(t, i);
			}), C(t, r);
		}), B(r);
		var i;
		p(r), B(n), e(() => {
			i !== (i = E(de)) && (r.value = (r.__value = i) ?? "", m(r, i));
		}), T("change", r, (e) => {
			let [t, n] = e.currentTarget.value.split("\0");
			E(x).account = t, E(x).from = n, $();
		}), C(t, n);
	};
	n(Xe, (e) => {
		(E(ce).length > 1 || E(se).length > 1) && e(Ze);
	});
	var Qe = A(Xe, 2), $e = J(Qe), et = J($e);
	{
		let e = G(() => !E(x).to && !g());
		gt(et, {
			get atlas() {
				return u.mail.atlas;
			},
			label: "To",
			get autofocus() {
				return E(e);
			},
			get value() {
				return E(x).to;
			},
			set value(e) {
				E(x).to = e;
			}
		});
	}
	B($e);
	var tt = A($e, 2), nt = (e) => {
		var t = bt();
		T("click", t, () => Q(S, !0)), C(e, t);
	};
	n(tt, (e) => {
		E(S) || e(nt);
	});
	var rt = A(tt, 2), it = (e) => {
		var t = xt();
		T("click", t, () => Q(D, !0)), C(e, t);
	};
	n(rt, (e) => {
		E(D) || e(it);
	}), B(Qe);
	var at = A(Qe, 2), ot = (e) => {
		gt(e, {
			get atlas() {
				return u.mail.atlas;
			},
			label: "Cc",
			get value() {
				return E(x).cc;
			},
			set value(e) {
				E(x).cc = e;
			}
		});
	};
	n(at, (e) => {
		E(S) && e(ot);
	});
	var st = A(at, 2), ct = (e) => {
		gt(e, {
			get atlas() {
				return u.mail.atlas;
			},
			label: "Bcc",
			get value() {
				return E(x).bcc;
			},
			set value(e) {
				E(x).bcc = e;
			}
		});
	};
	n(st, (e) => {
		E(D) && e(ct);
	});
	var lt = A(st, 2), ut = (e) => {
		var t = St();
		W(t), T("input", t, $), h(t, () => E(x).subject, (e) => E(x).subject = e), C(e, t);
	};
	n(lt, (e) => {
		g() && E(x).reply_to || e(ut);
	}), B(Ye);
	var dt = A(Ye, 2), ft = J(dt), pt = A(ft, 2), mt = A(pt, 2), ht = A(mt, 2), Vt = J(ht);
	r(Vt, {
		name: "open",
		size: 14
	}), B(ht);
	var Ht = A(ht, 2), Ut = A(Ht, 2), Wt = A(Ut, 2), Gt = A(Wt, 2), Kt = J(Gt);
	Kt.textContent = "<>", B(Gt);
	var qt = A(Gt, 6);
	let Jt;
	var Yt = H(qt, !0);
	B(dt);
	var Xt = A(dt, 2), Zt = (e) => {
		var t = Ct();
		f(t, () => E(O), !0), B(t), C(e, t);
	}, Qt = (t) => {
		var n = wt();
		let r;
		a(n, (e) => Q(N, e), () => E(N)), e(() => r = o(n, 1, "body svelte-zp5xms", null, r, { big: y() })), w("paste", n, De, !0), C(t, n);
	}, $t = (n) => {
		var r = Tt();
		P(r), a(r, (e) => Q(k, e), () => E(k)), e(() => t(r, "placeholder", E(z))), T("input", r, $), w("paste", r, De), h(r, () => E(x).body, (e) => E(x).body = e), C(n, r);
	};
	n(Xt, (e) => {
		E(O) === null ? j ? e(Qt, 1) : e($t, -1) : e(Zt);
	});
	var en = A(Xt, 2), tn = (t) => {
		var n = Et(), r = J(n), i = H(r), a = A(r, 2), o = H(a, !0);
		B(n), e((e, t) => {
			c(i, `${E(x).forward ? "Forwarded" : "Replying to"} ${E(x).quote.from ?? ""}, ${e ?? ""}`), c(o, t);
		}, [() => (/* @__PURE__ */ new Date(E(x).quote.date * 1e3)).toLocaleString(void 0, {
			weekday: "short",
			day: "numeric",
			month: "short",
			hour: "2-digit",
			minute: "2-digit"
		}), () => E(x).quote.text.trim()]), C(t, n);
	};
	n(en, (e) => {
		E(x).quote && e(tn);
	});
	var nn = A(en, 2), rn = (i) => {
		var a = Nt(), o = J(a);
		v(o, 19, () => E(x).files, (e, t) => t + ":" + e.name + (e.path ?? "") + (e.from?.join() ?? ""), (i, a) => {
			var o = jt(), s = J(o), l = (n) => {
				var r = Dt();
				e(() => t(r, "src", `data:${E(a).mime};base64,${E(a).data}`)), C(n, r);
			}, u = G(() => E(a).data && E(a).mime?.startsWith("image/")), d = (e) => {
				r(e, {
					name: "attach",
					size: 13
				});
			};
			n(s, (e) => {
				E(u) ? e(l) : e(d, -1);
			});
			var f = A(s), p = H(f, !0), m = A(f), h = (e) => {
				var t = Ot();
				C(e, t);
			}, g = G(() => Pe(E(a)));
			n(m, (e) => {
				E(g) && e(h);
			});
			var _ = A(m), v = (t) => {
				var n = kt(), r = H(n, !0);
				e((e) => c(r, e), [() => pe(E(a).size)]), C(t, n);
			};
			n(_, (e) => {
				E(a).size && e(v);
			});
			var y = A(_), b = (e) => {
				var t = At();
				C(e, t);
			};
			n(y, (e) => {
				E(a).from && e(b);
			});
			var x = A(y);
			B(o), e(() => {
				c(p, E(a).name), t(x, "aria-label", `Remove ${E(a).name}`);
			}), T("click", x, () => Ne(E(a))), C(i, o);
		});
		var s = A(o, 2), l = (t) => {
			var n = Mt(), r = H(n);
			e((e) => c(r, `${e ?? ""}: most servers take about 25 MB`), [() => pe(E(Fe))]), C(t, n);
		};
		n(s, (e) => {
			E(Fe) > 20971520 && e(l);
		}), B(a), C(i, a);
	};
	n(nn, (e) => {
		E(x).files.length && e(rn);
	});
	var an = A(nn, 2), on = (t) => {
		var n = Pt(), r = H(n, !0);
		e(() => c(r, d().error)), C(t, n);
	};
	n(an, (e) => {
		d().error && e(on);
	});
	var sn = A(an, 2), cn = (e) => {
		var t = Ft();
		C(e, t);
	};
	n(sn, (e) => {
		E(ne) && e(cn);
	});
	var ln = A(sn, 2), un = J(ln), dn = J(un), fn = A(dn, 2), pn = J(fn);
	r(pn, {
		name: "down",
		size: 14
	}), B(fn);
	var mn = A(fn, 2), hn = (t) => {
		var n = Lt(), r = J(n);
		v(r, 17, Ve, (e) => e.label, (t, n) => {
			var r = It(), i = J(r, !0), a = A(i), o = H(a, !0);
			B(r), e((e) => {
				c(i, E(n).label), c(o, e);
			}, [() => (/* @__PURE__ */ new Date(E(n).at * 1e3)).toLocaleString(void 0, {
				weekday: "short",
				hour: "2-digit",
				hourCycle: "h23",
				minute: "2-digit"
			})]), T("click", r, () => {
				Q(Y, !1), Re(E(n).at);
			}), C(t, r);
		});
		var i = A(r, 2), a = J(i);
		W(a);
		var o = A(a);
		B(i), B(n), T("keydown", a, (e) => {
			e.key === "Enter" && (e.preventDefault(), Be());
		}), h(a, () => E(X), (e) => Q(X, e)), T("click", o, Be), C(t, n);
	};
	n(mn, (e) => {
		E(Y) && e(hn);
	}), B(un);
	var gn = A(un, 2), _n = J(gn);
	r(_n, { name: "attach" }), B(gn);
	var vn = A(gn, 2), yn = J(vn);
	r(yn, { name: "note" }), B(vn);
	var bn = A(vn, 2);
	a(bn, (e) => Q(ie, e), () => E(ie));
	var xn = A(bn, 2), Sn = H(xn, !0), Cn = A(xn, 4), wn = (e) => {
		var t = Rt(), n = J(t);
		r(n, {
			name: "open",
			size: 15
		}), B(t), T("click", t, () => {
			d().inline = !1;
		}), C(e, t);
	};
	n(Cn, (e) => {
		g() && e(wn);
	});
	var Tn = A(Cn, 2), En = J(Tn);
	r(En, { name: "trash" }), B(Tn), B(ln), B(Ge), e((e) => {
		Ke = o(Ge, 1, "composer svelte-zp5xms", null, Ke, {
			inline: g(),
			over: E(ne)
		}), t(Ge, "aria-label", E(x).reply_to ? "Reply" : E(x).forward ? "Forward" : "New message"), Jt = o(qt, 1, "svelte-zp5xms", null, Jt, { on: E(O) !== null }), c(Yt, E(O) === null ? "Preview" : "Edit"), dn.disabled = d().sending, t(fn, "aria-expanded", E(Y)), c(Sn, e);
	}, [() => d().saving ? "Saving…" : d().savedAt ? `Draft saved ${new Date(d().savedAt).toLocaleTimeString(void 0, {
		hour: "2-digit",
		hourCycle: "h23",
		minute: "2-digit"
	})}` : ""]), T("keydown", Ge, Ue), w("dragover", Ge, (e) => {
		Ae(e) && (e.preventDefault(), e.stopPropagation(), Q(ne, !0));
	}, !0), w("dragleave", Ge, (e) => {
		e.currentTarget === e.target && Q(ne, !1);
	}), w("drop", Ge, je, !0), T("click", ft, () => ye("**")), T("click", pt, () => ye("*")), T("click", mt, () => ye("~~")), T("click", ht, xe), T("click", Ht, () => be("- ")), T("click", Ut, () => be("1. ")), T("click", Wt, () => be("> ")), T("click", Gt, () => ye("`")), T("click", qt, Se), T("click", dn, () => Re()), T("click", fn, () => Q(Y, !E(Y))), T("click", gn, () => E(ie)?.click()), T("click", vn, Oe), T("change", bn, (e) => {
		e.currentTarget.files && Te(e.currentTarget.files), e.currentTarget.value = "";
	}), T("click", Tn, He), C(i, Ge), L();
}
u([
	"keydown",
	"click",
	"change",
	"input"
]);
// plugins/stable/email/ui/src/find.ts
var Ht = "atlas-find";
function Ut(e) {
	let t = "", n = [];
	for (let r = 0; r < e.length; r++) {
		let i = e[r].toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
		for (let e of i) t += e, n.push(r);
	}
	return n.push(e.length), {
		s: t,
		at: n
	};
}
var Wt = class {
	marks = [];
	at = -1;
	clear() {
		let e = /* @__PURE__ */ new Set();
		for (let t of this.marks) {
			let n = t.parentNode;
			n && (n.replaceChild(t.ownerDocument.createTextNode(t.textContent ?? ""), t), e.add(n));
		}
		for (let t of e) t.normalize();
		this.marks = [], this.at = -1;
	}
	run(e, t) {
		this.clear();
		let n = Ut(t.trim()).s;
		if (!n) return 0;
		for (let t of e) {
			if (!t.body) continue;
			let e = t.createTreeWalker(t.body, NodeFilter.SHOW_TEXT, { acceptNode: (e) => e.parentElement?.closest("style, script, summary") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT }), r = [];
			for (let t = e.nextNode(); t; t = e.nextNode()) r.push(t);
			for (let e of r) {
				let { s: r, at: i } = Ut(e.data), a = [];
				for (let e = r.indexOf(n); e >= 0; e = r.indexOf(n, e + n.length)) a.push([i[e], i[e + n.length]]);
				let o = [];
				for (let [n, r] of a.reverse()) {
					let i = t.createRange();
					i.setStart(e, n), i.setEnd(e, r);
					let a = t.createElement("mark");
					a.className = Ht, i.surroundContents(a), o.unshift(a);
				}
				this.marks.push(...o);
			}
		}
		return this.marks.length;
	}
	step(e) {
		if (!this.marks.length) return;
		this.marks[this.at]?.classList.remove("cur"), this.at = (this.at + e + this.marks.length) % this.marks.length;
		let t = this.marks[this.at];
		t.classList.add("cur");
		for (let e = t.closest("details"); e; e = e.parentElement?.closest("details") ?? null) e.open = !0;
		return t;
	}
};
function Gt(e, t) {
	let n = t.ownerDocument.defaultView?.frameElement;
	if (!n) return;
	let r = e.getBoundingClientRect(), i = n.getBoundingClientRect().top + t.getBoundingClientRect().top - r.top + e.scrollTop;
	e.scrollTo({
		top: Math.max(0, i - e.clientHeight / 3),
		behavior: "smooth"
	});
}
// plugins/stable/email/ui/src/Reader.svelte
var Kt = d("<div class=\"loading svelte-j5oobt\"><div class=\"bar svelte-j5oobt\"></div><div class=\"bar short svelte-j5oobt\"></div><div class=\"bar svelte-j5oobt\"></div></div>"), qt = d("<div class=\"atlas-empty\"><p> </p><button class=\"atlas-btn\">Try again</button></div>"), Jt = d("<button class=\"tool svelte-j5oobt\" title=\"Back to the list (u)\"><!></button>"), Yt = d("<div class=\"menu svelte-j5oobt\" role=\"menu\" tabindex=\"-1\"><button role=\"menuitem\" class=\"svelte-j5oobt\"><!> To a note or a mail…</button> <button role=\"menuitem\" class=\"svelte-j5oobt\"><!> To an event…</button> <button role=\"menuitem\" class=\"svelte-j5oobt\"><!> Copy the link to paste</button></div>"), Xt = d("<button role=\"menuitem\" class=\"svelte-j5oobt\">Open the note</button>"), Zt = d("<button role=\"menuitem\" class=\"svelte-j5oobt\">Unsubscribe</button>"), Qt = d("<div class=\"menu svelte-j5oobt\" role=\"menu\" tabindex=\"-1\"><!> <button role=\"menuitem\" class=\"svelte-j5oobt\">Mark important</button> <button role=\"menuitem\" class=\"svelte-j5oobt\">Not important…</button> <!> <button role=\"menuitem\" class=\"svelte-j5oobt\">Make a task</button> <button role=\"menuitem\" class=\"svelte-j5oobt\">Expand all (;)</button></div>"), $t = d("<span class=\"chip svelte-j5oobt\"> </span>"), en = d("<button class=\"link svelte-j5oobt\">Unsubscribe</button>"), tn = d("<button><!> </button>"), nn = d("<div class=\"linked svelte-j5oobt\" aria-label=\"Linked\"><span class=\"faint svelte-j5oobt\"><!> Linked</span> <!></div>"), rn = d("<div class=\"find svelte-j5oobt\" role=\"search\"><!> <input placeholder=\"Find in this conversation\" aria-label=\"Find in this conversation\" class=\"svelte-j5oobt\"/> <span class=\"faint count svelte-j5oobt\"> </span> <button class=\"tool svelte-j5oobt\" title=\"Previous (⇧Enter)\"><!></button> <button class=\"tool svelte-j5oobt\" title=\"Next (Enter)\"><!></button> <button class=\"tool svelte-j5oobt\" title=\"Close (Esc)\"><!></button></div>"), an = d("<span class=\"addr svelte-j5oobt\"> </span>"), on = d("<span class=\"snip svelte-j5oobt\"> </span>"), sn = d("<span> </span>"), cn = d("<button class=\"atlas-btn\">Edit the draft</button>"), ln = d("<button class=\"mini svelte-j5oobt\" title=\"Reply (r)\"><!></button> <button class=\"mini svelte-j5oobt\" title=\"Reply all (a)\"><!></button> <button class=\"mini svelte-j5oobt\" title=\"Forward (f)\"><!></button>", 1), un = d("<div class=\"atlas-notice error\"> </div>"), dn = d("<div class=\"remote svelte-j5oobt\" role=\"status\"><!> <span> </span> <button class=\"link svelte-j5oobt\">Show</button> <button class=\"link svelte-j5oobt\"> </button></div>"), fn = d("<div class=\"fwd svelte-j5oobt\"><div class=\"fwdhead svelte-j5oobt\"><b>Forwarded:</b> </div> <!></div>"), pn = d("<div class=\"file svelte-j5oobt\"><button class=\"fopen svelte-j5oobt\" title=\"Open in Atlas\"><!><span class=\"fname svelte-j5oobt\"> </span><span class=\"faint svelte-j5oobt\"> </span></button> <button class=\"mini svelte-j5oobt\" title=\"Save into the vault…\"><!></button></div>"), mn = d("<div class=\"files svelte-j5oobt\"></div>"), hn = d("<!> <!> <!> <!> <!>", 1), gn = d("<div class=\"loading svelte-j5oobt\"><div class=\"bar svelte-j5oobt\"></div></div>"), _n = d("<div class=\"detail svelte-j5oobt\"><div class=\"to svelte-j5oobt\" role=\"presentation\"><!> <!> <span class=\"faint svelte-j5oobt\"> </span> <span class=\"grow svelte-j5oobt\"></span> <span class=\"acts svelte-j5oobt\"><!> <button class=\"mini svelte-j5oobt\"><!></button></span></div> <!></div>"), vn = d("<article><button class=\"head svelte-j5oobt\"><span class=\"avatar svelte-j5oobt\"> </span> <span class=\"from svelte-j5oobt\"><b class=\"svelte-j5oobt\"> </b><!></span> <!> <span class=\"when svelte-j5oobt\"><!> </span></button> <!></article>"), yn = d("<div class=\"quick svelte-j5oobt\"><button class=\"atlas-btn svelte-j5oobt\"><!> Reply</button> <button class=\"atlas-btn svelte-j5oobt\"><!> Reply all</button> <button class=\"atlas-btn svelte-j5oobt\"><!> Forward</button> <button class=\"atlas-btn svelte-j5oobt\" title=\"A meeting with everyone in this conversation (the Calendar's editor)\"><!> Meeting</button></div>"), bn = d("<header class=\"top svelte-j5oobt\"><div class=\"tools svelte-j5oobt\" role=\"toolbar\" aria-label=\"Conversation actions\"><!> <button class=\"tool svelte-j5oobt\" title=\"Archive (e)\"><!></button> <button class=\"tool svelte-j5oobt\"><!></button> <button class=\"tool svelte-j5oobt\"><!></button> <span class=\"sep svelte-j5oobt\"></span> <button class=\"tool svelte-j5oobt\" title=\"Mark unread (⇧U)\"><!></button> <button class=\"tool svelte-j5oobt\" title=\"Snooze (h)\"><!></button> <button class=\"tool svelte-j5oobt\" title=\"Move to (v)\"><!></button> <button class=\"tool svelte-j5oobt\" title=\"Label (l)\"><!></button> <span class=\"grow svelte-j5oobt\"></span> <button><!></button> <div class=\"menu-wrap svelte-j5oobt\"><button class=\"tool labelled svelte-j5oobt\" title=\"Link this conversation to a note or an event\"><!><span class=\"svelte-j5oobt\">Link</span></button> <!></div> <div class=\"menu-wrap svelte-j5oobt\"><button class=\"tool svelte-j5oobt\" title=\"More\"><!></button> <!></div></div> <h2 class=\"subject svelte-j5oobt\"> <button><!></button></h2> <div class=\"meta svelte-j5oobt\"><!> <span class=\"faint svelte-j5oobt\"> </span> <!></div> <!> <!></header> <div class=\"cards svelte-j5oobt\"></div> <div class=\"answer svelte-j5oobt\"><!></div>", 1), xn = d("<div class=\"atlas-empty nothing svelte-j5oobt\"><!> <p class=\"svelte-j5oobt\"> </p> <p class=\"faint svelte-j5oobt\">j / k to move, Enter to open, c to write, ? for every key.</p></div>"), Sn = d("<section class=\"reader svelte-j5oobt\" aria-label=\"The conversation\"><!></section>"), Cn = {
	hash: "svelte-j5oobt",
	code: ".reader.svelte-j5oobt {height:100%;overflow-y:auto;display:flex;flex-direction:column;box-sizing:border-box;}.top.svelte-j5oobt {position:sticky;top:0;z-index:2;background:var(--bg);padding:8px 20px 10px;border-bottom:1px solid var(--border);display:grid;gap:6px;}.tools.svelte-j5oobt {display:flex;align-items:center;gap:2px;margin-left:-6px;}.tool.svelte-j5oobt {all:unset;cursor:pointer;padding:6px;border-radius:var(--radius-sm);color:var(--text-muted);min-width:24px;min-height:24px;display:grid;place-items:center;}.tool.svelte-j5oobt:hover {background:var(--bg-hover);color:var(--text);}.tool.on.svelte-j5oobt {color:var(--accent);}.tool.svelte-j5oobt:focus-visible, .head.svelte-j5oobt:focus-visible, .mini.svelte-j5oobt:focus-visible, .fopen.svelte-j5oobt:focus-visible, .star.svelte-j5oobt:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}.sep.svelte-j5oobt {width:1px;height:18px;background:var(--border-strong);margin:0 4px;}.grow.svelte-j5oobt {flex:1;}.subject.svelte-j5oobt {margin:0;font-size:1.32em;line-height:1.3;font-weight:600;color:var(--heading);display:flex;gap:8px;align-items:flex-start;overflow-wrap:anywhere;}.star.svelte-j5oobt {all:unset;cursor:pointer;color:var(--text-faint);padding:3px;border-radius:var(--radius-sm);margin-top:1px;}.star.on.svelte-j5oobt {color:var(--yellow);}.meta.svelte-j5oobt {display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;font-size:0.88em;}.chip.svelte-j5oobt {font-size:0.9em;padding:0 7px;border-radius:999px;background:hsl(var(--h) 60% 50% / 0.16);}.faint.svelte-j5oobt {color:var(--text-faint);}.link.svelte-j5oobt {all:unset;cursor:pointer;color:var(--accent);}.link.svelte-j5oobt:hover {text-decoration:underline;}.find.svelte-j5oobt {display:flex;align-items:center;gap:4px;padding:3px 4px 3px 10px;border:1px solid var(--border-strong);border-radius:var(--radius);background:var(--bg-alt);color:var(--text-muted);}.find.svelte-j5oobt input:where(.svelte-j5oobt) {all:unset;flex:1;min-width:0;padding:4px 4px;color:var(--text);}.find.svelte-j5oobt .count:where(.svelte-j5oobt) {font-size:0.85em;white-space:nowrap;}.find.svelte-j5oobt .tool:where(.svelte-j5oobt):disabled {opacity:0.4;cursor:default;}.menu-wrap.svelte-j5oobt {position:relative;}.tool.labelled.svelte-j5oobt {display:inline-flex;gap:5px;padding:5px 9px;border:1px solid var(--border);color:var(--text);}.tool.labelled.svelte-j5oobt span:where(.svelte-j5oobt) {font-size:0.88em;}.linked.svelte-j5oobt {display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:6px;font-size:0.86em;}.linked.svelte-j5oobt .faint:where(.svelte-j5oobt) {display:inline-flex;gap:4px;align-items:center;}.lchip.svelte-j5oobt {all:unset;cursor:pointer;display:inline-flex;gap:5px;align-items:center;padding:2px 9px;border-radius:999px;border:1px solid var(--border);color:var(--text);max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.lchip.svelte-j5oobt:hover {background:var(--bg-hover);}.lchip.event.svelte-j5oobt {border-color:color-mix(in srgb, var(--accent) 50%, var(--border));}.menu.svelte-j5oobt {position:absolute;right:0;top:100%;z-index:5;min-width:200px;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, var(--shadow-sm));padding:4px;display:grid;}.menu.svelte-j5oobt button:where(.svelte-j5oobt) {all:unset;cursor:pointer;padding:7px 10px;border-radius:var(--radius-sm);}.menu.svelte-j5oobt button:where(.svelte-j5oobt):hover {background:var(--bg-hover);}.menu.svelte-j5oobt button:where(.svelte-j5oobt) {display:flex;align-items:center;gap:8px;}.cards.svelte-j5oobt {padding:12px 16px;display:grid;gap:8px;}.card.svelte-j5oobt {border:1px solid var(--border);border-radius:var(--radius);background:var(--bg-alt);overflow:hidden;}.card.open.svelte-j5oobt {background:var(--bg);box-shadow:var(--shadow-sm);}.card.draft.svelte-j5oobt {border-color:color-mix(in srgb, var(--red) 40%, transparent);}.head.svelte-j5oobt {all:unset;box-sizing:border-box;width:100%;display:flex;align-items:center;gap:10px;padding:9px 14px;cursor:pointer;min-width:0;}.head.svelte-j5oobt:hover {background:var(--bg-hover);}.avatar.svelte-j5oobt {flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:600;color:#fff;background:hsl(var(--h) 45% 46%);}.from.svelte-j5oobt {display:flex;gap:8px;align-items:baseline;min-width:0;flex:0 1 auto;white-space:nowrap;}.unread.svelte-j5oobt .from:where(.svelte-j5oobt) b:where(.svelte-j5oobt) {color:var(--heading);}.addr.svelte-j5oobt {color:var(--text-faint);font-size:0.86em;overflow:hidden;text-overflow:ellipsis;}.snip.svelte-j5oobt {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text-muted);}.when.svelte-j5oobt {margin-left:auto;flex:none;color:var(--text-muted);font-size:0.85em;display:flex;gap:5px;align-items:center;}.detail.svelte-j5oobt {padding:0 16px 14px 54px;display:grid;gap:10px;}\n  /* a message's buttons stay one group (Delete beside Edit the draft), the row wrapping before them, never inside */.acts.svelte-j5oobt {display:inline-flex;align-items:center;gap:4px;flex-shrink:0;margin-left:auto;}.to.svelte-j5oobt {display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center;font-size:0.86em;color:var(--text-muted);}.mini.svelte-j5oobt {all:unset;cursor:pointer;padding:5px;border-radius:var(--radius-sm);color:var(--text-muted);display:grid;place-items:center;min-width:24px;min-height:24px;}.mini.svelte-j5oobt:hover {background:var(--bg-hover);color:var(--text);}.remote.svelte-j5oobt {display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;padding:7px 10px;border-radius:var(--radius-sm);background:var(--bg-hover);font-size:0.86em;color:var(--text-muted);}.fwd.svelte-j5oobt {border-left:3px solid var(--border-strong);padding-left:12px;display:grid;gap:6px;}.fwdhead.svelte-j5oobt {font-size:0.86em;color:var(--text-muted);}.files.svelte-j5oobt {display:flex;flex-wrap:wrap;gap:8px;}.file.svelte-j5oobt {display:flex;align-items:center;border:1px solid var(--border-strong);border-radius:var(--radius);background:var(--bg-alt);}.fopen.svelte-j5oobt {all:unset;cursor:pointer;display:flex;gap:8px;align-items:center;padding:7px 10px;max-width:280px;}.fopen.svelte-j5oobt:hover {color:var(--accent);}.fname.svelte-j5oobt {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;}.fopen.svelte-j5oobt .faint:where(.svelte-j5oobt) {white-space:nowrap;flex:none;font-size:0.86em;}.answer.svelte-j5oobt {padding:4px 16px 24px 16px;}.quick.svelte-j5oobt {display:flex;gap:8px;flex-wrap:wrap;padding-left:38px;}.quick.svelte-j5oobt .atlas-btn:where(.svelte-j5oobt) {display:inline-flex;gap:6px;align-items:center;}.nothing.svelte-j5oobt {margin:auto;display:grid;justify-items:center;gap:6px;color:var(--text-faint);text-align:center;padding:40px;}.nothing.svelte-j5oobt p:where(.svelte-j5oobt) {margin:0;}.loading.svelte-j5oobt {padding:24px;display:grid;gap:12px;}.bar.svelte-j5oobt {height:12px;border-radius:4px;background:var(--bg-hover);}.bar.short.svelte-j5oobt {width:40%;}\n  @container (max-width: 560px) {.detail.svelte-j5oobt {padding-left:14px;}.quick.svelte-j5oobt {padding-left:0;}.top.svelte-j5oobt {padding:6px 12px 8px;}.cards.svelte-j5oobt {padding:8px;} }"
};
function wn(i, u) {
	re(u, !0), l(i, Cn);
	let d = b(u, "narrow", 3, !1), f = G(() => u.mail.open), p = M(X([])), m = M(X([])), _ = M(!1), x = -1;
	F(() => {
		if (!E(f) || E(f).thread === x) return;
		x = E(f).thread;
		let e = E(f).messages.at(-1);
		Q(p, E(f).messages.filter((t) => !t.seen || t.draft || t === e).map((e) => e.id), !0), Q(m, [], !0);
	}), F(() => {
		E(f)?.thread, E(f)?.saved, u.mail.loadLinked();
	}), F(() => {
		let e, t = u.mail.atlas.onFilesChanged((t) => {
			t.some((e) => e.endsWith(".md")) && (clearTimeout(e), e = setTimeout(() => void u.mail.loadLinked(), 400));
		});
		return () => {
			clearTimeout(e), t();
		};
	});
	let S = M(!1), D = (e) => e.split("/").pop()?.replace(/\.md$/i, "") ?? e, O = M(void 0), k = M(!1), j = M(""), N = M(void 0), P = M(0), R = M(0), V = new Wt(), U;
	function q() {
		E(f) && (ue(!0), Q(k, !0), requestAnimationFrame(() => {
			E(N)?.focus(), E(N)?.select();
		}), E(j) && setTimeout(ie, 300));
	}
	function Y() {
		return Array.from(E(O)?.querySelectorAll("iframe") ?? []).map((e) => e.contentDocument).filter((e) => !!e);
	}
	function ie() {
		Q(P, V.run(Y(), E(j)), !0), Q(R, 0), E(P) && oe(1);
	}
	function oe(e) {
		let t = V.step(e);
		t && E(O) && (Q(R, V.at + 1), Gt(E(O), t));
	}
	function se() {
		V.clear(), Q(k, !1), Q(P, 0);
	}
	function ce(e) {
		e.stopPropagation(), e.key === "Enter" ? (e.preventDefault(), clearTimeout(U), !E(P) || V.marks[0]?.isConnected === !1 ? ie() : oe(e.shiftKey ? -1 : 1)) : e.key === "Escape" ? (e.preventDefault(), se()) : (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f" && (e.preventDefault(), E(N)?.select());
	}
	F(() => (E(f)?.thread, () => {
		E(k) && se();
	}));
	function ue(e) {
		E(f) && Q(p, e ? E(f).messages.map((e) => e.id) : [E(f).messages.at(-1).id], !0);
	}
	let de = (e) => Q(p, E(p).includes(e) ? E(p).filter((t) => t !== e) : [...E(p), e], !0), $ = G(() => u.mail.own), he = (e) => e.map((e) => E($).includes(e.addr.toLowerCase()) ? "me" : e.name || e.addr).join(", "), ge = M(X([]));
	function _e(e, t, n) {
		let r = `${t}:${n}`;
		return e.length <= 4 || E(ge).includes(r) ? he(e) : `${he(e.slice(0, 3))} and ${e.length - 3} more`;
	}
	let ve = G(() => u.mail.composers.find((e) => e.inline)), ye = G(() => E(f) ? u.mail.rows.find((e) => e.thread === E(f).thread) : void 0), be = G(() => !!E(f)?.messages.some((e) => e.flagged)), xe = G(() => E(f)?.messages.findLast((e) => e.unsubscribe)?.unsubscribe ? E(f)?.messages.findLast((e) => e.unsubscribe) : void 0), Se = G(() => E(f)?.messages.at(-1)?.folder_role ?? null);
	async function Ce(e, t, n = !0) {
		try {
			let r = await u.mail.call("attachment", {
				id: e.id,
				part: t.part,
				name: t.name
			});
			u.mail.atlas.open(r.path, void 0, { beside: n });
		} catch (e) {
			u.mail.toast(`Cannot open ${t.name}: ${e.message}`, "error");
		}
	}
	async function we(e, t) {
		let n = await ee(u.mail.atlas, `Save ${t.name} into which vault folder?`, "attachments");
		if (n) try {
			let r = await u.mail.call("attachment", {
				id: e.id,
				part: t.part,
				name: t.name,
				to: n
			});
			u.mail.toast(`Saved ${r.path}`, "success", { action: {
				label: "Open",
				run: () => u.mail.atlas.open(r.path, void 0, { beside: !0 })
			} });
		} catch (e) {
			u.mail.toast(`Cannot save ${t.name}: ${e.message}`, "error");
		}
	}
	async function Te(e) {
		let t = e.from[0]?.addr;
		if (!t) return;
		let n = E(f);
		try {
			await u.mail.call("allow_remote", { sender: t });
		} catch (e) {
			u.mail.toast(`Pictures from ${t} could not be allowed: ${e.message}`, "error");
			return;
		}
		n && E(f) === n && (Q(m, [...E(m), ...n.messages.filter((e) => e.from[0]?.addr === t).map((e) => e.id)], !0), u.mail.toast(`Pictures from ${t} are shown from now on`));
	}
	async function Ee() {
		if (E(xe) && await le(u.mail.atlas, `Unsubscribe from ${E(xe).from[0]?.name || E(xe).from[0]?.addr}?`, { ok: "Unsubscribe" })) try {
			let e = await u.mail.call("unsubscribe", { id: E(xe).id });
			e.open ? u.mail.atlas.openLink ? u.mail.atlas.openLink(e.open) : window.open(e.open, "_blank") : u.mail.toast(e.done === "mail" ? "Unsubscribe mail sent" : "Unsubscribed", "success");
		} catch (e) {
			u.mail.toast(`Could not unsubscribe: ${e.message}`, "error");
		}
	}
	let De = (e) => e.startsWith("image/") ? "image" : e === "text/calendar" ? "calendar" : "attach";
	var Oe = {
		find: q,
		expandAll: ue
	}, ke = Sn(), Ae = J(ke), je = (e) => {
		var t = Kt();
		C(e, t);
	}, Me = (t) => {
		var n = qt(), r = J(n), i = H(r, !0), a = A(r);
		B(n), e(() => c(i, u.mail.readError)), T("click", a, () => u.mail.openId && u.mail.read(u.mail.openId)), C(t, n);
	}, Ne = (i) => {
		var l = bn(), b = Z(l), x = J(b), O = J(x), M = (e) => {
			var t = Jt(), n = J(t);
			r(n, { name: "back" }), B(t), T("click", t, function(...e) {
				u.onback?.apply(this, e);
			}), C(e, t);
		};
		n(O, (e) => {
			d() && e(M);
		});
		var F = A(O, 2), L = J(F);
		r(L, { name: "archive" }), B(F);
		var V = A(F, 2), ee = J(V);
		r(ee, { name: "trash" }), B(V);
		var q = A(V, 2), Y = J(q);
		r(Y, { name: "spam" }), B(q);
		var X = A(q, 4), re = J(X);
		r(re, { name: "unread" }), B(X);
		var le = A(X, 2), he = J(le);
		r(he, { name: "clock" }), B(le);
		var Oe = A(le, 2), ke = J(Oe);
		r(ke, { name: "folder" }), B(Oe);
		var Ae = A(Oe, 2), je = J(Ae);
		r(je, { name: "label" }), B(Ae);
		var Me = A(Ae, 4);
		let Ne;
		var Pe = J(Me);
		r(Pe, { name: "note" }), B(Me);
		var Fe = A(Me, 2), Ie = J(Fe), Le = J(Ie);
		r(Le, { name: "link" }), K(), B(Ie);
		var Re = A(Ie, 2), ze = (e) => {
			var t = Yt(), n = J(t), i = J(n);
			r(i, {
				name: "note",
				size: 14
			}), K(), B(n);
			var a = A(n, 2), o = J(a);
			r(o, {
				name: "calendar",
				size: 14
			}), K(), B(a);
			var s = A(a, 2), c = J(s);
			r(c, {
				name: "attach",
				size: 14
			}), K(), B(s), B(t), w("mouseleave", t, () => Q(S, !1)), T("click", n, () => {
				Q(S, !1), u.mail.linkToNote();
			}), T("click", a, () => {
				Q(S, !1), u.mail.linkToEvent();
			}), T("click", s, () => {
				Q(S, !1), u.mail.copyLink();
			}), C(e, t);
		};
		n(Re, (e) => {
			E(S) && e(ze);
		}), B(Fe);
		var Be = A(Fe, 2), Ve = J(Be), He = J(Ve);
		r(He, { name: "more" }), B(Ve);
		var Ue = A(Ve, 2), We = (e) => {
			var t = Qt(), r = J(t), i = (e) => {
				var t = Xt();
				T("click", t, () => {
					Q(_, !1), u.mail.atlas.open(E(f).saved, void 0, { beside: !0 });
				}), C(e, t);
			};
			n(r, (e) => {
				E(f).saved && e(i);
			});
			var a = A(r, 2), o = A(a, 2), s = A(o, 2), c = (e) => {
				var t = Zt();
				T("click", t, () => {
					Q(_, !1), Ee();
				}), C(e, t);
			};
			n(s, (e) => {
				E(xe) && e(c);
			});
			var l = A(s, 2), d = A(l, 2);
			B(t), w("mouseleave", t, () => Q(_, !1)), T("click", a, () => {
				Q(_, !1), u.mail.importance(!0);
			}), T("click", o, () => {
				Q(_, !1), u.mail.importance(!1);
			}), T("click", l, () => {
				Q(_, !1), u.mail.atlas.capture(`- [ ] ${E(f).subject} (mail from ${y(E(f).messages.at(-1)?.from[0], E($))})`), u.mail.toast("Added a task to today's log");
			}), T("click", d, () => {
				Q(_, !1), ue(!0);
			}), C(e, t);
		};
		n(Ue, (e) => {
			E(_) && e(We);
		}), B(Be), B(x);
		var Ge = A(x, 2), Ke = J(Ge), qe = A(Ke);
		let Je;
		var Ye = J(qe);
		r(Ye, {
			name: "star",
			size: 18,
			get filled() {
				return E(be);
			}
		}), B(qe), B(Ge);
		var Xe = A(Ge, 2), Ze = J(Xe), Qe = (t) => {
			var n = s(), r = Z(n);
			v(r, 16, () => E(ye).labels, (e) => e, (t, n) => {
				var r = $t();
				let i;
				var a = H(r, !0);
				e((e, t) => {
					i = g(r, "", i, { "--h": e }), c(a, t);
				}, [() => te(n), () => n.replace(/^\$/, "")]), C(t, r);
			}), C(t, n);
		};
		n(Ze, (e) => {
			E(ye) && e(Qe);
		});
		var $e = A(Ze, 2), et = H($e, !0), tt = A($e, 2), nt = (e) => {
			var t = en();
			T("click", t, Ee), C(e, t);
		};
		n(tt, (e) => {
			E(xe) && e(nt);
		}), B(Xe);
		var rt = A(Xe, 2), it = (n) => {
			var i = nn(), a = J(i), s = J(a);
			r(s, {
				name: "link",
				size: 13
			}), K(), B(a);
			var l = A(a, 2);
			v(l, 17, () => u.mail.linked, (e) => e.source, (n, i) => {
				var a = tn();
				let s;
				var l = J(a);
				{
					let e = G(() => E(i).kind === "event" ? "calendar" : E(i).kind === "mail" ? "inbox" : "note");
					r(l, {
						get name() {
							return E(e);
						},
						size: 13
					});
				}
				var d = A(l, 1, !0);
				B(a), e((e) => {
					s = o(a, 1, "lchip svelte-j5oobt", null, s, { event: E(i).kind === "event" }), t(a, "title", E(i).context || E(i).source), c(d, e);
				}, [() => D(E(i).source)]), T("click", a, () => void u.mail.openLinked(E(i).source, E(i).line || void 0)), C(n, a);
			}), B(i), C(n, i);
		};
		n(rt, (e) => {
			u.mail.linked.length && e(it);
		});
		var at = A(rt, 2), ot = (t) => {
			var n = rn(), i = J(n);
			r(i, {
				name: "search",
				size: 14
			});
			var o = A(i, 2);
			W(o), a(o, (e) => Q(N, e), () => E(N));
			var s = A(o, 2), l = H(s, !0), u = A(s, 2), d = J(u);
			r(d, {
				name: "up",
				size: 14
			}), B(u);
			var f = A(u, 2), p = J(f);
			r(p, {
				name: "down",
				size: 14
			}), B(f);
			var m = A(f, 2), g = J(m);
			r(g, {
				name: "x",
				size: 14
			}), B(m), B(n), e((e) => {
				c(l, e), u.disabled = !E(P), f.disabled = !E(P);
			}, [() => E(j).trim() ? E(P) ? `${E(R)} of ${E(P)}` : "No match" : ""]), T("input", o, () => {
				clearTimeout(U), U = setTimeout(ie, 150);
			}), T("keydown", o, ce), h(o, () => E(j), (e) => Q(j, e)), T("click", u, () => oe(-1)), T("click", f, () => oe(1)), T("click", m, se), C(t, n);
		};
		n(at, (e) => {
			E(k) && e(ot);
		}), B(b);
		var st = A(b, 2);
		v(st, 21, () => E(f).messages, (e) => e.id, (i, a) => {
			let s = G(() => E(p).includes(E(a).id)), l = G(() => !!E(a).body?.remote_allowed || E(m).includes(E(a).id));
			var d = vn();
			let f;
			var h = J(d), _ = J(h);
			let b;
			var x = H(_, !0), S = A(_, 2), w = J(S), D = H(w, !0), O = A(w), k = (t) => {
				var n = an(), r = H(n, !0);
				e(() => c(r, E(a).from[0]?.addr)), C(t, n);
			};
			n(O, (e) => {
				E(s) && !E(a).draft && e(k);
			}), B(S);
			var j = A(S, 2), M = (t) => {
				var n = on(), r = H(n, !0);
				e((e) => c(r, e), [() => E(a).snippet || E(a).body?.text?.slice(0, 160)]), C(t, n);
			};
			n(j, (e) => {
				E(s) || e(M);
			});
			var N = A(j, 2), P = J(N), F = (e) => {
				r(e, {
					name: "attach",
					size: 13
				});
			};
			n(P, (e) => {
				E(a).has_attachments && e(F);
			});
			var L = A(P, 1, !0);
			B(N), B(h);
			var R = A(h, 2), V = (i) => {
				var o = _n(), s = J(o), d = J(s), f = (t) => {
					var n = sn(), r = H(n);
					e((e) => c(r, `to ${e ?? ""}`), [() => _e(E(a).to, E(a).id, "to")]), C(t, n);
				};
				n(d, (e) => {
					E(a).to.length && e(f);
				});
				var p = A(d, 2), h = (t) => {
					var n = sn(), r = H(n);
					e((e) => c(r, `cc ${e ?? ""}`), [() => _e(E(a).cc, E(a).id, "cc")]), C(t, n);
				};
				n(p, (e) => {
					E(a).cc.length && e(h);
				});
				var g = A(p, 2), _ = H(g, !0), y = A(g, 4), b = J(y), x = (e) => {
					var t = cn();
					T("click", t, () => u.mail.editDraft(E(a).id)), C(e, t);
				}, S = (e) => {
					var t = ln(), n = Z(t), i = J(n);
					r(i, {
						name: "reply",
						size: 15
					}), B(n);
					var o = A(n, 2), s = J(o);
					r(s, {
						name: "replyall",
						size: 15
					}), B(o);
					var c = A(o, 2), l = J(c);
					r(l, {
						name: "forward",
						size: 15
					}), B(c), T("click", n, () => u.mail.reply("reply", E(a).id)), T("click", o, () => u.mail.reply("all", E(a).id)), T("click", c, () => u.mail.reply("forward", E(a).id)), C(e, t);
				};
				n(b, (e) => {
					E(a).draft ? e(x) : e(S, -1);
				});
				var w = A(b, 2), D = J(w);
				r(D, {
					name: "trash",
					size: 15
				}), B(w), B(y), B(s);
				var O = A(s, 2), k = (t) => {
					var n = un(), r = H(n, !0);
					e(() => c(r, E(a).error)), C(t, n);
				}, j = (t) => {
					var i = hn(), o = Z(i), s = (t) => {
						var n = dn(), i = J(n);
						r(i, {
							name: "lock",
							size: 14
						});
						var o = A(i, 2), s = H(o), l = A(o, 2), u = A(l, 2), d = H(u);
						B(n), e(() => {
							c(s, `${E(a).body.remote ?? ""} remote picture${E(a).body.remote === 1 ? "" : "s"} blocked (they can tell the sender you read it).`), c(d, `Always from ${E(a).from[0]?.addr ?? ""}`);
						}), T("click", l, () => Q(m, [...E(m), E(a).id], !0)), T("click", u, () => Te(E(a))), C(t, n);
					};
					n(o, (e) => {
						E(a).body.remote && !E(l) && e(s);
					});
					var d = A(o, 2), f = (e) => {
						lt(e, {
							get mail() {
								return u.mail;
							},
							get id() {
								return E(a).id;
							},
							get invite() {
								return E(a).body.invite;
							}
						});
					};
					n(d, (e) => {
						E(a).body.invite && e(f);
					});
					var p = A(d, 2);
					ae(p, {
						get html() {
							return E(a).body.html;
						},
						get plain() {
							return E(a).body.plain;
						},
						get remote() {
							return E(l);
						},
						get atlas() {
							return u.mail.atlas;
						}
					});
					var h = A(p, 2);
					v(h, 17, () => E(a).body.forwarded, me, (t, n) => {
						var r = fn(), i = J(r), a = A(J(i));
						B(i);
						var o = A(i, 2);
						ae(o, {
							get html() {
								return E(n).html;
							},
							get plain() {
								return E(n).plain;
							},
							get remote() {
								return E(l);
							},
							get atlas() {
								return u.mail.atlas;
							}
						}), B(r), e((e, t) => c(a, ` ${E(n).subject ?? ""} · ${e ?? ""} · ${t ?? ""}`), [() => E(n).from.map(I).join(", "), () => fe(E(n).date)]), C(t, r);
					});
					var g = A(h, 2), _ = (t) => {
						var n = mn();
						v(n, 21, () => E(a).body.attachments, (e) => e.part, (t, n) => {
							var i = pn(), o = J(i), s = J(o);
							{
								let e = G(() => De(E(n).mime));
								r(s, { get name() {
									return E(e);
								} });
							}
							var l = A(s), u = H(l, !0), d = A(l), f = H(d, !0);
							B(o);
							var p = A(o, 2), m = J(p);
							r(m, {
								name: "save",
								size: 14
							}), B(p), B(i), e((e) => {
								c(u, E(n).name), c(f, e);
							}, [() => pe(E(n).size)]), T("click", o, () => Ce(E(a), E(n))), T("click", p, () => we(E(a), E(n))), C(t, i);
						}), B(n), C(t, n);
					};
					n(g, (e) => {
						E(a).body.attachments.length && e(_);
					}), C(t, i);
				}, M = (e) => {
					var t = gn();
					C(e, t);
				};
				n(O, (e) => {
					E(a).error ? e(k) : E(a).body ? e(j, 1) : e(M, -1);
				}), B(o), e((e) => {
					c(_, e), t(w, "title", E(a).draft ? "Delete this draft" : "Delete this message only");
				}, [() => ne(E(a).date)]), T("click", s, () => Q(ge, [
					...E(ge),
					`${E(a).id}:to`,
					`${E(a).id}:cc`
				], !0)), T("click", w, () => u.mail.trashMessage(E(a).id)), C(i, o);
			};
			n(R, (e) => {
				E(s) && e(V);
			}), B(d), e((e, n, r, i, l) => {
				f = o(d, 1, "card svelte-j5oobt", null, f, {
					open: E(s),
					unread: !E(a).seen,
					draft: E(a).draft
				}), t(h, "aria-expanded", E(s)), b = g(_, "", b, { "--h": e }), c(x, n), c(D, r), t(N, "title", i), c(L, l);
			}, [
				() => te(E(a).from[0]?.addr ?? ""),
				() => z(E(a).from[0]),
				() => E(a).draft ? "Draft" : y(E(a).from[0], E($)),
				() => ne(E(a).date),
				() => fe(E(a).date)
			]), T("click", h, () => de(E(a).id)), C(i, d);
		}), B(st);
		var ct = A(st, 2), ut = J(ct), dt = (e) => {
			Vt(e, {
				get mail() {
					return u.mail;
				},
				get c() {
					return E(ve);
				},
				inline: !0
			});
		}, ft = (e) => {
			var t = yn(), n = J(t), i = J(n);
			r(i, {
				name: "reply",
				size: 15
			}), K(), B(n);
			var a = A(n, 2), o = J(a);
			r(o, {
				name: "replyall",
				size: 15
			}), K(), B(a);
			var s = A(a, 2), c = J(s);
			r(c, {
				name: "forward",
				size: 15
			}), K(), B(s);
			var l = A(s, 2), d = J(l);
			r(d, {
				name: "calendar",
				size: 15
			}), K(), B(l), B(t), T("click", n, () => u.mail.reply("reply")), T("click", a, () => u.mail.reply("all")), T("click", s, () => u.mail.reply("forward")), T("click", l, () => u.mail.meeting()), C(e, t);
		};
		n(ut, (e) => {
			E(ve) ? e(dt) : e(ft, -1);
		}), B(ct), e((e) => {
			t(V, "title", E(Se) === "trash" ? "Delete for good" : "Delete (#)"), t(q, "title", E(Se) === "junk" ? "Not spam" : "Spam (!)"), Ne = o(Me, 1, "tool svelte-j5oobt", null, Ne, { on: !!E(f).saved }), t(Me, "title", E(f).saved ? `Saved as ${E(f).saved} — save again to add new messages` : "Save as note (⇧N)"), t(Ie, "aria-expanded", E(S)), t(Ve, "aria-expanded", E(_)), c(Ke, `${(E(f).subject || "(no subject)") ?? ""} `), Je = o(qe, 1, "star svelte-j5oobt", null, Je, { on: E(be) }), t(qe, "title", E(be) ? "Unstar (s)" : "Star (s)"), t(qe, "aria-pressed", E(be)), c(et, e);
		}, [() => `${E(f).messages.length} message${E(f).messages.length === 1 ? "" : "s"}${E(f).messages.at(-1)?.folder_label ? ` · ${E(f).messages.at(-1)?.folder_label}` : ""}`]), T("click", F, () => u.mail.archive()), T("click", V, () => u.mail.trash()), T("click", q, () => u.mail.spam()), T("click", X, () => u.mail.toggleRead()), T("click", le, () => u.onpick("snooze")), T("click", Oe, () => u.onpick("move")), T("click", Ae, () => u.onpick("label")), T("click", Me, () => u.mail.saveNote()), T("click", Ie, () => Q(S, !E(S))), T("click", Ve, () => Q(_, !E(_))), T("click", qe, () => u.mail.toggleStar()), C(i, l);
	}, Pe = (t) => {
		var n = xn(), i = J(n);
		r(i, {
			name: "inbox",
			size: 40
		});
		var a = A(i, 2), o = H(a, !0);
		K(2), B(n), e(() => c(o, u.mail.rows.length ? "Choose a conversation to read it." : "Nothing here.")), C(t, n);
	};
	return n(Ae, (e) => {
		u.mail.reading && !E(f) ? e(je) : u.mail.readError ? e(Me, 1) : E(f) ? e(Ne, 2) : e(Pe, -1);
	}), B(ke), a(ke, (e) => Q(O, e), () => E(O)), C(i, ke), L(Oe);
}
u([
	"click",
	"input",
	"keydown"
]);
// plugins/stable/email/ui/src/Toasts.svelte
var Tn = d("<button class=\"svelte-1rm31ba\">Undo</button>"), En = d("<button class=\"svelte-1rm31ba\"> </button>"), Dn = d("<div><span class=\"text svelte-1rm31ba\"> </span> <!> <!> <button class=\"x svelte-1rm31ba\" aria-label=\"Close\">×</button></div>"), On = d("<div class=\"toasts svelte-1rm31ba\" aria-live=\"polite\"></div>"), kn = {
	hash: "svelte-1rm31ba",
	code: ".toasts.svelte-1rm31ba {position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:50;display:grid;gap:8px;justify-items:center;pointer-events:none;width:min(560px, calc(100% - 32px));}.toast.svelte-1rm31ba {pointer-events:auto;display:flex;align-items:center;gap:12px;padding:9px 10px 9px 14px;border-radius:var(--radius);background:var(--heading);color:var(--bg);box-shadow:var(--shadow-md, var(--shadow-sm));max-width:100%; animation: svelte-1rm31ba-in 120ms var(--ease);}.toast.error.svelte-1rm31ba {background:var(--red);color:#fff;}.text.svelte-1rm31ba {min-width:0;overflow-wrap:anywhere;}button.svelte-1rm31ba {all:unset;cursor:pointer;font-weight:700;color:var(--accent);padding:2px 6px;border-radius:var(--radius-sm);}.error.svelte-1rm31ba button:where(.svelte-1rm31ba) {color:#fff;text-decoration:underline;}button.svelte-1rm31ba:hover {background:color-mix(in srgb, currentColor 14%, transparent);}button.svelte-1rm31ba:focus-visible {outline:2px solid currentColor;}.x.svelte-1rm31ba {color:inherit;opacity:0.7;font-weight:400;}\n  @keyframes svelte-1rm31ba-in { from { opacity: 0; transform: translateY(6px); } }\n  @media (prefers-reduced-motion: reduce) {.toast.svelte-1rm31ba { animation: none;} }"
};
function An(r, i) {
	re(i, !0), l(r, kn);
	var a = On();
	v(a, 21, () => i.mail.toasts, (e) => e.id, (r, a) => {
		var s = Dn();
		let l;
		var u = J(s), d = H(u, !0), f = A(u, 2), p = (e) => {
			var t = Tn();
			T("click", t, async () => {
				i.mail.dismiss(E(a).id), await E(a).undo?.();
			}), C(e, t);
		};
		n(f, (e) => {
			E(a).undo && e(p);
		});
		var m = A(f, 2), h = (t) => {
			var n = En(), r = H(n, !0);
			e(() => c(r, E(a).action.label)), T("click", n, () => {
				i.mail.dismiss(E(a).id), E(a).action?.run();
			}), C(t, n);
		};
		n(m, (e) => {
			E(a).action && e(h);
		});
		var g = A(m, 2);
		B(s), e(() => {
			l = o(s, 1, "toast svelte-1rm31ba", null, l, {
				error: E(a).kind === "error",
				success: E(a).kind === "success"
			}), t(s, "role", E(a).kind === "error" ? "alert" : "status"), c(d, E(a).text);
		}), T("click", g, () => i.mail.dismiss(E(a).id)), C(r, s);
	}), B(a), C(r, a), L();
}
u(["click"]);
// plugins/stable/email/ui/src/keys.ts
var jn = (e) => e.targets().length > 0, Mn = [
	{
		id: "down",
		title: "Next conversation",
		group: "Move around",
		keys: "j, arrowdown",
		run: (e) => {
			e.move(1), e.openId !== null && e.cursor !== null && e.read(e.cursor);
		}
	},
	{
		id: "up",
		title: "Previous conversation",
		group: "Move around",
		keys: "k, arrowup",
		run: (e) => {
			e.move(-1), e.openId !== null && e.cursor !== null && e.read(e.cursor);
		}
	},
	{
		id: "open",
		title: "Open",
		group: "Move around",
		keys: "o, enter",
		when: (e) => e.cursor !== null,
		run: (e) => {
			e.cursor !== null && e.read(e.cursor);
		}
	},
	{
		id: "back",
		title: "Back to the list",
		group: "Move around",
		keys: "u, escape",
		run: (e, t) => t.back()
	},
	{
		id: "search",
		title: "Search mail",
		group: "Move around",
		keys: "/",
		run: (e, t) => t.focusSearch()
	},
	{
		id: "find",
		title: "Find in this conversation",
		group: "Move around",
		keys: "ctrl+f",
		when: (e) => e.open !== null,
		run: (e, t) => t.find()
	},
	{
		id: "expand",
		title: "Expand every message",
		group: "Move around",
		keys: ";",
		run: (e, t) => t.expandAll(!0)
	},
	{
		id: "collapse",
		title: "Collapse every message",
		group: "Move around",
		keys: ":",
		run: (e, t) => t.expandAll(!1)
	},
	{
		id: "first",
		title: "First conversation",
		group: "Move around",
		keys: "home",
		run: (e) => e.move(-1e9)
	},
	{
		id: "last",
		title: "Last conversation",
		group: "Move around",
		keys: "end",
		run: (e) => e.move(1e9)
	},
	{
		id: "archive",
		title: "Archive",
		group: "Act",
		keys: "e",
		when: jn,
		run: (e) => e.archive()
	},
	{
		id: "trash",
		title: "Delete (to Trash)",
		group: "Act",
		keys: "#, delete",
		when: jn,
		run: (e) => e.trash()
	},
	{
		id: "spam",
		title: "Spam / not spam",
		group: "Act",
		keys: "!",
		when: jn,
		run: (e) => e.spam()
	},
	{
		id: "star",
		title: "Star / unstar",
		group: "Act",
		keys: "s",
		when: jn,
		run: (e) => e.toggleStar()
	},
	{
		id: "read",
		title: "Mark read",
		group: "Act",
		keys: "shift+i",
		when: jn,
		run: (e) => e.mark("read", !0)
	},
	{
		id: "unread",
		title: "Mark unread",
		group: "Act",
		keys: "shift+u",
		when: jn,
		run: (e) => e.mark("read", !1)
	},
	{
		id: "toggle-read",
		title: "Read / unread",
		group: "Act",
		keys: "m",
		when: jn,
		run: (e) => e.toggleRead()
	},
	{
		id: "snooze",
		title: "Snooze…",
		group: "Act",
		keys: "h, b",
		when: jn,
		run: (e, t) => t.pick("snooze")
	},
	{
		id: "unsnooze",
		title: "Back to the inbox now (unsnooze)",
		group: "Act",
		when: (e) => e.view.name === "snoozed" && jn(e),
		run: (e) => e.unsnooze()
	},
	{
		id: "move",
		title: "Move to…",
		group: "Act",
		keys: "v",
		when: jn,
		run: (e, t) => t.pick("move")
	},
	{
		id: "label",
		title: "Label…",
		group: "Act",
		keys: "l",
		when: jn,
		run: (e, t) => t.pick("label")
	},
	{
		id: "important",
		title: "Important",
		group: "Act",
		keys: "i",
		when: jn,
		run: (e) => e.importance(!0)
	},
	{
		id: "not-important",
		title: "Not important (moves it out of the inbox)",
		group: "Act",
		keys: "n",
		when: jn,
		run: (e) => e.importance(!1)
	},
	{
		id: "note",
		title: "Save as note",
		group: "Act",
		keys: "shift+n",
		when: jn,
		run: (e) => e.saveNote()
	},
	{
		id: "undo",
		title: "Undo",
		group: "Act",
		keys: "z, ctrl+z",
		run: (e) => e.undo()
	},
	{
		id: "compose",
		title: "New message",
		group: "Write",
		keys: "c",
		run: (e) => {
			e.compose();
		}
	},
	{
		id: "reply",
		title: "Reply",
		group: "Write",
		keys: "r",
		when: (e) => e.openId !== null || e.cursor !== null,
		run: (e) => e.reply("reply")
	},
	{
		id: "reply-all",
		title: "Reply all",
		group: "Write",
		keys: "a",
		when: (e) => e.openId !== null || e.cursor !== null,
		run: (e) => e.reply("all")
	},
	{
		id: "forward",
		title: "Forward",
		group: "Write",
		keys: "f",
		when: (e) => e.openId !== null || e.cursor !== null,
		run: (e) => e.reply("forward")
	},
	{
		id: "reply-pane",
		title: "Reply in a full pane",
		group: "Write",
		keys: "shift+r",
		when: (e) => e.openId !== null || e.cursor !== null,
		run: (e) => e.reply("reply", void 0, !1)
	},
	{
		id: "reply-all-pane",
		title: "Reply all in a full pane",
		group: "Write",
		keys: "shift+a",
		when: (e) => e.openId !== null || e.cursor !== null,
		run: (e) => e.reply("all", void 0, !1)
	},
	{
		id: "forward-pane",
		title: "Forward in a full pane",
		group: "Write",
		keys: "shift+f",
		when: (e) => e.openId !== null || e.cursor !== null,
		run: (e) => e.reply("forward", void 0, !1)
	},
	{
		id: "template",
		title: "New from a template…",
		group: "Write",
		run: (e, t) => t.pick("template")
	},
	{
		id: "go-inbox",
		title: "Go to the inbox",
		group: "Go to",
		keys: "g i",
		run: (e) => e.go({
			name: "inbox",
			account: e.view.account,
			folder: null,
			label: "Inbox"
		})
	},
	{
		id: "go-starred",
		title: "Go to Starred",
		group: "Go to",
		keys: "g s",
		run: (e) => e.go({
			name: "starred",
			account: e.view.account,
			folder: null,
			label: "Starred"
		})
	},
	{
		id: "go-unimportant",
		title: "Go to Not important",
		group: "Go to",
		keys: "g n",
		run: (e) => e.go({
			name: "unimportant",
			account: e.view.account,
			folder: null,
			label: "Not important"
		})
	},
	{
		id: "go-snoozed",
		title: "Go to Snoozed",
		group: "Go to",
		keys: "g b",
		run: (e) => e.go({
			name: "snoozed",
			account: e.view.account,
			folder: null,
			label: "Snoozed"
		})
	},
	{
		id: "go-drafts",
		title: "Go to Drafts",
		group: "Go to",
		keys: "g d",
		run: (e) => e.go({
			name: "drafts",
			account: e.view.account,
			folder: null,
			label: "Drafts"
		})
	},
	{
		id: "go-sent",
		title: "Go to Sent",
		group: "Go to",
		keys: "g t",
		run: (e) => e.go({
			name: "sent",
			account: e.view.account,
			folder: null,
			label: "Sent"
		})
	},
	{
		id: "go-all",
		title: "Go to all mail",
		group: "Go to",
		keys: "g a",
		run: (e) => e.go({
			name: "all",
			account: e.view.account,
			folder: null,
			label: "All mail"
		})
	},
	{
		id: "go-folder",
		title: "Go to a folder…",
		group: "Go to",
		keys: "g l, g f",
		run: (e, t) => t.pick("go")
	},
	{
		id: "select",
		title: "Check this conversation",
		group: "Select",
		keys: "x",
		when: (e) => e.cursor !== null,
		run: (e) => {
			let t = e.current;
			t && e.toggle(t.thread);
		}
	},
	{
		id: "select-down",
		title: "Check and go down",
		group: "Select",
		keys: "shift+j, shift+arrowdown",
		run: (e) => {
			let t = e.current;
			t && !e.checked.includes(t.thread) && e.toggle(t.thread), e.move(1);
			let n = e.current;
			n && !e.checked.includes(n.thread) && e.toggle(n.thread);
		}
	},
	{
		id: "select-up",
		title: "Check and go up",
		group: "Select",
		keys: "shift+k, shift+arrowup",
		run: (e) => {
			let t = e.current;
			t && !e.checked.includes(t.thread) && e.toggle(t.thread), e.move(-1);
			let n = e.current;
			n && !e.checked.includes(n.thread) && e.toggle(n.thread);
		}
	},
	{
		id: "select-all",
		title: "Check all",
		group: "Select",
		keys: "* a, ctrl+a",
		run: (e) => e.selectWhere("all")
	},
	{
		id: "select-none",
		title: "Check none",
		group: "Select",
		keys: "* n",
		run: (e) => e.selectWhere("none")
	},
	{
		id: "select-unread",
		title: "Check the unread",
		group: "Select",
		keys: "* u",
		run: (e) => e.selectWhere("unread")
	},
	{
		id: "select-read",
		title: "Check the read",
		group: "Select",
		keys: "* r",
		run: (e) => e.selectWhere("read")
	},
	{
		id: "select-starred",
		title: "Check the starred",
		group: "Select",
		keys: "* s",
		run: (e) => e.selectWhere("starred")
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
		id: "refresh",
		title: "Check for new mail",
		group: "Pane",
		keys: "shift+g",
		run: async (e) => {
			e.toast("Checking for new mail…"), await e.call("sync", {}, 600), e.later();
		}
	},
	{
		id: "rules",
		title: "Rules…",
		group: "Pane",
		run: (e, t) => t.rules()
	},
	{
		id: "layout",
		title: "Change the layout",
		group: "Pane",
		run: (e, t) => t.layout()
	},
	{
		id: "settings",
		title: "Email settings…",
		group: "Pane",
		run: (e) => e.atlas.plugin.openSettings()
	}
];
function Nn(e) {
	let t = (e.key.length, e.key.toLowerCase()), n = e.key.length === 1 && !/[a-z0-9]/i.test(e.key);
	return [...[
		e.ctrlKey || e.metaKey ? "ctrl" : "",
		e.altKey ? "alt" : "",
		e.shiftKey && !n ? "shift" : ""
	].filter(Boolean), t].join("+");
}
var Pn = new Map(Mn.flatMap((e) => (e.keys ?? "").split(",").map((e) => e.trim()).filter(Boolean).map((t) => [t, e]))), Fn = new Set([...Pn.keys()].filter((e) => e.includes(" ")).map((e) => e.split(" ")[0]));
function In(e) {
	return e ? e.split(",").map((e) => e.trim()).filter(Boolean).slice(0, 2).map((e) => e.split(" ").map((e) => e.replace("ctrl+", "Ctrl+").replace("shift+", "⇧").replace("arrowdown", "↓").replace("arrowup", "↑").replace("escape", "Esc").replace("enter", "Enter").replace("delete", "Del").replace("home", "Home").replace("end", "End").replace(/^(⇧)?([a-z])$/, (e, t, n) => t ? `⇧${n.toUpperCase()}` : n)).join(" then ")) : [];
}
// plugins/stable/email/ui/src/Shortcuts.svelte
var Ln = d("<span class=\"or svelte-8ls7cr\">or</span>"), Rn = d("<!><kbd class=\"svelte-8ls7cr\"> </kbd>", 1), zn = d("<div class=\"line svelte-8ls7cr\"><span> </span><span class=\"keys svelte-8ls7cr\"></span></div>"), Bn = d("<section class=\"svelte-8ls7cr\"><h3 class=\"svelte-8ls7cr\"> </h3> <!></section>"), Vn = d("<div class=\"scrim svelte-8ls7cr\" role=\"presentation\"><div class=\"sheet svelte-8ls7cr\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Keyboard shortcuts\" tabindex=\"-1\"><header class=\"svelte-8ls7cr\"><h2 class=\"svelte-8ls7cr\">Keyboard shortcuts</h2><span class=\"faint svelte-8ls7cr\">Ctrl+K finds any command by name</span><button class=\"x svelte-8ls7cr\" aria-label=\"Close\">×</button></header> <div class=\"cols svelte-8ls7cr\"></div></div></div>"), Hn = {
	hash: "svelte-8ls7cr",
	code: ".scrim.svelte-8ls7cr {position:absolute;inset:0;z-index:60;background:rgba(0, 0, 0, 0.35);display:grid;place-items:center;padding:16px;}.sheet.svelte-8ls7cr {background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius-lg);box-shadow:var(--shadow-md, var(--shadow-sm));width:min(980px, 100%);max-height:90%;overflow:auto;padding:18px 22px 22px;}header.svelte-8ls7cr {display:flex;gap:14px;align-items:baseline;margin-bottom:12px;}h2.svelte-8ls7cr {margin:0;font-size:1.15em;}.faint.svelte-8ls7cr {color:var(--text-faint);font-size:0.9em;}.x.svelte-8ls7cr {all:unset;cursor:pointer;margin-left:auto;font-size:1.4em;color:var(--text-muted);padding:0 6px;}.cols.svelte-8ls7cr {columns:3 260px;column-gap:28px;}section.svelte-8ls7cr {break-inside:avoid;margin-bottom:16px;}h3.svelte-8ls7cr {margin:0 0 6px;font-size:0.75em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);}.line.svelte-8ls7cr {display:flex;justify-content:space-between;gap:10px;padding:3px 0;font-size:0.92em;}.keys.svelte-8ls7cr {display:flex;gap:4px;align-items:center;flex:none;}.or.svelte-8ls7cr {color:var(--text-faint);font-size:0.8em;}kbd.svelte-8ls7cr {font:600 0.85em var(--font-mono);padding:1px 6px;border-radius:5px;border:1px solid var(--border-strong);border-bottom-width:2px;background:var(--bg);}"
};
function Un(t, r) {
	re(r, !0), l(t, Hn);
	let i = [...new Set(Mn.map((e) => e.group))];
	var a = Vn(), o = J(a), s = J(o), u = A(J(s), 2);
	B(s);
	var d = A(s, 2);
	v(d, 20, () => i, (e) => e, (t, r) => {
		var i = Bn(), a = J(i), o = H(a, !0), s = A(a, 2);
		v(s, 17, () => Mn.filter((e) => e.group === r && e.keys), (e) => e.id, (t, r) => {
			var i = zn(), a = J(i), o = H(a, !0), s = A(a);
			v(s, 22, () => In(E(r).keys), (e) => e, (t, r, i) => {
				var a = Rn(), o = Z(a), s = (e) => {
					var t = Ln();
					C(e, t);
				};
				n(o, (e) => {
					E(i) && e(s);
				});
				var l = A(o), u = H(l, !0);
				e(() => c(u, r)), C(t, a);
			}), B(s), B(i), e(() => c(o, E(r).title)), C(t, i);
		}), B(i), e(() => c(o, r)), C(t, i);
	}), B(d), B(o), B(a), T("click", a, function(...e) {
		r.onclose?.apply(this, e);
	}), T("keydown", a, (e) => e.key === "Escape" && r.onclose()), T("click", o, (e) => e.stopPropagation()), T("keydown", o, () => {}), T("click", u, function(...e) {
		r.onclose?.apply(this, e);
	}), C(t, a), L();
}
u(["click", "keydown"]);
// plugins/stable/email/ui/src/Start.svelte
var Wn = d("<button class=\"atlas-btn primary big svelte-1n8tfhm\" data-testid=\"email-import-thunderbird\"> </button> <p class=\"faint svelte-1n8tfhm\"> </p>", 1), Gn = d("<button class=\"atlas-btn\">From Thunderbird…</button>"), Kn = d("<p class=\"error svelte-1n8tfhm\"> </p>"), qn = d("<p class=\"faint svelte-1n8tfhm\">Looking for Thunderbird…</p>"), Jn = d("<div class=\"start svelte-1n8tfhm\" data-testid=\"email-start\"><!> <h2 class=\"svelte-1n8tfhm\">Add your mail</h2> <!> <div class=\"ways svelte-1n8tfhm\"><button class=\"atlas-btn\">Sign in with Google</button> <button class=\"atlas-btn\">Sign in with Microsoft</button> <button class=\"atlas-btn\">Another server (IMAP)…</button> <!></div> <!> <!> <p class=\"faint svelte-1n8tfhm\">Mail stays on your servers; a conversation becomes a note only when you keep it.</p></div>"), Yn = {
	hash: "svelte-1n8tfhm",
	code: ".start.svelte-1n8tfhm {flex:1;display:grid;align-content:center;justify-items:center;gap:10px;padding:30px;text-align:center;color:var(--text-muted);}h2.svelte-1n8tfhm {margin:0;font-size:1.15em;font-weight:600;color:var(--text);}p.svelte-1n8tfhm {margin:0;max-width:46ch;}.faint.svelte-1n8tfhm {color:var(--text-faint);font-size:.92em;}.error.svelte-1n8tfhm {color:var(--red);}.ways.svelte-1n8tfhm {display:flex;flex-wrap:wrap;justify-content:center;gap:6px;}.big.svelte-1n8tfhm {padding:0 16px;min-height:34px;font-weight:600;}"
};
function Xn(t, i) {
	re(i, !0), l(t, Yn);
	let a = M(null);
	de(() => {
		N(i.atlas, "thunderbird").then((e) => Q(a, e.accounts ?? [], !0), () => Q(a, [], !0));
	});
	let o = () => Y(i.atlas), s = () => i.atlas.plugin.openSettings(), u = M("");
	async function d(e, t) {
		Q(u, "");
		let n = (i.atlas.plugin.settings.accounts ?? []).filter((e) => e?.name), r = e;
		for (let t = 2; n.some((e) => e.name === r); t++) r = `${e} ${t}`;
		try {
			let e = {
				name: r,
				auth: t,
				flow: "automatic"
			};
			await i.atlas.plugin.saveSettings({ accounts: [...n, e] }), q(i.atlas, e);
		} catch (e) {
			Q(u, String(e.message ?? e), !0);
		}
	}
	let f = (e) => e.slice(0, 3).map((e) => e.user || e.name).join(", ") + (e.length > 3 ? ` and ${e.length - 3} more` : "");
	var p = Jn(), m = J(p);
	r(m, {
		name: "mail",
		size: 28
	});
	var h = A(m, 4), g = (t) => {
		var n = Wn(), r = Z(n), i = H(r), s = A(r, 2), l = H(s);
		e((e) => {
			c(i, `Import ${E(a).length ?? ""} account${E(a).length === 1 ? "" : "s"} from Thunderbird`), c(l, `${e ?? ""}: servers and sign-in kind come over; you then sign in or type the password once.`);
		}, [() => f(E(a))]), T("click", r, o), C(t, n);
	};
	n(h, (e) => {
		E(a)?.length && e(g);
	});
	var _ = A(h, 2), v = J(_), y = A(v, 2), b = A(y, 2), x = A(b, 2), S = (e) => {
		var t = Gn();
		T("click", t, o), C(e, t);
	};
	n(x, (e) => {
		E(a) && !E(a).length && e(S);
	}), B(_);
	var w = A(_, 2), D = (t) => {
		var n = Kn(), r = H(n, !0);
		e(() => c(r, E(u))), C(t, n);
	};
	n(w, (e) => {
		E(u) && e(D);
	});
	var O = A(w, 2), k = (e) => {
		var t = qn();
		C(e, t);
	};
	n(O, (e) => {
		E(a) === null && e(k);
	}), K(2), B(p), T("click", v, () => void d("Gmail", "google")), T("click", y, () => void d("Outlook", "outlook")), T("click", b, s), C(t, p), L();
}
u(["click"]);
// ui/src/lib/pane-nav.ts
var Zn = globalThis.atlasPaneNav ??= [];
function Qn(e, t, n) {
	let r = {
		el: e,
		step: t,
		can: n
	};
	return Zn.push(r), () => {
		let e = Zn.indexOf(r);
		e >= 0 && Zn.splice(e, 1);
	};
}
var $n = class {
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
		return Qn(e, (e) => this.step(e), (e) => this.can(e));
	}
}, er = 100, tr = class {
	atlas;
	#e = M(X([]));
	get accounts() {
		return E(this.#e);
	}
	set accounts(e) {
		Q(this.#e, e, !0);
	}
	#t = M(X([]));
	get own() {
		return E(this.#t);
	}
	set own(e) {
		Q(this.#t, e, !0);
	}
	#n = M(X([]));
	get folders() {
		return E(this.#n);
	}
	set folders(e) {
		Q(this.#n, e, !0);
	}
	#r = M(X({}));
	get counts() {
		return E(this.#r);
	}
	set counts(e) {
		Q(this.#r, e, !0);
	}
	#i = M(X({
		name: "inbox",
		account: null,
		folder: null,
		label: "Inbox"
	}));
	get view() {
		return E(this.#i);
	}
	set view(e) {
		Q(this.#i, e, !0);
	}
	#a = M("");
	get query() {
		return E(this.#a);
	}
	set query(e) {
		Q(this.#a, e, !0);
	}
	#o = M("");
	get quick() {
		return E(this.#o);
	}
	set quick(e) {
		Q(this.#o, e, !0);
	}
	#s = M("");
	get kind() {
		return E(this.#s);
	}
	set kind(e) {
		Q(this.#s, e, !0);
	}
	#c = M(X([]));
	get rows() {
		return E(this.#c);
	}
	set rows(e) {
		Q(this.#c, e, !0);
	}
	#l = M(0);
	get total() {
		return E(this.#l);
	}
	set total(e) {
		Q(this.#l, e, !0);
	}
	#u = M(0);
	get unread() {
		return E(this.#u);
	}
	set unread(e) {
		Q(this.#u, e, !0);
	}
	#d = M(X([]));
	get chips() {
		return E(this.#d);
	}
	set chips(e) {
		Q(this.#d, e, !0);
	}
	#f = M(!0);
	get byDate() {
		return E(this.#f);
	}
	set byDate(e) {
		Q(this.#f, e, !0);
	}
	#p = M(!1);
	get loading() {
		return E(this.#p);
	}
	set loading(e) {
		Q(this.#p, e, !0);
	}
	#m = M("");
	get error() {
		return E(this.#m);
	}
	set error(e) {
		Q(this.#m, e, !0);
	}
	#h = M(null);
	get cursor() {
		return E(this.#h);
	}
	set cursor(e) {
		Q(this.#h, e, !0);
	}
	#g = M(X([]));
	get checked() {
		return E(this.#g);
	}
	set checked(e) {
		Q(this.#g, e, !0);
	}
	#_ = M(null);
	get open() {
		return E(this.#_);
	}
	set open(e) {
		Q(this.#_, e, !0);
	}
	#v = M(null);
	get openId() {
		return E(this.#v);
	}
	set openId(e) {
		Q(this.#v, e, !0);
	}
	#y = M(!1);
	get reading() {
		return E(this.#y);
	}
	set reading(e) {
		Q(this.#y, e, !0);
	}
	#b = M("");
	get readError() {
		return E(this.#b);
	}
	set readError(e) {
		Q(this.#b, e, !0);
	}
	#x = M(X([]));
	get composers() {
		return E(this.#x);
	}
	set composers(e) {
		Q(this.#x, e, !0);
	}
	#S = M(X([]));
	get toasts() {
		return E(this.#S);
	}
	set toasts(e) {
		Q(this.#S, e, !0);
	}
	undos = [];
	seq = 1;
	loadSeq = 0;
	ended = !1;
	fetchingMore = !1;
	moreWanted = !1;
	asking = /* @__PURE__ */ new Set();
	timer;
	steps = new $n(() => this.place(), (e) => this.goTo(e));
	stepped = () => {};
	constructor(e) {
		this.atlas = e;
	}
	place() {
		return {
			view: { ...this.view },
			query: this.query,
			open: this.openId
		};
	}
	goTo(e) {
		(JSON.stringify(e.view) !== JSON.stringify(this.view) || e.query !== this.query) && (Object.assign(this, {
			view: e.view,
			query: e.query,
			quick: "",
			kind: "",
			checked: [],
			cursor: null
		}), this.load()), e.open === null ? this.close() : this.read(e.open), this.stepped(e);
	}
	call(e, t = {}, n = 120) {
		return N(this.atlas, e, t, n);
	}
	get split() {
		return ue(this.atlas, "split_inbox", !1) && this.view.name === "inbox";
	}
	async start() {
		try {
			let e = await this.call("watch");
			this.accounts = e.accounts, this.own = e.own;
		} catch (e) {
			this.error = e.message;
		}
		await Promise.all([this.loadFolders(), this.load()]), this.loadCounts();
	}
	async loadAccounts() {
		try {
			let e = await this.call("accounts");
			this.accounts = e.accounts, this.own = e.own;
		} catch {}
	}
	async loadFolders() {
		try {
			this.folders = (await this.call("folders")).folders;
		} catch {}
	}
	async loadCounts() {
		try {
			this.counts = await this.call("count");
		} catch {}
	}
	params(e = {}) {
		let t = this.view;
		return {
			view: t.name === "folder" ? "" : t.name,
			account: t.account ?? "",
			folder: t.folder ?? "",
			query: this.query,
			quick: this.quick,
			kind: this.split ? this.kind || "person" : "",
			pin: this.pinning,
			by_date: this.byDate,
			...e
		};
	}
	get pinning() {
		return this.view.name === "inbox" && !this.query && !this.quick;
	}
	async load(e = !1) {
		let t = ++this.loadSeq;
		this.loading = !0;
		try {
			let n = e ? Math.max(er, this.rows.length) : er, r = await this.call("list", this.params({ limit: n }));
			if (t !== this.loadSeq) return;
			this.rows = r.rows, this.ended = r.rows.length < n, this.total = r.total, this.unread = r.unread, this.chips = r.chips, this.error = "", this.cursor !== null && this.rows.some((e) => e.id === this.cursor) || (this.cursor = this.rows[0]?.id ?? null), this.checked = this.checked.filter((e) => this.rows.some((t) => t.thread === e)), this.fillSnippets();
		} catch (e) {
			t === this.loadSeq && (this.error = e.message);
		} finally {
			t === this.loadSeq && (this.loading = !1, this.moreWanted && (this.moreWanted = !1, this.more()));
		}
	}
	async more() {
		if (this.loading || this.fetchingMore) {
			this.moreWanted = !0;
			return;
		}
		if (this.ended || this.rows.length >= this.total) return;
		this.fetchingMore = !0;
		let e = this.loadSeq;
		try {
			let t = await this.call("list", this.params({
				limit: er,
				offset: this.rows.length
			}));
			if (e !== this.loadSeq) return;
			let n = new Set(this.rows.map((e) => e.thread)), r = t.rows.filter((e) => !n.has(e.thread));
			(t.rows.length < er || !r.length) && (this.ended = !0), r.length && (this.rows = [...this.rows, ...r], this.fillSnippets());
		} finally {
			this.fetchingMore = !1, this.moreWanted && (this.moreWanted = !1, this.more());
		}
	}
	async fillSnippets(e = this.rows) {
		let t = e.filter((e) => e.snippet_missing && !this.asking.has(e.id)).slice(0, 40).map((e) => e.id);
		if (t.length) {
			for (let e of t) this.asking.add(e);
			try {
				let e = await this.call("snippets", { ids: t });
				for (let t of this.rows) {
					let n = e[String(t.id)];
					n && (t.snippet = n.snippet, t.has_attachments = n.has_attachments, t.snippet_missing = !1);
				}
			} catch {} finally {
				for (let e of t) this.asking.delete(e);
			}
		}
	}
	later(e = "all") {
		clearTimeout(this.timer), this.timer = setTimeout(() => {
			this.load(!0), this.loadCounts(), e === "all" && (this.loadFolders(), this.loadAccounts());
		}, 250);
	}
	go(e) {
		let t = this.place();
		this.view = e, this.query = "", this.quick = "", this.kind = "", this.checked = [], this.cursor = null, this.steps.left(t), this.load();
	}
	search(e) {
		let t = this.place();
		this.query = e, t.query && e || this.steps.left(t), this.load();
	}
	index(e = this.cursor) {
		return this.rows.findIndex((t) => t.id === e);
	}
	get current() {
		return this.rows.find((e) => e.id === this.cursor) ?? null;
	}
	move(e) {
		if (!this.rows.length) return;
		let t = Math.max(0, Math.min(this.rows.length - 1, this.index() + e));
		this.cursor = this.rows[t].id, t > this.rows.length - 10 && this.more();
	}
	async read(e) {
		let t = this.place();
		this.cursor = e, this.openId = e, this.steps.left(t), this.open && !this.open.messages.some((t) => t.id === e) && (this.open = null), this.reading = !0, this.readError = "";
		let n = this.rows.find((t) => t.id === e);
		n && n.unread && (n.unread = 0, this.unread = Math.max(0, this.unread - 1));
		try {
			let t = await this.call("thread", {
				id: e,
				read: !0
			});
			this.openId === e && (this.open = t);
		} catch (t) {
			this.openId === e && (this.readError = t.message, this.open = null);
		} finally {
			this.openId === e && (this.reading = !1);
		}
	}
	close() {
		let e = this.place();
		this.openId = null, this.open = null, this.steps.left(e);
	}
	targets() {
		if (this.checked.length) return this.rows.filter((e) => this.checked.includes(e.thread));
		let e = this.openId ?? this.cursor, t = this.rows.find((t) => t.id === e);
		if (t) return [t];
		let n = this.open?.messages.at(-1);
		return this.open && n ? [{
			id: n.id,
			thread: this.open.thread,
			folder_role: n.folder_role
		}] : [];
	}
	toggle(e) {
		this.checked = this.checked.includes(e) ? this.checked.filter((t) => t !== e) : [...this.checked, e];
	}
	extend(e) {
		let t = this.index(), n = this.rows.findIndex((t) => t.id === e);
		if (t < 0 || n < 0) return;
		let [r, i] = t < n ? [t, n] : [n, t], a = this.rows.slice(r, i + 1).map((e) => e.thread);
		this.checked = [.../* @__PURE__ */ new Set([...this.checked, ...a])], this.cursor = e;
	}
	selectWhere(e) {
		let t = {
			all: () => !0,
			none: () => !1,
			read: (e) => !e.unread,
			unread: (e) => e.unread > 0,
			starred: (e) => e.flagged
		}[e];
		this.checked = this.rows.filter(t).map((e) => e.thread);
	}
	toast(e, t = "info", n = {}) {
		let r = {
			id: this.seq++,
			text: e,
			kind: t,
			until: Date.now() + (t === "error" ? 9e3 : 6e3),
			...n
		};
		return this.toasts = [...this.toasts.slice(-3), r], setTimeout(() => this.toasts = this.toasts.filter((e) => e.id !== r.id), r.until - Date.now()), r;
	}
	dismiss(e) {
		this.toasts = this.toasts.filter((t) => t.id !== e);
	}
	async undo() {
		let e = this.undos.pop();
		if (!e) this.toast("Nothing to undo");
		else {
			try {
				await e.run(), this.toast(`Undone: ${e.label}`, "success");
			} catch (e) {
				this.toast(`Could not undo: ${e.message}`, "error");
			}
			this.later();
		}
	}
	async leave(e, t, n) {
		if (!e.length) return;
		let r = e.map((e) => e.id), i = new Set(e.map((e) => e.thread)), a = {
			rows: this.rows,
			total: this.total,
			cursor: this.cursor,
			seq: this.loadSeq
		}, o = Math.max(0, this.index(e[0].id)), s = this.openId !== null && e.some((e) => e.id === this.openId || e.thread === this.open?.thread);
		this.rows = this.rows.filter((e) => !i.has(e.thread)), this.total = Math.max(0, this.total - e.length), this.checked = [];
		let c = this.rows[Math.min(o, this.rows.length - 1)] ?? null;
		this.cursor = c?.id ?? null, s && this.steps.unrecorded(() => {
			c && ue(this.atlas, "after_action", "next") === "next" ? this.read(c.id) : this.close();
		});
		try {
			let i = (await n(r)).moved ?? [], a = e.length, o = async () => {
				await this.call("undo", { moved: i });
			};
			i.length && this.undos.push({
				label: `${t} ${a === 1 ? "conversation" : `${a} conversations`}`,
				run: o
			}), this.toast(`${t} ${a === 1 ? "1 conversation" : `${a} conversations`}`, "info", i.length ? { undo: async () => {
				this.undos = this.undos.filter((e) => e.run !== o), await o(), this.later();
			} } : {}), this.loadCounts();
		} catch (e) {
			a.seq === this.loadSeq ? (this.rows = a.rows, this.total = a.total, this.cursor = a.cursor) : this.load(!0), this.toast(`${t} failed: ${e.message}`, "error");
		}
	}
	archive(e = this.targets()) {
		return this.leave(e, "Archived", (e) => this.call("archive", { ids: e }));
	}
	async trash(e = this.targets()) {
		let t = e.every((e) => e.folder_role === "trash");
		if (!t || await le(this.atlas, `Delete ${e.length === 1 ? "this conversation" : `${e.length} conversations`} for good? This cannot be undone.`, {
			ok: "Delete for good",
			danger: !0
		})) return this.leave(e, t ? "Deleted" : "Moved to Trash", (e) => this.call("trash", { ids: e }));
	}
	async trashMessage(e) {
		let t = this.open;
		if (!t) return;
		if (t.messages.length === 1) {
			let n = this.rows.find((e) => e.thread === t.thread) ?? {
				id: e,
				thread: t.thread,
				folder_role: t.messages[0].folder_role
			};
			return this.trash([n]);
		}
		let n = t.messages.find((t) => t.id === e), r = n?.draft ? "Draft" : "Message";
		t.messages = t.messages.filter((t) => t.id !== e);
		try {
			let n = (await this.call("trash", {
				ids: [e],
				conversation: !1
			})).moved ?? [], i = async () => {
				await this.call("undo", { moved: n });
			};
			n.length && this.undos.push({
				label: `${r} to Trash`,
				run: i
			}), this.toast(n.length ? `${r} moved to Trash` : `${r} deleted`, "info", n.length ? { undo: async () => {
				this.undos = this.undos.filter((e) => e.run !== i), await i(), this.later(), this.open?.thread === t.thread && this.read(this.cursor ?? e);
			} } : {}), this.later(), this.loadCounts();
		} catch (e) {
			n && this.open?.thread === t.thread && (this.open.messages = [...this.open.messages, n].sort((e, t) => e.date - t.date)), this.toast(`Could not delete it: ${e.message}`, "error");
		}
	}
	spam(e = this.targets()) {
		let t = e.every((e) => e.folder_role === "junk");
		return this.leave(e, t ? "Not spam:" : "Spam:", (e) => this.call(t ? "not_spam" : "spam", { ids: e }));
	}
	moveTo(e, t, n = this.targets()) {
		return this.leave(n, `Moved to ${t}:`, (t) => this.call("move", {
			ids: t,
			to: e
		}));
	}
	moveRole(e, t, n = this.targets()) {
		return this.leave(n, `Moved to ${t}:`, (t) => this.call("move", {
			ids: t,
			role: e
		}));
	}
	snooze(e, t = this.targets()) {
		let n = (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(void 0, {
			weekday: "short",
			day: "numeric",
			month: "short",
			hour: "2-digit",
			hourCycle: "h23",
			minute: "2-digit"
		});
		return this.leave(t, `Snoozed until ${n}:`, (t) => this.call("snooze", {
			ids: t,
			until: e
		}));
	}
	unsnooze(e = this.targets()) {
		return this.leave(e, "Back in the inbox:", (e) => this.call("unsnooze", { ids: e }));
	}
	snoozeDefault() {
		return this.snooze(j()[0].at);
	}
	async mark(e, t, n = this.targets()) {
		if (!n.length) return;
		let r = n.map((e) => ({
			r: e,
			unread: e.unread,
			flagged: e.flagged
		}));
		for (let r of n) e === "read" ? r.unread = t ? 0 : Math.max(1, r.unread) : r.flagged = t;
		if (this.open && n.some((e) => e.thread === this.open.thread)) {
			let n = this.open.messages.at(-1);
			for (let r of this.open.messages) e === "read" ? r.seen = t : t && r !== n || (r.flagged = t);
		}
		try {
			await this.call("mark", {
				ids: n.map((e) => e.id),
				[e]: t
			});
			let r = e === "read" ? t ? "Marked read" : "Marked unread" : t ? "Starred" : "Unstarred";
			this.undos.push({
				label: r,
				run: async () => {
					await this.call("mark", {
						ids: n.map((e) => e.id),
						[e]: !t
					});
				}
			}), this.loadCounts();
		} catch (e) {
			for (let e of r) e.r.unread = e.unread, e.r.flagged = e.flagged;
			this.toast(`Could not change it: ${e.message}`, "error");
		}
	}
	toggleRead(e = this.targets()) {
		return this.mark("read", e.some((e) => e.unread > 0), e);
	}
	toggleStar(e = this.targets()) {
		return this.mark("starred", !e.some((e) => e.flagged), e);
	}
	async label(e, t, n = this.targets()) {
		try {
			await this.call("label", {
				ids: n.map((e) => e.id),
				add: e,
				remove: t
			});
			for (let r of n) r.labels = [.../* @__PURE__ */ new Set([...r.labels.filter((e) => !t.includes(e)), ...e])].sort();
			this.undos.push({
				label: "Labels",
				run: async () => {
					await this.call("label", {
						ids: n.map((e) => e.id),
						add: t,
						remove: e
					});
				}
			});
		} catch (e) {
			this.toast(`Could not label: ${e.message}`, "error");
		}
	}
	async importance(e, t = this.targets()) {
		for (let n of t) try {
			await this.call("set_importance", {
				id: n.id,
				account: n.account,
				important: !!e,
				clear: e === null
			});
		} catch (e) {
			this.toast(`Could not mark it: ${e.message}`, "error");
			return;
		}
		this.toast(e ? "Marked important" : e === null ? "Importance cleared" : "Moved to Not important"), this.later();
	}
	async saveNote(e = this.open?.thread ?? this.targets()[0]?.thread) {
		if (e !== void 0) try {
			let t = await this.call("save_note", { thread: e });
			this.open?.thread === e && (this.open.saved = t.path);
			let n = this.rows.find((t) => t.thread === e);
			n && (n.saved = t.path), this.toast("Saved as a note", "success", { action: {
				label: "Open",
				run: () => this.atlas.open(t.path, void 0, { beside: !0 })
			} });
		} catch (e) {
			this.toast(`Could not save it: ${e.message}`, "error");
		}
	}
	async noteOfOpen() {
		let e = this.open;
		return e ? e.saved ? e.saved : (await this.saveNote(e.thread), this.open?.thread === e.thread ? this.open.saved ?? null : null) : null;
	}
	async linkToEvent() {
		let e = await this.noteOfOpen();
		if (!e) return;
		let t = !1, n = () => t = !0;
		window.addEventListener("atlas-calendar:heard", n, { once: !0 }), window.dispatchEvent(new CustomEvent("atlas-calendar:link", { detail: {
			link: e,
			ack: !0
		} })), setTimeout(() => {
			window.removeEventListener("atlas-calendar:heard", n), t || this.toast("No Calendar plugin to link the event in: turn it on in Settings → Plugins.", "error");
		}, 400);
	}
	async linkToNote() {
		let e = this.open;
		if (!e) return;
		if (!this.atlas.pickNote) {
			this.toast("Linking needs a newer Atlas: copy the link instead.", "error"), this.copyLink();
			return;
		}
		let t = await this.atlas.pickNote({
			placeholder: `Link “${e.subject || "this mail"}” to which note or mail?`,
			tag: "Link to a note"
		});
		if (!t) return;
		let n = await this.noteOfOpen();
		if (n) {
			if (t === n) this.toast("That is this conversation's own note", "error");
			else try {
				let e = await this.atlas.noteProps(n), r = (Array.isArray(e.links) ? e.links : e.links ? [e.links] : []).map(String), i = `[[${t.replace(/\.md$/i, "")}]]`;
				if (r.some((e) => e.replace(/\|.*\]\]$/, "]]") === i)) {
					this.toast("Already linked", "success");
					return;
				}
				await this.atlas.writeProperty(n, "links", [...r, i]), this.toast(`Linked to ${t.split("/").pop()?.replace(/\.md$/i, "")}`, "success", { action: {
					label: "Open",
					run: () => void this.openLinked(t)
				} }), this.loadLinked();
			} catch (e) {
				this.toast(`Could not link it: ${e.message}`, "error");
			}
		}
	}
	async openLinked(e, t) {
		let n = await this.atlas.noteProps(e).catch(() => ({}));
		if (nr(n)) try {
			let e = await this.call("find", {
				message_id: n.message_id,
				account: n.account
			});
			if (e.id) {
				await this.read(e.id);
				return;
			}
		} catch {}
		this.atlas.open(e, t, { beside: !0 });
	}
	#C = M(X([]));
	get linked() {
		return E(this.#C);
	}
	set linked(e) {
		Q(this.#C, e, !0);
	}
	async loadLinked() {
		let e = this.open, t = e?.saved;
		if (!e || !t || !this.atlas.backlinks) this.linked = [];
		else try {
			let [n, r] = await Promise.all([this.atlas.noteProps(t), this.atlas.backlinks(t)]), i = (Array.isArray(n.links) ? n.links : n.links ? [n.links] : []).map(String).map((e) => /^\[\[([^\]|#]+)/.exec(e)?.[1]).filter((e) => !!e).map((e) => /\.\w+$/.test(e) ? e : `${e}.md`), a = /* @__PURE__ */ new Set([t]), o = [...i.map((e) => ({
				source: e,
				line: 0,
				context: "",
				to: !0
			})), ...r.map((e) => ({
				...e,
				to: !1
			}))].filter((e) => !a.has(e.source) && a.add(e.source)).slice(0, 16), s = await Promise.all(o.map(async (e) => {
				let t = await this.atlas.noteProps(e.source).catch(() => ({})), n = t.type === "event" ? "event" : nr(t) ? "mail" : "note";
				return {
					...e,
					kind: n
				};
			}));
			this.open?.thread === e.thread && (this.linked = s);
		} catch {
			this.open?.thread === e.thread && (this.linked = []);
		}
	}
	async copyLink() {
		let e = await this.noteOfOpen();
		if (!e) return;
		let t = `[[${e.replace(/\.md$/i, "")}]]`;
		try {
			await navigator.clipboard.writeText(t), this.toast(`Copied ${t} — paste it in a note`, "success");
		} catch {
			this.toast(`Copy it by hand: ${t}`, "error");
		}
	}
	compose(e = {}, t = !1) {
		let n = {
			account: e.account ?? this.view.account ?? this.accounts.find((e) => e.main)?.name ?? this.accounts[0]?.name ?? "",
			from: "",
			to: "",
			cc: "",
			bcc: "",
			subject: "",
			body: "",
			reply_to: null,
			forward: null,
			files: [],
			draft: null,
			send_at: null,
			...e
		};
		t && (this.composers = this.composers.filter((e) => !e.inline));
		let r = {
			key: this.seq++,
			draft: n,
			inline: t,
			saving: !1,
			savedAt: null,
			sending: !1,
			error: "",
			dirty: !1
		};
		return this.composers = [...this.composers, r], r;
	}
	meeting() {
		let e = this.open;
		if (!e) return;
		let t = new Set(this.own.map((e) => e.toLowerCase())), n = /* @__PURE__ */ new Set(), r = e.messages.flatMap((e) => [
			...e.from,
			...e.to,
			...e.cc
		]).map((e) => e.addr).filter((e) => {
			let r = e.toLowerCase();
			return !e.includes("@") || t.has(r) || n.has(r) ? !1 : (n.add(r), !0);
		}), i = e.subject.replace(/^((re|fwd?|tr|aw|wg)\s*:\s*)+/i, "").trim(), a = !1, o = () => a = !0;
		window.addEventListener("atlas-calendar:heard", o, { once: !0 }), window.dispatchEvent(new CustomEvent("atlas-calendar:new", { detail: {
			title: i,
			guests: r,
			ack: !0
		} })), setTimeout(() => {
			window.removeEventListener("atlas-calendar:heard", o), a || this.toast("No Calendar plugin to make the meeting in: turn it on in Settings → Plugins.", "error");
		}, 400);
	}
	async reply(e, t = this.open?.messages.at(-1)?.id ?? this.cursor, n = !1) {
		if (t) try {
			let r = await this.call("compose_for", {
				id: t,
				mode: e
			});
			this.compose(r, n);
		} catch (t) {
			this.toast(`Cannot ${e === "forward" ? "forward" : "reply"}: ${t.message}`, "error");
		}
	}
	async editDraft(e) {
		try {
			let t = await this.call("open_draft", { id: e });
			this.compose(t, !1);
		} catch (e) {
			this.toast(`Cannot open the draft: ${e.message}`, "error");
		}
	}
	closeComposer(e) {
		this.composers = this.composers.filter((t) => t.key !== e);
	}
};
function nr(e) {
	return (e.type === "email-thread" || e.type === "email") && typeof e.message_id == "string";
}
// plugins/stable/email/ui/src/App.svelte
var rr = d("<div class=\"grip v svelte-7si10b\" role=\"separator\" aria-orientation=\"vertical\" aria-label=\"Resize the folders\"></div>"), ir = d("<aside class=\"side svelte-7si10b\" aria-label=\"Folders\"><!> <!></aside>"), ar = d("<button class=\"tool svelte-7si10b\" title=\"Folders\"><!></button>"), or = d("<button class=\"tool svelte-7si10b\" aria-label=\"Clear the search\"><!></button>"), sr = d("<span class=\"chip svelte-7si10b\"><b class=\"svelte-7si10b\"> </b> </span>"), cr = d("<button class=\"link svelte-7si10b\" title=\"The newest first, or the best matches first (the words in the subject or the people weigh most, newer above older)\"> </button><button class=\"link svelte-7si10b\">Search the servers too ↵</button>", 1), lr = d("<div class=\"chips svelte-7si10b\"><!><!></div>"), ur = d("<div class=\"selbar svelte-7si10b\" role=\"toolbar\" aria-label=\"Checked conversations\"><button class=\"tool svelte-7si10b\" title=\"Uncheck all (Esc)\"><!></button> <b> </b> <span class=\"grow svelte-7si10b\"></span> <button class=\"tool svelte-7si10b\" title=\"Archive (e)\"><!></button> <button class=\"tool svelte-7si10b\" title=\"Delete (#)\"><!></button> <button class=\"tool svelte-7si10b\" title=\"Mark read (⇧I)\"><!></button> <button class=\"tool svelte-7si10b\" title=\"Mark unread (⇧U)\"><!></button> <button class=\"tool svelte-7si10b\" title=\"Star (s)\"><!></button> <button class=\"tool svelte-7si10b\" title=\"Snooze (h)\"><!></button> <button class=\"tool svelte-7si10b\" title=\"Move (v)\"><!></button> <button class=\"tool svelte-7si10b\" title=\"Label (l)\"><!></button></div>"), dr = d("<span class=\"n svelte-7si10b\"> </span>"), fr = d("<button role=\"tab\"><!> <!></button>"), pr = d("<div class=\"tabs svelte-7si10b\" role=\"tablist\"></div>"), mr = d("<div class=\"row2 svelte-7si10b\"><h1 class=\"svelte-7si10b\"> </h1> <span class=\"faint svelte-7si10b\"> </span> <span class=\"grow svelte-7si10b\"></span> <div class=\"seg svelte-7si10b\" role=\"group\" aria-label=\"Show only\"><button>Unread</button> <button>Starred</button> <button>Files</button> <button title=\"Mail where I am on To\">To me</button></div></div> <!>", 1), hr = d("<div class=\"atlas-notice error\"> <div class=\"actions\"><button class=\"atlas-btn\">Try again</button><button class=\"atlas-btn\">Settings…</button></div></div>"), gr = d("<p class=\"svelte-7si10b\">Nothing in the index matches.</p><button class=\"atlas-btn\">Search the servers too</button>", 1), _r = d("<p class=\"zero svelte-7si10b\">Inbox zero.</p><p class=\"faint svelte-7si10b\">Nothing to answer. c writes a new message.</p>", 1), vr = d("<p class=\"faint svelte-7si10b\"> </p>"), yr = d("<div class=\"empty svelte-7si10b\"><!></div>"), br = d("<section class=\"listpane svelte-7si10b\"><header class=\"lhead svelte-7si10b\"><div class=\"row1 svelte-7si10b\"><!> <div class=\"search svelte-7si10b\"><!> <input placeholder=\"Search mail…\" aria-label=\"Search mail\" title=\"Words, or from: to: subject: has:attachment is:unread before: after:\" class=\"svelte-7si10b\"/> <!></div> <button class=\"tool svelte-7si10b\" title=\"Check for new mail (⇧G)\"><!></button> <button class=\"tool svelte-7si10b\" title=\"Layout and density\"><!></button> <button class=\"tool svelte-7si10b\" title=\"All commands (Ctrl+K)\"><!></button></div> <!> <!></header> <!></section>"), xr = d("<div role=\"separator\" aria-label=\"Resize the list\"></div>"), Sr = d("<div class=\"readerpane svelte-7si10b\"><!></div>"), Cr = d("<div><!> <!> <!></div>"), wr = d("<div class=\"win svelte-7si10b\"><!></div>"), Tr = d("<div></div>"), Er = d("<div class=\"pending svelte-7si10b\"> </div>"), Dr = d("<div><!> <!> <!> <!> <!> <!></div>"), Or = {
	hash: "svelte-7si10b",
	code: ".mail.svelte-7si10b {position:relative;height:100%;display:flex;color:var(--text);background:var(--bg);font-size:calc(14px * var(--ui-scale, 1));container-type:inline-size;overflow:hidden;}.side.svelte-7si10b {position:relative;flex:none;width:var(--side-w);border-right:1px solid var(--border);background:var(--bg-alt);min-height:0;}.narrow.svelte-7si10b .side:where(.svelte-7si10b) {width:100%;}.work.svelte-7si10b {flex:1;min-width:0;display:flex;min-height:0;}.work.below.svelte-7si10b {flex-direction:column;}.listpane.svelte-7si10b {flex:none;width:var(--list-w);display:flex;flex-direction:column;min-height:0;min-width:0;border-right:1px solid var(--border);}.below.svelte-7si10b .listpane:where(.svelte-7si10b) {width:auto;height:var(--list-h);border-right:0;border-bottom:1px solid var(--border);}.full.svelte-7si10b .listpane:where(.svelte-7si10b) {flex:1;width:auto;border-right:0;}.readerpane.svelte-7si10b {flex:1;min-width:0;min-height:0;container-type:inline-size;}.grip.svelte-7si10b {flex:none;background:transparent;position:relative;z-index:3;}.grip.v.svelte-7si10b {width:5px;margin:0 -3px;cursor:col-resize;}.grip.h.svelte-7si10b {height:5px;margin:-3px 0;cursor:row-resize;}.side.svelte-7si10b .grip.v:where(.svelte-7si10b) {position:absolute;top:0;bottom:0;right:-3px;margin:0;}.grip.svelte-7si10b:hover {background:var(--accent-soft);}.lhead.svelte-7si10b {flex:none;padding:8px 10px 6px;display:grid;gap:6px;border-bottom:1px solid var(--border);}.row1.svelte-7si10b, .row2.svelte-7si10b, .selbar.svelte-7si10b, .chips.svelte-7si10b {display:flex;align-items:center;gap:6px;min-width:0;}.search.svelte-7si10b {flex:1;min-width:0;display:flex;align-items:center;gap:6px;background:var(--bg-hover);border:1px solid transparent;border-radius:var(--radius);padding:0 6px 0 10px;color:var(--text-faint);}.search.svelte-7si10b:focus-within {border-color:var(--accent);background:var(--bg);color:var(--text);}.search.svelte-7si10b input:where(.svelte-7si10b) {all:unset;flex:1;min-width:0;padding:7px 0;color:var(--text);}.search.svelte-7si10b input:where(.svelte-7si10b)::placeholder {color:var(--text-faint);}h1.svelte-7si10b {margin:0;font-size:1.05em;font-weight:650;color:var(--heading);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:0 1 auto;min-width:4.5em;}.row2.svelte-7si10b {flex-wrap:wrap;row-gap:4px;}.faint.svelte-7si10b {color:var(--text-faint);font-size:0.86em;white-space:nowrap;}.grow.svelte-7si10b {flex:1;}.seg.svelte-7si10b {display:flex;border:1px solid var(--border-strong);border-radius:var(--radius-sm);overflow:hidden;flex:none;}.seg.svelte-7si10b button:where(.svelte-7si10b) {all:unset;cursor:pointer;padding:3px 8px;font-size:0.82em;color:var(--text-muted);}.seg.svelte-7si10b button:where(.svelte-7si10b) + button:where(.svelte-7si10b) {border-left:1px solid var(--border);}.seg.svelte-7si10b button:where(.svelte-7si10b):hover {background:var(--bg-hover);color:var(--text);}.seg.svelte-7si10b button.on:where(.svelte-7si10b) {background:var(--accent-soft);color:var(--accent-strong);font-weight:600;}.seg.svelte-7si10b button:where(.svelte-7si10b):focus-visible, .tabs.svelte-7si10b button:where(.svelte-7si10b):focus-visible, .tool.svelte-7si10b:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}.tabs.svelte-7si10b {display:flex;gap:2px;margin-bottom:-7px;}.tabs.svelte-7si10b button:where(.svelte-7si10b) {all:unset;cursor:pointer;display:flex;align-items:center;gap:6px;padding:6px 12px 7px;color:var(--text-muted);border-bottom:2px solid transparent;font-size:0.92em;}.tabs.svelte-7si10b button:where(.svelte-7si10b):hover {color:var(--text);}.tabs.svelte-7si10b button.on:where(.svelte-7si10b) {color:var(--accent-strong);border-bottom-color:var(--accent);font-weight:600;}.n.svelte-7si10b {font-size:0.8em;padding:0 6px;border-radius:999px;background:var(--accent);color:var(--accent-fg);}.chips.svelte-7si10b {flex-wrap:wrap;}.chip.svelte-7si10b {font-size:0.82em;padding:1px 8px;border-radius:999px;background:var(--accent-soft);color:var(--accent-strong);}.chip.svelte-7si10b b:where(.svelte-7si10b) {font-weight:600;margin-right:2px;}.link.svelte-7si10b {all:unset;cursor:pointer;color:var(--accent);font-size:0.85em;}.selbar.svelte-7si10b {background:var(--accent-soft);border-radius:var(--radius-sm);padding:2px 4px;}.tool.svelte-7si10b {all:unset;cursor:pointer;padding:6px;border-radius:var(--radius-sm);color:var(--text-muted);display:grid;place-items:center;min-width:24px;min-height:24px;flex:none;}.tool.svelte-7si10b:hover {background:var(--bg-hover);color:var(--text);}.empty.svelte-7si10b {flex:1;display:grid;align-content:center;justify-items:center;gap:8px;padding:30px;text-align:center;color:var(--text-muted);}.empty.svelte-7si10b p:where(.svelte-7si10b) {margin:0;}.zero.svelte-7si10b {font-size:1.3em;font-weight:600;color:var(--heading);}.windows.svelte-7si10b {position:absolute;right:16px;bottom:0;z-index:40;display:flex;gap:12px;align-items:flex-end;max-width:calc(100% - 32px);}.win.svelte-7si10b {width:min(560px, calc(100vw - 32px));max-height:85%;overflow:auto;border-radius:var(--radius) var(--radius) 0 0;box-shadow:var(--shadow-md, 0 8px 30px rgba(0, 0, 0, 0.3));}.windows.big.svelte-7si10b {inset:12px;right:12px;bottom:12px;}.windows.big.svelte-7si10b .win:where(.svelte-7si10b) {width:100%;height:100%;max-height:none;border-radius:var(--radius);}.pending.svelte-7si10b {position:absolute;right:16px;top:12px;z-index:30;font:600 0.9em var(--font-mono);padding:4px 10px;border-radius:var(--radius-sm);background:var(--bg-elev);border:1px solid var(--border-strong);}\n  @container (max-width: 900px) {.seg.svelte-7si10b {display:none;} }"
};
function kr(s, u) {
	re(u, !0), l(s, Or);
	let d = new tr(u.atlas), f = (e, t) => {
		try {
			return localStorage.getItem(`atlas-email-${e}`) ?? t;
		} catch {
			return t;
		}
	}, p = (e, t) => {
		try {
			localStorage.setItem(`atlas-email-${e}`, t);
		} catch {}
	}, m = M(X(f("layout", String(u.atlas.plugin.settings.layout ?? "three")))), _ = M(f("density", String(u.atlas.plugin.settings.density ?? "comfortable")) === "compact");
	d.byDate = f("search-order", String(u.atlas.plugin.settings.search_order ?? "newest first")) !== "best match";
	function y() {
		d.byDate = !d.byDate, p("search-order", d.byDate ? "newest first" : "best match"), d.load();
	}
	let b = M(X(Number(f("side-w", "232")))), x = M(X(Number(f("list-w", "420")))), S = M(X(Number(f("list-h", "320")))), D = M(1200), k = M("list"), N = M(!1), P = M(document.documentElement.dataset.theme !== "light"), I = M(void 0), z = M(void 0), U = M(""), te = M(!1), q = G(() => E(D) < 700), Y = G(() => !E(q) && E(D) < 1100), ne = G(() => E(D) - (E(Y) ? 56 : E(b)) - E(x) >= 460), ie = G(() => E(q) || E(m) === "three" && !E(ne) ? "full" : E(m)), ae = G(() => E(ie) !== "full" || d.openId !== null || d.reading), oe = G(() => d.composers.filter((e) => !e.inline));
	function se() {
		E(N) ? Q(N, !1) : d.checked.length ? d.checked = [] : d.openId === null ? d.query && (Q(U, ""), d.search("")) : (d.close(), Q(k, "list"));
	}
	function le(e) {
		e.draft && e.count === 1 ? d.editDraft(e.id) : (d.read(e.id), E(q) && Q(k, "reader"));
	}
	function ue(e, t = d.targets()) {
		if (e === "snooze") u.atlas.pick({
			placeholder: "Snooze until… (tomorrow 9, mon 14:00, 3h, 2026-11-02 08:00)",
			tag: "Snooze",
			items: j().map((e) => ({
				value: String(e.at),
				title: e.label
			})),
			typed: (e) => {
				let t = R(e);
				return t ? `Until ${(/* @__PURE__ */ new Date(t * 1e3)).toLocaleString(void 0, {
					weekday: "short",
					day: "numeric",
					month: "short",
					hour: "2-digit",
					hourCycle: "h23",
					minute: "2-digit"
				})}` : "Type a time: tomorrow 9, mon 14:00, 3h";
			},
			onpick: (e, n) => {
				let r = n ? R(e) : Number(e);
				r && d.snooze(r, t);
			}
		});
		else if (e === "move" || e === "go") {
			let n = e === "move" ? t[0]?.account ?? d.view.account ?? d.accounts[0]?.name : null, r = d.folders.filter((e) => (!n || e.account === n) && e.role !== "other" && e.role !== "view" && e.role !== "all");
			u.atlas.pick({
				placeholder: e === "move" ? "Move to which folder?" : "Go to which folder?",
				tag: e === "move" ? "Move" : "Go to",
				items: r.map((e) => ({
					value: `${e.account}\u0000${e.path}`,
					title: e.label,
					detail: d.accounts.length > 1 ? e.account : e.role ?? void 0,
					section: d.accounts.length > 1 ? e.account : void 0
				})),
				typed: e === "move" ? (e) => `New folder “${e}”` : void 0,
				onpick: async (r, i) => {
					if (i && e === "move") {
						try {
							let e = await d.call("folder_create", {
								account: n,
								name: r
							});
							await d.loadFolders(), d.moveTo(e.path, r, t);
						} catch (e) {
							d.toast(`No folder made: ${e.message}`, "error");
						}
						return;
					}
					let [a, o] = r.split("\0"), s = d.folders.find((e) => e.account === a && e.path === o);
					e === "move" ? d.moveTo(o, s?.label ?? o, t) : d.go({
						name: "folder",
						account: a,
						folder: o,
						label: s?.label ?? o
					});
				}
			});
		} else if (e === "label") {
			let e = new Set(d.rows.flatMap((e) => e.labels)), n = new Set(t.flatMap((e) => e.labels));
			u.atlas.pick({
				placeholder: "Label… (a label it has is taken off)",
				tag: "Label",
				items: [...e].sort().map((e) => ({
					value: e,
					title: e.replace(/^\$/, ""),
					detail: n.has(e) ? "on it — pick to take it off" : void 0
				})),
				typed: (e) => `New label “${e}”`,
				onpick: (e) => n.has(e) ? d.label([], [e], t) : d.label([e], [], t)
			});
		} else u.atlas.pick({
			placeholder: "Write from a template… (notes in mail/templates/)",
			tag: "Template",
			items: async () => (await d.call("templates")).templates.map((e) => ({
				value: JSON.stringify(e),
				title: e.name,
				detail: e.subject
			})),
			onpick: (e) => {
				let t = JSON.parse(e);
				d.compose({
					subject: t.subject ?? "",
					to: t.to ?? "",
					cc: t.cc ?? "",
					body: t.body
				});
			}
		});
	}
	function fe(e, t) {
		if (typeof u.atlas.shell.popMenu != "function") return;
		let n = d.checked.includes(t.thread) ? d.targets() : [t], r = (e, t, n = {}) => {
			let r = Mn.find((t) => t.id === e);
			return r ? {
				label: n.label ?? r.title,
				hint: In(r.keys)[0],
				danger: n.danger,
				run: () => void t()
			} : null;
		}, i = n.every((e) => e.folder_role === "trash");
		u.atlas.shell.popMenu(e, [
			r("reply", () => d.reply("reply", t.id)),
			r("reply-all", () => d.reply("all", t.id)),
			r("forward", () => d.reply("forward", t.id)),
			null,
			r("archive", () => d.archive(n)),
			r("toggle-read", () => d.toggleRead(n), { label: n.some((e) => e.unread > 0) ? "Mark read" : "Mark unread" }),
			r("star", () => d.toggleStar(n), { label: n.some((e) => e.flagged) ? "Unstar" : "Star" }),
			d.view.name === "snoozed" ? r("unsnooze", () => d.unsnooze(n)) : r("snooze", () => ue("snooze", n)),
			r("move", () => ue("move", n)),
			r("label", () => ue("label", n)),
			r("note", () => d.saveNote(t.thread), { label: t.saved ? "Save as note again" : "Save as note" }),
			null,
			r("spam", () => d.spam(n)),
			r("trash", () => d.trash(n), {
				danger: !0,
				label: i ? "Delete for good" : "Delete"
			})
		], {
			path: t.saved ?? void 0,
			openLabel: "Open its note"
		});
	}
	function pe() {
		u.atlas.pick({
			placeholder: "Do what? (every command of the Email pane)",
			tag: "Email",
			items: Mn.filter((e) => e.id !== "palette" && (!e.when || e.when(d))).map((e) => ({
				value: e.id,
				title: e.title,
				detail: In(e.keys).join("  ·  ") || void 0,
				section: e.group
			})),
			onpick: (e) => Mn.find((t) => t.id === e)?.run(d, $)
		});
	}
	function me() {
		u.atlas.pick({
			placeholder: "Layout of the Email pane",
			tag: "Layout",
			items: [
				{
					value: "three",
					title: "Three panes",
					detail: "folders, list, reader side by side"
				},
				{
					value: "below",
					title: "Reader below the list",
					detail: "the list on top, the message under it"
				},
				{
					value: "full",
					title: "List, then message",
					detail: "the message opens over the list; u goes back"
				},
				{
					value: E(_) ? "comfortable" : "compact",
					title: E(_) ? "Comfortable rows" : "Compact rows",
					detail: E(_) ? "two lines with a preview" : "one line each, more on screen"
				}
			],
			onpick: (e) => {
				e === "compact" || e === "comfortable" ? (Q(_, e === "compact"), p("density", e)) : (Q(m, e, !0), p("layout", e));
			}
		});
	}
	let $ = {
		pick: ue,
		palette: pe,
		back: se,
		focusSearch: () => {
			E(I)?.focus(), E(I)?.select();
		},
		help: () => Q(N, !E(N)),
		expandAll: (e) => E(z)?.expandAll(e),
		find: () => E(z)?.find(),
		rules: () => typeof u.atlas.openDialog == "function" ? void u.atlas.openDialog(V, {
			title: "Rules",
			width: 860,
			height: 640
		}) : u.atlas.openView(V, {
			title: "Email rules",
			icon: "mail"
		}),
		layout: me
	}, he = M(""), ge, _e = !1, ve = (e) => {
		_e = !!E(Ee)?.contains(e.target);
	};
	function ye(e) {
		let t = e.target;
		if (t.closest("input, textarea, select, [contenteditable=true], [role=dialog] input")) {
			e.key === "Escape" && t === E(I) && E(I)?.blur();
			return;
		}
		if (!E(Ee)?.contains(t) && !(t === document.body && _e) || (e.key === "Enter" || e.key === " ") && t.closest("button, a, [role=menuitem]")) return;
		let n = Nn(e);
		if ([
			"shift",
			"control",
			"alt",
			"meta"
		].includes(e.key.toLowerCase())) return;
		let r = E(he) ? `${E(he)} ${n}` : n;
		if (clearTimeout(ge), !E(he) && Fn.has(n)) {
			Q(he, n, !0), ge = setTimeout(() => Q(he, ""), 1200), e.preventDefault();
			return;
		}
		Q(he, "");
		let i = Pn.get(r);
		!i || i.when && !i.when(d) || (e.preventDefault(), e.stopPropagation(), i.run(d, $));
	}
	let be;
	function xe() {
		clearTimeout(be), be = setTimeout(() => d.search(E(U)), 140);
	}
	async function Se() {
		if (d.search(E(U)), E(U).trim()) try {
			let e = await d.call("search_server", { query: E(U) }, 300);
			e.added && (d.toast(`${e.added} more from the server`), d.load());
		} catch (e) {
			d.toast(`The server search failed: ${e.message}`, "error");
		}
	}
	function Ce(e) {
		d.quick = d.quick === e ? "" : e, d.load();
	}
	function we(e) {
		d.kind = e, d.load();
	}
	function Te(e, t) {
		e.preventDefault();
		let n = e.clientX, r = e.clientY, i = E(b), a = E(x), o = E(S), s = (e) => {
			t === "side" ? Q(b, Math.max(170, Math.min(420, i + e.clientX - n)), !0) : t === "list" ? Q(x, Math.max(300, Math.min(900, a + e.clientX - n)), !0) : Q(S, Math.max(160, Math.min(900, o + e.clientY - r)), !0);
		}, c = () => {
			window.removeEventListener("pointermove", s), window.removeEventListener("pointerup", c), p("side-w", String(E(b))), p("list-w", String(E(x))), p("list-h", String(E(S))), document.body.style.userSelect = "";
		};
		document.body.style.userSelect = "none", window.addEventListener("pointermove", s), window.addEventListener("pointerup", c);
	}
	let Ee = M(void 0);
	F(() => E(Ee) ? d.steps.attach(E(Ee)) : void 0), d.stepped = (e) => {
		Q(U, e.query, !0), E(q) && Q(k, e.open === null ? "list" : "reader", !0);
	};
	let De = null;
	F(() => {
		let e = JSON.stringify(u.atlas.plugin.settings.accounts ?? []);
		De === null ? De = e : e !== De && (De = e, d.call("watch", {}, 30).catch(() => {}).then(() => d.later()));
	}), de(() => {
		d.start();
		let e = [
			u.atlas.helper.on("changed", () => d.later()),
			u.atlas.helper.on("bodies", () => d.later("list")),
			u.atlas.helper.on("status", (e) => {
				let t = e, n = d.accounts.find((e) => e.name === t.account);
				n && (n.status = t, n.syncing = t.state === "syncing");
			}),
			u.atlas.helper.on("woke", () => {
				d.toast("Snoozed mail is back in the inbox"), d.later();
			}),
			u.atlas.helper.on("rule", (e) => {
				let t = e;
				d.toast(`Rule “${t.rule}”: ${t.count} message${t.count === 1 ? "" : "s"}`);
			})
		], t = new MutationObserver(() => Q(P, document.documentElement.dataset.theme !== "light"));
		t.observe(document.documentElement, {
			attributes: !0,
			attributeFilter: ["data-theme"]
		});
		let n = async (e) => {
			let t = e.detail, n = await ee(d.atlas, `A new folder in ${t}:`);
			if (n) try {
				await d.call("folder_create", {
					account: t,
					name: n
				}), await d.loadFolders(), d.toast(`Folder “${n}” made`, "success");
			} catch (e) {
				d.toast(`No folder made: ${e.message}`, "error");
			}
		}, r = () => {
			d.loadAccounts(), d.later();
		};
		window.addEventListener("atlas-email:new-folder", n), window.addEventListener("atlas-email:signed-in", r);
		let i = (e) => {
			let t = e.detail ?? {};
			(t.account || t.view === "inbox") && d.go({
				name: "inbox",
				account: t.account ?? null,
				folder: null,
				label: "Inbox"
			}), t.kind && (d.split ? (d.kind = t.kind, d.load()) : d.search(`in:inbox is:${t.kind}`)), t.search && (Q(U, t.search, !0), d.search(t.search)), t.id && (d.read(t.id), E(q) && Q(k, "reader")), t.compose && d.compose(t.compose), t.reply && d.reply(t.reply.mode, t.reply.id, !1);
		};
		window.addEventListener("atlas-email:open", i);
		let a = window.__atlasEmailOpen;
		return a && (i(new CustomEvent("x", { detail: a })), window.__atlasEmailOpen = void 0), () => {
			e.forEach((e) => e()), t.disconnect(), window.removeEventListener("atlas-email:new-folder", n), window.removeEventListener("atlas-email:signed-in", r), window.removeEventListener("atlas-email:open", i);
		};
	});
	let Oe = G(() => d.query ? "Search" : d.view.label), ke = [
		[
			"person",
			"People",
			"person"
		],
		[
			"newsletter",
			"Newsletters",
			"news"
		],
		[
			"notification",
			"Notifications",
			"bell"
		]
	];
	var Ae = Dr();
	w("keydown", ce, ye), w("pointerdown", ce, ve, !0);
	let je, Me;
	var Ne = J(Ae), Pe = (e) => {
		var t = ir(), r = J(t);
		Ie(r, {
			get mail() {
				return d;
			},
			get rail() {
				return E(Y);
			},
			onpicked: () => {
				E(q) && Q(k, "list");
			}
		});
		var i = A(r, 2), a = (e) => {
			var t = rr();
			T("pointerdown", t, (e) => Te(e, "side")), C(e, t);
		};
		n(i, (e) => {
			!E(Y) && !E(q) && e(a);
		}), B(t), C(e, t);
	};
	n(Ne, (e) => {
		E(q) && E(k) !== "side" || e(Pe);
	});
	var Fe = A(Ne, 2), Le = (i) => {
		var s = Cr();
		let l;
		var f = J(s), p = (i) => {
			var s = br(), l = J(s), f = J(l), p = J(f), m = (e) => {
				var t = ar(), n = J(t);
				r(n, { name: "menu" }), B(t), T("click", t, () => Q(k, "side")), C(e, t);
			};
			n(p, (e) => {
				E(q) && e(m);
			});
			var g = A(p, 2), b = J(g);
			r(b, {
				name: "search",
				size: 15
			});
			var x = A(b, 2);
			W(x), a(x, (e) => Q(I, e), () => E(I));
			var S = A(x, 2), w = (e) => {
				var t = or(), n = J(t);
				r(n, {
					name: "x",
					size: 14
				}), B(t), T("click", t, () => {
					Q(U, ""), d.search("");
				}), C(e, t);
			};
			n(S, (e) => {
				E(U) && e(w);
			}), B(g);
			var D = A(g, 2), j = J(D);
			r(j, { name: "refresh" }), B(D);
			var M = A(D, 2), N = J(M);
			r(N, { name: "layout" }), B(M);
			var P = A(M, 2), F = J(P);
			r(F, { name: "keyboard" }), B(P), B(f);
			var L = A(f, 2), R = (t) => {
				var r = lr(), i = J(r);
				v(i, 17, () => d.chips, ([e, t]) => e + t, (t, n) => {
					var r = G(() => O(E(n), 2));
					let i = () => E(r)[0], a = () => E(r)[1];
					var o = sr(), s = J(o), l = H(s), u = A(s, 1, !0);
					B(o), e(() => {
						c(l, `${i() ?? ""}:`), c(u, a());
					}), C(t, o);
				});
				var a = A(i), o = (t) => {
					var n = cr(), r = Z(n), i = H(r, !0), a = A(r);
					e(() => c(i, d.byDate ? "Newest first" : "Best match")), T("click", r, y), T("click", a, Se), C(t, n);
				};
				n(a, (e) => {
					d.query && e(o);
				}), B(r), C(t, r);
			};
			n(L, (e) => {
				(d.chips.length || d.query) && e(R);
			});
			var z = A(L, 2), V = (t) => {
				var n = ur(), i = J(n), a = J(i);
				r(a, { name: "x" }), B(i);
				var o = A(i, 2), s = H(o), l = A(o, 4), u = J(l);
				r(u, { name: "archive" }), B(l);
				var f = A(l, 2), p = J(f);
				r(p, { name: "trash" }), B(f);
				var m = A(f, 2), h = J(m);
				r(h, { name: "read" }), B(m);
				var g = A(m, 2), _ = J(g);
				r(_, { name: "unread" }), B(g);
				var v = A(g, 2), y = J(v);
				r(y, { name: "star" }), B(v);
				var b = A(v, 2), x = J(b);
				r(x, { name: "clock" }), B(b);
				var S = A(b, 2), w = J(S);
				r(w, { name: "folder" }), B(S);
				var E = A(S, 2), D = J(E);
				r(D, { name: "label" }), B(E), B(n), e(() => c(s, `${d.checked.length ?? ""} checked`)), T("click", i, () => d.selectWhere("none")), T("click", l, () => d.archive()), T("click", f, () => d.trash()), T("click", m, () => d.mark("read", !0)), T("click", g, () => d.mark("read", !1)), T("click", v, () => d.toggleStar()), T("click", b, () => ue("snooze")), T("click", S, () => ue("move")), T("click", E, () => ue("label")), C(t, n);
			}, ee = (i) => {
				var a = mr(), s = Z(a), l = J(s), u = H(l, !0), f = A(l, 2), p = H(f), m = A(f, 4), h = J(m);
				let g;
				var _ = A(h, 2);
				let y;
				var b = A(_, 2);
				let x;
				var S = A(b, 2);
				let w;
				B(m), B(s);
				var D = A(s, 2), k = (i) => {
					var a = pr();
					v(a, 21, () => ke, ([e, t, n]) => e, (i, a) => {
						var s = G(() => O(E(a), 3));
						let l = () => E(s)[0], u = () => E(s)[1], f = () => E(s)[2], p = G(() => d.counts[l()]);
						var m = fr();
						let h;
						var g = J(m);
						r(g, {
							get name() {
								return f();
							},
							size: 14
						});
						var _ = A(g, 1, !0), v = A(_), y = (t) => {
							var n = dr(), r = H(n, !0);
							e(() => c(r, E(p).unread)), C(t, n);
						};
						n(v, (e) => {
							E(p)?.unread && e(y);
						}), B(m), e(() => {
							t(m, "aria-selected", (d.kind || "person") === l()), h = o(m, 1, "svelte-7si10b", null, h, { on: (d.kind || "person") === l() }), c(_, u());
						}), T("click", m, () => we(l())), C(i, m);
					}), B(a), C(i, a);
				};
				n(D, (e) => {
					d.split && !d.query && e(k);
				}), e(() => {
					c(u, E(Oe)), c(p, `${d.total ? `${d.total} conversation${d.total === 1 ? "" : "s"}` : ""}${d.unread ? ` · ${d.unread} unread` : ""}`), g = o(h, 1, "svelte-7si10b", null, g, { on: d.quick === "unread" }), y = o(_, 1, "svelte-7si10b", null, y, { on: d.quick === "starred" }), x = o(b, 1, "svelte-7si10b", null, x, { on: d.quick === "attachments" }), w = o(S, 1, "svelte-7si10b", null, w, { on: d.quick === "mentions" });
				}), T("click", h, () => Ce("unread")), T("click", _, () => Ce("starred")), T("click", b, () => Ce("attachments")), T("click", S, () => Ce("mentions")), C(i, a);
			};
			n(z, (e) => {
				d.checked.length ? e(V) : e(ee, -1);
			}), B(l);
			var te = A(l, 2), Y = (t) => {
				var n = hr(), r = J(n, !0), i = A(r), a = J(i), o = A(a);
				B(i), B(n), e(() => c(r, d.error)), T("click", a, () => d.load()), T("click", o, () => u.atlas.plugin.openSettings()), C(t, n);
			}, X = (t) => {
				var r = yr(), i = J(r), a = (e) => {
					var t = gr(), n = A(Z(t));
					T("click", n, Se), C(e, t);
				}, o = (e) => {
					Xn(e, { get atlas() {
						return u.atlas;
					} });
				}, s = (e) => {
					var t = _r();
					K(), C(e, t);
				}, l = (t) => {
					var n = vr(), r = H(n);
					e(() => c(r, `Nothing here${d.quick ? " with that filter" : ""}.`)), C(t, n);
				};
				n(i, (e) => {
					d.query ? e(a) : d.accounts.length ? d.view.name === "inbox" && !d.quick ? e(s, 2) : e(l, -1) : e(o, 1);
				}), B(r), C(t, r);
			}, ne = (e) => {
				$e(e, {
					get mail() {
						return d;
					},
					get compact() {
						return E(_);
					},
					onopen: le,
					onmenu: fe
				});
			};
			n(te, (e) => {
				d.error ? e(Y) : !d.loading && !d.rows.length ? e(X, 1) : e(ne, -1);
			}), B(s), e(() => t(s, "aria-label", E(Oe))), T("input", x, xe), T("keydown", x, (e) => {
				e.key === "Enter" ? (e.preventDefault(), Se()) : e.key === "Escape" ? (Q(U, ""), d.search(""), E(I)?.blur()) : e.key === "ArrowDown" && E(I)?.blur();
			}), h(x, () => E(U), (e) => Q(U, e)), T("click", D, () => Mn.find((e) => e.id === "refresh")?.run(d, $)), T("click", M, me), T("click", P, pe), C(i, s);
		};
		n(f, (e) => {
			(E(ie) !== "full" || !E(ae) || E(q) && E(k) !== "reader") && e(p);
		});
		var m = A(f, 2), g = (t) => {
			var n = xr();
			let r;
			e(() => r = o(n, 1, "grip svelte-7si10b", null, r, {
				h: E(ie) === "below",
				v: E(ie) === "three"
			})), T("pointerdown", n, (e) => Te(e, E(ie) === "below" ? "listH" : "list")), C(t, n);
		};
		n(m, (e) => {
			E(ie) !== "full" && e(g);
		});
		var b = A(m, 2), x = (e) => {
			var t = Sr(), n = J(t);
			{
				let e = G(() => E(ie) === "full");
				a(wn(n, {
					get mail() {
						return d;
					},
					get narrow() {
						return E(e);
					},
					onback: () => {
						d.close(), Q(k, "list");
					},
					onpick: ue
				}), (e) => Q(z, e, !0), () => E(z));
			}
			B(t), C(e, t);
		};
		n(b, (e) => {
			E(ae) && (!E(q) || E(k) === "reader") && e(x);
		}), B(s), e(() => l = o(s, 1, "work svelte-7si10b", null, l, {
			below: E(ie) === "below",
			full: E(ie) === "full"
		})), C(i, s);
	};
	n(Fe, (e) => {
		E(q) && E(k) === "side" || e(Le);
	});
	var Re = A(Fe, 2), ze = (t) => {
		var n = Tr();
		let r;
		v(n, 21, () => E(oe), (e) => e.key, (e, t) => {
			var n = wr();
			Vt(J(n), {
				get mail() {
					return d;
				},
				get c() {
					return E(t);
				},
				get big() {
					return E(te);
				},
				set big(e) {
					Q(te, e, !0);
				}
			}), B(n), C(e, n);
		}), B(n), e(() => r = o(n, 1, "windows svelte-7si10b", null, r, { big: E(te) || E(q) })), C(t, n);
	};
	n(Re, (e) => {
		E(oe).length && e(ze);
	});
	var Be = A(Re, 2), Ve = (e) => {
		Un(e, { onclose: () => Q(N, !1) });
	};
	n(Be, (e) => {
		E(N) && e(Ve);
	});
	var He = A(Be, 2);
	An(He, { get mail() {
		return d;
	} });
	var Ue = A(He, 2), We = (t) => {
		var n = Er(), r = H(n);
		e(() => c(r, `${E(he) ?? ""} …`)), C(t, n);
	};
	n(Ue, (e) => {
		E(he) && e(We);
	}), B(Ae), a(Ae, (e) => Q(Ee, e), () => E(Ee)), e(() => {
		je = o(Ae, 1, "mail svelte-7si10b", null, je, {
			narrow: E(q),
			dark: E(P)
		}), Me = g(Ae, "", Me, {
			"--side-w": `${(E(Y) ? 56 : E(b)) ?? ""}px`,
			"--list-w": `${E(x) ?? ""}px`,
			"--list-h": `${E(S) ?? ""}px`
		});
	}), i(Ae, "clientWidth", (e) => Q(D, e)), C(s, Ae), L();
}
u([
	"pointerdown",
	"click",
	"input",
	"keydown"
]);
// plugins/stable/email/ui/src/Thunderbird.svelte
var Ar = d("<p class=\"err svelte-h2hvl1\"> </p>"), jr = d("<p class=\"hint svelte-h2hvl1\">Reading Thunderbird's profiles…</p>"), Mr = d("<p class=\"hint svelte-h2hvl1\">No account found in a Thunderbird profile.</p>"), Nr = d("<small> </small>"), Pr = d("<button class=\"svelte-h2hvl1\">Open its card</button>"), Fr = d("<button> </button>"), Ir = d("<li class=\"svelte-h2hvl1\"><div class=\"who svelte-h2hvl1\"><b> </b><small class=\"svelte-h2hvl1\"> </small> <!></div> <!></li>"), Lr = d("<ul class=\"svelte-h2hvl1\"></ul>"), Rr = d("<p class=\"hint svelte-h2hvl1\">Add the account above first.</p>"), zr = d("<option> </option>"), Br = d("<p class=\"hint svelte-h2hvl1\"> </p>"), Vr = d("<li class=\"svelte-h2hvl1\"><span> </span><span> </span></li>"), Hr = d("<p class=\"svelte-h2hvl1\"> </p> <ul class=\"counts svelte-h2hvl1\"></ul> <div class=\"row svelte-h2hvl1\"><button class=\"primary svelte-h2hvl1\">Put them on the server</button></div>", 1), Ur = d("<p> </p>"), Wr = d("<div class=\"row svelte-h2hvl1\"><select aria-label=\"Account\" class=\"svelte-h2hvl1\"></select> <button class=\"svelte-h2hvl1\">Check</button></div> <!>", 1), Gr = d("<div class=\"tb svelte-h2hvl1\"><section><h3 class=\"svelte-h2hvl1\">Accounts in Thunderbird</h3> <p class=\"hint svelte-h2hvl1\">Each becomes a card in Email's settings; its password or sign-in is given there.</p> <!></section> <section><h3 class=\"svelte-h2hvl1\">Local mail</h3> <p class=\"hint svelte-h2hvl1\">What Thunderbird keeps on this computer only (a POP account's mail, gone from the server), put back on the server: into the folder of the same kind (Inbox, Sent, Trash…), read or starred as it was, each message once.</p> <!></section> <div class=\"go svelte-h2hvl1\"><button class=\"svelte-h2hvl1\">Close</button></div></div>"), Kr = {
	hash: "svelte-h2hvl1",
	code: ".tb.svelte-h2hvl1 {display:flex;flex-direction:column;gap:18px;height:100%;min-height:0;overflow:auto;padding:16px;box-sizing:border-box;background:var(--bg);color:var(--text);}h3.svelte-h2hvl1 {margin:0 0 2px;font-size:1em;}p.svelte-h2hvl1 {margin:4px 0;}.hint.svelte-h2hvl1, small.svelte-h2hvl1 {color:var(--text-muted);font-size:.9em;}.err.svelte-h2hvl1 {color:var(--danger, #c33);}ul.svelte-h2hvl1 {margin:6px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px;}li.svelte-h2hvl1 {display:flex;align-items:center;gap:10px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;}.who.svelte-h2hvl1 {flex:1;min-width:0;display:flex;flex-direction:column;overflow-wrap:anywhere;}.counts.svelte-h2hvl1 li:where(.svelte-h2hvl1) {justify-content:space-between;padding:3px 8px;font-size:.9em;}.row.svelte-h2hvl1 {display:flex;gap:8px;margin-top:6px;}select.svelte-h2hvl1 {flex:1;min-width:0;font:inherit;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:5px 7px;}button.svelte-h2hvl1 {padding:5px 12px;border-radius:6px;border:1px solid var(--border);background:var(--bg);color:var(--text);cursor:pointer;white-space:nowrap;font:inherit;}button.primary.svelte-h2hvl1 {background:var(--accent);border-color:var(--accent);color:var(--accent-text, #fff);}button.svelte-h2hvl1:disabled {opacity:.5;cursor:default;}.go.svelte-h2hvl1 {display:flex;justify-content:flex-end;margin-top:auto;}"
};
function qr(t, r) {
	re(r, !0), l(t, Kr);
	let i = M(X(_(() => (r.atlas.plugin.settings.accounts ?? []).filter((e) => e?.name)))), a = M(null), s = M(""), u = X({});
	_(() => N(r.atlas, "thunderbird")).then((e) => Q(a, e.accounts, !0), (e) => Q(s, String(e.message ?? e), !0));
	let d = (e) => E(i).some((t) => t.name === e.record.name || t.user && t.user === e.record.user);
	async function f(e, t) {
		try {
			Q(i, [...E(i), t.record], !0), await r.atlas.plugin.saveSettings({ accounts: E(i) }), u[e] = t.record.auth === "outlook" ? "Added: now its card's Sign in button." : "Added: now type its password on its card (an app password for Gmail).";
		} catch (n) {
			Q(i, E(i).filter((e) => e !== t.record), !0), u[e] = `Not added: ${n.message ?? n}`;
		}
	}
	let m = M(X(_(() => E(i)[0]?.name ?? ""))), h = M(X({ kind: "idle" }));
	async function g() {
		Q(h, {
			kind: "busy",
			text: `Comparing ${E(m)}'s local mail with its server…`
		}, !0);
		try {
			let e = await N(r.atlas, "thunderbird_mail", {
				account: E(m),
				dry: !0
			}, 600), t = Object.entries(e.missing ?? {}), n = t.reduce((e, [, t]) => e + t, 0);
			Q(h, n ? {
				kind: "missing",
				n,
				by: t
			} : {
				kind: "done",
				text: e.note ?? "The server already has every local message."
			}, !0);
		} catch (e) {
			Q(h, {
				kind: "done",
				text: String(e.message ?? e),
				error: !0
			}, !0);
		}
	}
	async function y(e) {
		Q(h, {
			kind: "busy",
			text: `Putting ${e} messages on the server…`
		}, !0);
		try {
			let e = await N(r.atlas, "thunderbird_mail", {
				account: E(m),
				dry: !1
			}, 1800);
			Q(h, {
				kind: "done",
				text: `${e.uploaded} put on the server; the list has them now${e.failed.length ? `; ${e.failed.length} failed: ${e.failed.slice(0, 3).join("; ")}` : "."}`,
				error: e.failed.length > 0
			}, !0);
		} catch (e) {
			Q(h, {
				kind: "done",
				text: String(e.message ?? e),
				error: !0
			}, !0);
		}
	}
	var b = Gr(), x = J(b), S = A(J(x), 4), w = (t) => {
		var n = Ar(), r = H(n, !0);
		e(() => c(r, E(s))), C(t, n);
	}, D = (e) => {
		var t = jr();
		C(e, t);
	}, k = (e) => {
		var t = Mr();
		C(e, t);
	}, j = (t) => {
		var i = Lr();
		v(i, 21, () => E(a), me, (t, i, a) => {
			var s = Ir(), l = J(s), p = J(l), m = H(p, !0), h = A(p), g = H(h), _ = A(h, 2), v = (t) => {
				var n = Nr();
				let r;
				var i = H(n, !0);
				e((e) => {
					r = o(n, 1, "svelte-h2hvl1", null, r, { err: e }), c(i, u[a]);
				}, [() => u[a].startsWith("Not")]), C(t, n);
			};
			n(_, (e) => {
				u[a] && e(v);
			}), B(l);
			var y = A(l, 2), b = (e) => {
				var t = Pr();
				T("click", t, () => r.atlas.plugin.openSettings()), C(e, t);
			}, x = G(() => u[a] && !u[a].startsWith("Not")), S = (t) => {
				var n = Fr();
				let r;
				var s = H(n, !0);
				e((e, t, i) => {
					n.disabled = e, r = o(n, 1, "svelte-h2hvl1", null, r, { primary: t }), c(s, i);
				}, [
					() => d(E(i)),
					() => !d(E(i)),
					() => d(E(i)) ? "Already a card" : "Add"
				]), T("click", n, () => f(a, E(i))), C(t, n);
			};
			n(y, (e) => {
				E(x) ? e(b) : e(S, -1);
			}), B(s), e(() => {
				c(m, E(i).user || E(i).name), c(g, `${E(i).imap_host ?? ""} · ${E(i).auth ?? ""} · ${E(i).profile ?? ""}`);
			}), C(t, s);
		}), B(i), C(t, i);
	};
	n(S, (e) => {
		E(s) ? e(w) : E(a) ? E(a).length ? e(j, -1) : e(k, 2) : e(D, 1);
	}), B(x);
	var P = A(x, 2), F = A(J(P), 4), I = (e) => {
		var t = Rr();
		C(e, t);
	}, R = (t) => {
		var r = Wr(), a = Z(r), s = J(a);
		v(s, 21, () => E(i), (e) => e.name, (t, n) => {
			var r = zr(), i = H(r), a = {};
			e(() => {
				c(i, `${E(n).name ?? ""}${E(n).user ? ` — ${E(n).user}` : ""}`), a !== (a = E(n).name) && (r.value = (r.__value = a) ?? "");
			}), C(t, r);
		}), B(s), p(s);
		var l = A(s, 2);
		B(a);
		var u = A(a, 2), d = (t) => {
			var n = Br(), r = H(n, !0);
			e(() => c(r, E(h).text)), C(t, n);
		}, f = (t) => {
			let n = G(() => E(h).n);
			var r = Hr(), i = Z(r), a = H(i), o = A(i, 2);
			v(o, 21, () => E(h).by, ([e, t]) => e, (t, n) => {
				var r = G(() => O(E(n), 2));
				let i = () => E(r)[0], a = () => E(r)[1];
				var o = Vr(), s = J(o), l = H(s, !0), u = A(s), d = H(u, !0);
				B(o), e(() => {
					c(l, i()), c(d, a());
				}), C(t, o);
			}), B(o);
			var s = A(o, 2), l = H(s);
			e(() => c(a, `${E(n) ?? ""} message${E(n) === 1 ? "" : "s"} Thunderbird keeps for ${E(m) ?? ""} ${E(n) === 1 ? "is" : "are"} not on the server:`)), T("click", l, () => y(E(n))), C(t, r);
		}, _ = (t) => {
			var n = Ur();
			let r;
			var i = H(n, !0);
			e(() => {
				r = o(n, 1, "svelte-h2hvl1", null, r, { err: E(h).error }), c(i, E(h).text);
			}), C(t, n);
		};
		n(u, (e) => {
			E(h).kind === "busy" ? e(d) : E(h).kind === "missing" ? e(f, 1) : E(h).kind === "done" && e(_, 2);
		}), e(() => {
			s.disabled = E(h).kind === "busy", l.disabled = !E(m) || E(h).kind === "busy";
		}), T("change", s, () => Q(h, { kind: "idle" }, !0)), U(s, () => E(m), (e) => Q(m, e)), T("click", l, g), C(t, r);
	};
	n(F, (e) => {
		E(i).length ? e(R, -1) : e(I);
	}), B(P);
	var z = A(P, 2), V = H(z);
	B(b), T("click", V, function(...e) {
		r.onclose?.apply(this, e);
	}), C(t, b), L();
}
u(["click", "change"]);
// plugins/stable/email/ui/src/SignIn.svelte
var Jr = d("<p class=\"svelte-1gsd9hw\">No account signs in on a provider's page: set one's Sign-in to <b class=\"svelte-1gsd9hw\">outlook</b> or <b class=\"svelte-1gsd9hw\">google</b> in Email's settings.</p> <div class=\"go svelte-1gsd9hw\"><button class=\"svelte-1gsd9hw\">Open Email's settings</button></div>", 1), Yr = d("<small class=\"svelte-1gsd9hw\"> </small>"), Xr = d("<li class=\"svelte-1gsd9hw\"><button class=\"pick svelte-1gsd9hw\"><b class=\"svelte-1gsd9hw\"> </b><!></button></li>"), Zr = d("<p class=\"svelte-1gsd9hw\">Which account?</p> <ul class=\"svelte-1gsd9hw\"></ul>", 1), Qr = d("<p class=\"hint svelte-1gsd9hw\"> </p>"), $r = d("<p class=\"svelte-1gsd9hw\">On the Microsoft page, type this code and sign in as <b class=\"svelte-1gsd9hw\"> </b>:</p> <div class=\"code svelte-1gsd9hw\"><span class=\"svelte-1gsd9hw\"> </span><button class=\"svelte-1gsd9hw\"> </button></div>", 1), ei = d("<p class=\"svelte-1gsd9hw\">Sign in as <b class=\"svelte-1gsd9hw\"> </b> </p>"), ti = d("<p class=\"svelte-1gsd9hw\">Sign in as <b class=\"svelte-1gsd9hw\"> </b> in the window that opened.</p>"), ni = d("<form class=\"row svelte-1gsd9hw\"><input aria-label=\"Return address\" placeholder=\"If it ends on a page that does not load: its https://localhost/… address\" class=\"svelte-1gsd9hw\"/> <button type=\"submit\" class=\"svelte-1gsd9hw\">Finish</button></form>"), ri = d("<p class=\"hint svelte-1gsd9hw\"><span class=\"dot svelte-1gsd9hw\"></span> </p> <div class=\"go svelte-1gsd9hw\"><button class=\"svelte-1gsd9hw\"> </button></div>", 1), ii = d("<!> <!>", 1), ai = d("<p class=\"ok svelte-1gsd9hw\"> </p>"), oi = d("<p class=\"err svelte-1gsd9hw\"> </p> <div class=\"go svelte-1gsd9hw\"><button class=\"primary svelte-1gsd9hw\">Try again</button></div>", 1), si = d("<div class=\"si svelte-1gsd9hw\"><!> <div class=\"go end svelte-1gsd9hw\"><button> </button></div></div>"), ci = {
	hash: "svelte-1gsd9hw",
	code: ".si.svelte-1gsd9hw {display:flex;flex-direction:column;gap:10px;height:100%;min-height:0;overflow:auto;padding:16px;box-sizing:border-box;background:var(--bg);color:var(--text);}p.svelte-1gsd9hw {margin:0;}.hint.svelte-1gsd9hw, small.svelte-1gsd9hw {color:var(--text-muted);font-size:.9em;}.ok.svelte-1gsd9hw {color:var(--success, #2a7);}.err.svelte-1gsd9hw {color:var(--danger, #c33);overflow-wrap:anywhere;}ul.svelte-1gsd9hw {margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px;}.pick.svelte-1gsd9hw {width:100%;display:flex;flex-direction:column;align-items:flex-start;text-align:left;}.code.svelte-1gsd9hw {display:flex;align-items:center;gap:12px;}.code.svelte-1gsd9hw span:where(.svelte-1gsd9hw) {font:600 1.6em var(--font-mono, monospace);letter-spacing:.12em;padding:6px 12px;border:1px solid var(--border);border-radius:8px;user-select:all;}.row.svelte-1gsd9hw {display:flex;gap:8px;}input.svelte-1gsd9hw {flex:1;min-width:0;font:inherit;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:5px 7px;}.go.svelte-1gsd9hw {display:flex;gap:8px;}.go.end.svelte-1gsd9hw {justify-content:flex-end;margin-top:auto;}button.svelte-1gsd9hw {padding:5px 12px;border-radius:6px;border:1px solid var(--border);background:var(--bg);color:var(--text);cursor:pointer;font:inherit;}button.primary.svelte-1gsd9hw {background:var(--accent);border-color:var(--accent);color:var(--accent-text, #fff);}button.svelte-1gsd9hw:disabled {opacity:.5;cursor:default;}.dot.svelte-1gsd9hw {display:inline-block;width:8px;height:8px;margin-right:6px;border-radius:50%;background:var(--accent); animation: svelte-1gsd9hw-pulse 1.2s ease-in-out infinite;}\n  @keyframes svelte-1gsd9hw-pulse { 50% { opacity: .25; } }"
};
function li(t, r) {
	re(r, !0), l(t, ci);
	let i = _(() => (r.atlas.plugin.settings.accounts ?? []).filter((e) => e?.name && (e.auth === "outlook" || e.auth === "google"))), a = M(X(_(() => r.account ?? r.record?.name ?? (i.length === 1 ? i[0].name : "")))), u = G(() => (r.record?.name === E(a) ? r.record : i.find((e) => e.name === E(a)))?.auth === "google" ? "Google" : "Microsoft"), d = M(X(_(() => E(a) ? { kind: "starting" } : { kind: "choose" }))), f = M(""), p = !1, m = (e) => void N(r.atlas, "signin_reopen", { url: e }).catch(() => window.open(e, "_blank")), g = () => {
		p || (Q(d, { kind: "done" }, !0), window.dispatchEvent(new CustomEvent("atlas-email:signed-in", { detail: { account: E(a) } })), N(r.atlas, "watch", {}, 30).catch(() => {}));
	}, y = (e) => {
		p || Q(d, {
			kind: "failed",
			why: String(e?.message ?? e)
		}, !0);
	}, b = !1;
	function x(e) {
		!b && e.trim() && (b = !0, N(r.atlas, "signin_finish", {
			redirect: e.trim(),
			account: E(a)
		}, 60).then(g, (e) => {
			b = !1, y(e);
		}));
	}
	async function S() {
		Q(d, { kind: "starting" }, !0), b = !1;
		try {
			let e = await N(r.atlas, "signin_start", r.record && r.record.name === E(a) ? { record: r.record } : { account: E(a) }, 60);
			if (p) return;
			if (e.flow === "automatic" || e.flow === "code") {
				let t = !1;
				return e.code && (t = await navigator.clipboard?.writeText(e.code).then(() => !0, () => !1) ?? !1), e.opened || m(e.url), Q(d, {
					kind: "waiting",
					flow: e.flow,
					url: e.url,
					code: e.code,
					copied: t
				}, !0), await N(r.atlas, "signin_finish", { account: E(a) }, e.flow === "code" ? 900 : 660), g();
			}
			Q(d, {
				kind: "waiting",
				flow: "window",
				url: e.url
			}, !0), (r.atlas.signIn ? r.atlas.signIn(e.url, e.redirect ?? "https://localhost") : (window.open(e.url, "_blank"), null))?.then(x, () => {});
		} catch (e) {
			y(e);
		}
	}
	_(() => E(d).kind === "starting") && S(), F(() => () => {
		p = !0;
	});
	let D = (e) => navigator.clipboard?.writeText(e).then(() => {
		E(d).kind === "waiting" && Q(d, {
			...E(d),
			copied: !0
		}, !0);
	}, () => {});
	var O = si(), k = J(O), j = (t) => {
		var o = s(), l = Z(o), u = (e) => {
			var t = Jr(), n = A(Z(t), 2), i = H(n);
			T("click", i, () => r.atlas.plugin.openSettings()), C(e, t);
		}, d = (t) => {
			var r = Zr(), o = A(Z(r), 2);
			v(o, 21, () => i, (e) => e.name, (t, r) => {
				var i = Xr(), o = J(i), s = J(o), l = H(s, !0), u = A(s), d = (t) => {
					var n = Yr(), i = H(n, !0);
					e(() => c(i, E(r).user)), C(t, n);
				};
				n(u, (e) => {
					E(r).user && e(d);
				}), B(o), B(i), e(() => c(l, E(r).name)), T("click", o, () => {
					Q(a, E(r).name, !0), S();
				}), C(t, i);
			}), B(o), C(t, r);
		};
		n(l, (e) => {
			i.length ? e(d, -1) : e(u);
		}), C(t, o);
	}, P = (t) => {
		var n = Qr(), r = H(n);
		e(() => c(r, `Asking ${E(u) ?? ""} for a sign-in for ${E(a) ?? ""}…`)), C(t, n);
	}, I = (t) => {
		var r = ii(), i = Z(r), o = (t) => {
			var n = $r(), r = Z(n), i = A(J(r)), o = H(i, !0);
			K(), B(r);
			var s = A(r, 2), l = J(s), u = H(l, !0), f = A(l), p = H(f, !0);
			B(s), e(() => {
				c(o, E(a)), c(u, E(d).code), c(p, E(d).copied ? "Copied" : "Copy");
			}), T("click", f, () => D(E(d).kind === "waiting" ? E(d).code ?? "" : "")), C(t, n);
		}, s = (t) => {
			var n = ei(), r = A(J(n)), i = H(r, !0), o = A(r);
			B(n), e(() => {
				c(i, E(a)), c(o, ` on the ${E(u) ?? ""} page in your browser.`);
			}), C(t, n);
		}, l = (t) => {
			var n = ti(), r = A(J(n)), i = H(r, !0);
			K(), B(n), e(() => c(i, E(a))), C(t, n);
		};
		n(i, (e) => {
			E(d).flow === "code" ? e(o) : E(d).flow === "automatic" ? e(s, 1) : e(l, -1);
		});
		var p = A(i, 2), g = (t) => {
			var n = ni(), r = J(n);
			W(r);
			var i = A(r, 2);
			B(n), e((e) => i.disabled = e, [() => !E(f).trim()]), w("submit", n, (e) => {
				e.preventDefault(), x(E(f));
			}), h(r, () => E(f), (e) => Q(f, e)), C(t, n);
		}, _ = (t) => {
			var n = ri(), r = Z(n), i = A(J(r));
			B(r);
			var a = A(r, 2), o = J(a), s = H(o);
			B(a), e(() => {
				c(i, `Atlas finishes by itself when ${E(u) ?? ""} sends you back.`), c(s, `Open the ${E(u) ?? ""} page again`);
			}), T("click", o, () => E(d).kind === "waiting" && m(E(d).url)), C(t, n);
		};
		n(p, (e) => {
			E(d).flow === "window" ? e(g) : e(_, -1);
		}), C(t, r);
	}, R = (t) => {
		var n = ai(), r = H(n);
		e(() => c(r, `Signed in: ${E(a) ?? ""}'s mail can be read now.`)), C(t, n);
	}, z = (t) => {
		var n = oi(), r = Z(n), i = H(r, !0), a = A(r, 2), o = H(a);
		e(() => c(i, E(d).why)), T("click", o, S), C(t, n);
	};
	n(k, (e) => {
		E(d).kind === "choose" ? e(j) : E(d).kind === "starting" ? e(P, 1) : E(d).kind === "waiting" ? e(I, 2) : E(d).kind === "done" ? e(R, 3) : e(z, -1);
	});
	var V = A(k, 2), U = J(V);
	let ee;
	var te = H(U, !0);
	B(V), B(O), e(() => {
		ee = o(U, 1, "svelte-1gsd9hw", null, ee, { primary: E(d).kind === "done" }), c(te, E(d).kind === "done" ? "Done" : "Close");
	}), T("click", U, function(...e) {
		r.onclose?.apply(this, e);
	}), C(t, O), L();
}
u(["click"]);
// plugins/stable/email/ui/src/view.ts
function ui(e, t) {
	if (t.arg === V) {
		let n = S(se, {
			target: e,
			props: {
				frame: "dialog",
				mail: oe(t),
				onclose: () => t.pane?.close?.()
			}
		});
		return () => x(n);
	}
	let n = (() => {
		try {
			return JSON.parse(String(t.arg ?? ""));
		} catch {
			return {};
		}
	})();
	if (n.dialog === "signin") {
		let r = S(li, {
			target: e,
			props: {
				atlas: t,
				account: n.account,
				record: n.record,
				onclose: () => t.pane?.close?.()
			}
		});
		return () => x(r);
	}
	if (t.arg === k) {
		let n = S(qr, {
			target: e,
			props: {
				atlas: t,
				onclose: () => t.pane?.close?.()
			}
		});
		return () => x(n);
	}
	e.style.height = "100%";
	let r = S(kr, {
		target: e,
		props: { atlas: t }
	});
	return () => x(r);
}
export { ui as default };
