import { $ as e, A as t, B as n, C as r, D as i, E as a, F as o, G as s, H as c, I as l, J as u, K as d, L as f, M as p, N as m, O as h, P as g, Q as _, R as v, S as y, T as b, U as x, V as S, W as C, X as w, Y as T, Z as E, _ as D, a as O, at as k, b as ee, ct as A, d as j, et as M, f as N, ft as P, g as F, gt as I, h as L, ht as R, i as z, it as B, j as V, k as te, l as H, lt as U, m as ne, mt as re, n as ie, nt as W, o as ae, ot as G, p as K, pt as oe, q, r as se, rt as J, s as ce, st as Y, t as le, tt as ue, u as X, ut as Z, v as de, vt as fe, w as Q, x as pe, y as me, z as $ } from "./ui-lib/Rules.js";
// plugins/stable/email/ui/src/Sidebar.svelte
var he = q("<span>New message</span>"), ge = q("<span class=\"name svelte-t2e5ba\"> </span>"), _e = q("<span> </span>"), ve = q("<button><!> <!> <!></button>"), ye = q("<span class=\"ini acct-ini svelte-t2e5ba\"> </span><span></span>", 1), be = q("<span class=\"spin svelte-t2e5ba\" title=\"Checking for mail…\"></span>"), xe = q("<span class=\"faint svelte-t2e5ba\">offline</span>"), Se = q("<!> <span class=\"acct svelte-t2e5ba\"> </span> <!> <!>", 1), Ce = q("<b>Sign-in needed.</b>"), we = q("<button class=\"link svelte-t2e5ba\">Sign in…</button>"), Te = q("<div class=\"err svelte-t2e5ba\" role=\"alert\"><span class=\"svelte-t2e5ba\"><!> </span> <!> <button class=\"link svelte-t2e5ba\">Settings…</button></div>"), Ee = q("<span class=\"ini svelte-t2e5ba\" aria-hidden=\"true\"> </span>"), De = q("<button class=\"twist svelte-t2e5ba\"><!></button>"), Oe = q("<div class=\"frow svelte-t2e5ba\"><button><!> <!> <!></button> <!></div>"), ke = q("<button><!><span class=\"name svelte-t2e5ba\"> </span></button>"), Ae = q("<button class=\"row faint svelte-t2e5ba\"><!><span class=\"name svelte-t2e5ba\"> </span></button> <!>", 1), je = q("<button class=\"row faint add svelte-t2e5ba\"><!><span class=\"name svelte-t2e5ba\">New folder…</span></button>"), Me = q("<!> <!> <!>", 1), Ne = q("<div class=\"group svelte-t2e5ba\"><button class=\"head svelte-t2e5ba\"><!></button> <!> <!></div>"), Pe = q("<div class=\"empty svelte-t2e5ba\"><p class=\"svelte-t2e5ba\">No mail account yet.</p> <button class=\"atlas-btn\">Add an account…</button> <button class=\"link svelte-t2e5ba\">From Thunderbird…</button></div>"), Fe = q("<nav aria-label=\"Mail folders\"><button class=\"compose svelte-t2e5ba\" title=\"New message (c)\"><!><!></button> <div class=\"group svelte-t2e5ba\"></div> <!></nav>"), Ie = {
	hash: "svelte-t2e5ba",
	code: ".side.svelte-t2e5ba {display:flex;flex-direction:column;gap:10px;padding:10px 8px 16px;overflow-y:auto;height:100%;box-sizing:border-box;font-size:0.95em;}.compose.svelte-t2e5ba {all:unset;box-sizing:border-box;display:flex;align-items:center;gap:10px;cursor:pointer;padding:9px 14px;border-radius:var(--radius);background:var(--accent);color:var(--accent-fg);font-weight:600;box-shadow:var(--shadow-sm);}.compose.svelte-t2e5ba:hover {filter:brightness(1.06);}.compose.svelte-t2e5ba:focus-visible {outline:2px solid var(--accent-strong);outline-offset:2px;}.rail.svelte-t2e5ba .compose:where(.svelte-t2e5ba) {justify-content:center;padding:9px;}.group.svelte-t2e5ba {display:flex;flex-direction:column;gap:1px;}.row.svelte-t2e5ba {all:unset;box-sizing:border-box;display:flex;align-items:center;gap:9px;cursor:pointer;padding:5px 8px 5px calc(8px + var(--depth, 0) * 14px);border-radius:var(--radius-sm);color:var(--text-muted);min-height:28px;flex:1;min-width:0;}.row.svelte-t2e5ba:hover {background:var(--bg-hover);color:var(--text);}.row.on.svelte-t2e5ba {background:var(--accent-soft);color:var(--accent-strong);font-weight:600;}.row.over.svelte-t2e5ba {outline:2px dashed var(--accent);background:var(--accent-soft);}.row.svelte-t2e5ba:focus-visible, .head.svelte-t2e5ba:focus-visible, .twist.svelte-t2e5ba:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}.rail.svelte-t2e5ba .row:where(.svelte-t2e5ba) {justify-content:center;padding:6px;}.frow.svelte-t2e5ba {display:flex;align-items:center;}.twist.svelte-t2e5ba {all:unset;cursor:pointer;padding:6px;border-radius:var(--radius-sm);color:var(--text-faint);}.twist.svelte-t2e5ba:hover {background:var(--bg-hover);color:var(--text);}.name.svelte-t2e5ba {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.n.svelte-t2e5ba {font-size:0.85em;color:var(--text-faint);font-variant-numeric:tabular-nums;}.n.strong.svelte-t2e5ba {color:var(--text);font-weight:600;}.rail.svelte-t2e5ba .n:where(.svelte-t2e5ba) {display:none;}.head.svelte-t2e5ba {all:unset;display:flex;align-items:center;gap:6px;cursor:pointer;padding:8px 8px 4px;color:var(--text-faint);font-size:0.78em;text-transform:uppercase;letter-spacing:0.06em;font-weight:600;min-width:0;}.head.svelte-t2e5ba:hover {color:var(--text-muted);}.rail.svelte-t2e5ba .head:where(.svelte-t2e5ba) {justify-content:center;padding:8px 0 4px;}.acct.svelte-t2e5ba {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-transform:none;letter-spacing:0;font-size:1.15em;}.faint.svelte-t2e5ba {color:var(--text-faint);font-weight:400;}.add.svelte-t2e5ba {font-size:0.9em;}\n  /* the rail's letter for a folder with no role of its own (and for an account): plain folders all drew the same\n     icon there, and two accounts' Inbox / Trash looked alike, with nothing to tell them apart but the tooltip */.ini.svelte-t2e5ba {width:18px;height:18px;display:inline-grid;place-items:center;border-radius:5px;border:1px solid var(--border);font-size:0.78em;font-weight:600;line-height:1;color:inherit;text-transform:uppercase;}.acct-ini.svelte-t2e5ba {border:none;background:var(--bg-hover);color:var(--text-muted);letter-spacing:0;font-size:1em;}.dot.svelte-t2e5ba {width:8px;height:8px;border-radius:50%;background:var(--text-faint);}.dot.busy.svelte-t2e5ba {background:var(--accent);}.dot.bad.svelte-t2e5ba {background:var(--red);}.dot.off.svelte-t2e5ba {background:transparent;border:1px solid var(--text-faint);}.spin.svelte-t2e5ba {width:9px;height:9px;border-radius:50%;border:2px solid var(--accent);border-right-color:transparent; animation: svelte-t2e5ba-spin 0.8s linear infinite;}\n  @keyframes svelte-t2e5ba-spin { to { transform: rotate(360deg); } }\n  @media (prefers-reduced-motion: reduce) {.spin.svelte-t2e5ba { animation: none;} }.err.svelte-t2e5ba {margin:2px 6px 6px;padding:8px 10px;border-radius:var(--radius-sm);background:color-mix(in srgb, var(--red) 12%, transparent);color:var(--text);font-size:0.88em;display:flex;flex-wrap:wrap;gap:6px 10px;}.err.svelte-t2e5ba span:where(.svelte-t2e5ba) {flex-basis:100%;overflow-wrap:anywhere;}.link.svelte-t2e5ba {all:unset;cursor:pointer;color:var(--accent);}.empty.svelte-t2e5ba {padding:14px 8px;color:var(--text-muted);display:grid;gap:8px;justify-items:start;}.empty.svelte-t2e5ba p:where(.svelte-t2e5ba) {margin:0;}"
};
function Le(e, t) {
	re(t, !0), f(e, Ie);
	let n = a(t, "rail", 3, !1), r = [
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
	], i = {
		inbox: "inbox",
		sent: "send",
		drafts: "draft",
		archive: "archive",
		junk: "spam",
		trash: "trash",
		snoozed: "clock",
		unimportant: "down",
		all: "all"
	}, c = {
		inbox: 0,
		unimportant: 1,
		snoozed: 2,
		drafts: 3,
		sent: 4,
		archive: 5,
		junk: 6,
		trash: 7,
		all: 8
	}, u = Z(() => t.mail.accounts.filter((e) => !e.error).length > 1), p = U(Y(h())), m = U(null);
	function h() {
		try {
			return JSON.parse(localStorage.getItem("atlas-email-folded") ?? "{}");
		} catch {
			return {};
		}
	}
	function g(e) {
		A(p, {
			..._(p),
			[e]: !_(p)[e]
		}, !0);
		try {
			localStorage.setItem("atlas-email-folded", JSON.stringify(_(p)));
		} catch {}
	}
	function v(e) {
		let n = t.mail.folders.filter((t) => t.account === e), r = n.filter((e) => e.role === "other" || e.role === "view"), i = n.filter((e) => e.role !== "other" && e.role !== "view"), a = i.filter((e) => e.role && c[e.role] !== void 0).sort((e, t) => c[e.role] - c[t.role]), o = i.filter((e) => !a.includes(e)).sort((e, t) => e.label.localeCompare(t.label)), s = a.map((e) => ({
			f: e,
			depth: 0,
			children: 0
		})), l = (e) => e.label.split(e.delimiter ?? "/");
		for (let t of o) {
			let n = l(t).length - 1, r = o.filter((e) => e !== t && e.label.startsWith(t.label + (t.delimiter ?? "/"))).length;
			o.some((n) => n !== t && t.label.startsWith(n.label + (n.delimiter ?? "/")) && _(p)[`${e}:${n.path}`]) || s.push({
				f: t,
				depth: n,
				children: r
			});
		}
		return {
			main: s,
			other: r
		};
	}
	let y = (e) => e.label.split(e.delimiter ?? "/").at(-1) ?? e.label, b = (e) => /[\p{L}\p{N}]/u.exec(e)?.[0] ?? "·";
	function C(e) {
		t.mail.go(e), t.onpicked?.();
	}
	let T = (e, n = null) => t.mail.view.name === e && t.mail.view.account === n, D = (e) => t.mail.view.name === "folder" && t.mail.view.account === e.account && t.mail.view.folder === e.path, O = (e) => [
		"inbox",
		"snoozed",
		"drafts",
		"scheduled",
		"unimportant"
	].includes(e) ? t.mail.counts[e] : void 0;
	function ee(e, n) {
		e.preventDefault(), A(m, null);
		let r = JSON.parse(e.dataTransfer?.getData("application/x-atlas-mail") || "[]"), i = t.mail.rows.filter((e) => r.includes(e.id) && e.account === n.account), a = i.filter((e) => e.folder !== n.path);
		(!i.length || a.length) && (a.length ? t.mail.moveTo(n.path, n.label, a) : r.length && t.mail.toast("Mail moves within its own account", "error"));
	}
	var j = Fe();
	let N;
	var P = J(j), F = J(P);
	Q(F, {
		name: "pen",
		size: 17
	});
	var L = G(F), z = (e) => {
		var t = he();
		s(e, t);
	};
	S(L, (e) => {
		n() || e(z);
	}), I(P);
	var te = G(P, 2);
	$(te, 21, () => r, ([e, t, n]) => e, (e, t) => {
		var r = Z(() => fe(_(t), 3));
		let i = () => _(r)[0], a = () => _(r)[1], o = () => _(r)[2], c = Z(() => O(i()));
		var f = d(), p = B(f), m = (e) => {
			var t = ve();
			let r;
			var d = J(t);
			Q(d, { get name() {
				return o();
			} });
			var f = G(d, 2), p = (e) => {
				var t = ge(), n = k(t, !0);
				M(() => x(n, _(u) && i() === "inbox" ? "All inboxes" : a())), s(e, t);
			};
			S(f, (e) => {
				n() || e(p);
			});
			var m = G(f, 2), h = (e) => {
				var t = _e();
				let n;
				var r = k(t, !0);
				M(() => {
					n = l(t, 1, "n svelte-t2e5ba", null, n, { strong: i() === "inbox" }), x(r, i() === "inbox" ? _(c).unread : _(c).total);
				}), s(e, t);
			};
			S(m, (e) => {
				_(c) && (i() === "inbox" ? _(c).unread : _(c).total) && e(h);
			}), I(t), M((e) => {
				r = l(t, 1, "row svelte-t2e5ba", null, r, { on: e }), V(t, "title", a());
			}, [() => T(i())]), w("click", t, () => C({
				name: i(),
				account: null,
				folder: null,
				label: _(u) && i() === "inbox" ? "All inboxes" : a()
			})), s(e, t);
		};
		S(p, (e) => {
			(i() !== "scheduled" && i() !== "unimportant" || (_(c)?.total ?? 0) > 0) && e(m);
		}), s(e, f);
	}), I(te);
	var H = G(te, 2);
	$(H, 17, () => t.mail.accounts, (e) => e.name, (e, r) => {
		let a = Z(() => `acct:${_(r).name}`), c = Z(() => v(_(r).name));
		var u = Ne(), f = J(u), h = J(f), T = (e) => {
			var t = ye(), n = B(t), i = k(n, !0), a = G(n);
			let o;
			M((e) => {
				x(i, e), o = l(a, 1, "dot svelte-t2e5ba", null, o, {
					busy: _(r).syncing,
					bad: _(r).error || _(r).status?.state === "error",
					off: _(r).status?.state === "offline"
				});
			}, [() => b(_(r).name)]), s(e, t);
		}, O = (e) => {
			var t = Se(), n = B(t);
			{
				let e = Z(() => _(p)[_(a)] ? "right" : "down");
				Q(n, {
					get name() {
						return _(e);
					},
					size: 12
				});
			}
			var i = G(n, 2), o = k(i, !0), c = G(i, 2), l = (e) => {
				var t = be();
				s(e, t);
			};
			S(c, (e) => {
				(_(r).syncing || _(r).status?.state === "syncing") && e(l);
			});
			var u = G(c, 2), d = (e) => {
				var t = xe();
				M(() => V(t, "title", _(r).status.error)), s(e, t);
			};
			S(u, (e) => {
				_(r).status?.state === "offline" && e(d);
			}), M(() => x(o, _(r).name)), s(e, t);
		};
		S(h, (e) => {
			n() ? e(T) : e(O, -1);
		}), I(f);
		var j = G(f, 2), N = (e) => {
			var n = Te(), i = J(n), a = J(i), o = (e) => {
				var t = Ce();
				s(e, t);
			};
			S(a, (e) => {
				!_(r).error && _(r).status?.trouble === "sign-in" && e(o);
			});
			var c = G(a, 1, !0);
			I(i);
			var l = G(i, 2), u = (e) => {
				var t = we();
				w("click", t, () => window.dispatchEvent(new CustomEvent("atlas-email:signin", { detail: _(r).name }))), s(e, t);
			};
			S(l, (e) => {
				(_(r).outlook || _(r).google) && e(u);
			});
			var d = G(l, 2);
			I(n), M(() => x(c, _(r).error ?? _(r).status?.error)), w("click", d, () => t.mail.atlas.plugin.openSettings()), s(e, n);
		};
		S(j, (e) => {
			(_(r).error || _(r).status?.state === "error") && e(N);
		});
		var P = G(j, 2), F = (e) => {
			var t = Me(), u = B(t);
			$(u, 17, () => _(c).main, ({ f: e, depth: t, children: n }) => e.path, (e, t) => {
				let a = () => _(t).f, c = () => _(t).depth, u = () => _(t).children;
				var d = Oe();
				let f;
				var h = J(d);
				let v;
				var T = J(h), O = (e) => {
					var t = Ee(), n = k(t, !0);
					M((e) => x(n, e), [() => b(y(a()))]), s(e, t);
				}, j = (e) => {
					{
						let t = Z(() => i[a().role ?? ""] ?? "folder");
						Q(e, { get name() {
							return _(t);
						} });
					}
				};
				S(T, (e) => {
					n() && !i[a().role ?? ""] ? e(O) : e(j, -1);
				});
				var N = G(T, 2), P = (e) => {
					var t = ge(), n = k(t, !0);
					M((e) => x(n, e), [() => y(a())]), s(e, t);
				};
				S(N, (e) => {
					n() || e(P);
				});
				var F = G(N, 2), L = (e) => {
					var t = _e();
					let n;
					var r = k(t, !0);
					M(() => {
						n = l(t, 1, "n svelte-t2e5ba", null, n, { strong: a().role === "inbox" }), x(r, a().unread);
					}), s(e, t);
				};
				S(F, (e) => {
					a().unread && a().role !== "sent" && a().role !== "trash" && a().role !== "junk" && a().role !== "drafts" && e(L);
				}), I(h);
				var R = G(h, 2), z = (e) => {
					var t = De(), n = J(t);
					{
						let e = Z(() => _(p)[`${_(r).name}:${a().path}`] ? "right" : "down");
						Q(n, {
							get name() {
								return _(e);
							},
							size: 12
						});
					}
					I(t), M(() => V(t, "aria-label", _(p)[`${_(r).name}:${a().path}`] ? "Show the folders in it" : "Hide the folders in it")), w("click", t, () => g(`${_(r).name}:${a().path}`)), s(e, t);
				};
				S(R, (e) => {
					u() && !n() && e(z);
				}), I(d), M((e) => {
					f = o(d, "", f, { "--depth": n() ? 0 : c() }), v = l(h, 1, "row svelte-t2e5ba", null, v, {
						on: e,
						over: _(m) === `${_(r).name}:${a().path}`
					}), V(h, "title", n() ? `${a().label} · ${_(r).name}` : a().label);
				}, [() => D(a())]), w("click", h, () => C({
					name: "folder",
					account: _(r).name,
					folder: a().path,
					label: a().label
				})), E("dragover", h, (e) => {
					e.preventDefault(), A(m, `${_(r).name}:${a().path}`);
				}), E("dragleave", h, () => A(m, null)), E("drop", h, (e) => ee(e, a())), s(e, d);
			});
			var f = G(u, 2), h = (e) => {
				var t = Ae(), n = B(t), i = J(n);
				{
					let e = Z(() => _(p)[`${_(a)}:other`] ? "down" : "right");
					Q(i, {
						get name() {
							return _(e);
						},
						size: 12
					});
				}
				var u = G(i), f = k(u);
				I(n);
				var m = G(n, 2), h = (e) => {
					var t = d(), n = B(t);
					$(n, 17, () => _(c).other, (e) => e.path, (e, t) => {
						var n = ke();
						let i;
						o(n, "", {}, { "--depth": 1 });
						var a = J(n);
						Q(a, { name: "folder" });
						var c = G(a), u = k(c, !0);
						I(n), M((e) => {
							i = l(n, 1, "row svelte-t2e5ba", null, i, { on: e }), x(u, _(t).label);
						}, [() => D(_(t))]), w("click", n, () => C({
							name: "folder",
							account: _(r).name,
							folder: _(t).path,
							label: _(t).label
						})), s(e, n);
					}), s(e, t);
				};
				S(m, (e) => {
					_(p)[`${_(a)}:other`] && e(h);
				}), M(() => x(f, `More (${_(c).other.length ?? ""})`)), w("click", n, () => g(`${_(a)}:other`)), s(e, t);
			};
			S(f, (e) => {
				_(c).other.length && !n() && e(h);
			});
			var v = G(f, 2), T = (e) => {
				var t = je(), n = J(t);
				Q(n, {
					name: "plus",
					size: 14
				}), R(), I(t), w("click", t, () => window.dispatchEvent(new CustomEvent("atlas-email:new-folder", { detail: _(r).name }))), s(e, t);
			};
			S(v, (e) => {
				n() || e(T);
			}), s(e, t);
		};
		S(P, (e) => {
			!_(p)[_(a)] && !_(r).error && e(F);
		}), I(u), M(() => {
			V(f, "aria-expanded", !_(p)[_(a)]), V(f, "title", _(r).user ?? _(r).name);
		}), w("click", f, () => g(_(a))), s(e, u);
	}, (e) => {
		var r = d(), i = B(r), a = (e) => {
			var n = Pe(), r = G(J(n), 2), i = G(r, 2);
			I(n), w("click", r, () => t.mail.atlas.plugin.openSettings()), w("click", i, () => ae(t.mail.atlas)), s(e, n);
		};
		S(i, (e) => {
			n() || e(a);
		}), s(e, r);
	}), I(j), M(() => N = l(j, 1, "side svelte-t2e5ba", null, N, { rail: n() })), w("click", P, () => t.mail.compose()), s(e, j), oe();
}
T(["click"]);
// plugins/stable/email/ui/src/MessageList.svelte
var Re = q("<div class=\"sect svelte-g4my5v\">Everything else</div>"), ze = q("<div class=\"sect svelte-g4my5v\"><!> Important<span class=\"faint svelte-g4my5v\"> </span></div> <!>", 1), Be = q("<div> </div>"), Ve = q("<span></span>"), He = q("<span class=\"udot svelte-g4my5v\" aria-label=\"unread\"></span>"), Ue = q("<span class=\"count svelte-g4my5v\"> </span>"), We = q("<span class=\"draftmark svelte-g4my5v\">· Draft</span>"), Ge = q("<span class=\"subject svelte-g4my5v\"> <span class=\"snip svelte-g4my5v\"> </span></span>"), Ke = q("<span class=\"star svelte-g4my5v\"><!></span>"), qe = q("<span class=\"chip acct svelte-g4my5v\"> </span>"), Je = q("<span class=\"chip svelte-g4my5v\"> </span>"), Ye = q("<div class=\"line2 svelte-g4my5v\"><span class=\"subject svelte-g4my5v\"> </span></div> <div class=\"line3 svelte-g4my5v\"><!> <!> <span class=\"snip svelte-g4my5v\"> </span></div>", 1), Xe = q("<div role=\"option\" tabindex=\"-1\" draggable=\"true\"><!> <button class=\"avatar svelte-g4my5v\"><!></button> <div class=\"main svelte-g4my5v\"><div class=\"line1 svelte-g4my5v\"><!> <span class=\"who svelte-g4my5v\"> <!><!></span> <!> <span class=\"marks svelte-g4my5v\"><!> <!> <!></span> <time class=\"date svelte-g4my5v\"> </time></div> <!></div> <div class=\"hover svelte-g4my5v\" role=\"toolbar\" aria-label=\"Actions\"><button title=\"Archive (e)\" class=\"svelte-g4my5v\"><!></button> <button title=\"Delete (#)\" class=\"svelte-g4my5v\"><!></button> <button class=\"svelte-g4my5v\"><!></button> <button title=\"Snooze (h for when)\" class=\"svelte-g4my5v\"><!></button></div></div>"), Ze = q("<div class=\"ghost svelte-g4my5v\"><span class=\"svelte-g4my5v\"></span><span class=\"svelte-g4my5v\"></span></div>"), Qe = q("<div role=\"listbox\" aria-label=\"Conversations\" aria-multiselectable=\"true\" tabindex=\"-1\"><div class=\"pad svelte-g4my5v\"><!> <!></div> <!></div>"), $e = {
	hash: "svelte-g4my5v",
	code: ".list.svelte-g4my5v {position:relative;overflow-y:auto;height:100%;outline:none;contain:strict;}.pad.svelte-g4my5v {position:relative;}.row.svelte-g4my5v {position:absolute;left:0;right:0;box-sizing:border-box;display:flex;align-items:center;gap:10px;padding:0 12px 0 10px;border-bottom:1px solid var(--border);cursor:default;user-select:none;transition:transform 120ms var(--ease);}.row.svelte-g4my5v:hover {background:var(--bg-hover);}.row.cursor.svelte-g4my5v {box-shadow:inset 3px 0 0 var(--accent);}.row.open.svelte-g4my5v {background:var(--accent-soft);}.row.checked.svelte-g4my5v {background:var(--accent-sel);}.avatar.svelte-g4my5v {all:unset;flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:600;color:#fff;background:hsl(var(--h) 45% 46%);cursor:pointer;}.compact.svelte-g4my5v .avatar:where(.svelte-g4my5v) {width:20px;height:20px;background:transparent;color:var(--text-faint);}.checked.svelte-g4my5v .avatar:where(.svelte-g4my5v) {background:var(--accent);color:var(--accent-fg);}.avatar.svelte-g4my5v:focus-visible {outline:2px solid var(--accent);outline-offset:2px;}.dotonly.svelte-g4my5v {width:8px;height:8px;border-radius:50%;}.dotonly.on.svelte-g4my5v {background:var(--accent);}.main.svelte-g4my5v {flex:1;min-width:0;display:grid;gap:2px;}.line1.svelte-g4my5v, .line2.svelte-g4my5v, .line3.svelte-g4my5v {display:flex;align-items:center;gap:6px;min-width:0;}.udot.svelte-g4my5v {width:7px;height:7px;border-radius:50%;background:var(--accent);flex:none;}.who.svelte-g4my5v {flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text);}.compact.svelte-g4my5v .who:where(.svelte-g4my5v) {flex:0 0 28%;}.unread.svelte-g4my5v .who:where(.svelte-g4my5v), .unread.svelte-g4my5v .subject:where(.svelte-g4my5v) {font-weight:650;color:var(--heading);}.count.svelte-g4my5v {margin-left:5px;color:var(--text-faint);font-size:0.86em;font-weight:400;}.draftmark.svelte-g4my5v {color:var(--red);font-weight:400;}.marks.svelte-g4my5v {margin-left:auto;display:flex;gap:4px;align-items:center;color:var(--text-faint);}.star.svelte-g4my5v {color:var(--yellow);}.date.svelte-g4my5v {flex:none;color:var(--text-muted);font-size:0.85em;font-variant-numeric:tabular-nums;}.unread.svelte-g4my5v .date:where(.svelte-g4my5v) {color:var(--text);font-weight:600;}.subject.svelte-g4my5v {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text);}.compact.svelte-g4my5v .subject:where(.svelte-g4my5v) {flex:1;}.snip.svelte-g4my5v {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text-muted);font-size:0.92em;}.chip.svelte-g4my5v {flex:none;font-size:0.78em;padding:0 6px;border-radius:999px;background:hsl(var(--h, 220) 60% 50% / 0.16);color:var(--text);line-height:1.6;}.chip.acct.svelte-g4my5v {background:var(--bg-active);color:var(--text-muted);}\n  /* over the date's line (hidden on hover), not over the subject; centred in a one-line compact row */.hover.svelte-g4my5v {position:absolute;right:8px;top:5px;display:none;gap:0;background:var(--bg-elev);border:1px solid var(--border);border-radius:var(--radius-sm);padding:0 1px;box-shadow:var(--shadow-sm);}.row.svelte-g4my5v:hover .hover:where(.svelte-g4my5v) {display:flex;}.compact.svelte-g4my5v .hover:where(.svelte-g4my5v) {top:50%;transform:translateY(-50%);}.row.svelte-g4my5v:hover .date:where(.svelte-g4my5v), .row.svelte-g4my5v:hover .marks:where(.svelte-g4my5v) {visibility:hidden;}.hover.svelte-g4my5v button:where(.svelte-g4my5v) {all:unset;cursor:pointer;padding:2px 5px;border-radius:var(--radius-sm);color:var(--text-muted);min-width:22px;min-height:20px;display:grid;place-items:center;}.hover.svelte-g4my5v button:where(.svelte-g4my5v):hover {background:var(--bg-hover);color:var(--text);}.swipe.svelte-g4my5v {position:absolute;inset:0;display:flex;align-items:center;justify-content:flex-start;padding:0 20px;color:#fff;background:var(--green);font-weight:600;z-index:-1;}.swipe.left.svelte-g4my5v {justify-content:flex-end;background:var(--accent);}.ghost.svelte-g4my5v {position:absolute;left:0;right:0;padding:14px 16px 0 54px;display:grid;gap:8px;border-bottom:1px solid var(--border);}.ghost.svelte-g4my5v span:where(.svelte-g4my5v) {height:10px;border-radius:4px;background:var(--bg-hover);width:40%;}.ghost.svelte-g4my5v span:where(.svelte-g4my5v) + span:where(.svelte-g4my5v) {width:75%;}\n  @media (prefers-reduced-motion: reduce) {.row.svelte-g4my5v {transition:none;} }.sect.svelte-g4my5v {position:absolute;left:0;right:0;height:28px;display:flex;align-items:center;gap:6px;padding:0 14px;font-size:0.78em;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;color:var(--text-muted);background:var(--bg-secondary, var(--bg));border-bottom:1px solid var(--border);}.sect.svelte-g4my5v .faint:where(.svelte-g4my5v) {font-weight:400;margin-left:2px;}\n  @media (hover: none) {.hover.svelte-g4my5v {display:none !important;} }"
};
function et(t, r) {
	re(r, !0), f(t, $e);
	let c = a(r, "mail", 7), p = a(r, "compact", 3, !1), m = Z(() => p() ? 34 : 76), g = Z(() => {
		if (!c().pinning) return 0;
		let e = c().rows.findIndex((e) => !e.flagged);
		return e < 0 ? c().rows.length : e;
	}), v = (e) => e * _(m) + (_(g) ? e < _(g) ? 28 : 56 : 0), b = U(void 0), C = U(0), T = U(600), D = Z(() => Math.max(0, Math.floor(_(C) / _(m)) - 8)), O = Z(() => Math.min(c().rows.length, Math.ceil((_(C) + _(T)) / _(m)) + 8)), ee = Z(() => c().rows.slice(_(D), _(O)));
	ue(() => {
		c().cursor;
		let t = e(() => c().index());
		if (!_(b) || t < 0) return;
		let n = e(() => v(t));
		n < _(b).scrollTop ? _(b).scrollTop = Math.max(0, n - (t === 0 || t === _(g) ? 28 : 0)) : n + _(m) > _(b).scrollTop + _(b).clientHeight && (_(b).scrollTop = n + _(m) - _(b).clientHeight);
	});
	let j;
	ue(() => {
		let t = _(ee);
		return clearTimeout(j), j = setTimeout(() => e(() => c().fillSnippets(t)), 250), () => clearTimeout(j);
	});
	function N() {
		_(b) && (A(C, _(b).scrollTop, !0), _(b).scrollTop + _(b).clientHeight > _(b).scrollHeight - _(m) * 10 && c().more());
	}
	function P(e, t) {
		e.shiftKey ? c().extend(t.id) : e.ctrlKey || e.metaKey ? (c().toggle(t.thread), c().cursor = t.id) : r.onopen(t);
	}
	function R(e, t) {
		let n = c().checked.includes(t.thread) ? c().rows.filter((e) => c().checked.includes(e.thread)).map((e) => e.id) : [t.id];
		e.dataTransfer?.setData("application/x-atlas-mail", JSON.stringify(n)), e.dataTransfer?.setData("text/plain", `${n.length} conversation${n.length === 1 ? "" : "s"}`), e.dataTransfer && (e.dataTransfer.effectAllowed = "move");
	}
	let z = U(null);
	function te(e, t) {
		e.pointerType === "touch" && A(z, {
			id: t.id,
			x0: e.clientX,
			dx: 0
		}, !0);
	}
	function H(e) {
		_(z) && (_(z).dx = e.clientX - _(z).x0);
	}
	function ne(e, t) {
		if (!_(z) || _(z).id !== t.id) return;
		let n = e.currentTarget.clientWidth, r = _(z).dx;
		A(z, null), r < -n / 3 ? c().archive([t]) : r > n / 3 && c().toggleRead([t]);
	}
	let ie = (e) => L(e);
	var W = Qe();
	let ae;
	var K = J(W);
	let q;
	var se = J(K), ce = (e) => {
		var t = ze(), n = B(t);
		o(n, "", {}, { top: "0" });
		var r = J(n);
		Q(r, {
			name: "star",
			size: 13,
			filled: !0
		});
		var i = G(r, 2), a = k(i, !0);
		I(n);
		var l = G(n, 2), u = (e) => {
			var t = Re();
			let n;
			M(() => n = o(t, "", n, { top: `${_(g) * _(m) + 28}px` })), s(e, t);
		};
		S(l, (e) => {
			_(g) < c().rows.length && e(u);
		}), M(() => x(a, _(g))), s(e, t);
	};
	S(se, (e) => {
		_(g) && e(ce);
	});
	var Y = G(se, 2);
	$(Y, 19, () => _(ee), (e) => e.thread, (e, t, i) => {
		let a = Z(() => _(D) + _(i)), d = Z(() => c().checked.includes(_(t).thread)), f = Z(() => _(z)?.id === _(t).id ? _(z).dx : 0);
		var h = Xe();
		let g, b;
		var C = J(h), T = (e) => {
			var n = Be();
			let r;
			var i = k(n, !0);
			M(() => {
				r = l(n, 1, "swipe svelte-g4my5v", null, r, { left: _(f) < 0 }), x(i, _(f) < 0 ? "Archive" : _(t).unread ? "Read" : "Unread");
			}), s(e, n);
		};
		S(C, (e) => {
			_(f) && e(T);
		});
		var O = G(C, 2);
		let ee;
		var j = J(O), N = (e) => {
			Q(e, {
				name: "check",
				size: 15
			});
		}, U = (e) => {
			var n = Ve();
			let r;
			M(() => r = l(n, 1, "dotonly svelte-g4my5v", null, r, { on: _(t).unread > 0 })), s(e, n);
		}, re = (e) => {
			var n = u();
			M((e) => x(n, e), [() => F(_(t).from.at(-1))]), s(e, n);
		};
		S(j, (e) => {
			_(d) ? e(N) : p() ? e(U, 1) : e(re, -1);
		}), I(O);
		var W = G(O, 2), ae = J(W), K = J(ae), oe = (e) => {
			var t = He();
			s(e, t);
		};
		S(K, (e) => {
			_(t).unread > 0 && !p() && e(oe);
		});
		var q = G(K, 2), se = J(q, !0), ce = G(se), Y = (e) => {
			var n = Ue(), r = k(n, !0);
			M(() => x(r, _(t).count)), s(e, n);
		};
		S(ce, (e) => {
			_(t).count > 1 && e(Y);
		});
		var le = G(ce), ue = (e) => {
			var t = We();
			s(e, t);
		};
		S(le, (e) => {
			_(t).draft && _(t).count > 1 && e(ue);
		}), I(q);
		var X = G(q, 2), fe = (e) => {
			var n = Ge(), r = J(n, !0), i = G(r), a = k(i);
			I(n), M(() => {
				x(r, _(t).subject || "(no subject)"), x(a, `— ${_(t).snippet ?? ""}`);
			}), s(e, n);
		};
		S(X, (e) => {
			p() && e(fe);
		});
		var me = G(X, 2), he = J(me), ge = (e) => {
			Q(e, {
				name: "attach",
				size: 13,
				title: "has files"
			});
		};
		S(he, (e) => {
			_(t).has_attachments && e(ge);
		});
		var _e = G(he, 2), ve = (e) => {
			Q(e, {
				name: "note",
				size: 13,
				title: "saved as a note"
			});
		};
		S(_e, (e) => {
			_(t).saved && e(ve);
		});
		var ye = G(_e, 2), be = (e) => {
			var t = Ke(), n = J(t);
			Q(n, {
				name: "star",
				size: 14,
				filled: !0,
				title: "starred"
			}), I(t), s(e, t);
		};
		S(ye, (e) => {
			_(t).flagged && e(be);
		}), I(me);
		var xe = G(me, 2), Se = k(xe, !0);
		I(ae);
		var Ce = G(ae, 2), we = (e) => {
			var r = Ye(), i = B(r), a = J(i), l = k(a, !0);
			I(i);
			var u = G(i, 2), d = J(u), f = (e) => {
				var n = qe(), r = k(n, !0);
				M(() => x(r, _(t).account)), s(e, n);
			};
			S(d, (e) => {
				c().view.name !== "folder" && c().view.account === null && c().accounts.length > 1 && e(f);
			});
			var p = G(d, 2);
			$(p, 17, () => _(t).labels.slice(0, 3), n, (e, t, n, r) => {
				var i = Je();
				let a;
				var c = k(i, !0);
				M((e, t) => {
					a = o(i, "", a, { "--h": e }), x(c, t);
				}, [() => ie(_(t)), () => _(t).replace(/^\$/, "")]), s(e, i);
			});
			var m = G(p, 2), h = k(m, !0);
			I(u), M(() => {
				x(l, _(t).subject || "(no subject)"), x(h, _(t).snippet_missing ? "…" : _(t).snippet);
			}), s(e, r);
		};
		S(Ce, (e) => {
			p() || e(we);
		}), I(W);
		var Te = G(W, 2), Ee = J(Te), De = J(Ee);
		Q(De, { name: "archive" }), I(Ee);
		var Oe = G(Ee, 2), ke = J(Oe);
		Q(ke, { name: "trash" }), I(Oe);
		var Ae = G(Oe, 2), je = J(Ae);
		{
			let e = Z(() => _(t).unread ? "read" : "unread");
			Q(je, { get name() {
				return _(e);
			} });
		}
		I(Ae);
		var Me = G(Ae, 2), Ne = J(Me);
		Q(Ne, { name: "clock" }), I(Me), I(Te), I(h), M((e, n, r, i, a) => {
			g = l(h, 1, "row svelte-g4my5v", null, g, {
				unread: _(t).unread > 0,
				cursor: c().cursor === _(t).id,
				open: c().openId === _(t).id,
				checked: _(d)
			}), V(h, "aria-selected", _(d) || c().openId === _(t).id), b = o(h, "", b, {
				top: e,
				height: `${_(m) ?? ""}px`,
				transform: _(f) ? `translateX(${_(f)}px)` : void 0
			}), V(O, "aria-label", _(d) ? "Uncheck" : "Check"), V(O, "aria-pressed", _(d)), ee = o(O, "", ee, { "--h": n }), x(se, r), V(xe, "datetime", i), x(Se, a), V(Ae, "title", _(t).unread ? "Mark read" : "Mark unread");
		}, [
			() => `${v(_(a)) ?? ""}px`,
			() => L(_(t).from.at(-1)?.addr ?? _(t).subject),
			() => _(t).draft && _(t).count === 1 ? "Draft" : de(_(t).from, c().own),
			() => (/* @__PURE__ */ new Date(_(t).date * 1e3)).toISOString(),
			() => y(_(t).date)
		]), w("click", h, (e) => P(e, _(t))), w("contextmenu", h, (e) => r.onmenu?.(e, _(t))), w("keydown", h, () => {}), E("dragstart", h, (e) => R(e, _(t))), w("pointerdown", h, (e) => te(e, _(t))), w("pointermove", h, H), w("pointerup", h, (e) => ne(e, _(t))), E("pointercancel", h, () => A(z, null)), w("click", O, (e) => {
			e.stopPropagation(), c().toggle(_(t).thread);
		}), w("click", Ee, (e) => {
			e.stopPropagation(), c().archive([_(t)]);
		}), w("click", Oe, (e) => {
			e.stopPropagation(), c().trash([_(t)]);
		}), w("click", Ae, (e) => {
			e.stopPropagation(), c().toggleRead([_(t)]);
		}), w("click", Me, (e) => {
			e.stopPropagation(), c().snooze(pe()[0].at, [_(t)]);
		}), s(e, h);
	}), I(K);
	var le = G(K, 2), X = (e) => {
		var t = d(), r = B(t);
		$(r, 16, () => Array(8), n, (e, t, n) => {
			var r = Ze();
			let i;
			M(() => i = o(r, "", i, {
				top: `${n * _(m)}px`,
				height: `${_(m) ?? ""}px`
			})), s(e, r);
		}), s(e, t);
	};
	S(le, (e) => {
		c().loading && !c().rows.length && e(X);
	}), I(W), i(W, (e) => A(b, e), () => _(b)), M(() => {
		ae = l(W, 1, "list svelte-g4my5v", null, ae, { compact: p() }), q = o(K, "", q, { height: `${c().rows.length * _(m) + (_(g) ? 56 : 0)}px` });
	}), E("scroll", W, N), h(W, "clientHeight", (e) => A(T, e)), s(t, W), oe();
}
T([
	"click",
	"contextmenu",
	"keydown",
	"pointerdown",
	"pointermove",
	"pointerup"
]);
// plugins/stable/email/ui/src/InviteCard.svelte
var tt = q("<span class=\"faint svelte-720w0p\"> </span>"), nt = q("<span> </span>"), rt = q("<span class=\"ok svelte-720w0p\"><!> In your calendar</span>"), it = q("<span class=\"clash svelte-720w0p\"> </span>"), at = q("<span class=\"state svelte-720w0p\"><!> <!></span>"), ot = q("<span class=\"given svelte-720w0p\"> </span>"), st = q("<div class=\"answer svelte-720w0p\" role=\"group\" aria-label=\"Answer the invitation\"><!> <button>Accept</button> <button>Maybe</button> <button>Decline</button></div>"), ct = q("<div><!> <div class=\"what svelte-720w0p\"><b class=\"svelte-720w0p\"> </b> <span> <!></span> <!> <!> <!> <!></div> <!></div>"), lt = {
	hash: "svelte-720w0p",
	code: ".invite.svelte-720w0p {display:flex;flex-wrap:wrap;gap:10px 12px;align-items:flex-start;padding:10px 12px;margin-bottom:10px;border-radius:var(--radius);border:1px solid var(--border-strong);background:var(--accent-soft);}.invite.cancelled.svelte-720w0p b:where(.svelte-720w0p) {text-decoration:line-through;}.what.svelte-720w0p {display:grid;gap:2px;flex:1 1 220px;min-width:0;}.faint.svelte-720w0p {color:var(--text-muted);}.state.svelte-720w0p {display:flex;flex-wrap:wrap;gap:4px 10px;font-size:0.9em;margin-top:2px;}.ok.svelte-720w0p {display:inline-flex;align-items:center;gap:4px;color:var(--success, var(--text));}.clash.svelte-720w0p {color:var(--warning, var(--text-muted));}.answer.svelte-720w0p {display:flex;align-items:center;gap:6px;flex-wrap:wrap;}.given.svelte-720w0p {color:var(--text-muted);font-size:0.9em;margin-right:4px;}"
};
function ut(e, t) {
	re(t, !0), f(e, lt);
	let n = U(null), r = U(null), i = U(!1), a = Z(() => _(r) ?? t.invite.answer);
	ue(() => {
		let e = t.id;
		A(n, null), t.mail.call("invite_status", { id: e }).then((r) => {
			e === t.id && A(n, r, !0);
		}).catch(() => {});
	});
	let o = (e) => /* @__PURE__ */ new Date(`${e}T00:00:00`), c = (e) => e.length > 10 ? new Date(e) : o(e), u = (e) => e.toLocaleDateString(void 0, {
		weekday: "short",
		day: "numeric",
		month: "short",
		year: e.getFullYear() === (/* @__PURE__ */ new Date()).getFullYear() ? void 0 : "numeric"
	}), d = (e, t) => e.toLocaleTimeString(void 0, {
		hour: "2-digit",
		hourCycle: "h23",
		minute: "2-digit",
		timeZone: t
	}), p = (e, t) => e.toDateString() === t.toDateString(), m = Z(() => {
		if (!t.invite.start) return "";
		let e = c(t.invite.start), n = t.invite.end ? c(t.invite.end) : null;
		if (t.invite.all_day) {
			let t = n ? /* @__PURE__ */ new Date(n.getTime() - 864e5) : e;
			return p(e, t) ? `${u(e)} · all day` : `${u(e)} – ${u(t)}`;
		}
		let r = n ? p(e, n) ? `${d(e)} – ${d(n)}` : `${d(e)} – ${u(n)} ${d(n)}` : d(e);
		return `${u(e)} · ${r}`;
	}), h = Z(() => {
		if (!t.invite.zone || t.invite.all_day || !t.invite.start) return "";
		try {
			let e = t.invite.zone.split("/").pop().replace(/_/g, " ");
			return `${d(c(t.invite.start), t.invite.zone)} in ${e}`;
		} catch {
			return "";
		}
	}), g = Z(() => {
		let e = /FREQ=(\w+)/.exec(t.invite.repeats)?.[1];
		return e ? {
			DAILY: "every day",
			WEEKLY: "every week",
			MONTHLY: "every month",
			YEARLY: "every year"
		}[e] ?? "repeats" : "";
	}), v = (e) => ({
		ACCEPTED: "You accepted",
		TENTATIVE: "You said maybe",
		DECLINED: "You declined"
	})[e] ?? "", y = Z(() => t.invite.method === "REQUEST" && !t.invite.mine);
	async function b(e) {
		A(i, !0);
		try {
			let i = await t.mail.call("answer_invite", {
				id: t.id,
				partstat: e
			});
			A(r, e, !0);
			let a = i.calendar ? " · in your calendar" : i.calendar_error && e !== "DECLINED" ? " · not filed in a calendar" : "";
			t.mail.toast(`${v(e)}${a}`, "success"), i.calendar && A(n, {
				..._(n) ?? { conflicts: [] },
				in_calendar: !0
			}, !0);
		} catch (e) {
			t.mail.toast(`Could not answer: ${e.message}`, "error");
		} finally {
			A(i, !1);
		}
	}
	var C = ct();
	let T;
	var E = J(C);
	Q(E, {
		name: "calendar",
		size: 22
	});
	var D = G(E, 2), O = J(D), ee = k(O), j = G(O, 2), N = J(j, !0), P = G(N), F = (e) => {
		var t = tt(), n = k(t);
		M(() => x(n, `· ${_(g) ?? ""}`)), s(e, t);
	};
	S(P, (e) => {
		_(g) && e(F);
	}), I(j);
	var L = G(j, 2), z = (e) => {
		var t = tt(), n = k(t, !0);
		M(() => x(n, _(h))), s(e, t);
	};
	S(L, (e) => {
		_(h) && e(z);
	});
	var B = G(L, 2), V = (e) => {
		var n = nt(), r = k(n, !0);
		M(() => x(r, t.invite.location)), s(e, n);
	};
	S(B, (e) => {
		t.invite.location && e(V);
	});
	var te = G(B, 2), H = (e) => {
		var n = tt(), r = k(n);
		M(() => x(r, `from ${t.invite.organizer ?? ""}${t.invite.attendees.length > 1 ? ` · ${t.invite.attendees.length} invited` : ""}`)), s(e, n);
	};
	S(te, (e) => {
		t.invite.organizer && e(H);
	});
	var ne = G(te, 2), ie = (e) => {
		var t = at(), r = J(t), i = (e) => {
			var t = rt(), n = J(t);
			Q(n, {
				name: "check",
				size: 13
			}), R(), I(t), s(e, t);
		};
		S(r, (e) => {
			_(n).in_calendar && e(i);
		});
		var a = G(r, 2);
		$(a, 17, () => _(n).conflicts.slice(0, 2), (e) => e.summary + e.start, (e, t) => {
			var n = it(), r = k(n);
			M((e) => x(r, `Overlaps ${_(t).summary ?? ""} (${e ?? ""})`), [() => d(c(_(t).start))]), s(e, n);
		}), I(t), s(e, t);
	};
	S(ne, (e) => {
		_(n) && e(ie);
	}), I(D);
	var W = G(D, 2), ae = (e) => {
		var t = st(), n = J(t), r = (e) => {
			var t = ot(), n = k(t, !0);
			M((e) => x(n, e), [() => v(_(a))]), s(e, t);
		};
		S(n, (e) => {
			_(a) && e(r);
		});
		var o = G(n, 2);
		let c;
		var u = G(o, 2);
		let d;
		var f = G(u, 2);
		let p;
		I(t), M(() => {
			c = l(o, 1, "atlas-btn", null, c, { primary: _(a) === "ACCEPTED" }), o.disabled = _(i), d = l(u, 1, "atlas-btn", null, d, { primary: _(a) === "TENTATIVE" }), u.disabled = _(i), p = l(f, 1, "atlas-btn", null, p, { primary: _(a) === "DECLINED" }), f.disabled = _(i);
		}), w("click", o, () => b("ACCEPTED")), w("click", u, () => b("TENTATIVE")), w("click", f, () => b("DECLINED")), s(e, t);
	};
	S(W, (e) => {
		_(y) && e(ae);
	}), I(C), M(() => {
		T = l(C, 1, "invite svelte-720w0p", null, T, { cancelled: t.invite.method === "CANCEL" }), x(ee, `${t.invite.method === "CANCEL" ? "Cancelled: " : ""}${(t.invite.summary || "An invitation") ?? ""}`), x(N, _(m));
	}), s(e, C), oe();
}
T(["click"]);
// plugins/stable/email/ui/src/AddressField.svelte
var dt = q("<span><span class=\"svelte-1y6wl7m\"> </span> <button class=\"svelte-1y6wl7m\">×</button></span>"), ft = q("<span class=\"svelte-1y6wl7m\"> </span>"), pt = q("<li role=\"option\"><button><b> </b><!></button></li>"), mt = q("<ul class=\"offers svelte-1y6wl7m\" role=\"listbox\"></ul>"), ht = q("<div class=\"field svelte-1y6wl7m\"><span class=\"label svelte-1y6wl7m\"> </span> <div class=\"box svelte-1y6wl7m\" role=\"presentation\"><!> <input autocomplete=\"off\" spellcheck=\"false\" class=\"svelte-1y6wl7m\"/></div> <!></div>"), gt = {
	hash: "svelte-1y6wl7m",
	code: ".field.svelte-1y6wl7m {position:relative;display:flex;align-items:flex-start;gap:8px;border-bottom:1px solid var(--border);padding:4px 0;}.label.svelte-1y6wl7m {flex:none;width:3.2em;color:var(--text-faint);padding-top:5px;font-size:0.9em;}.box.svelte-1y6wl7m {flex:1;display:flex;flex-wrap:wrap;gap:4px;align-items:center;min-height:28px;cursor:text;min-width:0;}.chip.svelte-1y6wl7m {display:inline-flex;align-items:center;gap:2px;padding:1px 2px 1px 8px;border-radius:999px;background:hsl(var(--h) 55% 50% / 0.16);max-width:100%;}.chip.svelte-1y6wl7m span:where(.svelte-1y6wl7m) {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.chip.bad.svelte-1y6wl7m {background:color-mix(in srgb, var(--red) 18%, transparent);outline:1px solid var(--red);}.chip.svelte-1y6wl7m button:where(.svelte-1y6wl7m) {all:unset;cursor:pointer;width:18px;height:18px;border-radius:50%;display:grid;place-items:center;color:var(--text-muted);}.chip.svelte-1y6wl7m button:where(.svelte-1y6wl7m):hover {background:var(--bg-active);color:var(--text);}input.svelte-1y6wl7m {all:unset;flex:1;min-width:8em;padding:4px 0;}.offers.svelte-1y6wl7m {position:absolute;z-index:10;left:3.6em;right:0;top:100%;margin:2px 0 0;padding:4px;list-style:none;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, var(--shadow-sm));}.offers.svelte-1y6wl7m button:where(.svelte-1y6wl7m) {all:unset;box-sizing:border-box;width:100%;display:flex;gap:10px;align-items:baseline;padding:6px 10px;border-radius:var(--radius-sm);cursor:pointer;}.offers.svelte-1y6wl7m button.on:where(.svelte-1y6wl7m), .offers.svelte-1y6wl7m button:where(.svelte-1y6wl7m):hover {background:var(--accent-soft);}.offers.svelte-1y6wl7m span:where(.svelte-1y6wl7m) {color:var(--text-muted);font-size:0.9em;overflow:hidden;text-overflow:ellipsis;}"
};
function _t(e, n) {
	re(n, !0), f(e, gt);
	let r = a(n, "value", 15), c = a(n, "autofocus", 3, !1), u = U(""), d = U(Y([])), p = U(0), m = U(void 0), h;
	function g(e) {
		let t = [], n = "", r = !1, i = !1;
		for (let a of e) a === "\"" && (r = !r), a === "<" && (i = !0), a === ">" && (i = !1), (a === "," || a === ";") && !r && !i ? (n.trim() && t.push(n.trim()), n = "") : n += a;
		return n.trim() && t.push(n.trim()), t;
	}
	let v = Z(() => g(r())), y = (e) => (e.match(/<([^>]+)>/)?.[1] ?? e).trim(), b = (e) => e.replace(/<[^>]+>/, "").replace(/"/g, "").trim() || y(e), C = (e) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(y(e));
	function T(e) {
		let t = e.trim().replace(/,$/, "");
		t && (r([..._(v).filter((e) => y(e).toLowerCase() !== y(t).toLowerCase()), t].join(", ")), A(u, ""), A(d, [], !0));
	}
	function D(e) {
		r(_(v).filter((t, n) => n !== e).join(", "));
	}
	function O() {
		if (/[,;]/.test(_(u))) {
			for (let e of g(_(u))) T(e);
			return;
		}
		clearTimeout(h);
		let e = _(u).trim();
		e ? h = setTimeout(async () => {
			try {
				let t = await j(n.atlas, "contacts", {
					q: e,
					limit: 7
				}, 10);
				_(u).trim() === e && (A(d, t.contacts.filter((e) => !_(v).some((t) => y(t).toLowerCase() === e.addr)), !0), A(p, 0));
			} catch {
				A(d, [], !0);
			}
		}, 90) : A(d, [], !0);
	}
	let ee = (e) => e.name ? `${/[,"<>]/.test(e.name) ? `"${e.name.replace(/"/g, "")}"` : e.name} <${e.addr}>` : e.addr;
	function N(e) {
		_(d).length && (e.key === "ArrowDown" || e.key === "ArrowUp") ? (e.preventDefault(), A(p, (_(p) + (e.key === "ArrowDown" ? 1 : _(d).length - 1)) % _(d).length)) : e.key === "Enter" && (e.ctrlKey || e.metaKey) ? _(u).trim() && T(_(u)) : e.key === "Enter" || e.key === "Tab" && _(u).trim() ? _(d).length ? (e.preventDefault(), T(ee(_(d)[_(p)]))) : _(u).trim() && (e.preventDefault(), T(_(u))) : e.key === "Backspace" && !_(u) && _(v).length ? (e.preventDefault(), A(u, _(v).at(-1), !0), D(_(v).length - 1)) : e.key === "Escape" && _(d).length && (e.stopPropagation(), A(d, [], !0));
	}
	ue(() => {
		c() && _(m)?.focus();
	});
	var P = ht(), F = J(P), R = k(F, !0), z = G(F, 2), B = J(z);
	$(B, 19, () => _(v), (e, t) => e + t, (e, t, n) => {
		var r = dt();
		let i, a;
		var c = J(r), u = k(c, !0), d = G(c, 2);
		I(r), M((e, n, s, c) => {
			i = l(r, 1, "chip svelte-1y6wl7m", null, i, { bad: e }), V(r, "title", _(t)), a = o(r, "", a, { "--h": n }), x(u, s), V(d, "aria-label", c);
		}, [
			() => !C(_(t)),
			() => L(y(_(t))),
			() => b(_(t)),
			() => `Remove ${y(_(t))}`
		]), w("click", d, (e) => {
			e.stopPropagation(), D(_(n));
		}), s(e, r);
	});
	var H = G(B, 2);
	t(H), i(H, (e) => A(m, e), () => _(m)), I(z);
	var ne = G(z, 2), ie = (e) => {
		var t = mt();
		$(t, 23, () => _(d), (e) => e.addr, (e, t, n) => {
			var r = pt(), i = J(r);
			let a;
			var o = J(i), c = k(o, !0), u = G(o), d = (e) => {
				var n = ft(), r = k(n, !0);
				M(() => x(r, _(t).addr)), s(e, n);
			};
			S(u, (e) => {
				_(t).name && e(d);
			}), I(i), I(r), M(() => {
				V(r, "aria-selected", _(n) === _(p)), a = l(i, 1, "svelte-1y6wl7m", null, a, { on: _(n) === _(p) }), x(c, _(t).name || _(t).addr);
			}), w("mousedown", i, (e) => {
				e.preventDefault(), T(ee(_(t)));
			}), s(e, r);
		}), I(t), s(e, t);
	};
	S(ne, (e) => {
		_(d).length && e(ie);
	}), I(P), M(() => {
		x(R, n.label), V(H, "aria-label", n.label);
	}), w("click", z, () => _(m)?.focus()), w("input", H, O), w("keydown", H, N), E("blur", H, () => {
		_(u).trim() && T(_(u)), A(d, [], !0);
	}), te(H, () => _(u), (e) => A(u, e)), s(e, P), oe();
}
T([
	"click",
	"input",
	"keydown",
	"mousedown"
]);
// plugins/stable/email/ui/src/Composer.svelte
var vt = q("<header class=\"bar svelte-zp5xms\"><b class=\"svelte-zp5xms\"> </b> <span class=\"grow svelte-zp5xms\"></span> <button class=\"icon-btn\"><!></button> <button class=\"icon-btn\" title=\"Close (kept in Drafts)\"><!></button></header>"), yt = q("<option> </option>"), bt = q("<div class=\"from svelte-zp5xms\"><span class=\"label svelte-zp5xms\">From</span> <select class=\"svelte-zp5xms\"></select></div>"), xt = q("<button class=\"link svelte-zp5xms\">Cc</button>"), St = q("<button class=\"link svelte-zp5xms\">Bcc</button>"), Ct = q("<input class=\"subject svelte-zp5xms\" placeholder=\"Subject\" aria-label=\"Subject\"/>"), wt = q("<div class=\"preview svelte-zp5xms\"></div>"), Tt = q("<div></div>"), Et = q("<textarea aria-label=\"The message\" spellcheck=\"true\" class=\"svelte-zp5xms\"></textarea>"), Dt = q("<details class=\"quoted svelte-zp5xms\" open=\"\"><summary class=\"svelte-zp5xms\"> </summary> <blockquote class=\"svelte-zp5xms\"> </blockquote></details>"), Ot = q("<img class=\"thumb svelte-zp5xms\" alt=\"\"/>"), kt = q("<span class=\"faint svelte-zp5xms\">(in the text)</span>"), At = q("<span class=\"faint svelte-zp5xms\"> </span>"), jt = q("<span class=\"faint svelte-zp5xms\">(forwarded)</span>"), Mt = q("<span class=\"file svelte-zp5xms\"><!><span class=\"svelte-zp5xms\"> </span><!><!><!><button class=\"svelte-zp5xms\">×</button></span>"), Nt = q("<span class=\"warn svelte-zp5xms\"> </span>"), Pt = q("<div class=\"files svelte-zp5xms\"><!> <!></div>"), Ft = q("<div class=\"error svelte-zp5xms\" role=\"alert\"> </div>"), It = q("<div class=\"drop svelte-zp5xms\">Drop to attach</div>"), Lt = q("<button class=\"svelte-zp5xms\"> <span class=\"faint svelte-zp5xms\"> </span></button>"), Rt = q("<div class=\"later svelte-zp5xms\" role=\"dialog\" aria-label=\"Send later\"><!> <div class=\"custom svelte-zp5xms\"><input placeholder=\"tomorrow 9, mon 14:00, 3h…\" class=\"svelte-zp5xms\"/><button class=\"atlas-btn svelte-zp5xms\">Schedule</button></div></div>"), zt = q("<button class=\"icon-btn\" title=\"Pop out\"><!></button>"), Bt = q("<div role=\"form\"><!> <div class=\"fields svelte-zp5xms\"><!> <div class=\"torow svelte-zp5xms\"><div class=\"grow svelte-zp5xms\"><!></div> <!> <!></div> <!> <!> <!></div> <div class=\"tb svelte-zp5xms\" role=\"toolbar\" aria-label=\"Formatting\"><button title=\"Bold (Ctrl+B)\" class=\"svelte-zp5xms\"><b>B</b></button> <button title=\"Italic (Ctrl+I)\" class=\"svelte-zp5xms\"><i>I</i></button> <button title=\"Strikethrough\" class=\"svelte-zp5xms\"><span class=\"struck svelte-zp5xms\">S</span></button> <button title=\"Link (Ctrl+K)\" class=\"svelte-zp5xms\"><!></button> <button title=\"List\" class=\"svelte-zp5xms\">•</button> <button title=\"Numbered list\" class=\"svelte-zp5xms\">1.</button> <button title=\"Quote\" class=\"svelte-zp5xms\">\"</button> <button title=\"Code\" class=\"svelte-zp5xms\"><code></code></button> <span class=\"grow svelte-zp5xms\"></span> <span class=\"tsep svelte-zp5xms\" aria-hidden=\"true\"></span> <button title=\"How it will look\"> </button></div> <!> <!> <!> <!> <!> <footer class=\"foot svelte-zp5xms\"><div class=\"send svelte-zp5xms\"><button class=\"atlas-btn primary svelte-zp5xms\" title=\"Send (Ctrl+Enter)\">Send</button> <button class=\"atlas-btn primary more svelte-zp5xms\" title=\"Send later…\"><!></button> <!></div> <button class=\"icon-btn\" title=\"Attach files\"><!></button> <button class=\"icon-btn\" title=\"Attach a file of the vault…\"><!></button> <input type=\"file\" multiple=\"\" hidden=\"\"/> <span class=\"status faint svelte-zp5xms\"> </span> <span class=\"grow svelte-zp5xms\"></span> <!> <button class=\"icon-btn\" title=\"Discard\"><!></button></footer></div>"), Vt = {
	hash: "svelte-zp5xms",
	code: ".composer.svelte-zp5xms {position:relative;display:flex;flex-direction:column;gap:6px;background:var(--bg);border:1px solid var(--border-strong);border-radius:var(--radius);padding:0 14px 10px;box-shadow:var(--shadow-sm);min-width:0;}.composer.inline.svelte-zp5xms {margin-left:38px;padding-top:6px;}.composer.over.svelte-zp5xms {outline:2px dashed var(--accent);}.bar.svelte-zp5xms {display:flex;align-items:center;gap:6px;margin:0 -14px;padding:8px 10px 8px 14px;background:var(--bg-alt);border-bottom:1px solid var(--border);border-radius:var(--radius) var(--radius) 0 0;}.bar.svelte-zp5xms b:where(.svelte-zp5xms) {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.grow.svelte-zp5xms {flex:1;min-width:0;}\n  /* one column that may shrink: a long From, subject or address never widens the window */.fields.svelte-zp5xms {display:grid;grid-template-columns:minmax(0, 1fr);}.composer.svelte-zp5xms:not(.inline) .fields:where(.svelte-zp5xms) {padding-top:6px;}.from.svelte-zp5xms {display:flex;gap:8px;align-items:center;border-bottom:1px solid var(--border);padding:4px 0;}.from.svelte-zp5xms select:where(.svelte-zp5xms) {flex:1;min-width:0;background:transparent;color:var(--text);border:0;padding:4px 0;font:inherit;}.label.svelte-zp5xms {flex:none;width:3.2em;color:var(--text-faint);font-size:0.9em;}.torow.svelte-zp5xms {display:flex;align-items:flex-start;gap:8px;}.torow.svelte-zp5xms .link:where(.svelte-zp5xms) {margin-top:9px;}.link.svelte-zp5xms {all:unset;cursor:pointer;color:var(--text-muted);font-size:0.9em;}.link.svelte-zp5xms:hover {color:var(--accent);}.subject.svelte-zp5xms {all:unset;min-width:0;text-overflow:ellipsis;padding:10px 0;border-bottom:1px solid var(--border);font-weight:600;}.tb.svelte-zp5xms {display:flex;gap:2px;align-items:center;padding-top:4px;}.tb.svelte-zp5xms button:where(.svelte-zp5xms) {all:unset;cursor:pointer;min-width:28px;height:28px;display:grid;place-items:center;border-radius:var(--radius-sm);color:var(--text-muted);font-size:0.92em;padding:0 4px;}.tb.svelte-zp5xms button:where(.svelte-zp5xms):hover, .tb.svelte-zp5xms button.on:where(.svelte-zp5xms) {background:var(--bg-hover);color:var(--text);}.tb.svelte-zp5xms .struck:where(.svelte-zp5xms) {text-decoration:line-through;}.tsep.svelte-zp5xms {width:1px;height:16px;background:var(--border-strong);margin:0 4px;flex:none;}textarea.svelte-zp5xms {all:unset;box-sizing:border-box;width:100%;min-height:120px;resize:none;white-space:pre-wrap;line-height:1.55;font-size:15px;font-family:var(--font-prose, var(--font-ui));overflow-y:auto;}.composer.svelte-zp5xms:not(.inline) textarea:where(.svelte-zp5xms) {min-height:200px;}.body.svelte-zp5xms {min-width:0;}.body.svelte-zp5xms .cm-editor {min-height:120px;max-height:520px;font-size:15px;font-family:var(--font-prose, var(--font-ui));background:transparent;}.composer.svelte-zp5xms:not(.inline) .body:where(.svelte-zp5xms) .cm-editor {min-height:220px;}.body.big.svelte-zp5xms .cm-editor {max-height:2000px;}.body.svelte-zp5xms .cm-scroller {overflow-y:auto;line-height:1.55;font-family:inherit;}.body.svelte-zp5xms .cm-content {padding:0;}.body.svelte-zp5xms .cm-editor.cm-focused {outline:none;}.preview.svelte-zp5xms {min-height:120px;padding:4px 0;line-height:1.55;overflow-wrap:anywhere;}.preview.svelte-zp5xms blockquote {margin:0.4em 0;padding-left:0.9em;border-left:3px solid var(--border-strong);color:var(--text-muted);}.quoted.svelte-zp5xms {color:var(--text-muted);font-size:.92em;}.quoted.svelte-zp5xms summary:where(.svelte-zp5xms) {cursor:pointer;color:var(--text-faint);padding:2px 0;}.quoted.svelte-zp5xms blockquote:where(.svelte-zp5xms) {margin:4px 0 0;padding:2px 0 2px 10px;border-left:2px solid var(--border-strong);white-space:pre-wrap;overflow-wrap:anywhere;max-height:40vh;overflow:auto;}.files.svelte-zp5xms {display:flex;flex-wrap:wrap;gap:6px;align-items:center;}.file.svelte-zp5xms {display:inline-flex;gap:6px;align-items:center;padding:3px 4px 3px 8px;border-radius:var(--radius-sm);background:var(--bg-alt);border:1px solid var(--border);font-size:0.9em;max-width:260px;}.file.svelte-zp5xms span:where(.svelte-zp5xms):not(.faint) {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.thumb.svelte-zp5xms {width:22px;height:22px;object-fit:cover;border-radius:3px;flex:none;}.file.svelte-zp5xms button:where(.svelte-zp5xms) {all:unset;cursor:pointer;width:18px;height:18px;display:grid;place-items:center;border-radius:50%;color:var(--text-muted);}.file.svelte-zp5xms button:where(.svelte-zp5xms):hover {background:var(--bg-hover);}.warn.svelte-zp5xms {color:var(--orange);font-size:0.86em;}.faint.svelte-zp5xms {color:var(--text-faint);}.error.svelte-zp5xms {color:var(--red);font-size:0.9em;}.drop.svelte-zp5xms {position:absolute;inset:0;display:grid;place-items:center;background:color-mix(in srgb, var(--accent) 12%, var(--bg));border-radius:var(--radius);font-weight:600;color:var(--accent-strong);pointer-events:none;}.foot.svelte-zp5xms {display:flex;align-items:center;gap:6px;padding-top:4px;}.send.svelte-zp5xms {position:relative;display:flex;}.send.svelte-zp5xms .atlas-btn:where(.svelte-zp5xms):first-child {border-radius:var(--radius-sm) 0 0 var(--radius-sm);padding-inline:18px;}.send.svelte-zp5xms .more:where(.svelte-zp5xms) {border-radius:0 var(--radius-sm) var(--radius-sm) 0;border-left:1px solid color-mix(in srgb, var(--accent-fg) 25%, transparent) !important;padding-inline:6px;display:grid;place-items:center;}.later.svelte-zp5xms {position:absolute;bottom:110%;left:0;z-index:10;width:280px;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius);box-shadow:var(--shadow-md, var(--shadow-sm));padding:6px;display:grid;gap:2px;}.later.svelte-zp5xms > button:where(.svelte-zp5xms) {all:unset;cursor:pointer;display:flex;justify-content:space-between;padding:7px 10px;border-radius:var(--radius-sm);}.later.svelte-zp5xms > button:where(.svelte-zp5xms):hover {background:var(--bg-hover);}.custom.svelte-zp5xms {display:flex;gap:6px;padding:6px 4px 2px;border-top:1px solid var(--border);margin-top:4px;}.custom.svelte-zp5xms input:where(.svelte-zp5xms) {flex:1;min-width:0;background:var(--bg);color:var(--text);border:1px solid var(--border-strong);border-radius:var(--radius-sm);padding:4px 8px;font:inherit;}.tb.svelte-zp5xms button:where(.svelte-zp5xms):focus-visible, .link.svelte-zp5xms:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}.status.svelte-zp5xms {font-size:0.85em;}\n  @container (max-width: 560px) {.composer.inline.svelte-zp5xms {margin-left:0;} }"
};
function Ht(n, r) {
	re(r, !0), f(n, Vt);
	let o = a(r, "c", 7), c = a(r, "inline", 3, !1), u = a(r, "big", 15, !1), p = Z(() => o().draft), h = U(!!_(p).cc), y = U(!!_(p).bcc), b = U(null), C = U(void 0), T = r.mail.atlas.editor?.prose, O = U(void 0), j = U(null), N = Z(() => _(p).forward ? "Add a note (optional)…" : _(p).reply_to ? "Your reply…" : "Write… (Markdown: **bold**, *italic*, - lists, > quotes)");
	ue(() => {
		if (!_(O) || !T) return;
		let t = e(() => T(_(O), {
			text: _(p).body,
			path: "mail-draft.md",
			placeholder: _(N),
			label: "The message",
			onChange: (e) => {
				e !== _(p).body && (_(p).body = e, pe());
			},
			keys: [
				{
					key: "Mod-Enter",
					run: () => (Le(), !0)
				},
				{
					key: "Mod-b",
					run: () => (ve("**"), !0)
				},
				{
					key: "Mod-i",
					run: () => (ve("*"), !0)
				},
				{
					key: "Mod-k",
					run: () => (be(), !0)
				}
			]
		}));
		return A(j, t, !0), () => {
			t.destroy(), A(j, null);
		};
	}), ue(() => {
		let t = _(p).body;
		e(() => _(j)?.set(t));
	});
	let F = () => !!(_(j) || _(C)), L = () => _(j) ? _(j).focus() : _(C)?.focus(), R = () => {
		if (_(j)) {
			let e = _(j).view.state.selection.main;
			return [e.from, e.to];
		}
		return _(C) ? [_(C).selectionStart, _(C).selectionEnd] : [_(p).body.length, _(p).body.length];
	}, z = (e, t = e) => requestAnimationFrame(() => {
		L(), _(j) ? _(j).view.dispatch({
			selection: {
				anchor: Math.min(e, _(j).view.state.doc.length),
				head: Math.min(t, _(j).view.state.doc.length)
			},
			scrollIntoView: !0
		}) : _(C)?.setSelectionRange(e, t);
	}), ne = (e) => e === _(C) || !!_(O) && e instanceof Node && _(O).contains(e), ie = U(!1), W = U(""), ae = U(!1), K = U(void 0), q, se = Z(() => r.mail.accounts.find((e) => e.name === _(p).account)), ce = Z(() => _(se)?.identities?.filter(Boolean) ?? []), Y = Z(() => r.mail.accounts.filter((e) => !e.error)), le = Z(() => `${_(p).account}\u0000${_(p).from && _(p).from === _(se)?.from ? "" : _(p).from}`), de = !!_(p).to, fe = !1;
	ue(() => {
		!fe && F() && (fe = !0, de && L());
	});
	function pe() {
		r.mail.touched(o()), clearTimeout(q), q = setTimeout(ge, 2e3);
	}
	let he = !1;
	ue(() => {
		_(p).to, _(p).cc, _(p).bcc, he ? e(pe) : he = !0;
	});
	let ge = () => r.mail.saveDraft(o());
	function _e() {
		clearTimeout(q), r.mail.putAway(o());
	}
	function ve(e, t = e, n = "text") {
		if (!F()) return;
		let [r, i] = R(), a = _(p).body, o = a.slice(r, i) || n;
		_(p).body = a.slice(0, r) + e + o + t + a.slice(i), pe(), z(r + e.length, r + e.length + o.length);
	}
	function ye(e) {
		if (!F()) return;
		let [t, n] = R(), r = _(p).body, i = r.lastIndexOf("\n", t - 1) + 1, a = r.slice(i, n).split("\n").map((t) => e + t).join("\n");
		_(p).body = r.slice(0, i) + a + r.slice(n), pe();
	}
	async function be() {
		let e = await H(r.mail.atlas, "Link to (address):", "https://");
		e && ve("[", `](${e})`, "link text");
	}
	async function xe() {
		if (_(b) !== null) A(b, null);
		else try {
			A(b, Se((await r.mail.call("preview", { body: _(p).body })).html), !0);
		} catch (e) {
			o().error = e.message;
		}
	}
	function Se(e) {
		return e.replace(/src="cid:([^"]+)"/g, (e, t) => {
			let n = _(p).files.find((e) => e.name === decodeURIComponent(t) && e.data);
			return n ? `src="data:${n.mime || "image/png"};base64,${n.data}"` : e;
		});
	}
	let Ce = (e) => new Promise((t, n) => {
		let r = new FileReader();
		r.onload = () => t(String(r.result).replace(/^data:[^,]*,/, "")), r.onerror = () => n(r.error), r.readAsDataURL(e);
	});
	async function we(e) {
		for (let t of Array.from(e)) _(p).files = [..._(p).files, {
			name: t.name,
			mime: t.type,
			size: t.size,
			data: await Ce(t)
		}];
		pe();
	}
	function Te(e) {
		for (let t = 1;; t++) if (!_(p).files.some((n) => n.name === `pasted-${t}.${e}`)) return `pasted-${t}.${e}`;
	}
	async function Ee(e) {
		let t = e.clipboardData, n = Array.from(t?.files ?? []), r = !!t && !n.length && [...t.types].every((e) => e === "text/plain") && !t.getData("text/plain");
		if (!n.length && !r || !F()) return;
		if (e.preventDefault(), r) {
			let e = await fetch("/api/clipboard/image", { headers: { "x-atlas": "1" } }).catch(() => null);
			if (e?.status !== 200) return;
			let t = await e.blob();
			n = [new File([t], "image.png", { type: t.type || "image/png" })];
		}
		let [i, a] = R(), o = "";
		for (let e of n) {
			if (!e.type.startsWith("image/")) {
				await we([e]);
				continue;
			}
			let t = Te(e.type.split("/")[1]?.replace("jpeg", "jpg").replace(/\W.*$/, "") || "png");
			_(p).files = [..._(p).files, {
				name: t,
				mime: e.type,
				size: e.size,
				data: await Ce(e)
			}], o += `![](cid:${t})`;
		}
		if (o) {
			let e = _(p).body, t = `${((e) => e && !e.endsWith("\n") ? "\n" : "")(e.slice(0, i))}${o}\n`;
			_(p).body = e.slice(0, i) + t + e.slice(a), z(i + t.length);
		}
		pe();
	}
	function De() {
		r.mail.atlas.pick({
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
				_(p).files = [..._(p).files, {
					name: e.split("/").at(-1) ?? e,
					path: e
				}], pe();
			}
		});
	}
	let Oe = ["application/x-atlas-path", "text/x-atlas-path"], ke = (e) => {
		let t = e.dataTransfer?.types ?? [];
		return t.includes("Files") || Oe.some((e) => t.includes(e));
	};
	function Ae(e) {
		if (A(ae, !1), !ke(e)) return;
		e.preventDefault(), e.stopPropagation();
		let t = e.dataTransfer?.getData("application/x-atlas-path") || e.dataTransfer?.getData("text/x-atlas-path") || "";
		t ? (_(p).files = [..._(p).files, {
			name: t.split("/").at(-1) ?? t,
			path: t
		}], pe()) : e.dataTransfer?.files.length && we(e.dataTransfer.files);
	}
	let je = (e) => RegExp(`!\\[[^\\]]*\\]\\(<?cid:${e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}>?\\)\\n?`, "g"), Me = (e) => {
		_(p).files = _(p).files.filter((t) => t !== e), _(p).body = _(p).body.replace(je(e.name), ""), pe();
	}, Ne = (e) => je(e.name).test(_(p).body), Pe = Z(() => _(p).files.reduce((e, t) => e + (t.size ?? 0), 0)), Fe = /\b(attached|attachment|attaching|enclosed|ci-joint|pi[eè]ce jointe|adjunto|te adjunto|anexo|allegato|anhang|angeh[aä]ngt)\b/i;
	async function Ie() {
		if (!_(p).to.trim() && !_(p).cc.trim() && !_(p).bcc.trim()) return o().error = "Who is it for? Fill in To.", !1;
		if (!_(p).subject.trim() && !await X(r.mail.atlas, "Send it without a subject?", { ok: "Send" })) return !1;
		let e = _(p).body.split(/\n\s*>|\nOn .* wrote:/)[0];
		return !(Fe.test(e) && !_(p).files.length && !_(p).forward && !await X(r.mail.atlas, "The text mentions an attachment, but nothing is attached. Send anyway?", { ok: "Send anyway" }));
	}
	async function Le(e = null) {
		if (!await Ie()) return;
		clearTimeout(q), o().sending = !0, await ge();
		let t = {
			..._(p),
			send_at: e
		}, n = o().kept;
		r.mail.keepNow(o());
		let i = o().inline;
		if (r.mail.closeComposer(o().key), e) {
			try {
				await r.mail.call("send", t), r.mail.letGo(n), r.mail.toast(`Will be sent ${(/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(void 0, {
					weekday: "short",
					day: "numeric",
					month: "short",
					hour: "2-digit",
					hourCycle: "h23",
					minute: "2-digit"
				})}`, "success"), r.mail.later();
			} catch (e) {
				Re(e, t, i, n);
			}
			return;
		}
		let a = Number(me(r.mail.atlas, "undo_send", 10)) * 1e3, s = !1, c = !1, l = setTimeout(async () => {
			if (!s) {
				c = !0;
				try {
					let e = await r.mail.call("send", t, 300);
					r.mail.letGo(n), e.refused?.length ? r.mail.toast(`Sent, but refused for ${e.refused.map((e) => e.address).join(", ")}`, "error") : r.mail.toast("Sent", "success"), r.mail.later();
				} catch (e) {
					Re(e, t, i, n);
				}
			}
		}, a);
		r.mail.toast("Sending…", "info", {
			ms: a,
			undo: async () => {
				if (c) return r.mail.toast("It was already sent", "error");
				s = !0, clearTimeout(l), r.mail.letGo(n), r.mail.compose({
					...t,
					send_at: null
				}, i);
			}
		});
	}
	function Re(e, t, n, i) {
		let a = r.mail.compose({
			...t,
			send_at: null
		}, n);
		r.mail.keepNow(a), r.mail.letGo(i), a.error = `Not sent: ${e.message}`, r.mail.toast(`Not sent: ${e.message}`, "error");
	}
	function ze() {
		let e = D(_(W));
		!e || e * 1e3 < Date.now() ? o().error = "When? e.g. tomorrow 8, mon 14:00, 2026-11-02 09:00, 3h" : (A(ie, !1), Le(e));
	}
	let Be = () => {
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
	async function Ve() {
		if ((o().dirty || _(p).draft) && (_(p).body.trim() || _(p).subject.trim()) && !await X(r.mail.atlas, "Discard this message?", {
			ok: "Discard",
			danger: !0
		})) return;
		clearTimeout(q);
		let e = _(p).draft;
		if (r.mail.letGo(o().kept), r.mail.closeComposer(o().key), e) try {
			await r.mail.call("discard_draft", { id: e }), r.mail.later();
		} catch {}
	}
	function He(e) {
		if (e.stopPropagation(), e.defaultPrevented) return;
		let t = e.ctrlKey || e.metaKey;
		t && e.key === "Enter" ? (e.preventDefault(), Le()) : t && e.key.toLowerCase() === "s" ? (e.preventDefault(), r.mail.touched(o()), ge()) : t && e.key.toLowerCase() === "b" && ne(e.target) ? (e.preventDefault(), ve("**")) : t && e.key.toLowerCase() === "i" && ne(e.target) ? (e.preventDefault(), ve("*")) : t && e.key.toLowerCase() === "k" && ne(e.target) ? (e.preventDefault(), be()) : t && e.shiftKey && e.key.toLowerCase() === "c" ? (e.preventDefault(), A(h, !0)) : t && e.shiftKey && e.key.toLowerCase() === "b" ? (e.preventDefault(), A(y, !0)) : e.key === "Escape" && !c() && (e.preventDefault(), _e());
	}
	function Ue() {
		_(C) && (_(C).style.height = "auto", _(C).style.height = `${Math.min(Math.max(_(C).scrollHeight, c() ? 120 : 220), u() ? 2e3 : 520)}px`);
	}
	ue(() => {
		_(p).body, Ue();
	});
	var We = Bt();
	let Ge;
	var Ke = J(We), qe = (e) => {
		var t = vt(), n = J(t), r = k(n, !0), i = G(n, 4), a = J(i);
		Q(a, {
			name: "layout",
			size: 15
		}), I(i);
		var o = G(i, 2), c = J(o);
		Q(c, {
			name: "x",
			size: 15
		}), I(o), I(t), M(() => {
			x(r, _(p).subject || (_(p).reply_to ? "Reply" : _(p).forward ? "Forward" : "New message")), V(i, "title", u() ? "Smaller" : "Full size");
		}), w("click", i, () => u(!u())), w("click", o, _e), s(e, t);
	};
	S(Ke, (e) => {
		c() || e(qe);
	});
	var Je = G(Ke, 2), Ye = J(Je), Xe = (e) => {
		var t = bt(), n = G(J(t), 2);
		$(n, 21, () => _(Y), (e) => e.name, (e, t) => {
			var n = d(), r = B(n);
			$(r, 16, () => _(t).identities?.length ? _(t).identities : [_(t).from ?? _(t).user ?? _(t).name], (e) => e, (e, n) => {
				var r = yt(), i = k(r), a = {};
				M(() => {
					x(i, `${n ?? ""}${_(Y).length > 1 ? ` · ${_(t).name}` : ""}`), a !== (a = `${_(t).name}\u0000${n === _(t).from ? "" : n}`) && (r.value = r.__value = a);
				}), s(e, r);
			}), s(e, n);
		}), I(n);
		var r;
		m(n), I(t), M(() => {
			r !== (r = _(le)) && (n.value = (n.__value = r) ?? "", g(n, r));
		}), w("change", n, (e) => {
			let [t, n] = e.currentTarget.value.split("\0");
			_(p).account = t, _(p).from = n, pe();
		}), s(e, t);
	};
	S(Ye, (e) => {
		(_(Y).length > 1 || _(ce).length > 1) && e(Xe);
	});
	var Ze = G(Ye, 2), Qe = J(Ze), $e = J(Qe);
	{
		let e = Z(() => !_(p).to && !c());
		_t($e, {
			get atlas() {
				return r.mail.atlas;
			},
			label: "To",
			get autofocus() {
				return _(e);
			},
			get value() {
				return _(p).to;
			},
			set value(e) {
				_(p).to = e;
			}
		});
	}
	I(Qe);
	var et = G(Qe, 2), tt = (e) => {
		var t = xt();
		w("click", t, () => A(h, !0)), s(e, t);
	};
	S(et, (e) => {
		_(h) || e(tt);
	});
	var nt = G(et, 2), rt = (e) => {
		var t = St();
		w("click", t, () => A(y, !0)), s(e, t);
	};
	S(nt, (e) => {
		_(y) || e(rt);
	}), I(Ze);
	var it = G(Ze, 2), at = (e) => {
		_t(e, {
			get atlas() {
				return r.mail.atlas;
			},
			label: "Cc",
			get value() {
				return _(p).cc;
			},
			set value(e) {
				_(p).cc = e;
			}
		});
	};
	S(it, (e) => {
		_(h) && e(at);
	});
	var ot = G(it, 2), st = (e) => {
		_t(e, {
			get atlas() {
				return r.mail.atlas;
			},
			label: "Bcc",
			get value() {
				return _(p).bcc;
			},
			set value(e) {
				_(p).bcc = e;
			}
		});
	};
	S(ot, (e) => {
		_(y) && e(st);
	});
	var ct = G(ot, 2), lt = (e) => {
		var n = Ct();
		t(n), w("input", n, pe), te(n, () => _(p).subject, (e) => _(p).subject = e), s(e, n);
	};
	S(ct, (e) => {
		c() && _(p).reply_to || e(lt);
	}), I(Je);
	var ut = G(Je, 2), dt = J(ut), ft = G(dt, 2), pt = G(ft, 2), mt = G(pt, 2), ht = J(mt);
	Q(ht, {
		name: "open",
		size: 14
	}), I(mt);
	var gt = G(mt, 2), Ht = G(gt, 2), Ut = G(Ht, 2), Wt = G(Ut, 2), Gt = J(Wt);
	Gt.textContent = "<>", I(Wt);
	var Kt = G(Wt, 6);
	let qt;
	var Jt = k(Kt, !0);
	I(ut);
	var Yt = G(ut, 2), Xt = (e) => {
		var t = wt();
		v(t, () => _(b), !0), I(t), s(e, t);
	}, Zt = (e) => {
		var t = Tt();
		let n;
		i(t, (e) => A(O, e), () => _(O)), M(() => n = l(t, 1, "body svelte-zp5xms", null, n, { big: u() })), E("paste", t, Ee, !0), s(e, t);
	}, Qt = (e) => {
		var t = Et();
		P(t), i(t, (e) => A(C, e), () => _(C)), M(() => V(t, "placeholder", _(N))), w("input", t, pe), E("paste", t, Ee), te(t, () => _(p).body, (e) => _(p).body = e), s(e, t);
	};
	S(Yt, (e) => {
		_(b) === null ? T ? e(Zt, 1) : e(Qt, -1) : e(Xt);
	});
	var $t = G(Yt, 2), en = (e) => {
		var t = Dt(), n = J(t), r = k(n), i = G(n, 2), a = k(i, !0);
		I(t), M((e, t) => {
			x(r, `${_(p).forward ? "Forwarded" : "Replying to"} ${_(p).quote.from ?? ""}, ${e ?? ""}`), x(a, t);
		}, [() => (/* @__PURE__ */ new Date(_(p).quote.date * 1e3)).toLocaleString(void 0, {
			weekday: "short",
			day: "numeric",
			month: "short",
			hour: "2-digit",
			minute: "2-digit"
		}), () => _(p).quote.text.trim()]), s(e, t);
	};
	S($t, (e) => {
		_(p).quote && e(en);
	});
	var tn = G($t, 2), nn = (e) => {
		var t = Pt(), n = J(t);
		$(n, 19, () => _(p).files, (e, t) => t + ":" + e.name + (e.path ?? "") + (e.from?.join() ?? ""), (e, t) => {
			var n = Mt(), r = J(n), i = (e) => {
				var n = Ot();
				M(() => V(n, "src", `data:${_(t).mime};base64,${_(t).data}`)), s(e, n);
			}, a = Z(() => _(t).data && _(t).mime?.startsWith("image/")), o = (e) => {
				Q(e, {
					name: "attach",
					size: 13
				});
			};
			S(r, (e) => {
				_(a) ? e(i) : e(o, -1);
			});
			var c = G(r), l = k(c, !0), u = G(c), d = (e) => {
				var t = kt();
				s(e, t);
			}, f = Z(() => Ne(_(t)));
			S(u, (e) => {
				_(f) && e(d);
			});
			var p = G(u), m = (e) => {
				var n = At(), r = k(n, !0);
				M((e) => x(r, e), [() => ee(_(t).size)]), s(e, n);
			};
			S(p, (e) => {
				_(t).size && e(m);
			});
			var h = G(p), g = (e) => {
				var t = jt();
				s(e, t);
			};
			S(h, (e) => {
				_(t).from && e(g);
			});
			var v = G(h);
			I(n), M(() => {
				x(l, _(t).name), V(v, "aria-label", `Remove ${_(t).name}`);
			}), w("click", v, () => Me(_(t))), s(e, n);
		});
		var r = G(n, 2), i = (e) => {
			var t = Nt(), n = k(t);
			M((e) => x(n, `${e ?? ""}: most servers take about 25 MB`), [() => ee(_(Pe))]), s(e, t);
		};
		S(r, (e) => {
			_(Pe) > 20971520 && e(i);
		}), I(t), s(e, t);
	};
	S(tn, (e) => {
		_(p).files.length && e(nn);
	});
	var rn = G(tn, 2), an = (e) => {
		var t = Ft(), n = k(t, !0);
		M(() => x(n, o().error)), s(e, t);
	};
	S(rn, (e) => {
		o().error && e(an);
	});
	var on = G(rn, 2), sn = (e) => {
		var t = It();
		s(e, t);
	};
	S(on, (e) => {
		_(ae) && e(sn);
	});
	var cn = G(on, 2), ln = J(cn), un = J(ln), dn = G(un, 2), fn = J(dn);
	Q(fn, {
		name: "down",
		size: 14
	}), I(dn);
	var pn = G(dn, 2), mn = (e) => {
		var n = Rt(), r = J(n);
		$(r, 17, Be, (e) => e.label, (e, t) => {
			var n = Lt(), r = J(n, !0), i = G(r), a = k(i, !0);
			I(n), M((e) => {
				x(r, _(t).label), x(a, e);
			}, [() => (/* @__PURE__ */ new Date(_(t).at * 1e3)).toLocaleString(void 0, {
				weekday: "short",
				hour: "2-digit",
				hourCycle: "h23",
				minute: "2-digit"
			})]), w("click", n, () => {
				A(ie, !1), Le(_(t).at);
			}), s(e, n);
		});
		var i = G(r, 2), a = J(i);
		t(a);
		var o = G(a);
		I(i), I(n), w("keydown", a, (e) => {
			e.key === "Enter" && (e.preventDefault(), ze());
		}), te(a, () => _(W), (e) => A(W, e)), w("click", o, ze), s(e, n);
	};
	S(pn, (e) => {
		_(ie) && e(mn);
	}), I(ln);
	var hn = G(ln, 2), gn = J(hn);
	Q(gn, { name: "attach" }), I(hn);
	var _n = G(hn, 2), vn = J(_n);
	Q(vn, { name: "note" }), I(_n);
	var yn = G(_n, 2);
	i(yn, (e) => A(K, e), () => _(K));
	var bn = G(yn, 2), xn = k(bn, !0), Sn = G(bn, 4), Cn = (e) => {
		var t = zt(), n = J(t);
		Q(n, {
			name: "open",
			size: 15
		}), I(t), w("click", t, () => {
			o().inline = !1;
		}), s(e, t);
	};
	S(Sn, (e) => {
		c() && e(Cn);
	});
	var wn = G(Sn, 2), Tn = J(wn);
	Q(Tn, { name: "trash" }), I(wn), I(cn), I(We), M((e) => {
		Ge = l(We, 1, "composer svelte-zp5xms", null, Ge, {
			inline: c(),
			over: _(ae)
		}), V(We, "aria-label", _(p).reply_to ? "Reply" : _(p).forward ? "Forward" : "New message"), qt = l(Kt, 1, "svelte-zp5xms", null, qt, { on: _(b) !== null }), x(Jt, _(b) === null ? "Preview" : "Edit"), un.disabled = o().sending, V(dn, "aria-expanded", _(ie)), x(xn, e);
	}, [() => o().saving ? "Saving…" : o().savedAt ? `Draft saved ${new Date(o().savedAt).toLocaleTimeString(void 0, {
		hour: "2-digit",
		hourCycle: "h23",
		minute: "2-digit"
	})}` : ""]), w("keydown", We, He), E("dragover", We, (e) => {
		ke(e) && (e.preventDefault(), e.stopPropagation(), A(ae, !0));
	}, !0), E("dragleave", We, (e) => {
		e.currentTarget === e.target && A(ae, !1);
	}), E("drop", We, Ae, !0), w("click", dt, () => ve("**")), w("click", ft, () => ve("*")), w("click", pt, () => ve("~~")), w("click", mt, be), w("click", gt, () => ye("- ")), w("click", Ht, () => ye("1. ")), w("click", Ut, () => ye("> ")), w("click", Wt, () => ve("`")), w("click", Kt, xe), w("click", un, () => Le()), w("click", dn, () => A(ie, !_(ie))), w("click", hn, () => _(K)?.click()), w("click", _n, De), w("change", yn, (e) => {
		e.currentTarget.files && we(e.currentTarget.files), e.currentTarget.value = "";
	}), w("click", wn, Ve), s(n, We), oe();
}
T([
	"keydown",
	"click",
	"change",
	"input"
]);
// plugins/stable/email/ui/src/find.ts
var Ut = "atlas-find";
function Wt(e) {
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
var Gt = class {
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
		let n = Wt(t.trim()).s;
		if (!n) return 0;
		for (let t of e) {
			if (!t.body) continue;
			let e = t.createTreeWalker(t.body, NodeFilter.SHOW_TEXT, { acceptNode: (e) => e.parentElement?.closest("style, script, summary") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT }), r = [];
			for (let t = e.nextNode(); t; t = e.nextNode()) r.push(t);
			for (let e of r) {
				let { s: r, at: i } = Wt(e.data), a = [];
				for (let e = r.indexOf(n); e >= 0; e = r.indexOf(n, e + n.length)) a.push([i[e], i[e + n.length]]);
				let o = [];
				for (let [n, r] of a.reverse()) {
					let i = t.createRange();
					i.setStart(e, n), i.setEnd(e, r);
					let a = t.createElement("mark");
					a.className = Ut, i.surroundContents(a), o.unshift(a);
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
function Kt(e, t) {
	let n = t.ownerDocument.defaultView?.frameElement;
	if (!n) return;
	let r = e.getBoundingClientRect(), i = n.getBoundingClientRect().top + t.getBoundingClientRect().top - r.top + e.scrollTop;
	e.scrollTo({
		top: Math.max(0, i - e.clientHeight / 3),
		behavior: "smooth"
	});
}
// plugins/stable/email/ui/src/Reader.svelte
var qt = q("<div class=\"loading svelte-j5oobt\"><div class=\"bar svelte-j5oobt\"></div><div class=\"bar short svelte-j5oobt\"></div><div class=\"bar svelte-j5oobt\"></div></div>"), Jt = q("<div class=\"atlas-empty\"><p> </p><button class=\"atlas-btn\">Try again</button></div>"), Yt = q("<button class=\"icon-btn\" title=\"Back to the list (u)\"><!></button>"), Xt = q("<span class=\"chip svelte-j5oobt\"> </span>"), Zt = q("<button class=\"link svelte-j5oobt\">Unsubscribe</button>"), Qt = q("<button><!> </button>"), $t = q("<div class=\"linked svelte-j5oobt\" aria-label=\"Linked\"><span class=\"faint svelte-j5oobt\"><!> Linked</span> <!></div>"), en = q("<div class=\"find svelte-j5oobt\" role=\"search\"><!> <input placeholder=\"Find in this conversation\" aria-label=\"Find in this conversation\" class=\"svelte-j5oobt\"/> <span class=\"faint count svelte-j5oobt\"> </span> <button class=\"icon-btn svelte-j5oobt\" title=\"Previous (⇧Enter)\"><!></button> <button class=\"icon-btn svelte-j5oobt\" title=\"Next (Enter)\"><!></button> <button class=\"icon-btn svelte-j5oobt\" title=\"Close (Esc)\"><!></button></div>"), tn = q("<span class=\"addr svelte-j5oobt\"> </span>"), nn = q("<span class=\"snip svelte-j5oobt\"> </span>"), rn = q("<span> </span>"), an = q("<button class=\"atlas-btn\">Edit the draft</button>"), on = q("<button class=\"icon-btn\" title=\"Reply (r)\"><!></button> <button class=\"icon-btn\" title=\"Reply all (a)\"><!></button> <button class=\"icon-btn\" title=\"Forward (f)\"><!></button>", 1), sn = q("<div class=\"atlas-notice error\"> </div>"), cn = q("<div class=\"remote svelte-j5oobt\" role=\"status\"><!> <span> </span> <button class=\"link svelte-j5oobt\">Show</button> <button class=\"link svelte-j5oobt\"> </button></div>"), ln = q("<div class=\"fwd svelte-j5oobt\"><div class=\"fwdhead svelte-j5oobt\"><b>Forwarded:</b> </div> <!></div>"), un = q("<div class=\"file svelte-j5oobt\"><button class=\"fopen svelte-j5oobt\" title=\"Open in Atlas\"><!><span class=\"fname svelte-j5oobt\"> </span><span class=\"faint svelte-j5oobt\"> </span></button> <button class=\"icon-btn\" title=\"Save into the vault…\"><!></button></div>"), dn = q("<div class=\"files svelte-j5oobt\"></div>"), fn = q("<!> <!> <!> <!> <!>", 1), pn = q("<div class=\"loading svelte-j5oobt\"><div class=\"bar svelte-j5oobt\"></div></div>"), mn = q("<div class=\"detail svelte-j5oobt\"><div class=\"to svelte-j5oobt\" role=\"presentation\"><!> <!> <span class=\"faint svelte-j5oobt\"> </span> <span class=\"grow svelte-j5oobt\"></span> <span class=\"acts svelte-j5oobt\"><!> <button class=\"icon-btn\"><!></button></span></div> <!></div>"), hn = q("<article><button class=\"head svelte-j5oobt\"><span class=\"avatar svelte-j5oobt\"> </span> <span class=\"from svelte-j5oobt\"><b class=\"svelte-j5oobt\"> </b><!></span> <!> <span class=\"when svelte-j5oobt\"><!> </span></button> <!></article>"), gn = q("<div class=\"quick svelte-j5oobt\"><button class=\"atlas-btn svelte-j5oobt\"><!> Reply</button> <button class=\"atlas-btn svelte-j5oobt\"><!> Reply all</button> <button class=\"atlas-btn svelte-j5oobt\"><!> Forward</button> <button class=\"atlas-btn svelte-j5oobt\" title=\"A meeting with everyone in this conversation (the Calendar's editor)\"><!> Meeting</button></div>"), _n = q("<header class=\"top svelte-j5oobt\"><div class=\"tools svelte-j5oobt\" role=\"toolbar\" aria-label=\"Conversation actions\"><!> <button class=\"icon-btn\" title=\"Archive (e)\"><!></button> <button class=\"icon-btn\"><!></button> <button class=\"icon-btn\"><!></button> <span class=\"sep svelte-j5oobt\"></span> <button class=\"icon-btn\" title=\"Mark unread (⇧U)\"><!></button> <button class=\"icon-btn\" title=\"Snooze (h)\"><!></button> <button class=\"icon-btn\" title=\"Move to (v)\"><!></button> <button class=\"icon-btn\" title=\"Label (l)\"><!></button> <span class=\"grow svelte-j5oobt\"></span> <button><!></button> <button class=\"atlas-btn labelled svelte-j5oobt\" aria-haspopup=\"menu\" title=\"Link this conversation to a note or an event\"><!><span>Link</span></button> <button class=\"icon-btn\" aria-haspopup=\"menu\" title=\"More\"><!></button></div> <h2 class=\"subject svelte-j5oobt\"> <button><!></button></h2> <div class=\"meta svelte-j5oobt\"><!> <span class=\"faint svelte-j5oobt\"> </span> <!></div> <!> <!></header> <div class=\"cards svelte-j5oobt\"></div> <div class=\"answer svelte-j5oobt\"><!></div>", 1), vn = q("<div class=\"atlas-empty nothing svelte-j5oobt\"><!> <p class=\"svelte-j5oobt\"> </p> <p class=\"faint svelte-j5oobt\">j / k to move, Enter to open, c to write, ? for every key.</p></div>"), yn = q("<section class=\"reader svelte-j5oobt\" aria-label=\"The conversation\"><!></section>"), bn = {
	hash: "svelte-j5oobt",
	code: ".reader.svelte-j5oobt {height:100%;overflow-y:auto;display:flex;flex-direction:column;box-sizing:border-box;}.top.svelte-j5oobt {position:sticky;top:0;z-index:2;background:var(--bg);padding:8px 20px 10px;border-bottom:1px solid var(--border);display:grid;gap:6px;}.tools.svelte-j5oobt {display:flex;align-items:center;gap:2px;margin-left:-6px;}.head.svelte-j5oobt:focus-visible, .fopen.svelte-j5oobt:focus-visible, .star.svelte-j5oobt:focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}.sep.svelte-j5oobt {width:1px;height:18px;background:var(--border-strong);margin:0 4px;}.grow.svelte-j5oobt {flex:1;}.subject.svelte-j5oobt {margin:0;font-size:1.32em;line-height:1.3;font-weight:600;color:var(--heading);display:flex;gap:8px;align-items:flex-start;overflow-wrap:anywhere;}.star.svelte-j5oobt {all:unset;cursor:pointer;color:var(--text-faint);padding:3px;border-radius:var(--radius-sm);margin-top:1px;}.star.on.svelte-j5oobt {color:var(--yellow);}.meta.svelte-j5oobt {display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;font-size:0.88em;}.chip.svelte-j5oobt {font-size:0.9em;padding:0 7px;border-radius:999px;background:hsl(var(--h) 60% 50% / 0.16);}.faint.svelte-j5oobt {color:var(--text-faint);}.link.svelte-j5oobt {all:unset;cursor:pointer;color:var(--accent);}.link.svelte-j5oobt:hover {text-decoration:underline;}.find.svelte-j5oobt {display:flex;align-items:center;gap:4px;padding:3px 4px 3px 10px;border:1px solid var(--border-strong);border-radius:var(--radius);background:var(--bg-alt);color:var(--text-muted);}.find.svelte-j5oobt input:where(.svelte-j5oobt) {all:unset;flex:1;min-width:0;padding:4px 4px;color:var(--text);}.find.svelte-j5oobt .count:where(.svelte-j5oobt) {font-size:0.85em;white-space:nowrap;}.find.svelte-j5oobt .icon-btn:where(.svelte-j5oobt):disabled {opacity:0.4;cursor:default;}.labelled.svelte-j5oobt {display:inline-flex;align-items:center;gap:5px;}.linked.svelte-j5oobt {display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:6px;font-size:0.86em;}.linked.svelte-j5oobt .faint:where(.svelte-j5oobt) {display:inline-flex;gap:4px;align-items:center;}.lchip.svelte-j5oobt {all:unset;cursor:pointer;display:inline-flex;gap:5px;align-items:center;padding:2px 9px;border-radius:999px;border:1px solid var(--border);color:var(--text);max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.lchip.svelte-j5oobt:hover {background:var(--bg-hover);}.lchip.event.svelte-j5oobt {border-color:color-mix(in srgb, var(--accent) 50%, var(--border));}.cards.svelte-j5oobt {padding:12px 16px;display:grid;gap:8px;}.card.svelte-j5oobt {border:1px solid var(--border);border-radius:var(--radius);background:var(--bg-alt);overflow:hidden;}.card.open.svelte-j5oobt {background:var(--bg);box-shadow:var(--shadow-sm);}.card.draft.svelte-j5oobt {border-color:color-mix(in srgb, var(--red) 40%, transparent);}.head.svelte-j5oobt {all:unset;box-sizing:border-box;width:100%;display:flex;align-items:center;gap:10px;padding:9px 14px;cursor:pointer;min-width:0;}.head.svelte-j5oobt:hover {background:var(--bg-hover);}.avatar.svelte-j5oobt {flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:600;color:#fff;background:hsl(var(--h) 45% 46%);}.from.svelte-j5oobt {display:flex;gap:8px;align-items:baseline;min-width:0;flex:0 1 auto;white-space:nowrap;}.unread.svelte-j5oobt .from:where(.svelte-j5oobt) b:where(.svelte-j5oobt) {color:var(--heading);}.addr.svelte-j5oobt {color:var(--text-faint);font-size:0.86em;overflow:hidden;text-overflow:ellipsis;}.snip.svelte-j5oobt {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text-muted);}.when.svelte-j5oobt {margin-left:auto;flex:none;color:var(--text-muted);font-size:0.85em;display:flex;gap:5px;align-items:center;}.detail.svelte-j5oobt {padding:0 16px 14px 54px;display:grid;gap:10px;}\n  /* a message's buttons stay one group (Delete beside Edit the draft), the row wrapping before them, never inside */.acts.svelte-j5oobt {display:inline-flex;align-items:center;gap:4px;flex-shrink:0;margin-left:auto;}.to.svelte-j5oobt {display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center;font-size:0.86em;color:var(--text-muted);}.remote.svelte-j5oobt {display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;padding:7px 10px;border-radius:var(--radius-sm);background:var(--bg-hover);font-size:0.86em;color:var(--text-muted);}.fwd.svelte-j5oobt {border-left:3px solid var(--border-strong);padding-left:12px;display:grid;gap:6px;}.fwdhead.svelte-j5oobt {font-size:0.86em;color:var(--text-muted);}.files.svelte-j5oobt {display:flex;flex-wrap:wrap;gap:8px;}.file.svelte-j5oobt {display:flex;align-items:center;border:1px solid var(--border-strong);border-radius:var(--radius);background:var(--bg-alt);}.fopen.svelte-j5oobt {all:unset;cursor:pointer;display:flex;gap:8px;align-items:center;padding:7px 10px;max-width:280px;}.fopen.svelte-j5oobt:hover {color:var(--accent);}.fname.svelte-j5oobt {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;}.fopen.svelte-j5oobt .faint:where(.svelte-j5oobt) {white-space:nowrap;flex:none;font-size:0.86em;}.answer.svelte-j5oobt {padding:4px 16px 24px 16px;}.quick.svelte-j5oobt {display:flex;gap:8px;flex-wrap:wrap;padding-left:38px;}.quick.svelte-j5oobt .atlas-btn:where(.svelte-j5oobt) {display:inline-flex;gap:6px;align-items:center;}.nothing.svelte-j5oobt {margin:auto;display:grid;justify-items:center;gap:6px;color:var(--text-faint);text-align:center;padding:40px;}.nothing.svelte-j5oobt p:where(.svelte-j5oobt) {margin:0;}.loading.svelte-j5oobt {padding:24px;display:grid;gap:12px;}.bar.svelte-j5oobt {height:12px;border-radius:4px;background:var(--bg-hover);}.bar.short.svelte-j5oobt {width:40%;}\n  @container (max-width: 560px) {.detail.svelte-j5oobt {padding-left:14px;}.quick.svelte-j5oobt {padding-left:0;}.top.svelte-j5oobt {padding:6px 12px 8px;}.cards.svelte-j5oobt {padding:8px;} }"
};
function xn(e, c) {
	re(c, !0), f(e, bn);
	let u = a(c, "narrow", 3, !1), p = Z(() => c.mail.open), m = U(Y([])), h = U(Y([])), g = -1;
	ue(() => {
		if (!_(p) || _(p).thread === g) return;
		g = _(p).thread;
		let e = _(p).messages.at(-1);
		A(m, _(p).messages.filter((t) => !t.seen || t.draft || t === e).map((e) => e.id), !0), A(h, [], !0);
	}), ue(() => {
		_(p)?.thread, _(p)?.saved, c.mail.loadLinked();
	}), ue(() => {
		let e, t = c.mail.atlas.onFilesChanged((t) => {
			t.some((e) => e.endsWith(".md")) && (clearTimeout(e), e = setTimeout(() => void c.mail.loadLinked(), 400));
		});
		return () => {
			clearTimeout(e), t();
		};
	});
	let v = (e) => c.mail.atlas.shell.popMenu(e, [
		{
			label: "To a note or a mail…",
			icon: "file-text",
			run: () => void c.mail.linkToNote()
		},
		{
			label: "To an event…",
			icon: "calendar",
			run: () => void c.mail.linkToEvent()
		},
		{
			label: "Copy the link to paste",
			icon: "copy",
			run: () => void c.mail.copyLink()
		}
	]);
	function b(e) {
		if (!_(p)) return;
		let t = _(p).saved;
		c.mail.atlas.shell.popMenu(e, [
			...t ? [{
				label: "Open the note",
				icon: "file-text",
				run: () => c.mail.atlas.open(t, void 0, { beside: !0 })
			}] : [],
			{
				label: "Make a task",
				icon: "check",
				run: () => {
					c.mail.atlas.capture(`- [ ] ${_(p).subject} (mail from ${r(_(p).messages.at(-1)?.from[0], _(pe))})`), c.mail.toast("Added a task to today's log");
				}
			},
			null,
			{
				label: "Mark important",
				run: () => c.mail.importance(!0)
			},
			{
				label: "Not important…",
				run: () => c.mail.importance(!1)
			},
			..._(be) ? [{
				label: "Unsubscribe",
				run: () => Te()
			}] : [],
			null,
			{
				label: "Expand all",
				hint: ";",
				run: () => de(!0)
			}
		]);
	}
	let C = (e) => e.split("/").pop()?.replace(/\.md$/i, "") ?? e, T = U(void 0), E = U(!1), D = U(""), O = U(void 0), j = U(0), P = U(0), z = new Gt(), ne;
	function ie() {
		_(p) && (de(!0), A(E, !0), requestAnimationFrame(() => {
			_(O)?.focus(), _(O)?.select();
		}), _(D) && setTimeout(ae, 300));
	}
	function W() {
		return Array.from(_(T)?.querySelectorAll("iframe") ?? []).map((e) => e.contentDocument).filter((e) => !!e);
	}
	function ae() {
		A(j, z.run(W(), _(D)), !0), A(P, 0), _(j) && q(1);
	}
	function q(e) {
		let t = z.step(e);
		t && _(T) && (A(P, z.at + 1), Kt(_(T), t));
	}
	function ce() {
		z.clear(), A(E, !1), A(j, 0);
	}
	function le(e) {
		e.stopPropagation(), e.key === "Enter" ? (e.preventDefault(), clearTimeout(ne), !_(j) || z.marks[0]?.isConnected === !1 ? ae() : q(e.shiftKey ? -1 : 1)) : e.key === "Escape" ? (e.preventDefault(), ce()) : (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f" && (e.preventDefault(), _(O)?.select());
	}
	ue(() => (_(p)?.thread, () => {
		_(E) && ce();
	}));
	function de(e) {
		_(p) && A(m, e ? _(p).messages.map((e) => e.id) : [_(p).messages.at(-1).id], !0);
	}
	let fe = (e) => A(m, _(m).includes(e) ? _(m).filter((t) => t !== e) : [..._(m), e], !0), pe = Z(() => c.mail.own), me = (e) => e.map((e) => _(pe).includes(e.addr.toLowerCase()) ? "me" : e.name || e.addr).join(", "), he = U(Y([]));
	function ge(e, t, n) {
		let r = `${t}:${n}`;
		return e.length <= 4 || _(he).includes(r) ? me(e) : `${me(e.slice(0, 3))} and ${e.length - 3} more`;
	}
	let _e = Z(() => c.mail.composers.find((e) => e.inline)), ve = Z(() => _(p) ? c.mail.rows.find((e) => e.thread === _(p).thread) : void 0), ye = Z(() => !!_(p)?.messages.some((e) => e.flagged)), be = Z(() => _(p)?.messages.findLast((e) => e.unsubscribe)?.unsubscribe ? _(p)?.messages.findLast((e) => e.unsubscribe) : void 0), xe = Z(() => _(p)?.messages.at(-1)?.folder_role ?? null);
	async function Se(e, t, n = !0) {
		try {
			let r = await c.mail.call("attachment", {
				id: e.id,
				part: t.part,
				name: t.name
			});
			c.mail.atlas.open(r.path, void 0, { beside: n });
		} catch (e) {
			c.mail.toast(`Cannot open ${t.name}: ${e.message}`, "error");
		}
	}
	async function Ce(e, t) {
		let n = await H(c.mail.atlas, `Save ${t.name} into which vault folder?`, "attachments");
		if (n) try {
			let r = await c.mail.call("attachment", {
				id: e.id,
				part: t.part,
				name: t.name,
				to: n
			});
			c.mail.toast(`Saved ${r.path}`, "success", { action: {
				label: "Open",
				run: () => c.mail.atlas.open(r.path, void 0, { beside: !0 })
			} });
		} catch (e) {
			c.mail.toast(`Cannot save ${t.name}: ${e.message}`, "error");
		}
	}
	async function we(e) {
		let t = e.from[0]?.addr;
		if (!t) return;
		let n = _(p);
		try {
			await c.mail.call("allow_remote", { sender: t });
		} catch (e) {
			c.mail.toast(`Pictures from ${t} could not be allowed: ${e.message}`, "error");
			return;
		}
		n && _(p) === n && (A(h, [..._(h), ...n.messages.filter((e) => e.from[0]?.addr === t).map((e) => e.id)], !0), c.mail.toast(`Pictures from ${t} are shown from now on`));
	}
	async function Te() {
		if (_(be) && await X(c.mail.atlas, `Unsubscribe from ${_(be).from[0]?.name || _(be).from[0]?.addr}?`, { ok: "Unsubscribe" })) try {
			let e = await c.mail.call("unsubscribe", { id: _(be).id });
			e.open ? c.mail.atlas.openLink ? c.mail.atlas.openLink(e.open) : window.open(e.open, "_blank") : c.mail.toast(e.done === "mail" ? "Unsubscribe mail sent" : "Unsubscribed", "success");
		} catch (e) {
			c.mail.toast(`Could not unsubscribe: ${e.message}`, "error");
		}
	}
	let Ee = (e) => e.startsWith("image/") ? "image" : e === "text/calendar" ? "calendar" : "attach";
	var De = {
		find: ie,
		expandAll: de
	}, Oe = yn(), ke = J(Oe), Ae = (e) => {
		var t = qt();
		s(e, t);
	}, je = (e) => {
		var t = Jt(), n = J(t), r = k(n, !0), i = G(n);
		I(t), M(() => x(r, c.mail.readError)), w("click", i, () => c.mail.openId && c.mail.read(c.mail.openId)), s(e, t);
	}, Me = (e) => {
		var a = _n(), f = B(a), g = J(f), T = J(g), z = (e) => {
			var t = Yt(), n = J(t);
			Q(n, { name: "back" }), I(t), w("click", t, function(...e) {
				c.onback?.apply(this, e);
			}), s(e, t);
		};
		S(T, (e) => {
			u() && e(z);
		});
		var H = G(T, 2), U = J(H);
		Q(U, { name: "archive" }), I(H);
		var re = G(H, 2), ie = J(re);
		Q(ie, { name: "trash" }), I(re);
		var W = G(re, 2), oe = J(W);
		Q(oe, { name: "spam" }), I(W);
		var Y = G(W, 4), ue = J(Y);
		Q(ue, { name: "unread" }), I(Y);
		var X = G(Y, 2), de = J(X);
		Q(de, { name: "clock" }), I(X);
		var me = G(X, 2), De = J(me);
		Q(De, { name: "folder" }), I(me);
		var Oe = G(me, 2), ke = J(Oe);
		Q(ke, { name: "label" }), I(Oe);
		var Ae = G(Oe, 4);
		let je;
		var Me = J(Ae);
		Q(Me, { name: "note" }), I(Ae);
		var Ne = G(Ae, 2), Pe = J(Ne);
		Q(Pe, { name: "link" }), R(), I(Ne);
		var Fe = G(Ne, 2), Ie = J(Fe);
		Q(Ie, { name: "more" }), I(Fe), I(g);
		var Le = G(g, 2), Re = J(Le), ze = G(Re);
		let Be;
		var Ve = J(ze);
		Q(Ve, {
			name: "star",
			size: 18,
			get filled() {
				return _(ye);
			}
		}), I(ze), I(Le);
		var He = G(Le, 2), Ue = J(He), We = (e) => {
			var t = d(), r = B(t);
			$(r, 17, () => _(ve).labels, n, (e, t) => {
				var n = Xt();
				let r;
				var i = k(n, !0);
				M((e, t) => {
					r = o(n, "", r, { "--h": e }), x(i, t);
				}, [() => L(_(t)), () => _(t).replace(/^\$/, "")]), s(e, n);
			}), s(e, t);
		};
		S(Ue, (e) => {
			_(ve) && e(We);
		});
		var Ge = G(Ue, 2), Ke = k(Ge, !0), qe = G(Ge, 2), Je = (e) => {
			var t = Zt();
			w("click", t, Te), s(e, t);
		};
		S(qe, (e) => {
			_(be) && e(Je);
		}), I(He);
		var Ye = G(He, 2), Xe = (e) => {
			var t = $t(), n = J(t), r = J(n);
			Q(r, {
				name: "link",
				size: 13
			}), R(), I(n);
			var i = G(n, 2);
			$(i, 17, () => c.mail.linked, (e) => e.source, (e, t) => {
				var n = Qt();
				let r;
				var i = J(n);
				{
					let e = Z(() => _(t).kind === "event" ? "calendar" : _(t).kind === "mail" ? "inbox" : "note");
					Q(i, {
						get name() {
							return _(e);
						},
						size: 13
					});
				}
				var a = G(i, 1, !0);
				I(n), M((e) => {
					r = l(n, 1, "lchip svelte-j5oobt", null, r, { event: _(t).kind === "event" }), V(n, "title", _(t).context || _(t).source), x(a, e);
				}, [() => C(_(t).source)]), w("click", n, () => void c.mail.openLinked(_(t).source, _(t).line || void 0)), s(e, n);
			}), I(t), s(e, t);
		};
		S(Ye, (e) => {
			c.mail.linked.length && e(Xe);
		});
		var Ze = G(Ye, 2), Qe = (e) => {
			var n = en(), r = J(n);
			Q(r, {
				name: "search",
				size: 14
			});
			var a = G(r, 2);
			t(a), i(a, (e) => A(O, e), () => _(O));
			var o = G(a, 2), c = k(o, !0), l = G(o, 2), u = J(l);
			Q(u, {
				name: "up",
				size: 14
			}), I(l);
			var d = G(l, 2), f = J(d);
			Q(f, {
				name: "down",
				size: 14
			}), I(d);
			var p = G(d, 2), m = J(p);
			Q(m, {
				name: "x",
				size: 14
			}), I(p), I(n), M((e) => {
				x(c, e), l.disabled = !_(j), d.disabled = !_(j);
			}, [() => _(D).trim() ? _(j) ? `${_(P)} of ${_(j)}` : "No match" : ""]), w("input", a, () => {
				clearTimeout(ne), ne = setTimeout(ae, 150);
			}), w("keydown", a, le), te(a, () => _(D), (e) => A(D, e)), w("click", l, () => q(-1)), w("click", d, () => q(1)), w("click", p, ce), s(e, n);
		};
		S(Ze, (e) => {
			_(E) && e(Qe);
		}), I(f);
		var $e = G(f, 2);
		$($e, 21, () => _(p).messages, (e) => e.id, (e, t) => {
			let i = Z(() => _(m).includes(_(t).id)), a = Z(() => !!_(t).body?.remote_allowed || _(h).includes(_(t).id));
			var u = hn();
			let d;
			var f = J(u), p = J(f);
			let g;
			var v = k(p, !0), b = G(p, 2), C = J(b), T = k(C, !0), E = G(C), D = (e) => {
				var n = tn(), r = k(n, !0);
				M(() => x(r, _(t).from[0]?.addr)), s(e, n);
			};
			S(E, (e) => {
				_(i) && !_(t).draft && e(D);
			}), I(b);
			var O = G(b, 2), j = (e) => {
				var n = nn(), r = k(n, !0);
				M((e) => x(r, e), [() => _(t).snippet || _(t).body?.text?.slice(0, 160)]), s(e, n);
			};
			S(O, (e) => {
				_(i) || e(j);
			});
			var P = G(O, 2), R = J(P), z = (e) => {
				Q(e, {
					name: "attach",
					size: 13
				});
			};
			S(R, (e) => {
				_(t).has_attachments && e(z);
			});
			var te = G(R, 1, !0);
			I(P), I(f);
			var H = G(f, 2), U = (e) => {
				var r = mn(), i = J(r), o = J(i), l = (e) => {
					var n = rn(), r = k(n);
					M((e) => x(r, `to ${e ?? ""}`), [() => ge(_(t).to, _(t).id, "to")]), s(e, n);
				};
				S(o, (e) => {
					_(t).to.length && e(l);
				});
				var u = G(o, 2), d = (e) => {
					var n = rn(), r = k(n);
					M((e) => x(r, `cc ${e ?? ""}`), [() => ge(_(t).cc, _(t).id, "cc")]), s(e, n);
				};
				S(u, (e) => {
					_(t).cc.length && e(d);
				});
				var f = G(u, 2), p = k(f, !0), m = G(f, 4), g = J(m), v = (e) => {
					var n = an();
					w("click", n, () => c.mail.editDraft(_(t).id)), s(e, n);
				}, b = (e) => {
					var n = on(), r = B(n), i = J(r);
					Q(i, {
						name: "reply",
						size: 15
					}), I(r);
					var a = G(r, 2), o = J(a);
					Q(o, {
						name: "replyall",
						size: 15
					}), I(a);
					var l = G(a, 2), u = J(l);
					Q(u, {
						name: "forward",
						size: 15
					}), I(l), w("click", r, () => c.mail.reply("reply", _(t).id)), w("click", a, () => c.mail.reply("all", _(t).id)), w("click", l, () => c.mail.reply("forward", _(t).id)), s(e, n);
				};
				S(g, (e) => {
					_(t).draft ? e(v) : e(b, -1);
				});
				var C = G(g, 2), T = J(C);
				Q(T, {
					name: "trash",
					size: 15
				}), I(C), I(m), I(i);
				var E = G(i, 2), D = (e) => {
					var n = sn(), r = k(n, !0);
					M(() => x(r, _(t).error)), s(e, n);
				}, O = (e) => {
					var r = fn(), i = B(r), o = (e) => {
						var n = cn(), r = J(n);
						Q(r, {
							name: "lock",
							size: 14
						});
						var i = G(r, 2), a = k(i), o = G(i, 2), c = G(o, 2), l = k(c);
						I(n), M(() => {
							x(a, `${_(t).body.remote ?? ""} remote picture${_(t).body.remote === 1 ? "" : "s"} blocked (they can tell the sender you read it).`), x(l, `Always from ${_(t).from[0]?.addr ?? ""}`);
						}), w("click", o, () => A(h, [..._(h), _(t).id], !0)), w("click", c, () => we(_(t))), s(e, n);
					};
					S(i, (e) => {
						_(t).body.remote && !_(a) && e(o);
					});
					var l = G(i, 2), u = (e) => {
						ut(e, {
							get mail() {
								return c.mail;
							},
							get id() {
								return _(t).id;
							},
							get invite() {
								return _(t).body.invite;
							}
						});
					};
					S(l, (e) => {
						_(t).body.invite && e(u);
					});
					var d = G(l, 2);
					se(d, {
						get html() {
							return _(t).body.html;
						},
						get plain() {
							return _(t).body.plain;
						},
						get remote() {
							return _(a);
						},
						get atlas() {
							return c.mail.atlas;
						}
					});
					var f = G(d, 2);
					$(f, 17, () => _(t).body.forwarded, n, (e, t) => {
						var n = ln(), r = J(n), i = G(J(r));
						I(r);
						var o = G(r, 2);
						se(o, {
							get html() {
								return _(t).html;
							},
							get plain() {
								return _(t).plain;
							},
							get remote() {
								return _(a);
							},
							get atlas() {
								return c.mail.atlas;
							}
						}), I(n), M((e, n) => x(i, ` ${_(t).subject ?? ""} · ${e ?? ""} · ${n ?? ""}`), [() => _(t).from.map(N).join(", "), () => y(_(t).date)]), s(e, n);
					});
					var p = G(f, 2), m = (e) => {
						var n = dn();
						$(n, 21, () => _(t).body.attachments, (e) => e.part, (e, n) => {
							var r = un(), i = J(r), a = J(i);
							{
								let e = Z(() => Ee(_(n).mime));
								Q(a, { get name() {
									return _(e);
								} });
							}
							var o = G(a), c = k(o, !0), l = G(o), u = k(l, !0);
							I(i);
							var d = G(i, 2), f = J(d);
							Q(f, {
								name: "save",
								size: 14
							}), I(d), I(r), M((e) => {
								x(c, _(n).name), x(u, e);
							}, [() => ee(_(n).size)]), w("click", i, () => Se(_(t), _(n))), w("click", d, () => Ce(_(t), _(n))), s(e, r);
						}), I(n), s(e, n);
					};
					S(p, (e) => {
						_(t).body.attachments.length && e(m);
					}), s(e, r);
				}, j = (e) => {
					var t = pn();
					s(e, t);
				};
				S(E, (e) => {
					_(t).error ? e(D) : _(t).body ? e(O, 1) : e(j, -1);
				}), I(r), M((e) => {
					x(p, e), V(C, "title", _(t).draft ? "Delete this draft" : "Delete this message only");
				}, [() => K(_(t).date)]), w("click", i, () => A(he, [
					..._(he),
					`${_(t).id}:to`,
					`${_(t).id}:cc`
				], !0)), w("click", C, () => c.mail.trashMessage(_(t).id)), s(e, r);
			};
			S(H, (e) => {
				_(i) && e(U);
			}), I(u), M((e, n, r, a, s) => {
				d = l(u, 1, "card svelte-j5oobt", null, d, {
					open: _(i),
					unread: !_(t).seen,
					draft: _(t).draft
				}), V(f, "aria-expanded", _(i)), g = o(p, "", g, { "--h": e }), x(v, n), x(T, r), V(P, "title", a), x(te, s);
			}, [
				() => L(_(t).from[0]?.addr ?? ""),
				() => F(_(t).from[0]),
				() => _(t).draft ? "Draft" : r(_(t).from[0], _(pe)),
				() => K(_(t).date),
				() => y(_(t).date)
			]), w("click", f, () => fe(_(t).id)), s(e, u);
		}), I($e);
		var et = G($e, 2), tt = J(et), nt = (e) => {
			Ht(e, {
				get mail() {
					return c.mail;
				},
				get c() {
					return _(_e);
				},
				inline: !0
			});
		}, rt = (e) => {
			var t = gn(), n = J(t), r = J(n);
			Q(r, {
				name: "reply",
				size: 15
			}), R(), I(n);
			var i = G(n, 2), a = J(i);
			Q(a, {
				name: "replyall",
				size: 15
			}), R(), I(i);
			var o = G(i, 2), l = J(o);
			Q(l, {
				name: "forward",
				size: 15
			}), R(), I(o);
			var u = G(o, 2), d = J(u);
			Q(d, {
				name: "calendar",
				size: 15
			}), R(), I(u), I(t), w("click", n, () => c.mail.reply("reply")), w("click", i, () => c.mail.reply("all")), w("click", o, () => c.mail.reply("forward")), w("click", u, () => c.mail.meeting()), s(e, t);
		};
		S(tt, (e) => {
			_(_e) ? e(nt) : e(rt, -1);
		}), I(et), M((e) => {
			V(re, "title", _(xe) === "trash" ? "Delete for good" : "Delete (#)"), V(W, "title", _(xe) === "junk" ? "Not spam" : "Spam (!)"), je = l(Ae, 1, "icon-btn", null, je, { on: !!_(p).saved }), V(Ae, "title", _(p).saved ? `Saved as ${_(p).saved} — save again to add new messages` : "Save as note (⇧N)"), x(Re, `${(_(p).subject || "(no subject)") ?? ""} `), Be = l(ze, 1, "star svelte-j5oobt", null, Be, { on: _(ye) }), V(ze, "title", _(ye) ? "Unstar (s)" : "Star (s)"), V(ze, "aria-pressed", _(ye)), x(Ke, e);
		}, [() => `${_(p).messages.length} message${_(p).messages.length === 1 ? "" : "s"}${_(p).messages.at(-1)?.folder_label ? ` · ${_(p).messages.at(-1)?.folder_label}` : ""}`]), w("click", H, () => c.mail.archive()), w("click", re, () => c.mail.trash()), w("click", W, () => c.mail.spam()), w("click", Y, () => c.mail.toggleRead()), w("click", X, () => c.onpick("snooze")), w("click", me, () => c.onpick("move")), w("click", Oe, () => c.onpick("label")), w("click", Ae, () => c.mail.saveNote()), w("click", Ne, v), w("click", Fe, b), w("click", ze, () => c.mail.toggleStar()), s(e, a);
	}, Ne = (e) => {
		var t = vn(), n = J(t);
		Q(n, {
			name: "inbox",
			size: 40
		});
		var r = G(n, 2), i = k(r, !0);
		R(2), I(t), M(() => x(i, c.mail.rows.length ? "Choose a conversation to read it." : "Nothing here.")), s(e, t);
	};
	return S(ke, (e) => {
		c.mail.reading && !_(p) ? e(Ae) : c.mail.readError ? e(je, 1) : _(p) ? e(Me, 2) : e(Ne, -1);
	}), I(Oe), i(Oe, (e) => A(T, e), () => _(T)), s(e, Oe), oe(De);
}
T([
	"click",
	"input",
	"keydown"
]);
// plugins/stable/email/ui/src/keys.ts
var Sn = (e) => e.targets().length > 0, Cn = [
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
		when: Sn,
		run: (e) => e.archive()
	},
	{
		id: "trash",
		title: "Delete (to Trash)",
		group: "Act",
		keys: "#, delete",
		when: Sn,
		run: (e) => e.trash()
	},
	{
		id: "spam",
		title: "Spam / not spam",
		group: "Act",
		keys: "!",
		when: Sn,
		run: (e) => e.spam()
	},
	{
		id: "star",
		title: "Star / unstar",
		group: "Act",
		keys: "s",
		when: Sn,
		run: (e) => e.toggleStar()
	},
	{
		id: "read",
		title: "Mark read",
		group: "Act",
		keys: "shift+i",
		when: Sn,
		run: (e) => e.mark("read", !0)
	},
	{
		id: "unread",
		title: "Mark unread",
		group: "Act",
		keys: "shift+u",
		when: Sn,
		run: (e) => e.mark("read", !1)
	},
	{
		id: "toggle-read",
		title: "Read / unread",
		group: "Act",
		keys: "m",
		when: Sn,
		run: (e) => e.toggleRead()
	},
	{
		id: "snooze",
		title: "Snooze…",
		group: "Act",
		keys: "h, b",
		when: Sn,
		run: (e, t) => t.pick("snooze")
	},
	{
		id: "unsnooze",
		title: "Back to the inbox now (unsnooze)",
		group: "Act",
		when: (e) => e.view.name === "snoozed" && Sn(e),
		run: (e) => e.unsnooze()
	},
	{
		id: "move",
		title: "Move to…",
		group: "Act",
		keys: "v",
		when: Sn,
		run: (e, t) => t.pick("move")
	},
	{
		id: "label",
		title: "Label…",
		group: "Act",
		keys: "l",
		when: Sn,
		run: (e, t) => t.pick("label")
	},
	{
		id: "important",
		title: "Important",
		group: "Act",
		keys: "i",
		when: Sn,
		run: (e) => e.importance(!0)
	},
	{
		id: "not-important",
		title: "Not important (moves it out of the inbox)",
		group: "Act",
		keys: "n",
		when: Sn,
		run: (e) => e.importance(!1)
	},
	{
		id: "note",
		title: "Save as note",
		group: "Act",
		keys: "shift+n",
		when: Sn,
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
function wn(e) {
	let t = (e.key.length, e.key.toLowerCase()), n = e.key.length === 1 && !/[a-z0-9]/i.test(e.key);
	return [...[
		e.ctrlKey || e.metaKey ? "ctrl" : "",
		e.altKey ? "alt" : "",
		e.shiftKey && !n ? "shift" : ""
	].filter(Boolean), t].join("+");
}
var Tn = new Map(Cn.flatMap((e) => (e.keys ?? "").split(",").map((e) => e.trim()).filter(Boolean).map((t) => [t, e]))), En = new Set([...Tn.keys()].filter((e) => e.includes(" ")).map((e) => e.split(" ")[0]));
function Dn(e) {
	return e ? e.split(",").map((e) => e.trim()).filter(Boolean).slice(0, 2).map((e) => e.split(" ").map((e) => e.replace("ctrl+", "Ctrl+").replace("shift+", "⇧").replace("arrowdown", "↓").replace("arrowup", "↑").replace("escape", "Esc").replace("enter", "Enter").replace("delete", "Del").replace("home", "Home").replace("end", "End").replace(/^(⇧)?([a-z])$/, (e, t, n) => t ? `⇧${n.toUpperCase()}` : n)).join(" then ")) : [];
}
// plugins/stable/email/ui/src/Shortcuts.svelte
var On = q("<span class=\"or svelte-8ls7cr\">or</span>"), kn = q("<!><kbd class=\"svelte-8ls7cr\"> </kbd>", 1), An = q("<div class=\"line svelte-8ls7cr\"><span> </span><span class=\"keys svelte-8ls7cr\"></span></div>"), jn = q("<section class=\"svelte-8ls7cr\"><h3 class=\"svelte-8ls7cr\"> </h3> <!></section>"), Mn = q("<div class=\"scrim svelte-8ls7cr\" role=\"presentation\"><div class=\"sheet svelte-8ls7cr\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Keyboard shortcuts\" tabindex=\"-1\"><header class=\"svelte-8ls7cr\"><h2 class=\"svelte-8ls7cr\">Keyboard shortcuts</h2><span class=\"faint svelte-8ls7cr\">Ctrl+K finds any command by name</span><button class=\"x svelte-8ls7cr\" aria-label=\"Close\">×</button></header> <div class=\"cols svelte-8ls7cr\"></div></div></div>"), Nn = {
	hash: "svelte-8ls7cr",
	code: ".scrim.svelte-8ls7cr {position:absolute;inset:0;z-index:60;background:rgba(0, 0, 0, 0.35);display:grid;place-items:center;padding:16px;}.sheet.svelte-8ls7cr {background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius-lg);box-shadow:var(--shadow-md, var(--shadow-sm));width:min(980px, 100%);max-height:90%;overflow:auto;padding:18px 22px 22px;}header.svelte-8ls7cr {display:flex;gap:14px;align-items:baseline;margin-bottom:12px;}h2.svelte-8ls7cr {margin:0;font-size:1.15em;}.faint.svelte-8ls7cr {color:var(--text-faint);font-size:0.9em;}.x.svelte-8ls7cr {all:unset;cursor:pointer;margin-left:auto;font-size:1.4em;color:var(--text-muted);padding:0 6px;}.cols.svelte-8ls7cr {columns:3 260px;column-gap:28px;}section.svelte-8ls7cr {break-inside:avoid;margin-bottom:16px;}h3.svelte-8ls7cr {margin:0 0 6px;font-size:0.75em;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-faint);}.line.svelte-8ls7cr {display:flex;justify-content:space-between;gap:10px;padding:3px 0;font-size:0.92em;}.keys.svelte-8ls7cr {display:flex;gap:4px;align-items:center;flex:none;}.or.svelte-8ls7cr {color:var(--text-faint);font-size:0.8em;}kbd.svelte-8ls7cr {font:600 0.85em var(--font-mono);padding:1px 6px;border-radius:5px;border:1px solid var(--border-strong);border-bottom-width:2px;background:var(--bg);}"
};
function Pn(e, t) {
	re(t, !0), f(e, Nn);
	let n = [...new Set(Cn.map((e) => e.group))];
	var r = Mn(), i = J(r), a = J(i), o = G(J(a), 2);
	I(a);
	var c = G(a, 2);
	$(c, 20, () => n, (e) => e, (e, t) => {
		var n = jn(), r = J(n), i = k(r, !0), a = G(r, 2);
		$(a, 17, () => Cn.filter((e) => e.group === t && e.keys), (e) => e.id, (e, t) => {
			var n = An(), r = J(n), i = k(r, !0), a = G(r);
			$(a, 22, () => Dn(_(t).keys), (e) => e, (e, t, n) => {
				var r = kn(), i = B(r), a = (e) => {
					var t = On();
					s(e, t);
				};
				S(i, (e) => {
					_(n) && e(a);
				});
				var o = G(i), c = k(o, !0);
				M(() => x(c, t)), s(e, r);
			}), I(a), I(n), M(() => x(i, _(t).title)), s(e, n);
		}), I(n), M(() => x(i, t)), s(e, n);
	}), I(c), I(i), I(r), w("click", r, function(...e) {
		t.onclose?.apply(this, e);
	}), w("keydown", r, (e) => e.key === "Escape" && t.onclose()), w("click", i, (e) => e.stopPropagation()), w("keydown", i, () => {}), w("click", o, function(...e) {
		t.onclose?.apply(this, e);
	}), s(e, r), oe();
}
T(["click", "keydown"]);
// plugins/stable/email/ui/src/Start.svelte
var Fn = q("<button class=\"atlas-btn primary big svelte-1n8tfhm\" data-testid=\"email-import-thunderbird\"> </button> <p class=\"faint svelte-1n8tfhm\"> </p>", 1), In = q("<button class=\"atlas-btn\">From Thunderbird…</button>"), Ln = q("<p class=\"error svelte-1n8tfhm\"> </p>"), Rn = q("<p class=\"faint svelte-1n8tfhm\">Looking for Thunderbird…</p>"), zn = q("<div class=\"start svelte-1n8tfhm\" data-testid=\"email-start\"><!> <h2 class=\"svelte-1n8tfhm\">Add your mail</h2> <!> <div class=\"ways svelte-1n8tfhm\"><button class=\"atlas-btn\">Sign in with Google</button> <button class=\"atlas-btn\">Sign in with Microsoft</button> <button class=\"atlas-btn\">Another server (IMAP)…</button> <!></div> <!> <!> <p class=\"faint svelte-1n8tfhm\">Mail stays on your servers; a conversation becomes a note only when you keep it.</p></div>"), Bn = {
	hash: "svelte-1n8tfhm",
	code: ".start.svelte-1n8tfhm {flex:1;display:grid;align-content:center;justify-items:center;gap:10px;padding:30px;text-align:center;color:var(--text-muted);}h2.svelte-1n8tfhm {margin:0;font-size:1.15em;font-weight:600;color:var(--text);}p.svelte-1n8tfhm {margin:0;max-width:46ch;}.faint.svelte-1n8tfhm {color:var(--text-faint);font-size:.92em;}.error.svelte-1n8tfhm {color:var(--red);}.ways.svelte-1n8tfhm {display:flex;flex-wrap:wrap;justify-content:center;gap:6px;}.big.svelte-1n8tfhm {padding:0 16px;min-height:34px;font-weight:600;}"
};
function Vn(e, t) {
	re(t, !0), f(e, Bn);
	let n = U(null);
	b(() => {
		j(t.atlas, "thunderbird").then((e) => A(n, e.accounts ?? [], !0), () => A(n, [], !0));
	});
	let r = () => ae(t.atlas), i = () => t.atlas.plugin.openSettings(), a = U("");
	async function o(e, n) {
		A(a, "");
		let r = (t.atlas.plugin.settings.accounts ?? []).filter((e) => e?.name), i = e;
		for (let t = 2; r.some((e) => e.name === i); t++) i = `${e} ${t}`;
		try {
			let e = {
				name: i,
				auth: n,
				flow: "automatic"
			};
			await t.atlas.plugin.saveSettings({ accounts: [...r, e] }), ie(t.atlas, e);
		} catch (e) {
			A(a, String(e.message ?? e), !0);
		}
	}
	let c = (e) => e.slice(0, 3).map((e) => e.user || e.name).join(", ") + (e.length > 3 ? ` and ${e.length - 3} more` : "");
	var l = zn(), u = J(l);
	Q(u, {
		name: "mail",
		size: 28
	});
	var d = G(u, 4), p = (e) => {
		var t = Fn(), i = B(t), a = k(i), o = G(i, 2), l = k(o);
		M((e) => {
			x(a, `Import ${_(n).length ?? ""} account${_(n).length === 1 ? "" : "s"} from Thunderbird`), x(l, `${e ?? ""}: servers and sign-in kind come over; you then sign in or type the password once.`);
		}, [() => c(_(n))]), w("click", i, r), s(e, t);
	};
	S(d, (e) => {
		_(n)?.length && e(p);
	});
	var m = G(d, 2), h = J(m), g = G(h, 2), v = G(g, 2), y = G(v, 2), C = (e) => {
		var t = In();
		w("click", t, r), s(e, t);
	};
	S(y, (e) => {
		_(n) && !_(n).length && e(C);
	}), I(m);
	var T = G(m, 2), E = (e) => {
		var t = Ln(), n = k(t, !0);
		M(() => x(n, _(a))), s(e, t);
	};
	S(T, (e) => {
		_(a) && e(E);
	});
	var D = G(T, 2), O = (e) => {
		var t = Rn();
		s(e, t);
	};
	S(D, (e) => {
		_(n) === null && e(O);
	}), R(2), I(l), w("click", h, () => void o("Gmail", "google")), w("click", g, () => void o("Outlook", "outlook")), w("click", v, i), s(e, l), oe();
}
T(["click"]);
// ui/src/lib/pane-nav.ts
var Hn = globalThis.atlasPaneNav ??= [];
function Un(e, t, n) {
	let r = {
		el: e,
		step: t,
		can: n
	};
	return Hn.push(r), () => {
		let e = Hn.indexOf(r);
		e >= 0 && Hn.splice(e, 1);
	};
}
var Wn = class {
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
		return Un(e, (e) => this.step(e), (e) => this.can(e));
	}
}, Gn = "atlas-email-writing-", Kn = 2e4, qn = () => {
	try {
		return localStorage;
	} catch {
		return null;
	}
}, Jn = () => Math.random().toString(36).slice(2, 12);
function Yn(e, t, n = Date.now(), r = qn()) {
	if (!r) return !1;
	let i = (t) => {
		try {
			return r.setItem(Gn + e, JSON.stringify({
				draft: t,
				at: n
			})), !0;
		} catch {
			return !1;
		}
	};
	return i(t) || i({
		...t,
		files: t.files.filter((e) => !e.data)
	});
}
function Xn(e, t = qn()) {
	try {
		t?.removeItem(Gn + e);
	} catch {}
}
function Zn(e = Date.now(), t = qn()) {
	if (!t) return [];
	let n = Array.from({ length: t.length }, (e, n) => t.key(n)).filter((e) => !!e?.startsWith(Gn)).map((e) => e.slice(20)), r = [];
	for (let i of n) {
		try {
			let n = JSON.parse(t.getItem(Gn + i));
			if (e - n.at < 4e4) continue;
			n.draft && typeof n.draft.body == "string" && r.push({
				id: i,
				draft: {
					...n.draft,
					files: n.draft.files ?? []
				},
				at: n.at
			});
		} catch {}
		Xn(i, t);
	}
	return r.sort((e, t) => e.at - t.at);
}
// plugins/stable/email/ui/src/store.svelte.ts
var Qn = 100, $n = class {
	atlas;
	#e = U(Y([]));
	get accounts() {
		return _(this.#e);
	}
	set accounts(e) {
		A(this.#e, e, !0);
	}
	#t = U(Y([]));
	get own() {
		return _(this.#t);
	}
	set own(e) {
		A(this.#t, e, !0);
	}
	#n = U(Y([]));
	get folders() {
		return _(this.#n);
	}
	set folders(e) {
		A(this.#n, e, !0);
	}
	#r = U(Y({}));
	get counts() {
		return _(this.#r);
	}
	set counts(e) {
		A(this.#r, e, !0);
	}
	#i = U(Y({
		name: "inbox",
		account: null,
		folder: null,
		label: "Inbox"
	}));
	get view() {
		return _(this.#i);
	}
	set view(e) {
		A(this.#i, e, !0);
	}
	#a = U("");
	get query() {
		return _(this.#a);
	}
	set query(e) {
		A(this.#a, e, !0);
	}
	#o = U("");
	get quick() {
		return _(this.#o);
	}
	set quick(e) {
		A(this.#o, e, !0);
	}
	#s = U("");
	get kind() {
		return _(this.#s);
	}
	set kind(e) {
		A(this.#s, e, !0);
	}
	#c = U(Y([]));
	get rows() {
		return _(this.#c);
	}
	set rows(e) {
		A(this.#c, e, !0);
	}
	#l = U(0);
	get total() {
		return _(this.#l);
	}
	set total(e) {
		A(this.#l, e, !0);
	}
	#u = U(0);
	get unread() {
		return _(this.#u);
	}
	set unread(e) {
		A(this.#u, e, !0);
	}
	#d = U(Y([]));
	get chips() {
		return _(this.#d);
	}
	set chips(e) {
		A(this.#d, e, !0);
	}
	#f = U(!0);
	get byDate() {
		return _(this.#f);
	}
	set byDate(e) {
		A(this.#f, e, !0);
	}
	#p = U(!1);
	get loading() {
		return _(this.#p);
	}
	set loading(e) {
		A(this.#p, e, !0);
	}
	#m = U("");
	get error() {
		return _(this.#m);
	}
	set error(e) {
		A(this.#m, e, !0);
	}
	#h = U(null);
	get cursor() {
		return _(this.#h);
	}
	set cursor(e) {
		A(this.#h, e, !0);
	}
	#g = U(Y([]));
	get checked() {
		return _(this.#g);
	}
	set checked(e) {
		A(this.#g, e, !0);
	}
	#_ = U(null);
	get open() {
		return _(this.#_);
	}
	set open(e) {
		A(this.#_, e, !0);
	}
	#v = U(null);
	get openId() {
		return _(this.#v);
	}
	set openId(e) {
		A(this.#v, e, !0);
	}
	#y = U(!1);
	get reading() {
		return _(this.#y);
	}
	set reading(e) {
		A(this.#y, e, !0);
	}
	#b = U("");
	get readError() {
		return _(this.#b);
	}
	set readError(e) {
		A(this.#b, e, !0);
	}
	#x = U(Y([]));
	get composers() {
		return _(this.#x);
	}
	set composers(e) {
		A(this.#x, e, !0);
	}
	undos = [];
	seq = 1;
	loadSeq = 0;
	ended = !1;
	fetchingMore = !1;
	moreWanted = !1;
	asking = /* @__PURE__ */ new Set();
	timer;
	steps = new Wn(() => this.place(), (e) => this.goTo(e));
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
		return j(this.atlas, e, t, n);
	}
	get split() {
		return me(this.atlas, "split_inbox", !1) && this.view.name === "inbox";
	}
	async start() {
		try {
			let e = await this.call("watch");
			this.accounts = e.accounts, this.own = e.own;
		} catch (e) {
			this.error = e.message;
		}
		this.takeUp(), await Promise.all([this.loadFolders(), this.load()]), this.loadCounts();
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
			let n = e ? Math.max(Qn, this.rows.length) : Qn, r = await this.call("list", this.params({ limit: n }));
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
				limit: Qn,
				offset: this.rows.length
			}));
			if (e !== this.loadSeq) return;
			let n = new Set(this.rows.map((e) => e.thread)), r = t.rows.filter((e) => !n.has(e.thread));
			(t.rows.length < Qn || !r.length) && (this.ended = !0), r.length && (this.rows = [...this.rows, ...r], this.fillSnippets());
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
	toast(e, t = "info", { undo: n, action: r, ms: i } = {}) {
		let a = n ? {
			label: "Undo",
			run: () => void n()
		} : r;
		this.atlas.toast(e, void 0, t, {
			...a,
			timeout: i,
			passing: t !== "error"
		});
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
			c && me(this.atlas, "after_action", "next") === "next" ? this.read(c.id) : this.close();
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
		if (!t || await X(this.atlas, `Delete ${e.length === 1 ? "this conversation" : `${e.length} conversations`} for good? This cannot be undone.`, {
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
		return this.snooze(pe()[0].at);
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
		if (tr(n)) try {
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
	#S = U(Y([]));
	get linked() {
		return _(this.#S);
	}
	set linked(e) {
		A(this.#S, e, !0);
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
				let t = await this.atlas.noteProps(e.source).catch(() => ({})), n = t.type === "event" ? "event" : tr(t) ? "mail" : "note";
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
		if (t) for (let e of this.composers.filter((e) => e.inline)) this.putAway(e);
		let r = {
			key: this.seq++,
			draft: n,
			inline: t,
			saving: !1,
			savedAt: null,
			sending: !1,
			error: "",
			dirty: !1,
			kept: Jn()
		};
		return this.composers = [...this.composers, r], this.composers.at(-1);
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
	saves = /* @__PURE__ */ new Map();
	saveDraft(e) {
		let t = this.saves.get(e.key);
		if (t) return t;
		let n = this.saveNow(e).finally(() => this.saves.delete(e.key));
		return this.saves.set(e.key, n), n;
	}
	async saveNow(e) {
		if (e.dirty && !e.sending && er(e.draft)) {
			e.saving = !0, e.dirty = !1;
			try {
				let t = await this.call("save_draft", { ...e.draft });
				e.draft.draft = t.id, e.savedAt = Date.now(), e.error = "", !e.dirty && !e.sending && this.letGo(e.kept);
			} catch (t) {
				e.dirty = !0, e.error = `Not saved in Drafts yet: ${t.message}. It is kept on this device.`;
			} finally {
				e.saving = !1;
			}
		}
	}
	writing = /* @__PURE__ */ new Map();
	keeping;
	beat;
	touched(e) {
		e.dirty = !0, er(e.draft) && (this.writing.set(e.kept, e), clearTimeout(this.keeping), this.keeping = setTimeout(() => this.keepAll(), 300), this.beat ??= setInterval(() => this.keepAll(), Kn));
	}
	keepNow(e) {
		this.touched(e), this.keepAll();
	}
	keepAll(e = Date.now()) {
		for (let t of this.writing.values()) Yn(t.kept, t.draft, e);
	}
	letGo(e) {
		this.writing.delete(e), Xn(e);
	}
	async putAway(e) {
		this.closeComposer(e.key), await this.saves.get(e.key), await this.saveDraft(e), e.dirty && er(e.draft) && (e.inline = !1, this.composers = [...this.composers, e]);
	}
	takeUp() {
		for (let e of Zn()) {
			let t = this.compose(e.draft);
			t.error = "Atlas closed before this mail was saved. If you had pressed Send, look in Sent first.", this.touched(t);
		}
	}
	leaving() {
		clearInterval(this.beat), this.beat = void 0, this.keepAll();
		for (let e of this.writing.values()) e.sending || Yn(e.kept, e.draft, 0);
	}
}, er = (e) => !!(e.body.trim() || e.subject.trim() || e.to.trim());
function tr(e) {
	return (e.type === "email-thread" || e.type === "email") && typeof e.message_id == "string";
}
// plugins/stable/email/ui/src/App.svelte
var nr = q("<div class=\"grip v svelte-7si10b\" role=\"separator\" aria-orientation=\"vertical\" aria-label=\"Resize the folders\"></div>"), rr = q("<aside class=\"side svelte-7si10b\" aria-label=\"Folders\"><!> <!></aside>"), ir = q("<button class=\"icon-btn\" title=\"Folders\"><!></button>"), ar = q("<button class=\"icon-btn\" aria-label=\"Clear the search\"><!></button>"), or = q("<span class=\"chip svelte-7si10b\"><b class=\"svelte-7si10b\"> </b> </span>"), sr = q("<button class=\"link svelte-7si10b\" title=\"The newest first, or the best matches first (the words in the subject or the people weigh most, newer above older)\"> </button><button class=\"link svelte-7si10b\">Search the servers too ↵</button>", 1), cr = q("<div class=\"chips svelte-7si10b\"><!><!></div>"), lr = q("<div class=\"selbar svelte-7si10b\" role=\"toolbar\" aria-label=\"Checked conversations\"><button class=\"icon-btn\" title=\"Uncheck all (Esc)\"><!></button> <b> </b> <span class=\"grow svelte-7si10b\"></span> <button class=\"icon-btn\" title=\"Archive (e)\"><!></button> <button class=\"icon-btn\" title=\"Delete (#)\"><!></button> <button class=\"icon-btn\" title=\"Mark read (⇧I)\"><!></button> <button class=\"icon-btn\" title=\"Mark unread (⇧U)\"><!></button> <button class=\"icon-btn\" title=\"Star (s)\"><!></button> <button class=\"icon-btn\" title=\"Snooze (h)\"><!></button> <button class=\"icon-btn\" title=\"Move (v)\"><!></button> <button class=\"icon-btn\" title=\"Label (l)\"><!></button></div>"), ur = q("<span class=\"n svelte-7si10b\"> </span>"), dr = q("<button role=\"tab\"><!> <!></button>"), fr = q("<div class=\"tabs svelte-7si10b\" role=\"tablist\"></div>"), pr = q("<div class=\"row2 svelte-7si10b\"><h1 class=\"svelte-7si10b\"> </h1> <span class=\"faint svelte-7si10b\"> </span> <span class=\"grow svelte-7si10b\"></span> <div class=\"atlas-seg seg svelte-7si10b\" role=\"group\" aria-label=\"Show only\"><button>Unread</button> <button>Starred</button> <button>Files</button> <button title=\"Mail where I am on To\">To me</button></div></div> <!>", 1), mr = q("<br/>"), hr = q("<!> ", 1), gr = q("<details><summary>Details</summary><!></details>"), _r = q("<div class=\"atlas-notice error\"> <!> <div class=\"actions\"><button class=\"atlas-btn\">Try again</button><button class=\"atlas-btn\">Settings…</button></div></div>"), vr = q("<p class=\"svelte-7si10b\">Nothing in the index matches.</p><button class=\"atlas-btn\">Search the servers too</button>", 1), yr = q("<p class=\"zero svelte-7si10b\">Inbox zero.</p><p class=\"faint svelte-7si10b\">Nothing to answer. c writes a new message.</p>", 1), br = q("<p class=\"faint svelte-7si10b\"> </p>"), xr = q("<div class=\"empty svelte-7si10b\"><!></div>"), Sr = q("<section class=\"listpane svelte-7si10b\"><header class=\"lhead svelte-7si10b\"><div class=\"row1 svelte-7si10b\"><!> <div class=\"search svelte-7si10b\"><!> <input placeholder=\"Search mail…\" aria-label=\"Search mail\" title=\"Words, or from: to: subject: has:attachment is:unread before: after:\" class=\"svelte-7si10b\"/> <!></div> <button class=\"icon-btn\" title=\"Check for new mail (⇧G)\"><!></button> <button class=\"icon-btn\" title=\"Layout and density\"><!></button> <button class=\"icon-btn\" title=\"All commands (Ctrl+K)\"><!></button></div> <!> <!></header> <!></section>"), Cr = q("<div role=\"separator\" aria-label=\"Resize the list\"></div>"), wr = q("<div class=\"readerpane svelte-7si10b\"><!></div>"), Tr = q("<div><!> <!> <!></div>"), Er = q("<div class=\"win svelte-7si10b\"><!></div>"), Dr = q("<div></div>"), Or = q("<div class=\"pending svelte-7si10b\"> </div>"), kr = q("<div><!> <!> <!> <!> <!></div>"), Ar = {
	hash: "svelte-7si10b",
	code: ".mail.svelte-7si10b {position:relative;height:100%;display:flex;color:var(--text);background:var(--bg);font-size:calc(14px * var(--ui-scale, 1));container-type:inline-size;overflow:hidden;}.side.svelte-7si10b {position:relative;flex:none;width:var(--side-w);border-right:1px solid var(--border);background:var(--bg-alt);min-height:0;}.narrow.svelte-7si10b .side:where(.svelte-7si10b) {width:100%;}.work.svelte-7si10b {flex:1;min-width:0;display:flex;min-height:0;}.work.below.svelte-7si10b {flex-direction:column;}.listpane.svelte-7si10b {flex:none;width:var(--list-w);display:flex;flex-direction:column;min-height:0;min-width:0;border-right:1px solid var(--border);}.below.svelte-7si10b .listpane:where(.svelte-7si10b) {width:auto;height:var(--list-h);border-right:0;border-bottom:1px solid var(--border);}.full.svelte-7si10b .listpane:where(.svelte-7si10b) {flex:1;width:auto;border-right:0;}.readerpane.svelte-7si10b {flex:1;min-width:0;min-height:0;container-type:inline-size;}.grip.svelte-7si10b {flex:none;background:transparent;position:relative;z-index:3;}.grip.v.svelte-7si10b {width:5px;margin:0 -3px;cursor:col-resize;}.grip.h.svelte-7si10b {height:5px;margin:-3px 0;cursor:row-resize;}.side.svelte-7si10b .grip.v:where(.svelte-7si10b) {position:absolute;top:0;bottom:0;right:-3px;margin:0;}.grip.svelte-7si10b:hover {background:var(--accent-soft);}.lhead.svelte-7si10b {flex:none;padding:8px 10px 6px;display:grid;gap:6px;border-bottom:1px solid var(--border);}.row1.svelte-7si10b, .row2.svelte-7si10b, .selbar.svelte-7si10b, .chips.svelte-7si10b {display:flex;align-items:center;gap:6px;min-width:0;}.search.svelte-7si10b {flex:1;min-width:0;display:flex;align-items:center;gap:6px;background:var(--bg-hover);border:1px solid transparent;border-radius:var(--radius);padding:0 6px 0 10px;color:var(--text-faint);}.search.svelte-7si10b:focus-within {border-color:var(--accent);background:var(--bg);color:var(--text);}.search.svelte-7si10b input:where(.svelte-7si10b) {all:unset;flex:1;min-width:0;padding:7px 0;color:var(--text);}.search.svelte-7si10b input:where(.svelte-7si10b)::placeholder {color:var(--text-faint);}h1.svelte-7si10b {margin:0;font-size:1.05em;font-weight:650;color:var(--heading);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:0 1 auto;min-width:4.5em;}.row2.svelte-7si10b {flex-wrap:wrap;row-gap:4px;}.faint.svelte-7si10b {color:var(--text-faint);font-size:0.86em;white-space:nowrap;}.grow.svelte-7si10b {flex:1;}.seg.svelte-7si10b {flex:none;}.tabs.svelte-7si10b button:where(.svelte-7si10b):focus-visible {outline:2px solid var(--accent);outline-offset:-2px;}.tabs.svelte-7si10b {display:flex;gap:2px;margin-bottom:-7px;}.tabs.svelte-7si10b button:where(.svelte-7si10b) {all:unset;cursor:pointer;display:flex;align-items:center;gap:6px;padding:6px 12px 7px;color:var(--text-muted);border-bottom:2px solid transparent;font-size:0.92em;}.tabs.svelte-7si10b button:where(.svelte-7si10b):hover {color:var(--text);}.tabs.svelte-7si10b button.on:where(.svelte-7si10b) {color:var(--accent-strong);border-bottom-color:var(--accent);font-weight:600;}.n.svelte-7si10b {font-size:0.8em;padding:0 6px;border-radius:999px;background:var(--accent);color:var(--accent-fg);}.chips.svelte-7si10b {flex-wrap:wrap;}.chip.svelte-7si10b {font-size:0.82em;padding:1px 8px;border-radius:999px;background:var(--accent-soft);color:var(--accent-strong);}.chip.svelte-7si10b b:where(.svelte-7si10b) {font-weight:600;margin-right:2px;}.link.svelte-7si10b {all:unset;cursor:pointer;color:var(--accent);font-size:0.85em;}.selbar.svelte-7si10b {background:var(--accent-soft);border-radius:var(--radius-sm);padding:2px 4px;}.empty.svelte-7si10b {flex:1;display:grid;align-content:center;justify-items:center;gap:8px;padding:30px;text-align:center;color:var(--text-muted);}.empty.svelte-7si10b p:where(.svelte-7si10b) {margin:0;}.zero.svelte-7si10b {font-size:1.3em;font-weight:600;color:var(--heading);}.windows.svelte-7si10b {position:absolute;right:16px;bottom:0;z-index:40;display:flex;gap:12px;align-items:flex-end;max-width:calc(100% - 32px);}.win.svelte-7si10b {width:min(560px, calc(100vw - 32px));max-height:85%;overflow:auto;border-radius:var(--radius) var(--radius) 0 0;box-shadow:var(--shadow-md, 0 8px 30px rgba(0, 0, 0, 0.3));}.windows.big.svelte-7si10b {inset:12px;right:12px;bottom:12px;}.windows.big.svelte-7si10b .win:where(.svelte-7si10b) {width:100%;height:100%;max-height:none;border-radius:var(--radius);}.pending.svelte-7si10b {position:absolute;right:16px;top:12px;z-index:30;font:600 0.9em var(--font-mono);padding:4px 10px;border-radius:var(--radius-sm);background:var(--bg-elev);border:1px solid var(--border-strong);}\n  @container (max-width: 900px) {.seg.svelte-7si10b {display:none;} }"
};
function jr(e, r) {
	re(r, !0), f(e, Ar);
	let a = new $n(r.atlas), c = (e, t) => {
		try {
			return localStorage.getItem(`atlas-email-${e}`) ?? t;
		} catch {
			return t;
		}
	}, u = (e, t) => {
		try {
			localStorage.setItem(`atlas-email-${e}`, t);
		} catch {}
	}, d = U(Y(c("layout", String(r.atlas.plugin.settings.layout ?? "three")))), p = U(c("density", String(r.atlas.plugin.settings.density ?? "comfortable")) === "compact");
	a.byDate = c("search-order", String(r.atlas.plugin.settings.search_order ?? "newest first")) !== "best match";
	function m() {
		a.byDate = !a.byDate, u("search-order", a.byDate ? "newest first" : "best match"), a.load();
	}
	let g = U(Y(Number(c("side-w", "232")))), v = U(Y(Number(c("list-w", "420")))), y = U(Y(Number(c("list-h", "320")))), C = U(1200), T = U("list"), O = U(!1), ee = U(document.documentElement.dataset.theme !== "light"), j = U(void 0), N = U(void 0), P = U(""), F = U(!1), L = Z(() => _(C) < 700), ie = Z(() => !_(L) && _(C) < 1100), ae = Z(() => _(C) - (_(ie) ? 56 : _(g)) - _(v) >= 460), K = Z(() => _(L) || _(d) === "three" && !_(ae) ? "full" : _(d)), q = Z(() => _(K) !== "full" || a.openId !== null || a.reading), se = Z(() => a.composers.filter((e) => !e.inline));
	function ce() {
		_(O) ? A(O, !1) : a.checked.length ? a.checked = [] : a.openId === null ? a.query && (A(P, ""), a.search("")) : (a.close(), A(T, "list"));
	}
	function le(e) {
		e.draft && e.count === 1 ? a.editDraft(e.id) : (a.read(e.id), _(L) && A(T, "reader"));
	}
	function X(e, t = a.targets()) {
		if (e === "snooze") r.atlas.pick({
			placeholder: "Snooze until… (tomorrow 9, mon 14:00, 3h, 2026-11-02 08:00)",
			tag: "Snooze",
			items: pe().map((e) => ({
				value: String(e.at),
				title: e.label
			})),
			typed: (e) => {
				let t = D(e);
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
				let r = n ? D(e) : Number(e);
				r && a.snooze(r, t);
			}
		});
		else if (e === "move" || e === "go") {
			let n = e === "move" ? t[0]?.account ?? a.view.account ?? a.accounts[0]?.name : null, i = a.folders.filter((e) => (!n || e.account === n) && e.role !== "other" && e.role !== "view" && e.role !== "all");
			r.atlas.pick({
				placeholder: e === "move" ? "Move to which folder?" : "Go to which folder?",
				tag: e === "move" ? "Move" : "Go to",
				items: i.map((e) => ({
					value: `${e.account}\u0000${e.path}`,
					title: e.label,
					detail: a.accounts.length > 1 ? e.account : e.role ?? void 0,
					section: a.accounts.length > 1 ? e.account : void 0
				})),
				typed: e === "move" ? (e) => `New folder “${e}”` : void 0,
				onpick: async (r, i) => {
					if (i && e === "move") {
						try {
							let e = await a.call("folder_create", {
								account: n,
								name: r
							});
							await a.loadFolders(), a.moveTo(e.path, r, t);
						} catch (e) {
							a.toast(`No folder made: ${e.message}`, "error");
						}
						return;
					}
					let [o, s] = r.split("\0"), c = a.folders.find((e) => e.account === o && e.path === s);
					e === "move" ? a.moveTo(s, c?.label ?? s, t) : a.go({
						name: "folder",
						account: o,
						folder: s,
						label: c?.label ?? s
					});
				}
			});
		} else if (e === "label") {
			let e = new Set(a.rows.flatMap((e) => e.labels)), n = new Set(t.flatMap((e) => e.labels));
			r.atlas.pick({
				placeholder: "Label… (a label it has is taken off)",
				tag: "Label",
				items: [...e].sort().map((e) => ({
					value: e,
					title: e.replace(/^\$/, ""),
					detail: n.has(e) ? "on it — pick to take it off" : void 0
				})),
				typed: (e) => `New label “${e}”`,
				onpick: (e) => n.has(e) ? a.label([], [e], t) : a.label([e], [], t)
			});
		} else r.atlas.pick({
			placeholder: "Write from a template… (notes in mail/templates/)",
			tag: "Template",
			items: async () => (await a.call("templates")).templates.map((e) => ({
				value: JSON.stringify(e),
				title: e.name,
				detail: e.subject
			})),
			onpick: (e) => {
				let t = JSON.parse(e);
				a.compose({
					subject: t.subject ?? "",
					to: t.to ?? "",
					cc: t.cc ?? "",
					body: t.body
				});
			}
		});
	}
	function de(e, t) {
		if (typeof r.atlas.shell.popMenu != "function") return;
		let n = a.checked.includes(t.thread) ? a.targets() : [t], i = (e, t, n = {}) => {
			let r = Cn.find((t) => t.id === e);
			return r ? {
				label: n.label ?? r.title,
				hint: Dn(r.keys)[0],
				danger: n.danger,
				run: () => void t()
			} : null;
		}, o = n.every((e) => e.folder_role === "trash");
		r.atlas.shell.popMenu(e, [
			i("reply", () => a.reply("reply", t.id)),
			i("reply-all", () => a.reply("all", t.id)),
			i("forward", () => a.reply("forward", t.id)),
			null,
			i("archive", () => a.archive(n)),
			i("toggle-read", () => a.toggleRead(n), { label: n.some((e) => e.unread > 0) ? "Mark read" : "Mark unread" }),
			i("star", () => a.toggleStar(n), { label: n.some((e) => e.flagged) ? "Unstar" : "Star" }),
			a.view.name === "snoozed" ? i("unsnooze", () => a.unsnooze(n)) : i("snooze", () => X("snooze", n)),
			i("move", () => X("move", n)),
			i("label", () => X("label", n)),
			i("note", () => a.saveNote(t.thread), { label: t.saved ? "Save as note again" : "Save as note" }),
			null,
			i("spam", () => a.spam(n)),
			i("trash", () => a.trash(n), {
				danger: !0,
				label: o ? "Delete for good" : "Delete"
			})
		], {
			path: t.saved ?? void 0,
			openLabel: "Open its note"
		});
	}
	function me() {
		r.atlas.pick({
			placeholder: "Do what? (every command of the Email pane)",
			tag: "Email",
			items: Cn.filter((e) => e.id !== "palette" && (!e.when || e.when(a))).map((e) => ({
				value: e.id,
				title: e.title,
				detail: Dn(e.keys).join("  ·  ") || void 0,
				section: e.group
			})),
			onpick: (e) => Cn.find((t) => t.id === e)?.run(a, ge)
		});
	}
	function he() {
		r.atlas.pick({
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
					value: _(p) ? "comfortable" : "compact",
					title: _(p) ? "Comfortable rows" : "Compact rows",
					detail: _(p) ? "two lines with a preview" : "one line each, more on screen"
				}
			],
			onpick: (e) => {
				e === "compact" || e === "comfortable" ? (A(p, e === "compact"), u("density", e)) : (A(d, e, !0), u("layout", e));
			}
		});
	}
	let ge = {
		pick: X,
		palette: me,
		back: ce,
		focusSearch: () => {
			_(j)?.focus(), _(j)?.select();
		},
		help: () => A(O, !_(O)),
		expandAll: (e) => _(N)?.expandAll(e),
		find: () => _(N)?.find(),
		rules: () => typeof r.atlas.openDialog == "function" ? void r.atlas.openDialog(z, {
			title: "Rules",
			width: 860,
			height: 640
		}) : r.atlas.openView(z, {
			title: "Email rules",
			icon: "mail"
		}),
		layout: he
	}, _e = U(""), ve, ye = !1, be = (e) => {
		ye = !!_(ke)?.contains(e.target);
	};
	function xe(e) {
		let t = e.target;
		if (t.closest("input, textarea, select, [contenteditable=true], [role=dialog] input")) {
			e.key === "Escape" && t === _(j) && _(j)?.blur();
			return;
		}
		if (!_(ke)?.contains(t) && !(t === document.body && ye) || (e.key === "Enter" || e.key === " ") && t.closest("button, a, [role=menuitem]")) return;
		let n = wn(e);
		if ([
			"shift",
			"control",
			"alt",
			"meta"
		].includes(e.key.toLowerCase())) return;
		let r = _(_e) ? `${_(_e)} ${n}` : n;
		if (clearTimeout(ve), !_(_e) && En.has(n)) {
			A(_e, n, !0), ve = setTimeout(() => A(_e, ""), 1200), e.preventDefault();
			return;
		}
		A(_e, "");
		let i = Tn.get(r);
		!i || i.when && !i.when(a) || (e.preventDefault(), e.stopPropagation(), i.run(a, ge));
	}
	let Se;
	function Ce() {
		clearTimeout(Se), Se = setTimeout(() => a.search(_(P)), 140);
	}
	async function we() {
		ne(a.error) && await r.atlas.helper.restart().catch(() => {}), await a.start();
	}
	async function Te() {
		if (a.search(_(P)), _(P).trim()) try {
			let e = await a.call("search_server", { query: _(P) }, 300);
			e.added && (a.toast(`${e.added} more from the server`), a.load());
		} catch (e) {
			a.toast(`The server search failed: ${e.message}`, "error");
		}
	}
	function Ee(e) {
		a.quick = a.quick === e ? "" : e, a.load();
	}
	function De(e) {
		a.kind = e, a.load();
	}
	function Oe(e, t) {
		e.preventDefault();
		let n = e.clientX, r = e.clientY, i = _(g), a = _(v), o = _(y), s = (e) => {
			t === "side" ? A(g, Math.max(170, Math.min(420, i + e.clientX - n)), !0) : t === "list" ? A(v, Math.max(300, Math.min(900, a + e.clientX - n)), !0) : A(y, Math.max(160, Math.min(900, o + e.clientY - r)), !0);
		}, c = () => {
			window.removeEventListener("pointermove", s), window.removeEventListener("pointerup", c), u("side-w", String(_(g))), u("list-w", String(_(v))), u("list-h", String(_(y))), document.body.style.userSelect = "";
		};
		document.body.style.userSelect = "none", window.addEventListener("pointermove", s), window.addEventListener("pointerup", c);
	}
	let ke = U(void 0);
	ue(() => _(ke) ? a.steps.attach(_(ke)) : void 0), a.stepped = (e) => {
		A(P, e.query, !0), _(L) && A(T, e.open === null ? "list" : "reader", !0);
	};
	let Ae = null;
	ue(() => {
		let e = JSON.stringify(r.atlas.plugin.settings.accounts ?? []);
		Ae === null ? Ae = e : e !== Ae && (Ae = e, a.call("watch", {}, 30).catch(() => {}).then(() => a.later()));
	}), b(() => {
		a.start();
		let e = () => a.leaving();
		window.addEventListener("pagehide", e);
		let t = [
			r.atlas.helper.on("changed", () => a.later()),
			r.atlas.helper.on("bodies", () => a.later("list")),
			r.atlas.helper.on("status", (e) => {
				let t = e, n = a.accounts.find((e) => e.name === t.account);
				n ? (n.status = t, n.syncing = t.state === "syncing") : !t.account && t.state === "error" && t.error && a.toast(t.error, "error");
			}),
			r.atlas.helper.on("woke", () => {
				a.toast("Snoozed mail is back in the inbox"), a.later();
			}),
			r.atlas.helper.on("rule", (e) => {
				let t = e;
				a.toast(`Rule “${t.rule}”: ${t.count} message${t.count === 1 ? "" : "s"}`);
			})
		], n = new MutationObserver(() => A(ee, document.documentElement.dataset.theme !== "light"));
		n.observe(document.documentElement, {
			attributes: !0,
			attributeFilter: ["data-theme"]
		});
		let i = async (e) => {
			let t = e.detail, n = await H(a.atlas, `A new folder in ${t}:`);
			if (n) try {
				await a.call("folder_create", {
					account: t,
					name: n
				}), await a.loadFolders(), a.toast(`Folder “${n}” made`, "success");
			} catch (e) {
				a.toast(`No folder made: ${e.message}`, "error");
			}
		}, o = () => {
			a.loadAccounts(), a.later();
		};
		window.addEventListener("atlas-email:new-folder", i), window.addEventListener("atlas-email:signed-in", o);
		let s = (e) => {
			let t = e.detail ?? {};
			(t.account || t.view === "inbox") && a.go({
				name: "inbox",
				account: t.account ?? null,
				folder: null,
				label: "Inbox"
			}), t.kind && (a.split ? (a.kind = t.kind, a.load()) : a.search(`in:inbox is:${t.kind}`)), t.search && (A(P, t.search, !0), a.search(t.search)), t.id && (a.read(t.id), _(L) && A(T, "reader")), t.compose && a.compose(t.compose), t.reply && a.reply(t.reply.mode, t.reply.id, !1);
		};
		window.addEventListener("atlas-email:open", s);
		let c = window.__atlasEmailOpen;
		return c && (s(new CustomEvent("x", { detail: c })), window.__atlasEmailOpen = void 0), () => {
			e(), window.removeEventListener("pagehide", e), t.forEach((e) => e()), n.disconnect(), window.removeEventListener("atlas-email:new-folder", i), window.removeEventListener("atlas-email:signed-in", o), window.removeEventListener("atlas-email:open", s);
		};
	});
	let je = Z(() => a.query ? "Search" : a.view.label), Me = [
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
	var Ne = kr();
	E("keydown", W, xe), E("pointerdown", W, be, !0);
	let Pe, Fe;
	var Ie = J(Ne), Re = (e) => {
		var t = rr(), n = J(t);
		Le(n, {
			get mail() {
				return a;
			},
			get rail() {
				return _(ie);
			},
			onpicked: () => {
				_(L) && A(T, "list");
			}
		});
		var r = G(n, 2), i = (e) => {
			var t = nr();
			w("pointerdown", t, (e) => Oe(e, "side")), s(e, t);
		};
		S(r, (e) => {
			!_(ie) && !_(L) && e(i);
		}), I(t), s(e, t);
	};
	S(Ie, (e) => {
		_(L) && _(T) !== "side" || e(Re);
	});
	var ze = G(Ie, 2), Be = (e) => {
		var o = Tr();
		let c;
		var u = J(o), d = (e) => {
			var o = Sr(), c = J(o), u = J(c), d = J(u), f = (e) => {
				var t = ir(), n = J(t);
				Q(n, { name: "menu" }), I(t), w("click", t, () => A(T, "side")), s(e, t);
			};
			S(d, (e) => {
				_(L) && e(f);
			});
			var h = G(d, 2), g = J(h);
			Q(g, {
				name: "search",
				size: 15
			});
			var v = G(g, 2);
			t(v), i(v, (e) => A(j, e), () => _(j));
			var y = G(v, 2), b = (e) => {
				var t = ar(), n = J(t);
				Q(n, {
					name: "x",
					size: 14
				}), I(t), w("click", t, () => {
					A(P, ""), a.search("");
				}), s(e, t);
			};
			S(y, (e) => {
				_(P) && e(b);
			}), I(h);
			var C = G(h, 2), E = J(C);
			Q(E, { name: "refresh" }), I(C);
			var D = G(C, 2), O = J(D);
			Q(O, { name: "layout" }), I(D);
			var ee = G(D, 2), N = J(ee);
			Q(N, { name: "keyboard" }), I(ee), I(u);
			var F = G(u, 2), z = (e) => {
				var t = cr(), r = J(t);
				$(r, 17, () => a.chips, n, (e, t) => {
					var n = Z(() => fe(_(t), 2));
					let r = () => _(n)[0], i = () => _(n)[1];
					var a = or(), o = J(a), c = k(o), l = G(o, 1, !0);
					I(a), M(() => {
						x(c, `${r() ?? ""}:`), x(l, i());
					}), s(e, a);
				});
				var i = G(r), o = (e) => {
					var t = sr(), n = B(t), r = k(n, !0), i = G(n);
					M(() => x(r, a.byDate ? "Newest first" : "Best match")), w("click", n, m), w("click", i, Te), s(e, t);
				};
				S(i, (e) => {
					a.query && e(o);
				}), I(t), s(e, t);
			};
			S(F, (e) => {
				(a.chips.length || a.query) && e(z);
			});
			var H = G(F, 2), U = (e) => {
				var t = lr(), n = J(t), r = J(n);
				Q(r, { name: "x" }), I(n);
				var i = G(n, 2), o = k(i), c = G(i, 4), l = J(c);
				Q(l, { name: "archive" }), I(c);
				var u = G(c, 2), d = J(u);
				Q(d, { name: "trash" }), I(u);
				var f = G(u, 2), p = J(f);
				Q(p, { name: "read" }), I(f);
				var m = G(f, 2), h = J(m);
				Q(h, { name: "unread" }), I(m);
				var g = G(m, 2), _ = J(g);
				Q(_, { name: "star" }), I(g);
				var v = G(g, 2), y = J(v);
				Q(y, { name: "clock" }), I(v);
				var b = G(v, 2), S = J(b);
				Q(S, { name: "folder" }), I(b);
				var C = G(b, 2), T = J(C);
				Q(T, { name: "label" }), I(C), I(t), M(() => x(o, `${a.checked.length ?? ""} checked`)), w("click", n, () => a.selectWhere("none")), w("click", c, () => a.archive()), w("click", u, () => a.trash()), w("click", f, () => a.mark("read", !0)), w("click", m, () => a.mark("read", !1)), w("click", g, () => a.toggleStar()), w("click", v, () => X("snooze")), w("click", b, () => X("move")), w("click", C, () => X("label")), s(e, t);
			}, re = (e) => {
				var t = pr(), n = B(t), r = J(n), i = k(r, !0), o = G(r, 2), c = k(o), u = G(o, 4), d = J(u);
				let f;
				var p = G(d, 2);
				let m;
				var h = G(p, 2);
				let g;
				var v = G(h, 2);
				let y;
				I(u), I(n);
				var b = G(n, 2), C = (e) => {
					var t = fr();
					$(t, 21, () => Me, ([e, t, n]) => e, (e, t) => {
						var n = Z(() => fe(_(t), 3));
						let r = () => _(n)[0], i = () => _(n)[1], o = () => _(n)[2], c = Z(() => a.counts[r()]);
						var u = dr();
						let d;
						var f = J(u);
						Q(f, {
							get name() {
								return o();
							},
							size: 14
						});
						var p = G(f, 1, !0), m = G(p), h = (e) => {
							var t = ur(), n = k(t, !0);
							M(() => x(n, _(c).unread)), s(e, t);
						};
						S(m, (e) => {
							_(c)?.unread && e(h);
						}), I(u), M(() => {
							V(u, "aria-selected", (a.kind || "person") === r()), d = l(u, 1, "svelte-7si10b", null, d, { on: (a.kind || "person") === r() }), x(p, i());
						}), w("click", u, () => De(r())), s(e, u);
					}), I(t), s(e, t);
				};
				S(b, (e) => {
					a.split && !a.query && e(C);
				}), M(() => {
					x(i, _(je)), x(c, `${a.total ? `${a.total} conversation${a.total === 1 ? "" : "s"}` : ""}${a.unread ? ` · ${a.unread} unread` : ""}`), f = l(d, 1, "", null, f, { on: a.quick === "unread" }), m = l(p, 1, "", null, m, { on: a.quick === "starred" }), g = l(h, 1, "", null, g, { on: a.quick === "attachments" }), y = l(v, 1, "", null, y, { on: a.quick === "mentions" });
				}), w("click", d, () => Ee("unread")), w("click", p, () => Ee("starred")), w("click", h, () => Ee("attachments")), w("click", v, () => Ee("mentions")), s(e, t);
			};
			S(H, (e) => {
				a.checked.length ? e(U) : e(re, -1);
			}), I(c);
			var ie = G(c, 2), W = (e) => {
				let t = Z(() => ne(a.error));
				var i = _r(), o = J(i), c = G(o), l = (e) => {
					var t = gr(), r = G(J(t));
					$(r, 17, () => a.error.split(/ — its log: | · /), n, (e, t, n) => {
						var r = hr(), i = B(r), a = (e) => {
							var t = mr();
							s(e, t);
						};
						S(i, (e) => {
							n && e(a);
						});
						var o = G(i, 1, !0);
						M(() => x(o, _(t))), s(e, r);
					}), I(t), s(e, t);
				};
				S(c, (e) => {
					_(t) && e(l);
				});
				var u = G(c, 2), d = J(u), f = G(d);
				I(u), I(i), M(() => x(o, `${(_(t) ? "Mail stopped working. If it stops again after another try, the details say why." : a.error) ?? ""} `)), w("click", d, we), w("click", f, () => r.atlas.plugin.openSettings()), s(e, i);
			}, ae = (e) => {
				var t = xr(), n = J(t), i = (e) => {
					var t = vr(), n = G(B(t));
					w("click", n, Te), s(e, t);
				}, o = (e) => {
					Vn(e, { get atlas() {
						return r.atlas;
					} });
				}, c = (e) => {
					var t = yr();
					R(), s(e, t);
				}, l = (e) => {
					var t = br(), n = k(t);
					M(() => x(n, `Nothing here${a.quick ? " with that filter" : ""}.`)), s(e, t);
				};
				S(n, (e) => {
					a.query ? e(i) : a.accounts.length ? a.view.name === "inbox" && !a.quick ? e(c, 2) : e(l, -1) : e(o, 1);
				}), I(t), s(e, t);
			}, K = (e) => {
				et(e, {
					get mail() {
						return a;
					},
					get compact() {
						return _(p);
					},
					onopen: le,
					onmenu: de
				});
			};
			S(ie, (e) => {
				a.error ? e(W) : !a.loading && !a.rows.length ? e(ae, 1) : e(K, -1);
			}), I(o), M(() => V(o, "aria-label", _(je))), w("input", v, Ce), w("keydown", v, (e) => {
				e.key === "Enter" ? (e.preventDefault(), Te()) : e.key === "Escape" ? (A(P, ""), a.search(""), _(j)?.blur()) : e.key === "ArrowDown" && _(j)?.blur();
			}), te(v, () => _(P), (e) => A(P, e)), w("click", C, () => Cn.find((e) => e.id === "refresh")?.run(a, ge)), w("click", D, he), w("click", ee, me), s(e, o);
		};
		S(u, (e) => {
			(_(K) !== "full" || !_(q) || _(L) && _(T) !== "reader") && e(d);
		});
		var f = G(u, 2), h = (e) => {
			var t = Cr();
			let n;
			M(() => n = l(t, 1, "grip svelte-7si10b", null, n, {
				h: _(K) === "below",
				v: _(K) === "three"
			})), w("pointerdown", t, (e) => Oe(e, _(K) === "below" ? "listH" : "list")), s(e, t);
		};
		S(f, (e) => {
			_(K) !== "full" && e(h);
		});
		var g = G(f, 2), v = (e) => {
			var t = wr(), n = J(t);
			{
				let e = Z(() => _(K) === "full");
				i(xn(n, {
					get mail() {
						return a;
					},
					get narrow() {
						return _(e);
					},
					onback: () => {
						a.close(), A(T, "list");
					},
					onpick: X
				}), (e) => A(N, e, !0), () => _(N));
			}
			I(t), s(e, t);
		};
		S(g, (e) => {
			_(q) && (!_(L) || _(T) === "reader") && e(v);
		}), I(o), M(() => c = l(o, 1, "work svelte-7si10b", null, c, {
			below: _(K) === "below",
			full: _(K) === "full"
		})), s(e, o);
	};
	S(ze, (e) => {
		_(L) && _(T) === "side" || e(Be);
	});
	var Ve = G(ze, 2), He = (e) => {
		var t = Dr();
		let n;
		$(t, 21, () => _(se), (e) => e.key, (e, t) => {
			var n = Er();
			Ht(J(n), {
				get mail() {
					return a;
				},
				get c() {
					return _(t);
				},
				get big() {
					return _(F);
				},
				set big(e) {
					A(F, e, !0);
				}
			}), I(n), s(e, n);
		}), I(t), M(() => n = l(t, 1, "windows svelte-7si10b", null, n, { big: _(F) || _(L) })), s(e, t);
	};
	S(Ve, (e) => {
		_(se).length && e(He);
	});
	var Ue = G(Ve, 2), We = (e) => {
		Pn(e, { onclose: () => A(O, !1) });
	};
	S(Ue, (e) => {
		_(O) && e(We);
	});
	var Ge = G(Ue, 2), Ke = (e) => {
		var t = Or(), n = k(t);
		M(() => x(n, `${_(_e) ?? ""} …`)), s(e, t);
	};
	S(Ge, (e) => {
		_(_e) && e(Ke);
	}), I(Ne), i(Ne, (e) => A(ke, e), () => _(ke)), M(() => {
		Pe = l(Ne, 1, "mail svelte-7si10b", null, Pe, {
			narrow: _(L),
			dark: _(ee)
		}), Fe = o(Ne, "", Fe, {
			"--side-w": `${(_(ie) ? 56 : _(g)) ?? ""}px`,
			"--list-w": `${_(v) ?? ""}px`,
			"--list-h": `${_(y) ?? ""}px`
		});
	}), h(Ne, "clientWidth", (e) => A(C, e)), s(e, Ne), oe();
}
T([
	"pointerdown",
	"click",
	"input",
	"keydown"
]);
// plugins/stable/email/ui/src/Thunderbird.svelte
var Mr = q("<p class=\"err svelte-h2hvl1\"> </p>"), Nr = q("<p class=\"hint svelte-h2hvl1\">Reading Thunderbird's profiles…</p>"), Pr = q("<p class=\"hint svelte-h2hvl1\">No account found in a Thunderbird profile.</p>"), Fr = q("<small> </small>"), Ir = q("<button class=\"atlas-btn\">Open its card</button>"), Lr = q("<button> </button>"), Rr = q("<li class=\"svelte-h2hvl1\"><div class=\"who svelte-h2hvl1\"><b> </b><small class=\"svelte-h2hvl1\"> </small> <!></div> <!></li>"), zr = q("<ul class=\"svelte-h2hvl1\"></ul>"), Br = q("<p class=\"hint svelte-h2hvl1\">Add the account above first.</p>"), Vr = q("<option> </option>"), Hr = q("<p class=\"hint svelte-h2hvl1\"> </p>"), Ur = q("<li class=\"svelte-h2hvl1\"><span> </span><span> </span></li>"), Wr = q("<p class=\"svelte-h2hvl1\"> </p> <ul class=\"counts svelte-h2hvl1\"></ul> <div class=\"row svelte-h2hvl1\"><button class=\"atlas-btn primary\">Put them on the server</button></div>", 1), Gr = q("<p> </p>"), Kr = q("<div class=\"row svelte-h2hvl1\"><select aria-label=\"Account\" class=\"svelte-h2hvl1\"></select> <button class=\"atlas-btn\">Check</button></div> <!>", 1), qr = q("<div class=\"tb svelte-h2hvl1\"><section><h3 class=\"svelte-h2hvl1\">Accounts in Thunderbird</h3> <p class=\"hint svelte-h2hvl1\">Each becomes a card in Email's settings; its password or sign-in is given there.</p> <!></section> <section><h3 class=\"svelte-h2hvl1\">Local mail</h3> <p class=\"hint svelte-h2hvl1\">What Thunderbird keeps on this computer only (a POP account's mail, gone from the server), put back on the server: into the folder of the same kind (Inbox, Sent, Trash…), read or starred as it was, each message once.</p> <!></section> <div class=\"go svelte-h2hvl1\"><button class=\"atlas-btn\">Close</button></div></div>"), Jr = {
	hash: "svelte-h2hvl1",
	code: ".tb.svelte-h2hvl1 {display:flex;flex-direction:column;gap:18px;height:100%;min-height:0;overflow:auto;padding:16px;box-sizing:border-box;background:var(--bg);color:var(--text);}h3.svelte-h2hvl1 {margin:0 0 2px;font-size:1em;}p.svelte-h2hvl1 {margin:4px 0;}.hint.svelte-h2hvl1, small.svelte-h2hvl1 {color:var(--text-muted);font-size:.9em;}.err.svelte-h2hvl1 {color:var(--danger, #c33);}ul.svelte-h2hvl1 {margin:6px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px;}li.svelte-h2hvl1 {display:flex;align-items:center;gap:10px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;}.who.svelte-h2hvl1 {flex:1;min-width:0;display:flex;flex-direction:column;overflow-wrap:anywhere;}.counts.svelte-h2hvl1 li:where(.svelte-h2hvl1) {justify-content:space-between;padding:3px 8px;font-size:.9em;}.row.svelte-h2hvl1 {display:flex;gap:8px;margin-top:6px;}select.svelte-h2hvl1 {flex:1;min-width:0;font:inherit;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:5px 7px;}.go.svelte-h2hvl1 {display:flex;justify-content:flex-end;margin-top:auto;}"
};
function Yr(t, r) {
	re(r, !0), f(t, Jr);
	let i = U(Y(e(() => (r.atlas.plugin.settings.accounts ?? []).filter((e) => e?.name)))), a = U(null), o = U(""), c = Y({});
	e(() => j(r.atlas, "thunderbird")).then((e) => A(a, e.accounts, !0), (e) => A(o, String(e.message ?? e), !0));
	let u = (e) => _(i).some((t) => t.name === e.record.name || t.user && t.user === e.record.user);
	async function d(e, t) {
		try {
			A(i, [..._(i), t.record], !0), await r.atlas.plugin.saveSettings({ accounts: _(i) }), c[e] = t.record.auth === "outlook" ? "Added: now its card's Sign in button." : "Added: now type its password on its card (an app password for Gmail).";
		} catch (n) {
			A(i, _(i).filter((e) => e !== t.record), !0), c[e] = `Not added: ${n.message ?? n}`;
		}
	}
	let h = U(Y(e(() => _(i)[0]?.name ?? ""))), g = U(Y({ kind: "idle" }));
	async function v() {
		A(g, {
			kind: "busy",
			text: `Comparing ${_(h)}'s local mail with its server…`
		}, !0);
		try {
			let e = await j(r.atlas, "thunderbird_mail", {
				account: _(h),
				dry: !0
			}, 600), t = Object.entries(e.missing ?? {}), n = t.reduce((e, [, t]) => e + t, 0);
			A(g, n ? {
				kind: "missing",
				n,
				by: t
			} : {
				kind: "done",
				text: e.note ?? "The server already has every local message."
			}, !0);
		} catch (e) {
			A(g, {
				kind: "done",
				text: String(e.message ?? e),
				error: !0
			}, !0);
		}
	}
	async function y(e) {
		A(g, {
			kind: "busy",
			text: `Putting ${e} messages on the server…`
		}, !0);
		try {
			let e = await j(r.atlas, "thunderbird_mail", {
				account: _(h),
				dry: !1
			}, 1800);
			A(g, {
				kind: "done",
				text: `${e.uploaded} put on the server; the list has them now${e.failed.length ? `; ${e.failed.length} failed: ${e.failed.slice(0, 3).join("; ")}` : "."}`,
				error: e.failed.length > 0
			}, !0);
		} catch (e) {
			A(g, {
				kind: "done",
				text: String(e.message ?? e),
				error: !0
			}, !0);
		}
	}
	var b = qr(), C = J(b), T = G(J(C), 4), E = (e) => {
		var t = Mr(), n = k(t, !0);
		M(() => x(n, _(o))), s(e, t);
	}, D = (e) => {
		var t = Nr();
		s(e, t);
	}, O = (e) => {
		var t = Pr();
		s(e, t);
	}, ee = (e) => {
		var t = zr();
		$(t, 21, () => _(a), n, (e, t, n) => {
			var i = Rr(), a = J(i), o = J(a), f = k(o, !0), p = G(o), m = k(p), h = G(p, 2), g = (e) => {
				var t = Fr();
				let r;
				var i = k(t, !0);
				M((e) => {
					r = l(t, 1, "svelte-h2hvl1", null, r, { err: e }), x(i, c[n]);
				}, [() => c[n].startsWith("Not")]), s(e, t);
			};
			S(h, (e) => {
				c[n] && e(g);
			}), I(a);
			var v = G(a, 2), y = (e) => {
				var t = Ir();
				w("click", t, () => r.atlas.plugin.openSettings()), s(e, t);
			}, b = Z(() => c[n] && !c[n].startsWith("Not")), C = (e) => {
				var r = Lr();
				let i;
				var a = k(r, !0);
				M((e, t, n) => {
					i = l(r, 1, "atlas-btn", null, i, { primary: e }), r.disabled = t, x(a, n);
				}, [
					() => !u(_(t)),
					() => u(_(t)),
					() => u(_(t)) ? "Already a card" : "Add"
				]), w("click", r, () => d(n, _(t))), s(e, r);
			};
			S(v, (e) => {
				_(b) ? e(y) : e(C, -1);
			}), I(i), M(() => {
				x(f, _(t).user || _(t).name), x(m, `${_(t).imap_host ?? ""} · ${_(t).auth ?? ""} · ${_(t).profile ?? ""}`);
			}), s(e, i);
		}), I(t), s(e, t);
	};
	S(T, (e) => {
		_(o) ? e(E) : _(a) ? _(a).length ? e(ee, -1) : e(O, 2) : e(D, 1);
	}), I(C);
	var N = G(C, 2), P = G(J(N), 4), F = (e) => {
		var t = Br();
		s(e, t);
	}, L = (e) => {
		var t = Kr(), n = B(t), r = J(n);
		$(r, 21, () => _(i), (e) => e.name, (e, t) => {
			var n = Vr(), r = k(n), i = {};
			M(() => {
				x(r, `${_(t).name ?? ""}${_(t).user ? ` — ${_(t).user}` : ""}`), i !== (i = _(t).name) && (n.value = (n.__value = i) ?? "");
			}), s(e, n);
		}), I(r), m(r);
		var a = G(r, 2);
		I(n);
		var o = G(n, 2), c = (e) => {
			var t = Hr(), n = k(t, !0);
			M(() => x(n, _(g).text)), s(e, t);
		}, u = (e) => {
			let t = Z(() => _(g).n);
			var n = Wr(), r = B(n), i = k(r), a = G(r, 2);
			$(a, 21, () => _(g).by, ([e, t]) => e, (e, t) => {
				var n = Z(() => fe(_(t), 2));
				let r = () => _(n)[0], i = () => _(n)[1];
				var a = Ur(), o = J(a), c = k(o, !0), l = G(o), u = k(l, !0);
				I(a), M(() => {
					x(c, r()), x(u, i());
				}), s(e, a);
			}), I(a);
			var o = G(a, 2), c = k(o);
			M(() => x(i, `${_(t) ?? ""} message${_(t) === 1 ? "" : "s"} Thunderbird keeps for ${_(h) ?? ""} ${_(t) === 1 ? "is" : "are"} not on the server:`)), w("click", c, () => y(_(t))), s(e, n);
		}, d = (e) => {
			var t = Gr();
			let n;
			var r = k(t, !0);
			M(() => {
				n = l(t, 1, "svelte-h2hvl1", null, n, { err: _(g).error }), x(r, _(g).text);
			}), s(e, t);
		};
		S(o, (e) => {
			_(g).kind === "busy" ? e(c) : _(g).kind === "missing" ? e(u, 1) : _(g).kind === "done" && e(d, 2);
		}), M(() => {
			r.disabled = _(g).kind === "busy", a.disabled = !_(h) || _(g).kind === "busy";
		}), w("change", r, () => A(g, { kind: "idle" }, !0)), p(r, () => _(h), (e) => A(h, e)), w("click", a, v), s(e, t);
	};
	S(P, (e) => {
		_(i).length ? e(L, -1) : e(F);
	}), I(N);
	var R = G(N, 2), z = k(R);
	I(b), w("click", z, function(...e) {
		r.onclose?.apply(this, e);
	}), s(t, b), oe();
}
T(["click", "change"]);
// plugins/stable/email/ui/src/SignIn.svelte
var Xr = q("<p class=\"svelte-1gsd9hw\">No account signs in on a provider's page: set one's Sign-in to <b class=\"svelte-1gsd9hw\">outlook</b> or <b class=\"svelte-1gsd9hw\">google</b> in Email's settings.</p> <div class=\"go svelte-1gsd9hw\"><button class=\"atlas-btn svelte-1gsd9hw\">Open Email's settings</button></div>", 1), Zr = q("<small class=\"svelte-1gsd9hw\"> </small>"), Qr = q("<li class=\"svelte-1gsd9hw\"><button class=\"pick svelte-1gsd9hw\"><b class=\"svelte-1gsd9hw\"> </b><!></button></li>"), $r = q("<p class=\"svelte-1gsd9hw\">Which account?</p> <ul class=\"svelte-1gsd9hw\"></ul>", 1), ei = q("<p class=\"hint svelte-1gsd9hw\"> </p>"), ti = q("<p class=\"svelte-1gsd9hw\">On the Microsoft page, type this code and sign in as <b class=\"svelte-1gsd9hw\"> </b>:</p> <div class=\"code svelte-1gsd9hw\"><span class=\"svelte-1gsd9hw\"> </span><button class=\"atlas-btn svelte-1gsd9hw\"> </button></div>", 1), ni = q("<p class=\"svelte-1gsd9hw\">Sign in as <b class=\"svelte-1gsd9hw\"> </b> </p>"), ri = q("<p class=\"svelte-1gsd9hw\">Sign in as <b class=\"svelte-1gsd9hw\"> </b> in the window that opened.</p>"), ii = q("<form class=\"row svelte-1gsd9hw\"><input aria-label=\"Return address\" placeholder=\"If it ends on a page that does not load: its https://localhost/… address\" class=\"svelte-1gsd9hw\"/> <button class=\"atlas-btn svelte-1gsd9hw\" type=\"submit\">Finish</button></form>"), ai = q("<p class=\"hint svelte-1gsd9hw\"><span class=\"dot svelte-1gsd9hw\"></span> </p> <div class=\"go svelte-1gsd9hw\"><button class=\"atlas-btn svelte-1gsd9hw\"> </button></div>", 1), oi = q("<!> <!>", 1), si = q("<p class=\"ok svelte-1gsd9hw\"> </p>"), ci = q("<p class=\"err svelte-1gsd9hw\"> </p> <div class=\"go svelte-1gsd9hw\"><button class=\"atlas-btn primary svelte-1gsd9hw\">Try again</button></div>", 1), li = q("<div class=\"si svelte-1gsd9hw\"><!> <div class=\"go end svelte-1gsd9hw\"><button> </button></div></div>"), ui = {
	hash: "svelte-1gsd9hw",
	code: ".si.svelte-1gsd9hw {display:flex;flex-direction:column;gap:10px;height:100%;min-height:0;overflow:auto;padding:16px;box-sizing:border-box;background:var(--bg);color:var(--text);}p.svelte-1gsd9hw {margin:0;}.hint.svelte-1gsd9hw, small.svelte-1gsd9hw {color:var(--text-muted);font-size:.9em;}.ok.svelte-1gsd9hw {color:var(--success, #2a7);}.err.svelte-1gsd9hw {color:var(--danger, #c33);overflow-wrap:anywhere;}ul.svelte-1gsd9hw {margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px;}.pick.svelte-1gsd9hw {width:100%;display:flex;flex-direction:column;align-items:flex-start;text-align:left;}.code.svelte-1gsd9hw {display:flex;align-items:center;gap:12px;}.code.svelte-1gsd9hw span:where(.svelte-1gsd9hw) {font:600 1.6em var(--font-mono, monospace);letter-spacing:.12em;padding:6px 12px;border:1px solid var(--border);border-radius:8px;user-select:all;}.row.svelte-1gsd9hw {display:flex;gap:8px;}input.svelte-1gsd9hw {flex:1;min-width:0;font:inherit;color:var(--text);background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:5px 7px;}.go.svelte-1gsd9hw {display:flex;gap:8px;}.go.end.svelte-1gsd9hw {justify-content:flex-end;margin-top:auto;}.dot.svelte-1gsd9hw {display:inline-block;width:8px;height:8px;margin-right:6px;border-radius:50%;background:var(--accent); animation: svelte-1gsd9hw-pulse 1.2s ease-in-out infinite;}\n  @keyframes svelte-1gsd9hw-pulse { 50% { opacity: .25; } }"
};
function di(n, r) {
	re(r, !0), f(n, ui);
	let i = e(() => (r.atlas.plugin.settings.accounts ?? []).filter((e) => e?.name && (e.auth === "outlook" || e.auth === "google"))), a = U(Y(e(() => r.account ?? r.record?.name ?? (i.length === 1 ? i[0].name : "")))), o = Z(() => (r.record?.name === _(a) ? r.record : i.find((e) => e.name === _(a)))?.auth === "google" ? "Google" : "Microsoft"), c = U(Y(e(() => _(a) ? { kind: "starting" } : { kind: "choose" }))), u = U(""), p = !1, m = (e) => void j(r.atlas, "signin_reopen", { url: e }).catch(() => window.open(e, "_blank")), h = () => {
		p || (A(c, { kind: "done" }, !0), window.dispatchEvent(new CustomEvent("atlas-email:signed-in", { detail: { account: _(a) } })), j(r.atlas, "watch", {}, 30).catch(() => {}));
	}, g = (e) => {
		p || A(c, {
			kind: "failed",
			why: String(e?.message ?? e)
		}, !0);
	}, v = !1;
	function y(e) {
		!v && e.trim() && (v = !0, j(r.atlas, "signin_finish", {
			redirect: e.trim(),
			account: _(a)
		}, 60).then(h, (e) => {
			v = !1, g(e);
		}));
	}
	async function b() {
		A(c, { kind: "starting" }, !0), v = !1;
		try {
			let e = await j(r.atlas, "signin_start", r.record && r.record.name === _(a) ? { record: r.record } : { account: _(a) }, 60);
			if (p) return;
			if (e.flow === "automatic" || e.flow === "code") {
				let t = !1;
				return e.code && (t = await navigator.clipboard?.writeText(e.code).then(() => !0, () => !1) ?? !1), e.opened || m(e.url), A(c, {
					kind: "waiting",
					flow: e.flow,
					url: e.url,
					code: e.code,
					copied: t
				}, !0), await j(r.atlas, "signin_finish", { account: _(a) }, e.flow === "code" ? 900 : 660), h();
			}
			A(c, {
				kind: "waiting",
				flow: "window",
				url: e.url
			}, !0), (r.atlas.signIn ? r.atlas.signIn(e.url, e.redirect ?? "https://localhost") : (window.open(e.url, "_blank"), null))?.then(y, () => {});
		} catch (e) {
			g(e);
		}
	}
	e(() => _(c).kind === "starting") && b(), ue(() => () => {
		p = !0;
	});
	let C = (e) => navigator.clipboard?.writeText(e).then(() => {
		_(c).kind === "waiting" && A(c, {
			..._(c),
			copied: !0
		}, !0);
	}, () => {});
	var T = li(), D = J(T), O = (e) => {
		var t = d(), n = B(t), o = (e) => {
			var t = Xr(), n = G(B(t), 2), i = k(n);
			w("click", i, () => r.atlas.plugin.openSettings()), s(e, t);
		}, c = (e) => {
			var t = $r(), n = G(B(t), 2);
			$(n, 21, () => i, (e) => e.name, (e, t) => {
				var n = Qr(), r = J(n), i = J(r), o = k(i, !0), c = G(i), l = (e) => {
					var n = Zr(), r = k(n, !0);
					M(() => x(r, _(t).user)), s(e, n);
				};
				S(c, (e) => {
					_(t).user && e(l);
				}), I(r), I(n), M(() => x(o, _(t).name)), w("click", r, () => {
					A(a, _(t).name, !0), b();
				}), s(e, n);
			}), I(n), s(e, t);
		};
		S(n, (e) => {
			i.length ? e(c, -1) : e(o);
		}), s(e, t);
	}, ee = (e) => {
		var t = ei(), n = k(t);
		M(() => x(n, `Asking ${_(o) ?? ""} for a sign-in for ${_(a) ?? ""}…`)), s(e, t);
	}, N = (e) => {
		var n = oi(), r = B(n), i = (e) => {
			var t = ti(), n = B(t), r = G(J(n)), i = k(r, !0);
			R(), I(n);
			var o = G(n, 2), l = J(o), u = k(l, !0), d = G(l), f = k(d, !0);
			I(o), M(() => {
				x(i, _(a)), x(u, _(c).code), x(f, _(c).copied ? "Copied" : "Copy");
			}), w("click", d, () => C(_(c).kind === "waiting" ? _(c).code ?? "" : "")), s(e, t);
		}, l = (e) => {
			var t = ni(), n = G(J(t)), r = k(n, !0), i = G(n);
			I(t), M(() => {
				x(r, _(a)), x(i, ` on the ${_(o) ?? ""} page in your browser.`);
			}), s(e, t);
		}, d = (e) => {
			var t = ri(), n = G(J(t)), r = k(n, !0);
			R(), I(t), M(() => x(r, _(a))), s(e, t);
		};
		S(r, (e) => {
			_(c).flow === "code" ? e(i) : _(c).flow === "automatic" ? e(l, 1) : e(d, -1);
		});
		var f = G(r, 2), p = (e) => {
			var n = ii(), r = J(n);
			t(r);
			var i = G(r, 2);
			I(n), M((e) => i.disabled = e, [() => !_(u).trim()]), E("submit", n, (e) => {
				e.preventDefault(), y(_(u));
			}), te(r, () => _(u), (e) => A(u, e)), s(e, n);
		}, h = (e) => {
			var t = ai(), n = B(t), r = G(J(n));
			I(n);
			var i = G(n, 2), a = J(i), l = k(a);
			I(i), M(() => {
				x(r, `Atlas finishes by itself when ${_(o) ?? ""} sends you back.`), x(l, `Open the ${_(o) ?? ""} page again`);
			}), w("click", a, () => _(c).kind === "waiting" && m(_(c).url)), s(e, t);
		};
		S(f, (e) => {
			_(c).flow === "window" ? e(p) : e(h, -1);
		}), s(e, n);
	}, P = (e) => {
		var t = si(), n = k(t);
		M(() => x(n, `Signed in: ${_(a) ?? ""}'s mail can be read now.`)), s(e, t);
	}, F = (e) => {
		var t = ci(), n = B(t), r = k(n, !0), i = G(n, 2), a = k(i);
		M(() => x(r, _(c).why)), w("click", a, b), s(e, t);
	};
	S(D, (e) => {
		_(c).kind === "choose" ? e(O) : _(c).kind === "starting" ? e(ee, 1) : _(c).kind === "waiting" ? e(N, 2) : _(c).kind === "done" ? e(P, 3) : e(F, -1);
	});
	var L = G(D, 2), z = J(L);
	let V;
	var H = k(z, !0);
	I(L), I(T), M(() => {
		V = l(z, 1, "atlas-btn svelte-1gsd9hw", null, V, { primary: _(c).kind === "done" }), x(H, _(c).kind === "done" ? "Done" : "Close");
	}), w("click", z, function(...e) {
		r.onclose?.apply(this, e);
	}), s(n, T), oe();
}
T(["click"]);
// plugins/stable/email/ui/src/view.ts
function fi(e, t) {
	if (t.arg === z) {
		let n = c(le, {
			target: e,
			props: {
				frame: "dialog",
				mail: ce(t),
				onclose: () => t.pane?.close?.()
			}
		});
		return () => C(n);
	}
	let n = (() => {
		try {
			return JSON.parse(String(t.arg ?? ""));
		} catch {
			return {};
		}
	})();
	if (n.dialog === "signin") {
		let r = c(di, {
			target: e,
			props: {
				atlas: t,
				account: n.account,
				record: n.record,
				onclose: () => t.pane?.close?.()
			}
		});
		return () => C(r);
	}
	if (t.arg === O) {
		let n = c(Yr, {
			target: e,
			props: {
				atlas: t,
				onclose: () => t.pane?.close?.()
			}
		});
		return () => C(n);
	}
	e.style.height = "100%";
	let r = c(jr, {
		target: e,
		props: { atlas: t }
	});
	return () => C(r);
}
export { fi as default };
