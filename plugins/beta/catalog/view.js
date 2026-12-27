// ui/node_modules/svelte/src/internal/shared/utils.js
var e = Array.isArray, t = Array.prototype.indexOf, n = Array.prototype.includes, r = Array.from, i = Object.defineProperty, a = Object.getOwnPropertyDescriptor, o = Object.getOwnPropertyDescriptors, s = Object.prototype, c = Array.prototype, l = Object.getPrototypeOf, u = Object.isExtensible, d = () => {};
function f(e) {
	return typeof e?.then == "function";
}
function p(e) {
	for (var t = 0; t < e.length; t++) e[t]();
}
function m() {
	var e, t;
	return {
		promise: new Promise((n, r) => {
			e = n, t = r;
		}),
		resolve: e,
		reject: t
	};
}
function h(e, t) {
	if (Array.isArray(e)) return e;
	if (t === void 0 || !(Symbol.iterator in e)) return Array.from(e);
	let n = [];
	for (let r of e) if (n.push(r), n.length === t) break;
	return n;
}
// ui/node_modules/svelte/src/internal/client/constants.js
var g = 1 << 24, _ = 1024, v = 2048, y = 4096, b = 8192, x = 16384, ee = 32768, te = 1 << 25, S = 65536, ne = 1 << 19, re = 1 << 20, ie = 1 << 25, ae = 1 << 21, oe = 1 << 22, se = 1 << 23, ce = Symbol("$state"), le = Symbol("component"), ue = Symbol("legacy props"), de = Symbol(""), fe = Symbol("attributes"), pe = Symbol("class"), me = Symbol("style"), he = Symbol("text"), ge = Symbol("form reset"), _e = new class extends Error {
	name = "StaleReactionError";
	message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), ve = !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml"), ye = {}, C = Symbol("uninitialized"), be = "http://www.w3.org/1999/xhtml", xe = "http://www.w3.org/2000/svg", Se = "http://www.w3.org/1998/Math/MathML";
function Ce() {
	console.warn("https://svelte.dev/e/derived_inert");
}
function w(e) {
	console.warn("https://svelte.dev/e/hydration_mismatch");
}
function we() {
	console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Te() {
	console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
// ui/node_modules/svelte/src/internal/client/dom/hydration.js
var T = !1;
function Ee(e) {
	T = e;
}
var E;
function De(e) {
	if (e === null) throw w(), ye;
	return E = e;
}
function Oe() {
	return De(/* @__PURE__ */ cn(E));
}
function D(e) {
	if (T) {
		if (/* @__PURE__ */ cn(E) !== null) throw w(), ye;
		E = e;
	}
}
function ke(e = 1) {
	if (T) {
		for (var t = e, n = E; t--;) n = /* @__PURE__ */ cn(n);
		E = n;
	}
}
function Ae(e = !0) {
	for (var t = 0, n = E;;) {
		if (n.nodeType === 8) {
			var r = n.data;
			if (r === "]") {
				if (t === 0) return n;
				--t;
			} else (r === "[" || r === "[!" || r[0] === "[" && !isNaN(Number(r.slice(1)))) && (t += 1);
		}
		var i = /* @__PURE__ */ cn(n);
		e && n.remove(), n = i;
	}
}
function O(e) {
	if (!e || e.nodeType !== 8) throw w(), ye;
	return e.data;
}
// ui/node_modules/svelte/src/internal/client/reactivity/equality.js
function je(e) {
	return e === this.v;
}
function Me(e, t) {
	return e == e ? e !== t || typeof e == "object" && !!e || typeof e == "function" : t == t;
}
function Ne(e) {
	return !Me(e, this.v);
}
function Pe(e) {
	throw Error("https://svelte.dev/e/lifecycle_outside_component");
}
// ui/node_modules/svelte/src/internal/client/errors.js
function Fe() {
	throw Error("https://svelte.dev/e/async_derived_orphan");
}
function Ie(e, t, n) {
	throw Error("https://svelte.dev/e/each_key_duplicate");
}
function Le(e) {
	throw Error("https://svelte.dev/e/effect_in_teardown");
}
function Re() {
	throw Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function ze(e) {
	throw Error("https://svelte.dev/e/effect_orphan");
}
function Be() {
	throw Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Ve(e) {
	throw Error("https://svelte.dev/e/props_invalid_value");
}
function He() {
	throw Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ue() {
	throw Error("https://svelte.dev/e/state_prototype_fixed");
}
function We() {
	throw Error("https://svelte.dev/e/state_unsafe_mutation");
}
function k() {
	throw Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
// ui/node_modules/svelte/src/internal/client/context.js
var A = null;
function Ge(e) {
	A = e;
}
function Ke(e, t = !1, n) {
	A = {
		p: A,
		i: !1,
		c: null,
		e: null,
		s: e,
		x: null,
		r: H,
		l: null
	};
}
function qe(e) {
	var t = A, n = t.e;
	if (n !== null) {
		t.e = null;
		for (var r of n) Sn(r);
	}
	return e !== void 0 && (t.x = e), t.i = !0, A = t.p, Je(e);
}
function Je(e = {}) {
	return i(e, le, { value: !0 }), e;
}
function Ye() {
	return !0;
}
// ui/node_modules/svelte/src/internal/client/dom/task.js
var Xe = [];
function Ze() {
	var e = Xe;
	Xe = [], p(e);
}
function Qe(e) {
	if (Xe.length === 0 && !Et) {
		var t = Xe;
		queueMicrotask(() => {
			t === Xe && Ze();
		});
	}
	Xe.push(e);
}
function $e() {
	for (; Xe.length > 0;) Ze();
}
// ui/node_modules/svelte/src/internal/client/reactivity/status.js
var et = ~(v | y | _);
function j(e, t) {
	e.f = e.f & et | t;
}
function tt(e) {
	e.f & 512 || e.deps === null ? j(e, _) : j(e, y);
}
// ui/node_modules/svelte/src/internal/client/reactivity/utils.js
function nt(e, t) {
	e.f & 2048 ? t.set(e, v) : e.f & 4096 && t.get(e) !== 2048 && t.set(e, y), j(e, _);
}
// ui/node_modules/svelte/src/internal/client/dom/elements/misc.js
function rt(e, t) {
	if (t) {
		let t = document.body;
		e.autofocus = !0, Qe(() => {
			document.activeElement === t && e.focus();
		});
	}
}
function it(e) {
	T && /* @__PURE__ */ sn(e) !== null && un(e);
}
var at = !1;
function ot() {
	at || (at = !0, document.addEventListener("reset", (e) => {
		Promise.resolve().then(() => {
			if (!e.defaultPrevented) for (let t of e.target.elements) t[ge]?.();
		});
	}, { capture: !0 }));
}
// ui/node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function st(e) {
	var t = V, n = H;
	Gn(null), Kn(null);
	try {
		return e();
	} finally {
		Gn(t), Kn(n);
	}
}
function ct(e, t, n, r = n) {
	e.addEventListener(t, () => st(n));
	let i = e[ge];
	e[ge] = i ? () => {
		i(), r(!0);
	} : () => r(!0), ot();
}
// ui/node_modules/svelte/src/internal/client/reactivity/async.js
function lt(e, t, n, r) {
	let i = Ye() ? pt : gt;
	var a = e.filter((e) => !e.settled), o = t.map(i);
	if (n.length === 0 && a.length === 0) {
		r(o);
		return;
	}
	var s = H, c = ut(), l = a.length === 1 ? a[0].promise : a.length > 1 ? Promise.all(a.map((e) => e.promise)) : null;
	function u(e) {
		if (!(s.f & 16384)) {
			c();
			try {
				r([...o, ...e]);
			} catch (e) {
				hn(e, s);
			}
			dt();
		}
	}
	var d = ft();
	if (n.length === 0) {
		l.then(() => u([])).finally(d);
		return;
	}
	function f() {
		Promise.all(n.map((e) => /* @__PURE__ */ ht(e))).then(u).catch((e) => hn(e, s)).finally(d);
	}
	l ? l.then(() => {
		s.f & 16384 ? d() : (c(), f(), dt());
	}) : f();
}
function ut() {
	var e = H, t = V, n = A, r = N;
	return function(i = !0) {
		Kn(e), Gn(t), Ge(n), i && !(e.f & 16384) && (r?.activate(), r?.apply());
	};
}
function dt(e = !0) {
	Kn(null), Gn(null), Ge(null), e && N?.deactivate();
}
function ft() {
	var e = H, t = e.b, n = N, r = !!t?.is_rendered();
	return t?.update_pending_count(1, n), n.increment(r, e), () => {
		t?.update_pending_count(-1, n), n.decrement(r, e);
	};
}
/*#__NO_SIDE_EFFECTS__*/
function pt(e) {
	var t = 2 | v;
	return H !== null && (H.f |= ne), {
		ctx: A,
		deps: null,
		effects: null,
		equals: je,
		f: t,
		fn: e,
		reactions: null,
		rv: 0,
		v: C,
		wv: 0,
		parent: H,
		ac: null
	};
}
var mt = Symbol("obsolete");
/*#__NO_SIDE_EFFECTS__*/
function ht(e, t, n) {
	let r = H;
	r === null && Fe();
	var i = void 0, a = Ut(C), o = !V, s = /* @__PURE__ */ new Set();
	return Tn(() => {
		var t = H, n = m();
		i = n.promise;
		try {
			Promise.resolve(e()).then(n.resolve, (e) => {
				e !== _e && n.reject(e);
			}).finally(dt);
		} catch (e) {
			n.reject(e), dt();
		}
		var c = N;
		if (o) {
			if (t.f & 32768) var l = ft();
			if (r.b?.is_rendered()) c.async_deriveds.get(t)?.reject(mt);
			else for (let e of s.values()) e.reject(mt);
			s.add(n), c.async_deriveds.set(t, n);
		}
		let u = (e, t = void 0) => {
			l?.(), s.delete(n), t !== mt && (c.activate(), t ? (a.f |= se, qt(a, t)) : (a.f & 8388608 && (a.f ^= se), qt(a, e)), c.deactivate());
		};
		n.promise.then(u, (e) => u(null, e || "unknown"));
	}), bn(() => {
		for (let e of s) e.reject(mt);
	}), new Promise((e) => {
		function t(n) {
			function r() {
				n === i ? e(a) : t(i);
			}
			n.then(r, r);
		}
		t(i);
	});
}
/*#__NO_SIDE_EFFECTS__*/
function M(e) {
	let t = /* @__PURE__ */ pt(e);
	return Jn(t), t;
}
/*#__NO_SIDE_EFFECTS__*/
function gt(e) {
	let t = /* @__PURE__ */ pt(e);
	return t.equals = Ne, t;
}
function _t(e) {
	var t = e.effects;
	if (t !== null) {
		e.effects = null;
		for (var n = 0; n < t.length; n += 1) Nn(t[n]);
	}
}
function vt(e) {
	var t, n = H, r = e.parent;
	if (!Hn && r !== null && e.v !== C && r.f & 24576) return Ce(), e.v;
	Kn(r);
	try {
		_t(e), t = or(e);
	} finally {
		Kn(n);
	}
	return t;
}
function yt(e) {
	var t = vt(e);
	!e.equals(t) && (e.wv = rr(), (!N?.is_fork || e.deps === null) && (N === null ? e.v = t : (N.capture(e, t, !0), Ct?.capture(e, t, !0)), e.deps === null)) ? j(e, _) : Hn || (wt === null ? tt(e) : (yn() || N?.is_fork) && wt.set(e, t));
}
function bt(e) {
	if (e.effects !== null) for (let t of e.effects) (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && st(() => {
		t.ac.abort(_e), t.ac = null;
	}), t.fn !== null && (t.teardown = d), lr(t, 0), jn(t));
}
function xt(e) {
	if (e.effects !== null) for (let t of e.effects) t.teardown && t.fn !== null && ur(t);
}
// ui/node_modules/svelte/src/internal/client/reactivity/batch.js
var St = null, N = null, Ct = null, wt = null, Tt = null, Et = !1, Dt = !1, Ot = null, kt = null, At = 0, jt = 1, Mt = class e {
	id = jt++;
	started = !1;
	linked = !0;
	prev = null;
	next = null;
	async_deriveds = /* @__PURE__ */ new Map();
	current = /* @__PURE__ */ new Map();
	previous = /* @__PURE__ */ new Map();
	#e = /* @__PURE__ */ new Set();
	#t = /* @__PURE__ */ new Set();
	#n = 0;
	#r = /* @__PURE__ */ new Map();
	#i = null;
	#a = [];
	#o = [];
	#s = /* @__PURE__ */ new Map();
	#c = /* @__PURE__ */ new Map();
	#l = /* @__PURE__ */ new Set();
	is_fork = !1;
	#u = !1;
	constructor() {
		St === null ? St = this : (St.next = this, this.prev = St), St = this;
	}
	#d() {
		if (this.is_fork) return !0;
		for (let e of this.#r.keys()) if (!this.#f(e)) return !0;
		return !1;
	}
	#f(e) {
		for (var t = e; t !== null; t = t.parent) if (this.#c.has(t)) return !0;
		return !1;
	}
	skip_effect(e) {
		this.#c.has(e) || this.#c.set(e, {
			d: [],
			m: []
		}), this.#l.delete(e);
	}
	unskip_effect(e, t = (e) => this.schedule(e)) {
		var n = this.#c.get(e);
		if (n) {
			this.#c.delete(e);
			for (var r of n.d) j(r, v), t(r);
			for (r of n.m) j(r, y), t(r);
		}
		this.#l.add(e);
	}
	#p() {
		var e = [];
		for (let i of this.#a) if (!(i.f & 16384 || !(i.f & 6144))) {
			for (var t = i, n = !1; t.parent !== null;) {
				t = t.parent;
				var r = t.f;
				if (r & 96) {
					if (!(r & 1024)) {
						n = !0;
						break;
					}
					t.f ^= _;
				}
			}
			n || e.push(t);
		}
		return this.#a = [], e;
	}
	#m() {
		this.started = !0;
		for (let [e, t] of this.#s) j(e, t), this.schedule(e);
		this.apply();
		for (var t = Ot = [], n = [], r = kt = []; this.#a.length > 0;) {
			At++ > 1e3 && (this.#b(), Pt());
			for (let e of this.#p()) try {
				this.#h(e, t, n);
			} catch (t) {
				throw zt(e), this.#d() || this.discard(), t;
			}
		}
		if (N = null, r.length > 0) {
			var i = e.ensure();
			for (let e of r) i.schedule(e);
		}
		if (Ot = null, kt = null, this.#d()) {
			this.#y(n), this.#y(t);
			for (let [e, t] of this.#c) Rt(e, t);
			r.length > 0 && N.#m();
			return;
		}
		let a = this.#g();
		if (a) this.#y(n), this.#y(t), a.#v(this);
		else {
			this.#s.clear();
			for (let e of this.#e) e(this);
			this.#e.clear(), Ct = this, It(n), It(t), Ct = null, this.#i?.resolve();
			var o = N;
			this.#n === 0 && (this.#a.length === 0 || o !== null) && this.#b(), o !== null && (Vt.clear(), o.#m());
		}
	}
	#h(e, t, n) {
		e.f ^= _;
		for (var r = e.first; r !== null;) {
			var i = r.f, a = !!(i & 96);
			if (!(a && i & 1024 || i & 8192 || this.#c.has(r)) && r.fn !== null) {
				a ? r.f ^= _ : i & 4 ? t.push(r) : ir(r) && (i & 16 && this.add_dirty_reaction(r, y), ur(r));
				var o = r.first;
				if (o !== null) {
					r = o;
					continue;
				}
			}
			for (; r !== null;) {
				var s = r.next;
				if (s !== null) {
					r = s;
					break;
				}
				r = r.parent;
			}
		}
	}
	#g() {
		for (var e = this.prev; e !== null; e = e.prev) if (!e.is_fork && this.#_(e)) return e;
		return null;
	}
	#_(e) {
		for (let [t, [, n]] of this.current) if (!n && e.current.has(t)) return !0;
		return !1;
	}
	#v(e) {
		for (let [t, n] of e.current) !this.previous.has(t) && e.previous.has(t) && this.previous.set(t, e.previous.get(t)), this.current.set(t, n);
		for (let [t, n] of e.async_deriveds) {
			let e = this.async_deriveds.get(t);
			e && n.promise.then(e.resolve).catch(e.reject);
		}
		e.async_deriveds.clear(), this.transfer_reactions(e.#s);
		let t = (e) => {
			var n = e.reactions;
			if (n !== null && !(e.f & 2 && !(e.f & 6144))) for (let e of n) {
				var r = e.f;
				if (r & 2) t(e);
				else {
					var i = e;
					r & 4194320 && !this.async_deriveds.has(i) && (this.#s.delete(i), j(i, v), this.schedule(i));
				}
			}
		};
		for (let e of this.current.keys()) t(e);
		this.oncommit(() => e.discard()), e.#b(), N = this, this.#m();
	}
	#y(e) {
		for (var t = 0; t < e.length; t += 1) nt(e[t], this.#s);
	}
	capture(e, t, n = !1) {
		e.v !== C && !this.previous.has(e) && this.previous.set(e, e.v), e.f & 8388608 || (this.current.set(e, [t, n]), wt?.set(e, t)), this.is_fork || (e.v = t);
	}
	activate() {
		N = this;
	}
	deactivate() {
		N = null, wt = null;
	}
	flush() {
		try {
			Dt = !0, N = this, this.#m();
		} finally {
			At = 0, Tt = null, Ot = null, kt = null, Dt = !1, N = null, wt = null, Vt.clear();
		}
	}
	discard() {
		for (let e of this.#t) e(this);
		this.#t.clear();
		for (let e of this.async_deriveds.values()) e.reject(mt);
		this.#b(), this.#i?.resolve();
	}
	register_created_effect(e) {
		this.#o.push(e);
	}
	increment(e, t) {
		if (this.#n += 1, e) {
			let e = this.#r.get(t) ?? 0;
			this.#r.set(t, e + 1);
		}
	}
	decrement(e, t) {
		if (--this.#n, e) {
			let e = this.#r.get(t) ?? 0;
			e === 1 ? this.#r.delete(t) : this.#r.set(t, e - 1);
		}
		this.#u || (this.#u = !0, Qe(() => {
			this.#u = !1, this.linked && this.flush();
		}));
	}
	transfer_reactions(e) {
		for (let [t, n] of e) this.add_dirty_reaction(t, n);
		e.clear();
	}
	add_dirty_reaction(e, t) {
		(t === 2048 || this.#s.get(e) !== 2048) && this.#s.set(e, t);
	}
	oncommit(e) {
		this.#e.add(e);
	}
	ondiscard(e) {
		this.#t.add(e);
	}
	settled() {
		return (this.#i ??= m()).promise;
	}
	static ensure() {
		if (N === null) {
			let t = N = new e();
			!Dt && !Et && Qe(() => {
				t.started || t.flush();
			});
		}
		return N;
	}
	apply() {
		wt = null;
	}
	schedule(e) {
		Tt = e, e.b?.is_pending && e.f & 16777228 && !(e.f & 32768) ? e.b.defer_effect(e) : this.#a.push(e);
	}
	#b() {
		if (this.linked) {
			var e = this.prev, t = this.next;
			e === null || (e.next = t), t === null ? St = e : t.prev = e, this.linked = !1;
		}
	}
};
function Nt(e) {
	var t = Et, n = Ct;
	Ct = null, Et = !0;
	try {
		var r;
		for (e && (Nt(), r = e());;) {
			if ($e(), N === null) return r;
			N.flush();
		}
	} finally {
		Et = t, Ct = n;
	}
}
function Pt() {
	try {
		Be();
	} catch (e) {
		hn(e, Tt);
	}
}
var Ft = null;
function It(e) {
	var t = e.length;
	if (t !== 0) {
		for (var n = 0; n < t;) {
			var r = e[n++];
			if (!(r.f & 24576) && ir(r) && (Ft = /* @__PURE__ */ new Set(), ur(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Fn(r), Ft?.size > 0)) {
				Vt.clear();
				for (let e of Ft) {
					if (e.f & 24576) continue;
					let t = [e], n = e.parent;
					for (; n !== null;) Ft.has(n) && (Ft.delete(n), t.push(n)), n = n.parent;
					for (let e = t.length - 1; e >= 0; e--) {
						let n = t[e];
						n.f & 24576 || ur(n);
					}
				}
				Ft.clear();
			}
		}
		Ft = null;
	}
}
function Lt(e) {
	N.schedule(e);
}
function Rt(e, t) {
	if (!(e.f & 32 && e.f & 1024)) {
		e.f & 2048 ? t.d.push(e) : e.f & 4096 && t.m.push(e), j(e, _);
		for (var n = e.first; n !== null;) Rt(n, t), n = n.next;
	}
}
function zt(e) {
	j(e, _);
	for (var t = e.first; t !== null;) zt(t), t = t.next;
}
// ui/node_modules/svelte/src/internal/client/reactivity/sources.js
var Bt = /* @__PURE__ */ new Set(), Vt = /* @__PURE__ */ new Map(), Ht = !1;
function Ut(e, t) {
	return {
		f: 0,
		v: e,
		reactions: null,
		equals: je,
		rv: 0,
		wv: 0
	};
}
/*#__NO_SIDE_EFFECTS__*/
function P(e, t) {
	let n = Ut(e, t);
	return Jn(n), n;
}
/*#__NO_SIDE_EFFECTS__*/
function Wt(e, t = !1, n = !0) {
	let r = Ut(e);
	return t || (r.equals = Ne), r;
}
function F(e, t, n = !1) {
	return V !== null && (!Wn || V.f & 131072) && Ye() && V.f & 4325394 && (qn === null || !qn.has(e)) && We(), qt(e, n ? I(t) : t, kt);
}
var Gt = null, Kt = 0;
function qt(e, t, n = null) {
	if (!e.equals(t)) {
		Hn ? Vt.set(e, t) : Vt.has(e) || Vt.set(e, e.v);
		var r = Mt.ensure();
		if (r.capture(e, t), e.f & 2) {
			let t = e;
			e.f & 2048 && vt(t), wt === null && tt(t);
		}
		e.wv = rr(), Gt = null, Kt = 0, Zt(e, v, n), Gt = null, Ye() && H !== null && H.f & 1024 && !(H.f & 96) && (Zn === null ? Qn([e]) : Zn.push(e)), !r.is_fork && Bt.size > 0 && !Ht && Jt();
	}
	return t;
}
function Jt() {
	Ht = !1;
	for (let e of Bt) {
		e.f & 1024 && j(e, y);
		let t;
		try {
			t = ir(e);
		} catch {
			t = !0;
		}
		t && ur(e);
	}
	Bt.clear();
}
function Yt(e, t = 1) {
	var n = U(e), r = t === 1 ? n++ : n--;
	return F(e, n), r;
}
function Xt(e) {
	F(e, e.v + 1);
}
function Zt(e, t, n) {
	var r = e.reactions;
	if (r !== null) {
		var i = Ye(), a = r.length;
		if (Kt += a, Kt > 1e5 && Gt === null && (Gt = /* @__PURE__ */ new Set()), Gt !== null) {
			if (Gt.has(e)) return;
			Gt.add(e);
		}
		for (var o = 0; o < a; o++) {
			var s = r[o], c = s.f;
			if (i || s !== H) {
				var l = (c & v) === 0;
				if (l && j(s, t), c & 131072) Bt.add(s);
				else if (c & 2) {
					var u = s;
					wt?.delete(u), Zt(u, y, n);
				} else if (l) {
					var d = s;
					c & 16 && Ft !== null && Ft.add(d), n === null ? Lt(d) : n.push(d);
				}
			}
		}
	}
}
function I(t) {
	if (typeof t != "object" || !t || ce in t || le in t) return t;
	let n = l(t);
	if (n !== s && n !== c) return t;
	var r = /* @__PURE__ */ new Map(), i = e(t), o = /* @__PURE__ */ P(0), u = null, d = tr, f = (e) => {
		if (tr === d) return e();
		var t = V, n = tr;
		Gn(null), nr(d);
		var r = e();
		return Gn(t), nr(n), r;
	};
	return i && r.set("length", /* @__PURE__ */ P(t.length, u)), new Proxy(t, {
		defineProperty(e, t, n) {
			"value" in n && n.configurable !== !1 && n.enumerable !== !1 && n.writable !== !1 || He();
			var i = r.get(t);
			return i === void 0 ? f(() => {
				var e = /* @__PURE__ */ P(n.value, u);
				return r.set(t, e), e;
			}) : F(i, n.value, !0), !0;
		},
		deleteProperty(e, t) {
			var n = r.get(t);
			if (n === void 0) {
				if (t in e) {
					let e = f(() => /* @__PURE__ */ P(C, u));
					r.set(t, e), Xt(o);
				}
			} else F(n, C), Xt(o);
			return !0;
		},
		get(e, n, i) {
			if (n === ce) return t;
			var o = r.get(n), s = n in e;
			if (o === void 0 && (!s || a(e, n)?.writable) && (o = f(() => /* @__PURE__ */ P(I(s ? e[n] : C), u)), r.set(n, o)), o !== void 0) {
				var c = U(o);
				return c === C ? void 0 : c;
			}
			return Reflect.get(e, n, i);
		},
		getOwnPropertyDescriptor(e, t) {
			this.has?.(e, t);
			var n = Reflect.getOwnPropertyDescriptor(e, t), i = r.get(t);
			if (i !== void 0) {
				var a = U(i);
				if (a === C) return;
				if (n && "value" in n) n.value = a;
				else return {
					enumerable: !0,
					configurable: !0,
					value: a,
					writable: !0
				};
			}
			return n;
		},
		has(e, t) {
			if (t === ce) return !0;
			var n = r.get(t), i = n !== void 0 && n.v !== C || Reflect.has(e, t);
			return (n !== void 0 || (H !== null || V !== null) && (!i || a(e, t)?.writable)) && (n === void 0 && (n = f(() => /* @__PURE__ */ P(i ? I(e[t]) : C, u)), r.set(t, n)), U(n) === C) ? !1 : i;
		},
		set(e, t, n, s) {
			var c = r.get(t), l = t in e;
			if (i && t === "length") for (var d = n; d < c.v; d += 1) {
				var p = r.get(d + "");
				p === void 0 ? d in e && (p = f(() => /* @__PURE__ */ P(C, u)), r.set(d + "", p)) : F(p, C);
			}
			if (c === void 0) (!l || a(e, t)?.writable) && (c = f(() => /* @__PURE__ */ P(void 0, u)), F(c, I(n)), r.set(t, c));
			else {
				l = c.v !== C;
				var m = f(() => I(n));
				F(c, m);
			}
			var h = Reflect.getOwnPropertyDescriptor(e, t);
			if (h?.set && h.set.call(s, n), !l) {
				if (i && typeof t == "string") {
					var g = r.get("length"), _ = Number(t);
					Number.isInteger(_) && _ >= g.v && F(g, _ + 1);
				}
				Xt(o);
			}
			return !0;
		},
		ownKeys(e) {
			U(o);
			var t = Reflect.ownKeys(e).filter((e) => {
				var t = r.get(e);
				return t === void 0 || t.v !== C;
			});
			for (var [n, i] of r) i.v !== C && !(n in e) && t.push(n);
			return t;
		},
		setPrototypeOf() {
			Ue();
		}
	});
}
function Qt(e) {
	try {
		if (typeof e == "object" && e && ce in e) return e[ce];
	} catch {}
	return e;
}
function $t(e, t) {
	return Object.is(Qt(e), Qt(t));
}
var en, tn, nn, rn;
function an() {
	if (en === void 0) {
		en = window, tn = /Firefox/.test(navigator.userAgent);
		var e = Element.prototype, t = Node.prototype, n = Text.prototype;
		nn = a(t, "firstChild").get, rn = a(t, "nextSibling").get, u(e) && (e[pe] = void 0, e[fe] = null, e[me] = void 0, e.__e = void 0), u(n) && (n[he] = void 0);
	}
}
function on(e = "") {
	return document.createTextNode(e);
}
/*@__NO_SIDE_EFFECTS__*/
function sn(e) {
	return nn.call(e);
}
/*@__NO_SIDE_EFFECTS__*/
function cn(e) {
	return rn.call(e);
}
function L(e, t) {
	if (!T) return /* @__PURE__ */ sn(e);
	var n = /* @__PURE__ */ sn(E);
	if (n === null) n = E.appendChild(on());
	else if (t && n.nodeType !== 3) {
		var r = on();
		return n?.before(r), De(r), r;
	}
	return t && pn(n), De(n), n;
}
function ln(e, t = !1) {
	if (!T) {
		var n = /* @__PURE__ */ sn(e);
		return n instanceof Comment && n.data === "" ? /* @__PURE__ */ cn(n) : n;
	}
	if (t) {
		if (E?.nodeType !== 3) {
			var r = on();
			return E?.before(r), De(r), r;
		}
		pn(E);
	}
	return E;
}
function R(e, t = !1) {
	if (!T) return /* @__PURE__ */ sn(e);
	var n = L(e, t);
	return D(e), n;
}
function z(e, t = 1, n = !1) {
	let r = T ? E : e;
	for (var i; t--;) i = r, r = /* @__PURE__ */ cn(r);
	if (!T) return r;
	if (n) {
		if (r?.nodeType !== 3) {
			var a = on();
			return r === null ? i?.after(a) : r.before(a), De(a), a;
		}
		pn(r);
	}
	return De(r), r;
}
function un(e) {
	e.textContent = "";
}
function dn() {
	return !1;
}
function fn(e, t, n) {
	return t == null || t === "http://www.w3.org/1999/xhtml" ? n ? document.createElement(e, { is: n }) : document.createElement(e) : n ? document.createElementNS(t, e, { is: n }) : document.createElementNS(t, e);
}
function pn(e) {
	if (e.nodeValue.length < 65536) return;
	let t = e.nextSibling;
	for (; t !== null && t.nodeType === 3;) t.remove(), e.nodeValue += t.nodeValue, t = e.nextSibling;
}
function mn(e) {
	var t = H;
	if (t === null) return V.f |= se, e;
	if (!(t.f & 32768) && !(t.f & 4)) throw e;
	hn(e, t);
}
function hn(e, t) {
	if (e === ye) throw e;
	if (!(t !== null && t.f & 16384)) {
		for (; t !== null;) {
			if (t.f & 128 && !(t.f & 33570816)) {
				if (!(t.f & 32768)) throw e;
				try {
					t.b.error(e);
					return;
				} catch (t) {
					e = t;
				}
			}
			t = t.parent;
		}
		throw e;
	}
}
// ui/node_modules/svelte/src/internal/client/reactivity/effects.js
function gn(e) {
	H === null && (V === null && ze(e), Re()), Hn && Le(e);
}
function _n(e, t) {
	var n = t.last;
	n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function vn(e, t) {
	var n = H;
	n !== null && n.f & 8192 && (e |= b);
	var r = {
		ctx: A,
		deps: null,
		nodes: null,
		f: e | v | 512,
		first: null,
		fn: t,
		last: null,
		next: null,
		parent: n,
		b: n && n.b,
		prev: null,
		teardown: null,
		wv: 0,
		ac: null
	};
	N?.register_created_effect(r);
	var i = r;
	if (e & 4) Ot === null ? Mt.ensure().schedule(r) : Ot.push(r);
	else if (t !== null) {
		try {
			ur(r);
		} catch (e) {
			throw Nn(r), e;
		}
		i.deps === null && i.teardown === null && i.nodes === null && i.first === i.last && !(i.f & 524288) && (i = i.first, e & 16 && e & 65536 && i !== null && (i.f |= S));
	}
	if (i !== null && (i.parent = n, n !== null && _n(i, n), V !== null && V.f & 2 && !(e & 64))) {
		var a = V;
		(a.effects ??= []).push(i);
	}
	return r;
}
function yn() {
	return V !== null && !Wn;
}
function bn(e) {
	let t = vn(8, null);
	return j(t, _), t.teardown = e, t;
}
function xn(e) {
	gn("$effect");
	var t = H.f;
	if (!V && t & 32 && A !== null && !A.i) {
		var n = A;
		(n.e ??= []).push(e);
	} else return Sn(e);
}
function Sn(e) {
	return vn(4 | re, e);
}
function Cn(e) {
	Mt.ensure();
	let t = vn(64 | ne, e);
	return (e = {}) => new Promise((n) => {
		e.outro ? In(t, () => {
			Nn(t), n(void 0);
		}) : (Nn(t), n(void 0));
	});
}
function wn(e) {
	return vn(4, e);
}
function Tn(e) {
	return vn(oe | ne, e);
}
function En(e, t = 0) {
	return vn(8 | t, e);
}
function B(e, t = [], n = [], r = []) {
	lt(r, t, n, (t) => {
		vn(8, () => {
			e(...t.map(U));
		});
	});
}
function Dn(e, t = 0) {
	return vn(16 | t, e);
}
function On(e, t = 0) {
	return vn(g | t, e);
}
function kn(e) {
	return vn(32 | ne, e);
}
function An(e) {
	var t = e.teardown;
	if (t !== null) {
		let n = Hn, r = V;
		Un(!0), Gn(null);
		try {
			t.call(null);
		} catch (t) {
			hn(t, e.parent);
		} finally {
			Un(n), Gn(r);
		}
	}
}
function jn(e, t = !1) {
	var n = e.first;
	for (e.first = e.last = null; n !== null;) {
		let e = n.ac;
		e !== null && st(() => {
			e.abort(_e);
		});
		var r = n.next;
		n.f & 64 ? n.parent = null : Nn(n, t), n = r;
	}
}
function Mn(e) {
	for (var t = e.first; t !== null;) {
		var n = t.next;
		t.f & 32 || Nn(t), t = n;
	}
}
function Nn(e, t = !0) {
	var n = !1;
	(t || e.f & 262144) && e.nodes !== null && e.nodes.end !== null && (Pn(e.nodes.start, e.nodes.end), n = !0), e.f |= te, jn(e, t && !n), lr(e, 0);
	var r = e.nodes && e.nodes.t;
	if (r !== null) for (let e of r) e.stop();
	An(e), e.f ^= te, e.f |= x;
	var i = e.parent;
	i !== null && i.first !== null && Fn(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Pn(e, t) {
	for (; e !== null;) {
		var n = e === t ? null : /* @__PURE__ */ cn(e);
		e.remove(), e = n;
	}
}
function Fn(e) {
	var t = e.parent, n = e.prev, r = e.next;
	n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function In(e, t, n = !0) {
	var r = [];
	e.f |= 256, Ln(e, r, !0);
	var i = () => {
		n && Nn(e), t && t();
	}, a = r.length;
	if (a > 0) {
		var o = () => --a || i();
		for (var s of r) s.out(o);
	} else i();
}
function Ln(e, t, n) {
	if (!(e.f & 8192)) {
		e.f ^= b;
		var r = e.nodes && e.nodes.t;
		if (r !== null) for (let e of r) (e.is_global || n) && t.push(e);
		for (var i = e.first; i !== null;) {
			var a = i.next;
			if (!(i.f & 64)) {
				var o = !!(i.f & 65536) || !!(i.f & 32) && !!(e.f & 16);
				Ln(i, t, o ? n : !1);
			}
			i = a;
		}
	}
}
function Rn(e) {
	e.f &= -257, zn(e, !0);
}
function zn(e, t) {
	if (!(e.f & 256) && e.f & 8192) {
		e.f ^= b, e.f & 1024 || (j(e, v), Mt.ensure().schedule(e));
		for (var n = e.first; n !== null;) {
			var r = n.next, i = !!(n.f & 65536) || !!(n.f & 32);
			zn(n, i ? t : !1), n = r;
		}
		var a = e.nodes && e.nodes.t;
		if (a !== null) for (let e of a) (e.is_global || t) && e.in();
	}
}
function Bn(e, t) {
	if (e.nodes) for (var n = e.nodes.start, r = e.nodes.end; n !== null;) {
		var i = n === r ? null : /* @__PURE__ */ cn(n);
		t.append(n), n = i;
	}
}
// ui/node_modules/svelte/src/internal/client/legacy.js
var Vn = null, Hn = !1;
function Un(e) {
	Hn = e;
}
var V = null, Wn = !1;
function Gn(e) {
	V = e;
}
var H = null;
function Kn(e) {
	H = e;
}
var qn = null;
function Jn(e) {
	V !== null && (V.f & 2097152 || V.f & 2) && (qn ??= /* @__PURE__ */ new Set()).add(e);
}
var Yn = null, Xn = 0, Zn = null;
function Qn(e) {
	Zn = e;
}
var $n = 1, er = 0, tr = er;
function nr(e) {
	tr = e;
}
function rr() {
	return ++$n;
}
function ir(e) {
	var t = e.f;
	if (t & 2048) return !0;
	if (t & 4096) {
		for (var n = e.deps, r = n.length, i = 0; i < r; i++) {
			var a = n[i];
			if (ir(a) && yt(a), a.wv > e.wv) return !0;
		}
		t & 512 && wt === null && j(e, _);
	}
	return !1;
}
function ar(e, t, n = !0) {
	var r = e.reactions;
	if (r !== null && !(qn !== null && qn.has(e))) for (var i = 0; i < r.length; i++) {
		var a = r[i];
		a.f & 2 ? ar(a, t, !1) : t === a && (n ? j(a, v) : a.f & 1024 && j(a, y), Lt(a));
	}
}
function or(e) {
	var t = Yn, n = Xn, r = Zn, i = V, a = qn, o = A, s = Wn, c = tr, l = e.f;
	Yn = null, Xn = 0, Zn = null, V = l & 96 ? null : e, qn = null, Ge(e.ctx), Wn = !1, tr = ++er, e.ac !== null && (st(() => {
		e.ac.abort(_e);
	}), e.ac = null);
	try {
		e.f |= ae;
		var u = e.fn, d = u();
		e.f |= ee;
		var f = sr(e);
		if (Ye() && Zn !== null && !Wn && f !== null && !(e.f & 6146)) for (var p = 0; p < Zn.length; p++) ar(Zn[p], e);
		if (i !== null && i !== e) {
			if (er++, i.deps !== null) for (let e = 0; e < n; e += 1) i.deps[e].rv = er;
			if (t !== null) for (let e of t) e.rv = er;
			Zn !== null && (r === null ? r = Zn : r.push(...Zn));
		}
		return e.f & 8388608 && (e.f ^= se), d;
	} catch (t) {
		return sr(e), mn(t);
	} finally {
		e.f ^= ae, Yn = t, Xn = n, Zn = r, V = i, qn = a, Ge(o), Wn = s, tr = c;
	}
}
function sr(e) {
	var t = e.deps, n = N?.is_fork;
	if (Yn !== null) {
		var r;
		if (n || lr(e, Xn), t !== null && Xn > 0) for (t.length = Xn + Yn.length, r = 0; r < Yn.length; r++) t[Xn + r] = Yn[r];
		else e.deps = t = Yn;
		if (yn() && e.f & 512) for (r = Xn; r < t.length; r++) (t[r].reactions ??= []).push(e);
	} else !n && t !== null && Xn < t.length && (lr(e, Xn), t.length = Xn);
	return t;
}
function cr(e, r) {
	let i = r.reactions;
	if (i !== null) {
		var a = t.call(i, e);
		if (a !== -1) {
			var o = i.length - 1;
			o === 0 ? i = r.reactions = null : (i[a] = i[o], i.pop());
		}
	}
	if (i === null && r.f & 2 && (Yn === null || !n.call(Yn, r))) {
		var s = r;
		s.f & 512 && (s.f ^= 512), s.v !== C && tt(s), s.ac !== null && st(() => {
			s.ac.abort(_e), s.ac = null, j(s, v);
		}), bt(s), lr(s, 0);
	}
}
function lr(e, t) {
	var n = e.deps;
	if (n !== null) for (var r = t; r < n.length; r++) cr(e, n[r]);
}
function ur(e) {
	var t = e.f;
	if (!(t & 16384)) {
		j(e, _);
		var n = H;
		H = e;
		try {
			t & 16777232 ? Mn(e) : jn(e), An(e);
			var r = or(e);
			e.teardown = typeof r == "function" ? r : null, e.wv = $n;
		} finally {
			H = n;
		}
	}
}
async function dr() {
	await Promise.resolve(), Nt();
}
function U(e) {
	var t = !!(e.f & 2);
	if (Vn?.add(e), V !== null && !Wn && !(H !== null && H.f & 16384) && (qn === null || !qn.has(e))) {
		var r = V.deps;
		if (V.f & 2097152) e.rv < er && (e.rv = er, Yn === null && r !== null && r[Xn] === e ? Xn++ : Yn === null ? Yn = [e] : Yn.push(e));
		else {
			V.deps ??= [], n.call(V.deps, e) || V.deps.push(e);
			var i = e.reactions;
			i === null ? e.reactions = [V] : n.call(i, V) || i.push(V);
		}
	}
	if (Hn && Vt.has(e)) return Vt.get(e);
	if (t) {
		var a = e;
		if (Hn) {
			var o = a.v;
			return (!(a.f & 1024) && a.reactions !== null || pr(a)) && (o = vt(a)), Vt.set(a, o), o;
		}
		var s = !(a.f & 512) && !Wn && V !== null && !!(V.f & 512), c = (a.f & ee) === 0;
		ir(a) && (s && (a.f |= 512), yt(a)), s && !c && (xt(a), fr(a));
	}
	if (wt?.has(e)) return wt.get(e);
	if (e.f & 8388608) throw e.v;
	return e.v;
}
function fr(e) {
	if (e.f |= 512, e.deps !== null) for (let r of e.deps) {
		var t = r.reactions;
		t === null ? r.reactions = [e] : n.call(t, e) || t.push(e), r.f & 2 && !(r.f & 512) && (xt(r), fr(r));
	}
}
function pr(e) {
	if (e.v === C) return !0;
	if (e.deps === null) return !1;
	for (let t of e.deps) if (Vt.has(t) || t.f & 2 && pr(t)) return !0;
	return !1;
}
function W(e) {
	var t = Wn;
	try {
		return Wn = !0, e();
	} finally {
		Wn = t;
	}
}
function mr(e) {
	if (!(typeof e != "object" || !e || e instanceof EventTarget)) {
		if (ce in e) hr(e);
		else if (!Array.isArray(e)) for (let t in e) {
			let n = e[t];
			typeof n == "object" && n && ce in n && hr(n);
		}
	}
}
function hr(e, t = /* @__PURE__ */ new Set()) {
	if (typeof e == "object" && e && !(e instanceof EventTarget) && !t.has(e)) {
		t.add(e), e instanceof Date && e.getTime();
		for (let n in e) try {
			hr(e[n], t);
		} catch {}
		let n = l(e);
		if (n !== Object.prototype && n !== Array.prototype && n !== Map.prototype && n !== Set.prototype && n !== Date.prototype) {
			let t = o(n);
			for (let n in t) {
				let r = t[n].get;
				if (r) try {
					r.call(e);
				} catch {}
			}
		}
	}
}
function gr(e) {
	return e.endsWith("capture") && e !== "gotpointercapture" && e !== "lostpointercapture";
}
var _r = [
	"beforeinput",
	"click",
	"change",
	"dblclick",
	"contextmenu",
	"focusin",
	"focusout",
	"input",
	"keydown",
	"keyup",
	"mousedown",
	"mousemove",
	"mouseout",
	"mouseover",
	"mouseup",
	"pointerdown",
	"pointermove",
	"pointerout",
	"pointerover",
	"pointerup",
	"touchend",
	"touchmove",
	"touchstart"
];
function vr(e) {
	return _r.includes(e);
}
var yr = /* @__PURE__ */ "allowfullscreen.async.autofocus.autoplay.checked.controls.default.disabled.formnovalidate.indeterminate.inert.ismap.loop.multiple.muted.nomodule.novalidate.open.playsinline.readonly.required.reversed.seamless.selected.webkitdirectory.defer.disablepictureinpicture.disableremoteplayback".split("."), br = {
	formnovalidate: "formNoValidate",
	ismap: "isMap",
	nomodule: "noModule",
	playsinline: "playsInline",
	readonly: "readOnly",
	defaultvalue: "defaultValue",
	defaultchecked: "defaultChecked",
	srcobject: "srcObject",
	novalidate: "noValidate",
	allowfullscreen: "allowFullscreen",
	disablepictureinpicture: "disablePictureInPicture",
	disableremoteplayback: "disableRemotePlayback"
};
function xr(e) {
	return e = e.toLowerCase(), br[e] ?? e;
}
[...yr];
var Sr = ["touchstart", "touchmove"];
function Cr(e) {
	return Sr.includes(e);
}
// ui/node_modules/svelte/src/internal/client/dev/css.js
var wr = Symbol("events"), Tr = /* @__PURE__ */ new Set(), Er = /* @__PURE__ */ new Set();
function Dr(e, t, n, r = {}) {
	function i(e) {
		if (r.capture || Mr.call(t, e), !e.cancelBubble) return st(() => n?.call(this, e));
	}
	return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? (i.__removed = !1, Qe(() => {
		i.__removed || t.addEventListener(e, i, r);
	})) : t.addEventListener(e, i, r), i;
}
function Or(e, t, n, r, i) {
	var a = {
		capture: r,
		passive: i
	}, o = Dr(e, t, n, a);
	(t === document.body || t === window || t === document || t instanceof HTMLMediaElement) && bn(() => {
		o.__removed = !0, t.removeEventListener(e, o, a);
	});
}
function G(e, t, n) {
	(t[wr] ??= {})[e] = n;
}
function kr(e) {
	for (var t = 0; t < e.length; t++) Tr.add(e[t]);
	for (var n of Er) n(e);
}
var Ar = null, jr = !1;
function Mr(e) {
	var t = this, n = t.ownerDocument, r = e.type, a = e.composedPath?.() || [], o = a[0] || e.target;
	Ar = e, jr || (jr = !0, setTimeout(() => {
		jr = !1, Ar = null;
	}));
	var s = 0, c = Ar === e && e[wr];
	if (c) {
		var l = a.indexOf(c);
		if (l !== -1 && (t === document || t === window)) {
			e[wr] = t;
			return;
		}
		var u = a.indexOf(t);
		if (u === -1) return;
		l <= u && (s = l);
	}
	if (o = a[s] || e.target, o !== t) {
		i(e, "currentTarget", {
			configurable: !0,
			get() {
				return o || n;
			}
		});
		var d = V, f = H;
		Gn(null), Kn(null);
		try {
			for (var p, m = []; o !== null && o !== t;) {
				try {
					var h = o[wr]?.[r];
					h == null || o.disabled && e.target !== o || h.call(o, e);
				} catch (e) {
					p ? m.push(e) : p = e;
				}
				if (e.cancelBubble) break;
				s++, o = s < a.length ? a[s] : null;
			}
			if (p) {
				for (let e of m) queueMicrotask(() => {
					throw e;
				});
				throw p;
			}
		} finally {
			e[wr] = t, delete e.currentTarget, Gn(d), Kn(f);
		}
	}
}
// ui/node_modules/svelte/src/internal/client/dom/reconciler.js
var Nr = globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", { createHTML: (e) => e });
function Pr(e) {
	return Nr?.createHTML(e) ?? e;
}
function Fr(e) {
	var t = fn("template");
	return t.innerHTML = Pr(e.replaceAll("<!>", "<!---->")), t.content;
}
// ui/node_modules/svelte/src/internal/client/dom/template.js
function Ir(e, t) {
	var n = H;
	n.nodes === null && (n.nodes = {
		start: e,
		end: t,
		a: null,
		t: null
	});
}
/*#__NO_SIDE_EFFECTS__*/
function K(e, t) {
	var n = !!(t & 1), r = !!(t & 2), i, a = !e.startsWith("<!>");
	return () => {
		if (T) return Ir(E, null), E;
		i === void 0 && (i = Fr(a ? e : "<!>" + e), n || (i = /* @__PURE__ */ sn(i)));
		var t = r || tn ? document.importNode(i, !0) : i.cloneNode(!0);
		if (n) {
			var o = /* @__PURE__ */ sn(t), s = t.lastChild;
			Ir(o, s);
		} else Ir(t, t);
		return t;
	};
}
function Lr() {
	if (T) return Ir(E, null), E;
	var e = document.createDocumentFragment(), t = document.createComment(""), n = on();
	return e.append(t, n), Ir(t, n), e;
}
function q(e, t) {
	if (T) {
		var n = H;
		n.f & 32768 && n.nodes.end !== null || (n.nodes.end = E), Oe();
	} else e !== null && e.before(t);
}
// ui/node_modules/svelte/src/reactivity/create-subscriber.js
function Rr(e) {
	let t = 0, n = Ut(0), r;
	return () => {
		yn() && (U(n), En(() => (t === 0 && (r = W(() => e(() => Xt(n)))), t += 1, () => {
			Qe(() => {
				--t, t === 0 && (r?.(), r = void 0, Xt(n));
			});
		})));
	};
}
// ui/node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var zr = S | ne;
function Br(e, t, n, r) {
	new Vr(e, t, n, r);
}
var Vr = class {
	parent;
	is_pending = !1;
	transform_error;
	#e;
	#t = T ? E : null;
	#n;
	#r;
	#i;
	#a = null;
	#o = null;
	#s = null;
	#c = null;
	#l = 0;
	#u = 0;
	#d = !1;
	#f = /* @__PURE__ */ new Map();
	#p = null;
	#m = Rr(() => (this.#p = Ut(this.#l), () => {
		this.#p = null;
	}));
	constructor(e, t, n, r) {
		this.#e = e, this.#n = t, this.#r = (e) => {
			var t = H;
			t.b = this, t.f |= 128, n(e);
		}, this.parent = H.b, this.transform_error = r ?? this.parent?.transform_error ?? ((e) => e), this.#i = Dn(() => {
			if (T) {
				let e = O(this.#t);
				Oe();
				let t = e === "[!";
				if (e.startsWith("[?")) {
					let t = JSON.parse(e.slice(2));
					this.#g(t);
				} else t ? this.#y() : this.#h();
			} else this.#b();
		}, zr), T && (this.#e = E);
	}
	#h() {
		try {
			this.#a = kn(() => this.#r(this.#e));
		} catch (e) {
			this.error(e);
		}
	}
	#g(e) {
		let t = this.#n.failed, { reset: n, invoke_onerror: r } = this.#_(e);
		Qe(r), t && (this.#s = kn(() => {
			t(this.#e, () => e, () => n);
		}));
	}
	#_(e) {
		var t = !1, n = !1;
		let r = () => {
			this.#v() || (t ? Te() : (t = !0, n && k(), this.#s !== null && In(this.#s, () => {
				this.#s = null;
			}), this.#S(() => {
				this.#b();
			})));
		};
		return {
			reset: r,
			invoke_onerror: () => {
				if (!this.#v()) try {
					n = !0, this.#n.onerror?.(e, r), n = !1;
				} catch (e) {
					hn(e, this.#i && this.#i.parent);
				}
			}
		};
	}
	#v() {
		return (this.#i.f & (x | te)) !== 0;
	}
	#y() {
		let e = this.#n.pending;
		e && (this.is_pending = !0, this.#o = kn(() => e(this.#e)), Qe(() => {
			if (!this.#v()) {
				var e = this.#c = document.createDocumentFragment(), t = on(), n = !1;
				e.append(t), this.#a = this.#S(() => {
					try {
						return kn(() => this.#r(t));
					} catch (e) {
						try {
							this.error(e), n = !0;
						} catch (e) {
							hn(e, this.#i.parent);
						}
						return null;
					}
				}), this.#a === null ? (this.#c = null, n && this.#x(N)) : this.#u === 0 && (this.#e.before(e), this.#c = null, In(this.#o, () => {
					this.#o = null;
				}), this.#x(N));
			}
		}));
	}
	#b() {
		try {
			if (this.is_pending = this.has_pending_snippet(), this.#u = 0, this.#l = 0, this.#a = kn(() => {
				this.#r(this.#e);
			}), this.#u > 0) {
				var e = this.#c = document.createDocumentFragment();
				Bn(this.#a, e);
				let t = this.#n.pending;
				this.#o = kn(() => t(this.#e));
			} else this.#x(N);
		} catch (e) {
			this.error(e);
		}
	}
	#x(e) {
		this.is_pending = !1, e.transfer_reactions(this.#f);
	}
	defer_effect(e) {
		nt(e, this.#f);
	}
	is_rendered() {
		return !this.is_pending && (!this.parent || this.parent.is_rendered());
	}
	has_pending_snippet() {
		return !!this.#n.pending;
	}
	#S(e) {
		var t = H, n = V, r = A;
		Kn(this.#i), Gn(this.#i), Ge(this.#i.ctx);
		try {
			return Mt.ensure(), e();
		} finally {
			Kn(t), Gn(n), Ge(r);
		}
	}
	#C(e, t) {
		this.has_pending_snippet() ? (this.#u += e, this.#u === 0 && (this.#x(t), this.#o && In(this.#o, () => {
			this.#o = null;
		}), this.#c &&= (this.#e.before(this.#c), null))) : this.parent && this.parent.#C(e, t);
	}
	update_pending_count(e, t) {
		this.#C(e, t), this.#l += e, !this.#p || this.#d || (this.#d = !0, Qe(() => {
			this.#d = !1, this.#p && qt(this.#p, this.#l);
		}));
	}
	get_effect_pending() {
		return this.#m(), U(this.#p);
	}
	error(e) {
		if (e === ye || !this.#n.onerror && !this.#n.failed) throw e;
		N?.is_fork ? (this.#a && N.skip_effect(this.#a), this.#o && N.skip_effect(this.#o), this.#s && N.skip_effect(this.#s), N.oncommit(() => {
			this.#v() || this.#w(e);
		})) : this.#w(e);
	}
	#w(e) {
		this.#a &&= (Nn(this.#a), null), this.#o &&= (Nn(this.#o), null), this.#s &&= (Nn(this.#s), null), T && (De(this.#t), ke(), De(Ae()));
		let t = this.#n.failed, n = (e) => {
			if (this.#v()) return;
			let { reset: n, invoke_onerror: r } = this.#_(e);
			r(), t && !this.#v() && (this.#s = this.#S(() => {
				try {
					return kn(() => {
						var r = H;
						r.b = this, r.f |= 128, t(this.#e, () => e, () => n);
					});
				} catch (e) {
					return hn(e, this.#i.parent), null;
				}
			}));
		};
		Qe(() => {
			if (!this.#v()) {
				var t;
				try {
					t = this.transform_error(e);
				} catch (e) {
					hn(e, this.#i && this.#i.parent);
					return;
				}
				typeof t == "object" && t && typeof t.then == "function" ? t.then(n, (e) => hn(e, this.#i && this.#i.parent)) : n(t);
			}
		});
	}
};
function J(e, t) {
	var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
	n !== (e[he] ??= e.nodeValue) && (e[he] = n, e.nodeValue = `${n}`);
}
function Hr(e, t) {
	return Wr(e, t);
}
var Ur = /* @__PURE__ */ new Map();
function Wr(e, { target: t, anchor: n, props: i = {}, events: a, context: o, intro: s = !0, transformError: c }) {
	an();
	var l = void 0, u = Cn(() => {
		var s = n ?? t.appendChild(on());
		Br(s, { pending: () => {} }, (t) => {
			Ke({});
			var n = A;
			if (o && (n.c = o), a && (i.$$events = a), T && Ir(t, null), l = e(t, i) || Je(), T && (H.nodes.end = E, E === null || E.nodeType !== 8 || E.data !== "]")) throw w(), ye;
			qe();
		}, c);
		var u = /* @__PURE__ */ new Set(), d = (e) => {
			for (var n = 0; n < e.length; n++) {
				var r = e[n];
				if (!u.has(r)) {
					u.add(r);
					var i = Cr(r);
					for (let e of [t, document]) {
						var a = Ur.get(e);
						a === void 0 && (a = /* @__PURE__ */ new Map(), Ur.set(e, a));
						var o = a.get(r);
						o === void 0 ? (e.addEventListener(r, Mr, { passive: i }), a.set(r, 1)) : a.set(r, o + 1);
					}
				}
			}
		};
		return d(r(Tr)), Er.add(d), () => {
			for (var e of u) for (let n of [t, document]) {
				var r = Ur.get(n), i = r.get(e);
				--i == 0 ? (n.removeEventListener(e, Mr), r.delete(e), r.size === 0 && Ur.delete(n)) : r.set(e, i);
			}
			Er.delete(d), s !== n && s.parentNode?.removeChild(s);
		};
	});
	return Gr.set(l, u), l;
}
var Gr = /* @__PURE__ */ new WeakMap();
function Kr(e, t) {
	let n = Gr.get(e);
	return n ? (Gr.delete(e), n(t)) : Promise.resolve();
}
// ui/node_modules/svelte/src/internal/client/dom/blocks/branches.js
var qr = class {
	anchor;
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Map();
	#n = /* @__PURE__ */ new Map();
	#r = /* @__PURE__ */ new Set();
	#i = !0;
	constructor(e, t = !0) {
		this.anchor = e, this.#i = t;
	}
	#a = (e) => {
		if (this.#e.has(e)) {
			var t = this.#e.get(e), n = this.#t.get(t);
			if (n) Rn(n), this.#r.delete(t);
			else {
				var r = this.#n.get(t);
				r && (Rn(r.effect), this.#t.set(t, r.effect), this.#n.delete(t), r.fragment.lastChild.remove(), this.anchor.before(r.fragment), n = r.effect);
			}
			for (let [t, n] of this.#e) {
				if (this.#e.delete(t), t === e) break;
				let r = this.#n.get(n);
				r && (Nn(r.effect), this.#n.delete(n));
			}
			for (let [e, r] of this.#t) {
				if (e === t || this.#r.has(e)) continue;
				let i = () => {
					if (Array.from(this.#e.values()).includes(e)) {
						var t = document.createDocumentFragment();
						Bn(r, t), t.append(on()), this.#n.set(e, {
							effect: r,
							fragment: t
						});
					} else Nn(r);
					this.#r.delete(e), this.#t.delete(e);
				};
				this.#i || !n ? (this.#r.add(e), In(r, i, !1)) : i();
			}
		}
	};
	#o = (e) => {
		this.#e.delete(e);
		let t = Array.from(this.#e.values());
		for (let [e, n] of this.#n) t.includes(e) || (Nn(n.effect), this.#n.delete(e));
	};
	ensure(e, t) {
		var n = N, r = dn();
		if (t && !this.#t.has(e) && !this.#n.has(e)) {
			if (r) {
				var i = document.createDocumentFragment(), a = on();
				i.append(a), this.#n.set(e, {
					effect: kn(() => t(a)),
					fragment: i
				});
			} else this.#t.set(e, kn(() => t(this.anchor)));
		}
		if (this.#e.set(n, e), r) {
			for (let [t, r] of this.#t) t === e ? n.unskip_effect(r) : n.skip_effect(r);
			for (let [t, r] of this.#n) t === e ? n.unskip_effect(r.effect) : n.skip_effect(r.effect);
			n.oncommit(this.#a), n.ondiscard(this.#o);
		} else T && (this.anchor = E), this.#a(n);
	}
}, Jr = 0, Yr = 1, Xr = 2;
function Zr(e, t, n, r, i) {
	T && Oe();
	var a = Ye(), o = C, s = a ? Ut(o) : /* @__PURE__ */ Wt(o, !1, !1), c = a ? Ut(o) : /* @__PURE__ */ Wt(o, !1, !1), l = new qr(e);
	Dn(() => {
		var a = N, o = t(), u = !1;
		let d = T && f(o) === (e.data === "[!");
		if (d && (De(Ae()), Ee(!1)), f(o)) {
			var p = ut(), m = !1;
			let e = (e) => {
				if (!u) {
					m = !0, p(!1), N === a && a.deactivate(), Mt.ensure();
					try {
						e();
					} finally {
						dt(!1), Et || Nt();
					}
				}
			};
			o.then((t) => {
				e(() => {
					qt(s, t), l.ensure(Yr, r && ((e) => r(e, s)));
				});
			}, (t) => {
				e(() => {
					if (qt(c, t), l.ensure(Xr, i && ((e) => i(e, c))), !i) throw c.v;
				});
			}), T ? l.ensure(Jr, n) : Qe(() => {
				m || e(() => {
					l.ensure(Jr, n);
				});
			});
		} else qt(s, o), l.ensure(Yr, r && ((e) => r(e, s)));
		return d && Ee(!0), () => {
			u = !0;
		};
	});
}
// ui/node_modules/svelte/src/internal/client/dom/blocks/if.js
function Y(e, t, n = !1) {
	var r;
	T && (r = E, Oe());
	var i = new qr(e), a = n ? S : 0;
	function o(e, t) {
		if (T) {
			var n = O(r);
			if (e !== parseInt(n.substring(1))) {
				var a = Ae();
				De(a), i.anchor = a, Ee(!1), i.ensure(e, t), Ee(!0);
				return;
			}
		}
		i.ensure(e, t);
	}
	Dn(() => {
		var e = !1;
		t((t, n = 0) => {
			e = !0, o(n, t);
		}), e || o(-1, null);
	}, a);
}
// ui/node_modules/svelte/src/internal/client/dom/blocks/key.js
var Qr = Symbol("NaN");
function $r(e, t, n) {
	T && Oe();
	var r = new qr(e), i = !Ye();
	Dn(() => {
		var e = t();
		e !== e && (e = Qr), i && typeof e == "object" && e && (e = {}), r.ensure(e, n);
	});
}
// ui/node_modules/svelte/src/internal/client/dom/blocks/each.js
function ei(e, t) {
	return t;
}
function ti(e, t, n) {
	for (var i = [], a = t.length, o, s = t.length, c = 0; c < a; c++) {
		let n = t[c];
		In(n, () => {
			if (o) {
				if (o.pending.delete(n), o.done.add(n), o.pending.size === 0) {
					var t = e.outrogroups;
					ni(e, r(o.done)), t.delete(o), t.size === 0 && (e.outrogroups = null);
				}
			} else --s;
		}, !1);
	}
	if (s === 0) {
		var l = i.length === 0 && n !== null && e.pending.size === 0;
		if (l) {
			var u = n, d = u.parentNode;
			un(d), d.append(u), e.items.clear();
		}
		ni(e, t, !l);
	} else o = {
		pending: new Set(t),
		done: /* @__PURE__ */ new Set()
	}, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ni(e, t, n = !0) {
	var r;
	if (e.pending.size > 0) {
		r = /* @__PURE__ */ new Set();
		for (let t of e.pending.values()) for (let n of t) r.add(e.items.get(n).e);
	}
	for (var i = 0; i < t.length; i++) {
		var a = t[i];
		r?.has(a) ? (a.f |= ie, Bn(a, document.createDocumentFragment())) : Nn(t[i], n);
	}
}
var ri;
function X(t, n, i, a, o, s = null) {
	var c = t, l = /* @__PURE__ */ new Map();
	if (n & 4) {
		var u = t;
		c = T ? De(/* @__PURE__ */ sn(u)) : u.appendChild(on());
	}
	T && Oe();
	var d = null, f = /* @__PURE__ */ gt(() => {
		var t = i();
		return e(t) ? t : t == null ? [] : r(t);
	}), p = /* @__PURE__ */ new Map(), m = !0;
	function h(e) {
		if (!(_.effect.f & 16384)) {
			_.pending.delete(e);
			var t = U(f);
			_.fallback = d, ai(_, t, c, n, a), d !== null && (t.length === 0 ? d.f & 33554432 ? (d.f ^= ie, si(d, null, c)) : Rn(d) : In(d, () => {
				d = null;
			}));
		}
	}
	function g(e) {
		_.pending.delete(e);
	}
	var _ = {
		effect: Dn(() => {
			var e = U(f), t = e.length;
			let r = !1;
			T && O(c) === "[!" != (t === 0) && (c = Ae(), De(c), Ee(!1), r = !0);
			for (var u = /* @__PURE__ */ new Set(), _ = N, v = dn(), y = 0; y < t; y += 1) {
				T && E.nodeType === 8 && E.data === "]" && (c = E, r = !0, Ee(!1));
				var b = e[y], x = a(b, y), ee = m ? null : l.get(x);
				ee ? (ee.v && qt(ee.v, b), ee.i && qt(ee.i, y), v && _.unskip_effect(ee.e)) : (ee = oi(l, m ? c : ri ??= on(), b, x, y, o, n, i), m || (ee.e.f |= ie), l.set(x, ee)), u.add(x);
			}
			if (t === 0 && s && !d && (m ? d = kn(() => s(c)) : (d = kn(() => s(ri ??= on())), d.f |= ie)), t > u.size && Ie("", "", ""), T && t > 0 && De(Ae()), !m) {
				if (p.set(_, u), v) {
					for (let [e, t] of l) u.has(e) || _.skip_effect(t.e);
					_.oncommit(h), _.ondiscard(g);
				} else h(_);
			}
			r && Ee(!0), U(f);
		}),
		flags: n,
		items: l,
		pending: p,
		outrogroups: null,
		fallback: d
	};
	m = !1, T && (c = E);
}
function ii(e) {
	for (; e !== null && !(e.f & 32);) e = e.next;
	return e;
}
function ai(e, t, n, i, a) {
	var o = !!(i & 8), s = t.length, c = e.items, l = ii(e.effect.first), u, d = null, f, p = [], m = [], h, g, _, v;
	if (o) for (v = 0; v < s; v += 1) h = t[v], g = a(h, v), _ = c.get(g).e, _.f & 33554432 || (_.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(_));
	for (v = 0; v < s; v += 1) {
		if (h = t[v], g = a(h, v), _ = c.get(g).e, e.outrogroups !== null) for (let t of e.outrogroups) t.pending.delete(_), t.done.delete(_);
		if (_.f & 8192 && (Rn(_), o && (_.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(_))), _.f & 33554432) {
			if (_.f ^= ie, _ === l) si(_, null, n);
			else {
				var y = d ? d.next : l;
				_ === e.effect.last && (e.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), ci(e, d, _), ci(e, _, y), si(_, y, n), d = _, p = [], m = [], l = ii(d.next);
				continue;
			}
		}
		if (_ !== l) {
			if (u !== void 0 && u.has(_)) {
				if (p.length < m.length) {
					var b = m[0], x;
					d = b.prev;
					var ee = p[0], te = p[p.length - 1];
					for (x = 0; x < p.length; x += 1) si(p[x], b, n);
					for (x = 0; x < m.length; x += 1) u.delete(m[x]);
					ci(e, ee.prev, te.next), ci(e, d, ee), ci(e, te, b), l = b, d = te, --v, p = [], m = [];
				} else u.delete(_), si(_, l, n), ci(e, _.prev, _.next), ci(e, _, d === null ? e.effect.first : d.next), ci(e, d, _), d = _;
				continue;
			}
			for (p = [], m = []; l !== null && l !== _;) (u ??= /* @__PURE__ */ new Set()).add(l), m.push(l), l = ii(l.next);
			if (l === null) continue;
		}
		_.f & 33554432 || p.push(_), d = _, l = ii(_.next);
	}
	if (e.outrogroups !== null) {
		for (let t of e.outrogroups) t.pending.size === 0 && (ni(e, r(t.done)), e.outrogroups?.delete(t));
		e.outrogroups.size === 0 && (e.outrogroups = null);
	}
	if (l !== null || u !== void 0) {
		var S = [];
		if (u !== void 0) for (_ of u) _.f & 8192 || S.push(_);
		for (; l !== null;) !(l.f & 8192) && l !== e.fallback && S.push(l), l = ii(l.next);
		var ne = S.length;
		if (ne > 0) {
			var re = i & 4 && s === 0 ? n : null;
			if (o) {
				for (v = 0; v < ne; v += 1) S[v].nodes?.a?.measure();
				for (v = 0; v < ne; v += 1) S[v].nodes?.a?.fix();
			}
			ti(e, S, re);
		}
	}
	o && Qe(() => {
		if (f !== void 0) for (_ of f) _.nodes?.a?.apply();
	});
}
function oi(e, t, n, r, i, a, o, s) {
	var c = o & 1 ? o & 16 ? Ut(n) : /* @__PURE__ */ Wt(n, !1, !1) : null, l = o & 2 ? Ut(i) : null;
	return {
		v: c,
		i: l,
		e: kn(() => (a(t, c ?? n, l ?? i, s), () => {
			e.delete(r);
		}))
	};
}
function si(e, t, n) {
	if (e.nodes) for (var r = e.nodes.start, i = e.nodes.end, a = t && !(t.f & 33554432) ? t.nodes.start : n; r !== null;) {
		var o = /* @__PURE__ */ cn(r);
		if (a.before(r), r === i) return;
		r = o;
	}
}
function ci(e, t, n) {
	t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function li(e, t, n = !1, r = !1, i = !1, a = !1) {
	var o = e, s = "";
	if (n) {
		var c = e;
		T && (o = De(/* @__PURE__ */ sn(c)));
	}
	B(() => {
		var e = H;
		if (s === (s = t() ?? "")) T && Oe();
		else if (n && !T) e.nodes = null, c.innerHTML = s, s !== "" && Ir(/* @__PURE__ */ sn(c), c.lastChild);
		else if (e.nodes !== null && (Pn(e.nodes.start, e.nodes.end), e.nodes = null), s !== "") {
			if (T) {
				for (var a = E.data, l = Oe(), u = l; l !== null && (l.nodeType !== 8 || l.data !== "");) u = l, l = /* @__PURE__ */ cn(l);
				if (l === null) throw w(), ye;
				Ir(E, u), o = De(l);
			} else {
				var d = fn(r ? "svg" : i ? "math" : "template", r ? xe : i ? Se : void 0);
				d.innerHTML = s;
				var f = r || i ? d : d.content;
				if (Ir(/* @__PURE__ */ sn(f), f.lastChild), r || i) for (; /* @__PURE__ */ sn(f);) o.before(/* @__PURE__ */ sn(f));
				else o.before(f);
			}
		}
	});
}
// ui/node_modules/svelte/src/internal/client/dom/css.js
function ui(e, t) {
	wn(() => {
		e = H?.parent?.nodes?.start ?? e;
		var n = e.getRootNode(), r = n.host ? n : n.head ?? n.ownerDocument.head;
		if (!r.querySelector("#" + t.hash)) {
			let e = fn("style");
			e.id = t.hash, e.textContent = t.code, r.appendChild(e);
		}
	});
}
// ui/node_modules/svelte/src/internal/client/dom/elements/actions.js
function di(e, t, n) {
	wn(() => {
		var r = W(() => t(e, n?.()) || {});
		if (n && r?.update) {
			var i = !1, a = {};
			En(() => {
				var e = n();
				mr(e), i && Me(a, e) && (a = e, r.update(e));
			}), i = !0;
		}
		if (r?.destroy) return () => r.destroy();
	});
}
// ui/node_modules/svelte/src/internal/client/dom/elements/attachments.js
function fi(e, t) {
	var n = void 0, r;
	On(() => {
		n !== (n = t()) && (r &&= (Nn(r), null), n && (r = kn(() => {
			wn(() => n(e));
		})));
	});
}
// ui/node_modules/clsx/dist/clsx.mjs
function pi(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") {
		if (Array.isArray(e)) {
			var i = e.length;
			for (t = 0; t < i; t++) e[t] && (n = pi(e[t])) && (r && (r += " "), r += n);
		} else for (n in e) e[n] && (r && (r += " "), r += n);
	}
	return r;
}
function mi() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = pi(e)) && (r && (r += " "), r += t);
	return r;
}
// ui/node_modules/svelte/src/internal/shared/attributes.js
function hi(e) {
	return typeof e == "object" ? mi(e) : e ?? "";
}
var gi = [..." 	\n\r\f\xA0\v﻿"];
function _i(e, t, n) {
	var r = e == null ? "" : "" + e;
	if (t && (r = r ? r + " " + t : t), n) {
		for (var i of Object.keys(n)) if (n[i]) r = r ? r + " " + i : i;
		else if (r.length) for (var a = i.length, o = 0; (o = r.indexOf(i, o)) >= 0;) {
			var s = o + a;
			(o === 0 || gi.includes(r[o - 1])) && (s === r.length || gi.includes(r[s])) ? r = (o === 0 ? "" : r.substring(0, o)) + r.substring(s + 1) : o = s;
		}
	}
	return r === "" ? null : r;
}
function vi(e, t = !1) {
	var n = t ? " !important;" : ";", r = "";
	for (var i of Object.keys(e)) {
		var a = e[i];
		a != null && a !== "" && (r += " " + i + ": " + a + n);
	}
	return r;
}
function yi(e) {
	return e[0] !== "-" || e[1] !== "-" ? e.toLowerCase() : e;
}
function bi(e, t) {
	if (t) {
		var n = "", r, i;
		if (Array.isArray(t) ? (r = t[0], i = t[1]) : r = t, e) {
			e = String(e).replaceAll(/\/\*.*?\*\//g, "").trim();
			var a = !1, o = 0, s = !1, c = [];
			r && c.push(...Object.keys(r).map(yi)), i && c.push(...Object.keys(i).map(yi));
			var l = 0, u = -1;
			let t = e.length;
			for (var d = 0; d < t; d++) {
				var f = e[d];
				if (s ? f === "/" && e[d - 1] === "*" && (s = !1) : a ? a === f && (a = !1) : f === "/" && e[d + 1] === "*" ? s = !0 : f === "\"" || f === "'" ? a = f : f === "(" ? o++ : f === ")" && o--, !s && a === !1 && o === 0) {
					if (f === ":" && u === -1) u = d;
					else if (f === ";" || d === t - 1) {
						if (u !== -1) {
							var p = yi(e.substring(l, u).trim());
							if (!c.includes(p)) {
								f !== ";" && d++;
								var m = e.substring(l, d).trim();
								n += " " + m + ";";
							}
						}
						l = d + 1, u = -1;
					}
				}
			}
		}
		return r && (n += vi(r)), i && (n += vi(i, !0)), n = n.trim(), n === "" ? null : n;
	}
	return e == null ? null : String(e);
}
// ui/node_modules/svelte/src/internal/client/dom/elements/class.js
function Z(e, t, n, r, i, a) {
	var o = e[pe];
	if (T || o !== n || o === void 0) {
		var s = _i(n, r, a);
		T && s === e.getAttribute("class") || (s == null ? e.removeAttribute("class") : t ? e.className = s : e.setAttribute("class", s)), e[pe] = n;
	} else if (a && i !== a) for (var c in a) {
		var l = !!a[c];
		(i == null || l !== !!i[c]) && e.classList.toggle(c, l);
	}
	return a;
}
// ui/node_modules/svelte/src/internal/client/dom/elements/style.js
function xi(e, t = {}, n, r) {
	for (var i in n) {
		var a = n[i];
		t[i] !== a && (n[i] == null ? e.style.removeProperty(i) : e.style.setProperty(i, a, r));
	}
}
function Si(e, t, n, r) {
	var i = e[me];
	if (T || i !== t) {
		var a = bi(t, r);
		T && a === e.getAttribute("style") || (a == null ? e.removeAttribute("style") : e.style.cssText = a), e[me] = t;
	} else r && (Array.isArray(r) ? (xi(e, n?.[0], r[0]), xi(e, n?.[1], r[1], "important")) : xi(e, n, r));
	return r;
}
// ui/node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function Ci(e, t) {
	t ? e.hasAttribute("selected") || e.setAttribute("selected", "") : e.removeAttribute("selected");
}
function wi(e, t) {
	var n = !("__defaultValue" in e);
	(n || e.__defaultValue !== t) && (e.__defaultValue = t, Ti(e, !n || "__value" in e));
}
function Ti(t, n) {
	var r = t.__defaultValue, i = t.multiple, a = i ? r ?? [] : null;
	if (!i || e(a)) {
		var o = t.selectedIndex, s = n && i ? new Set(t.selectedOptions) : null;
		for (var c of t.options) {
			var l = Oi(c);
			Ci(c, i ? a.includes(l) : $t(l, r));
		}
		if (n) {
			if (s !== null) for (c of t.options) {
				var u = s.has(c);
				c.selected !== u && (c.selected = u);
			}
			else t.selectedIndex !== o && (t.selectedIndex = o);
		}
	}
}
function Ei(t, n, r = !1) {
	if (t.multiple) {
		if (n == null) return;
		if (!e(n)) return we();
		for (var i of t.options) i.selected = n.includes(Oi(i));
	} else {
		for (i of t.options) if ($t(Oi(i), n)) {
			i.selected = !0;
			return;
		}
		r && n === void 0 || (t.selectedIndex = -1);
	}
}
function Di(e) {
	var t = new MutationObserver((t) => {
		t.every(ki) || ("__defaultValue" in e && Ti(e, !1), "__value" in e && Ei(e, e.__value));
	});
	t.observe(e, {
		childList: !0,
		subtree: !0,
		attributes: !0,
		attributeFilter: ["value"]
	}), bn(() => {
		t.disconnect();
	});
}
function Oi(e) {
	return "__value" in e ? e.__value : e.value;
}
function ki(e) {
	if (e.target.closest("selectedcontent") !== null) return !0;
	if (e.type === "childList") {
		var t = [...e.addedNodes, ...e.removedNodes];
		return t.length > 0 && t.every((e) => e.nodeName === "SELECTEDCONTENT");
	}
	return !1;
}
// ui/node_modules/svelte/src/internal/client/dom/elements/attributes.js
var Ai = Symbol("class"), ji = Symbol("style"), Mi = Symbol("is custom element"), Ni = Symbol("is html"), Pi = ve ? "link" : "LINK", Fi = ve ? "input" : "INPUT", Ii = ve ? "option" : "OPTION", Li = ve ? "select" : "SELECT", Ri = ve ? "progress" : "PROGRESS";
function zi(e) {
	if (T) {
		var t = !1, n = () => {
			if (!t) {
				if (t = !0, e.hasAttribute("value")) {
					var n = e.value;
					Q(e, "value", null), e.value = n;
				}
				if (e.hasAttribute("checked")) {
					var r = e.checked;
					Q(e, "checked", null), e.checked = r;
				}
			}
		};
		e[ge] = n, Qe(n), ot();
	}
}
function Bi(e, t) {
	var n = Ui(e);
	n.checked !== (n.checked = t ?? void 0) && (e.checked = t);
}
function Q(e, t, n, r) {
	var i = Ui(e);
	if (!(T && (i[t] = e.getAttribute(t), t === "src" || t === "srcset" || t === "href" && e.nodeName === Pi))) {
		var a = i[t];
		a !== (i[t] = n) && (t === "loading" && (e[de] = n), n == null ? e.removeAttribute(t) : typeof n != "string" && Gi(e).has(t) ? e[t] = n : (!T || typeof n != "number" && typeof n != "boolean" || a !== String(n)) && e.setAttribute(t, n));
	}
}
function Vi(e, t, n, r, i = !1, a = !1) {
	T && i && e.nodeName === Fi && ("defaultValue" in n || "defaultChecked" in n || zi(e));
	var o = Ui(e), s = o[Mi], c = !o[Ni];
	let l = T && s;
	l && Ee(!1);
	var u = t || {}, d = e.nodeName === Ii, f = e.nodeName === Li;
	try {
		for (var p in t) !(p in n) && p[0] + p[1] !== "$$" && (n[p] = null);
		n.class ? n.class = hi(n.class) : (r || n[Ai]) && (n.class = null), n[ji] && (n.style ??= null);
		var m = Gi(e);
		if (e.nodeName === Fi && "type" in n && ("value" in n || "__value" in n)) {
			var h = n.type;
			(h !== u.type || h === void 0 && e.hasAttribute("type")) && (u.type = h, Q(e, "type", h, a));
		}
		for (let i in n) {
			let l = n[i];
			if (d && i === "value" && l == null) e.value = e.__value = "", u[i] = l;
			else if (i === "class") Z(e, e.namespaceURI === "http://www.w3.org/1999/xhtml", l, r, t?.[Ai], n[Ai]), u[i] = l, u[Ai] = n[Ai];
			else if (i === "style") Si(e, l, t?.[ji], n[ji]), u[i] = l, u[ji] = n[ji];
			else {
				var g = u[i];
				if (l !== g || l === void 0 && e.hasAttribute(i)) {
					u[i] = l;
					var _ = i[0] + i[1];
					if (_ !== "$$") {
						if (_ === "on") {
							let t = {}, n = "$$" + i, r = i.slice(2);
							var v = vr(r);
							if (gr(r) && (r = r.slice(0, -7), t.capture = !0), !v && g) {
								if (l != null) continue;
								e.removeEventListener(r, u[n], t), u[n] = null;
							}
							if (v) G(r, e, l), kr([r]);
							else if (l != null) {
								function a(e) {
									u[i].call(this, e);
								}
								u[n] = Dr(r, e, a, t);
							}
						} else if (i === "style") Q(e, i, l);
						else if (i === "autofocus") rt(e, !!l);
						else if (!s && (i === "__value" || i === "value" && l != null)) e.__value = l, (g == null || e.value !== l || l === 0 && e.nodeName === Ri) && (e.value = l);
						else if (i === "selected" && d) Ci(e, l);
						else {
							var y = i;
							c || (y = xr(y));
							var b = y === "defaultValue" || y === "defaultChecked";
							if (f && y === "defaultValue") continue;
							if (l == null && !s && !b) {
								if (o[i] = null, y === "value" || y === "checked") {
									let n = e, r = t === void 0;
									if (y === "value") {
										let e = n.defaultValue;
										n.removeAttribute(y), n.defaultValue = e, n.value = n.__value = r ? e : null;
									} else {
										let e = n.defaultChecked;
										n.removeAttribute(y), n.defaultChecked = e, n.checked = r ? e : !1;
									}
								} else e.removeAttribute(i);
							} else b || (s || typeof l != "string") && m.has(y) ? (e[y] = l, y in o && (o[y] = C)) : typeof l != "function" && Q(e, y, l, a);
						}
					}
				}
			}
		}
	} finally {
		l && Ee(!0);
	}
	return u;
}
function Hi(e, t, n = [], r = [], i = [], a, o = !1, s = !1) {
	lt(i, n, r, (n) => {
		var r = void 0, i = {}, c = e.nodeName === Li, l = !1;
		if (On(() => {
			var u = t(...n.map(U)), d = Vi(e, r, u, a, o, s);
			if (l && c) {
				var f = e;
				"defaultValue" in u && wi(f, u.defaultValue), "value" in u && Ei(f, u.value);
			}
			for (let e of Object.getOwnPropertySymbols(i)) u[e] || Nn(i[e]);
			for (let t of Object.getOwnPropertySymbols(u)) {
				var p = u[t];
				t.description !== "@attach" || r && p === r[t] || (i[t] && Nn(i[t]), i[t] = kn(() => fi(e, () => p))), d[t] = p;
			}
			r = d;
		}), c) {
			var u = e;
			wn(() => {
				var e = r;
				"defaultValue" in e && wi(u, e.defaultValue), Ei(u, e.value, !0), Di(u);
			});
		}
		l = !0;
	});
}
function Ui(e) {
	return e[fe] ??= {
		[Mi]: e.nodeName.includes("-"),
		[Ni]: e.namespaceURI === be
	};
}
var Wi = /* @__PURE__ */ new Map();
function Gi(e) {
	var t = e.getAttribute("is") || e.nodeName, n = Wi.get(t);
	if (n) return n;
	Wi.set(t, n = /* @__PURE__ */ new Set());
	for (var r, i = e, a = Element.prototype; a !== i;) {
		for (var s in r = o(i), r) r[s].set && s !== "innerHTML" && s !== "textContent" && s !== "innerText" && n.add(s);
		i = l(i);
	}
	return n;
}
// ui/node_modules/svelte/src/internal/client/dom/elements/bindings/input.js
function Ki(e, t, n = t) {
	var r = /* @__PURE__ */ new WeakSet();
	ct(e, "input", async (i) => {
		var a = i ? e.defaultValue : e.value;
		if (a = qi(e) ? Ji(a) : a, n(a), N !== null && r.add(N), await dr(), a !== (a = t())) {
			var o = e.selectionStart, s = e.selectionEnd, c = e.value.length;
			if (e.value = a ?? "", s !== null) {
				var l = e.value.length;
				o === s && s === c && l > c ? (e.selectionStart = l, e.selectionEnd = l) : (e.selectionStart = o, e.selectionEnd = Math.min(s, l));
			}
		}
	}), (T && e.defaultValue !== e.value || W(t) == null && e.value) && (n(qi(e) ? Ji(e.value) : e.value), N !== null && r.add(N)), En(() => {
		var n = t();
		if (e === document.activeElement) {
			var i = N;
			if (r.has(i)) return;
		}
		qi(e) && n === Ji(e.value) || (e.type !== "date" || n || e.value) && n !== e.value && (e.value = n ?? "");
	});
}
function qi(e) {
	var t = e.type;
	return t === "number" || t === "range";
}
function Ji(e) {
	return e === "" ? null : +e;
}
var Yi = /* @__PURE__ */ new class e {
	#e = /* @__PURE__ */ new WeakMap();
	#t;
	#n;
	static entries = /* @__PURE__ */ new WeakMap();
	constructor(e) {
		this.#n = e;
	}
	observe(e, t) {
		var n = this.#e.get(e) || /* @__PURE__ */ new Set();
		return n.add(t), this.#e.set(e, n), this.#r().observe(e, this.#n), () => {
			var n = this.#e.get(e);
			n.delete(t), n.size === 0 && (this.#e.delete(e), this.#t.unobserve(e));
		};
	}
	#r() {
		return this.#t ??= new ResizeObserver((t) => {
			for (var n of t) {
				e.entries.set(n.target, n);
				for (var r of this.#e.get(n.target) || []) r(n);
			}
		});
	}
}({ box: "border-box" });
function Xi(e, t, n) {
	var r = Yi.observe(e, () => n(e[t]));
	wn(() => (W(() => n(e[t])), r));
}
// ui/node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
function Zi(e, t) {
	return e === t || e?.[ce] === t;
}
function Qi(e = Je(), t, n, r) {
	var i = A.r, a = H;
	return wn(() => {
		var o, s;
		return En(() => {
			o = s, s = r?.() || [], W(() => {
				Zi(n(...s), e) || (t(e, ...s), o && Zi(n(...o), e) && t(null, ...o));
			});
		}), () => {
			let r = a;
			for (; r !== i && r.parent !== null && r.parent.f & 33554432;) r = r.parent;
			let o = () => {
				s && Zi(n(...s), e) && t(null, ...s);
			}, c = r.teardown;
			r.teardown = () => {
				o(), c?.();
			};
		};
	}), e;
}
// ui/node_modules/svelte/src/internal/client/reactivity/store.js
var $i = !1;
function ea(e) {
	var t = $i;
	try {
		return $i = !1, [e(), $i];
	} finally {
		$i = t;
	}
}
// ui/node_modules/svelte/src/internal/client/reactivity/props.js
function ta(e, t, n, r) {
	var i = !0, o = !!(n & 8), s = !!(n & 16), c = r, l = !0, u = void 0, d = () => s && i ? (u ??= /* @__PURE__ */ pt(r), U(u)) : (l && (l = !1, c = s ? W(r) : r), c);
	let f;
	if (o) {
		var p = ce in e || ue in e;
		f = a(e, t)?.set ?? (p && t in e ? (n) => e[t] = n : void 0);
	}
	var m, h = !1;
	o ? [m, h] = ea(() => e[t]) : m = e[t], m === void 0 && r !== void 0 && (m = d(), f && (i && Ve(t), f(m)));
	var g = i ? () => {
		var n = e[t];
		return n === void 0 ? d() : (l = !0, n);
	} : () => {
		var n = e[t];
		return n !== void 0 && (c = void 0), n === void 0 ? c : n;
	};
	if (i && !(n & 4)) return g;
	if (f) {
		var _ = e.$$legacy;
		return (function(e, t) {
			return arguments.length > 0 ? ((!i || !t || _ || h) && f(t ? g() : e), e) : g();
		});
	}
	var v = !1, y = (n & 1 ? pt : gt)(() => (v = !1, g()));
	o && U(y);
	var b = H;
	return (function(e, t) {
		if (arguments.length > 0) {
			let n = t ? U(y) : i && o ? I(e) : e;
			return F(y, n), v = !0, c !== void 0 && (c = n), e;
		}
		return Hn && v || b.f & 16384 ? y.v : U(y);
	});
}
function na(e) {
	A === null && Pe("onMount"), xn(() => {
		let t = W(e);
		if (typeof t == "function") return t;
	});
}
// ui/node_modules/svelte/src/internal/disclose-version.js
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add("5");
// ui/src/lib/text.ts
var ra = /^(?:\w+ \S+: \d+ )?command failed: plugin [\w-]+: (?:[\w.-]+: )?/, ia = (e) => String(e instanceof Error ? e.message : e).replace(ra, "");
// plugins/beta/catalog/ui/src/library.ts
function aa(e, t) {
	return typeof e == "number" && typeof t == "number" ? e - t : String(e).localeCompare(String(t), void 0, { numeric: !0 });
}
function oa(e, t) {
	let n = (e) => e.sort[t.id] ?? "";
	return [...e].sort((e, r) => (t.desc ? -aa(n(e), n(r)) : aa(n(e), n(r))) || e.id.localeCompare(r.id));
}
function sa(e, t, n) {
	let r = (e) => typeof t.sort == "function" ? t.sort(e) : typeof t.sort == "string" ? e.sort[t.sort] ?? t.value(e) : t.value(e);
	return [...e].sort((e, t) => (n ? -aa(r(e), r(t)) : aa(r(e), r(t))) || e.id.localeCompare(t.id));
}
function ca(e, t) {
	return e.filter((e) => typeof e.lastUsed == "number" && e.lastUsed > 0 && (e.progress ?? 0) < 1).sort((e, t) => t.lastUsed - e.lastUsed || e.id.localeCompare(t.id)).slice(0, t);
}
var la = /* @__PURE__ */ new Map(), ua = /* @__PURE__ */ new Map();
function da(e, t) {
	let n = e.text.toLowerCase();
	return t.toLowerCase().split(/\s+/).filter(Boolean).every((e) => n.includes(e));
}
var fa = " › ", pa = (e, t) => (e ?? []).some((e) => e === t || e.startsWith(t + " › "));
function ma(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let [t, r] of e) {
		let e = t.split(fa);
		e.forEach((t, i) => {
			let a = e.slice(0, i + 1).join(fa), o = n.get(a) ?? {
				path: a,
				name: t,
				depth: i,
				count: 0,
				kids: !1
			};
			o.count += r, i < e.length - 1 && (o.kids = !0), n.set(a, o);
		});
	}
	return [...n.values()].sort((e, t) => e.path.localeCompare(t.path)).filter((e) => {
		let n = e.path.split(fa);
		return n.slice(0, -1).every((e, r) => t.has(n.slice(0, r + 1).join(fa)));
	});
}
function ha(e, t, n = []) {
	let r = /* @__PURE__ */ new Map();
	for (let n of e) for (let e of t(n) ?? []) r.set(e, (r.get(e) ?? 0) + 1);
	let i = [...r].filter(([e]) => !n.includes(e)).sort((e, t) => e[0].localeCompare(t[0]));
	return [...n.map((e) => [e, r.get(e) ?? 0]), ...i];
}
function ga(e, t, n, r) {
	let i = /* @__PURE__ */ new Map(), a = (e) => i.get(e.id), o = (e) => (typeof e.tabs == "function" ? e.tabs() : e.tabs) ?? [], s = (e, t) => {
		if (e.from) return [];
		let n = o(e);
		return n.length ? n.map((e) => ({
			...e,
			id: `${t}␟${e.id}`
		})) : [{
			id: `${t}␟`,
			title: e.title
		}];
	}, c = (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) {
			let e = a(n);
			e && t.set(e.part, [...t.get(e.part) ?? [], e.item]);
		}
		return t;
	}, l = (e, t) => {
		let n = /* @__PURE__ */ new Set();
		return e.flat().filter((e) => !n.has(t(e)) && !!n.add(t(e)));
	}, u = (e) => r.find((t) => t[e]);
	return {
		id: e,
		title: t,
		icon: n,
		noun: r[0].noun,
		async load() {
			i.clear();
			let e = await Promise.all(r.map((e) => e.load().catch(() => []))), t = /* @__PURE__ */ new Set();
			return e.flatMap((e, n) => e.flatMap((e) => {
				if (e.note && !(e.from ?? r[n].from)) {
					if (t.has(e.note)) return [];
					t.add(e.note);
				}
				let a = {
					...e,
					id: `${n}␟${e.id}`,
					tab: r[n].from ? void 0 : `${n}␟${o(r[n]).length ? e.tab ?? "" : ""}`,
					from: e.from ?? r[n].from
				};
				return i.set(a.id, {
					part: r[n],
					item: e
				}), [a];
			}));
		},
		tabs: () => r.flatMap(s),
		groupsTitle: r.map((e) => e.groupsTitle).find(Boolean),
		groupOrder: l(r.map((e) => e.groupOrder ?? []), (e) => e),
		regroup: r.some((e) => e.regroup) ? async (e, t) => {
			for (let [n, r] of c(e)) await n.regroup?.(r, t);
		} : void 0,
		layouts: l(r.map((e) => e.layouts), (e) => e),
		columns: u("columns")?.columns,
		from: r.every((e) => e.from) ? r[0].from : void 0,
		homes: l(r.map((e) => e.homes ?? []), (e) => e.from),
		sorts: l(r.map((e) => e.sorts), (e) => e.id),
		search: r[0].search,
		empty: r.map((e) => e.empty).join(" "),
		detail: (e) => {
			let t = a(e);
			return t ? t.part.detail(t.item) : {
				title: e.title,
				actions: []
			};
		},
		add: u("add")?.add,
		drop: u("drop")?.drop,
		tools: r.some((e) => e.tools) ? async () => (await Promise.all(r.map((e) => e.tools?.() ?? []))).flat() : void 0,
		watch: (e) => {
			let t = r.map((t) => t.watch?.(e));
			return () => t.forEach((e) => e?.());
		},
		complete: r.some((e) => e.complete) ? async (e) => {
			let t = a(e);
			return t?.part.complete?.(t.item);
		} : void 0,
		keys: Object.assign({}, ...r.map((e) => Object.fromEntries(Object.entries(e.keys ?? {}).map(([t, n]) => [t, (t) => {
			let r = a(t);
			r?.part === e && n(r.item);
		}])))),
		open: (e) => {
			let t = a(e);
			t?.part.open?.(t.item);
		},
		many: (e) => {
			let t = c(e);
			if (t.size !== 1) return [];
			let [[n, r]] = [...t];
			return n.many?.(r) ?? [];
		}
	};
}
var _a = (e) => e.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), va = (e) => e.subject ?? _a(e.title), ya = /* @__PURE__ */ new Map();
function ba(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) t.set(va(n), [...t.get(va(n)) ?? [], n]);
	return [...t].map(([e, t]) => {
		if (t.length === 1) return t[0];
		let n = t.map((e) => e.id).join("\n"), r = ya.get(n);
		if (!r || t.some((e, t) => r.members[t] !== e.id)) {
			let i = t.find((t) => _a(t.title) === e)?.title ?? t[0].title, a = t[0].icon;
			r = {
				id: t[0].id,
				title: i,
				icon: a,
				by: t[0].by,
				subject: e,
				members: t.map((e) => e.id),
				from: t.every((e) => e.from) ? t[0].from : void 0,
				source: async () => ga(t[0].id, i, a, await Promise.all(t.map((e) => e.source())))
			}, ya.set(n, r);
		}
		return r;
	});
}
// ui/src/lib/keys.ts
var xa = !1, Sa = /^(Meta|OS|Super|Hyper)(Left|Right)?$/;
if (typeof window < "u") {
	let e = (e) => (t) => {
		(Sa.test(t.key) || Sa.test(t.code)) && (xa = e);
	};
	window.addEventListener("keydown", e(!0), !0), window.addEventListener("keyup", e(!1), !0), window.addEventListener("blur", () => {
		xa = !1;
	});
}
function Ca(e) {
	return e.metaKey || xa || e.getModifierState?.("Super") || e.getModifierState?.("OS") || !1;
}
// ui/src/lib/marquee.ts
var wa = 5;
function Ta(e, t) {
	let n = t, r = null, i = null, a = {
		x: 0,
		y: 0
	}, o = (t, n) => {
		let r = e.getBoundingClientRect();
		return {
			x: t - r.left + e.scrollLeft,
			y: n - r.top + e.scrollTop
		};
	};
	function s(t, a) {
		if (!r || !i) return;
		let s = o(t, a), c = Math.min(r.x, s.x), l = Math.min(r.y, s.y), u = Math.max(r.x, s.x), d = Math.max(r.y, s.y);
		Object.assign(i.style, {
			left: `${c}px`,
			top: `${l}px`,
			width: `${u - c}px`,
			height: `${d - l}px`
		});
		let f = e.getBoundingClientRect(), p = [];
		for (let t of e.querySelectorAll("[data-pick]")) {
			let n = t.getBoundingClientRect(), r = n.left - f.left + e.scrollLeft, i = n.top - f.top + e.scrollTop;
			r < u && r + n.width > c && i < d && i + n.height > l && p.push(t.dataset.pick);
		}
		n.pick(p, r.add);
	}
	let c = (e) => e.button !== 0 || !!e.target.closest("input, textarea, select, a, [contenteditable], [draggable=true]");
	function l(t) {
		c(t) || t.offsetX > e.clientWidth && t.target === e || (t.preventDefault(), e.closest("[tabindex]")?.focus({ preventScroll: !0 }));
	}
	function u(t) {
		c(t) || t.pointerType === "touch" || t.offsetX > e.clientWidth && t.target === e || (r = {
			...o(t.clientX, t.clientY),
			add: t.ctrlKey || t.metaKey || t.shiftKey,
			id: t.pointerId
		}, a = {
			x: t.clientX,
			y: t.clientY
		});
	}
	function d(t) {
		if (!r || t.pointerId !== r.id) return;
		if (a = {
			x: t.clientX,
			y: t.clientY
		}, !i) {
			let n = o(t.clientX, t.clientY);
			if (Math.hypot(n.x - r.x, n.y - r.y) < wa) return;
			i = document.createElement("div"), i.className = "marquee", e.append(i), e.setPointerCapture(t.pointerId), window.getSelection()?.removeAllRanges();
		}
		let n = e.getBoundingClientRect();
		t.clientY < n.top + 24 ? e.scrollTop -= 16 : t.clientY > n.bottom - 24 && (e.scrollTop += 16), s(t.clientX, t.clientY);
	}
	function f(t) {
		if (!r || t.pointerId !== r.id) return;
		let n = !!i;
		if (i?.remove(), i = null, r = null, !n) return;
		let a = (e) => {
			e.stopPropagation(), e.preventDefault();
		};
		e.addEventListener("click", a, {
			capture: !0,
			once: !0
		}), setTimeout(() => e.removeEventListener("click", a, { capture: !0 }), 0);
	}
	let p = () => {
		i && s(a.x, a.y);
	};
	return e.addEventListener("mousedown", l), e.addEventListener("pointerdown", u), e.addEventListener("pointermove", d), e.addEventListener("pointerup", f), e.addEventListener("pointercancel", f), e.addEventListener("scroll", p), {
		update(e) {
			n = e;
		},
		destroy() {
			i?.remove(), e.removeEventListener("mousedown", l), e.removeEventListener("pointerdown", u), e.removeEventListener("pointermove", d), e.removeEventListener("pointerup", f), e.removeEventListener("pointercancel", f), e.removeEventListener("scroll", p);
		}
	};
}
// ui/src/lib/back.ts
var Ea = globalThis.atlasBackStack ??= [];
function Da(e, t) {
	let n = {
		close: e,
		shown: t
	};
	return Ea.push(n), () => {
		let e = Ea.lastIndexOf(n);
		e >= 0 && Ea.splice(e, 1);
	};
}
// ui/src/components/Select.svelte
var Oa = /* @__PURE__ */ K("<span class=\"n svelte-ifm9j5\"> </span>"), ka = /* @__PURE__ */ K("<li role=\"option\"><span class=\"l svelte-ifm9j5\"> </span><!></li>"), Aa = /* @__PURE__ */ K("<ul class=\"menu svelte-ifm9j5\" role=\"listbox\" tabindex=\"-1\"></ul>"), ja = /* @__PURE__ */ K("<div class=\"select svelte-ifm9j5\"><button type=\"button\" class=\"trigger svelte-ifm9j5\" aria-haspopup=\"listbox\"><span class=\"cur svelte-ifm9j5\"> </span> <svg viewBox=\"0 0 16 16\" width=\"12\" height=\"12\" aria-hidden=\"true\" class=\"svelte-ifm9j5\"><path d=\"M4 6l4 4 4-4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg></button> <!></div>"), Ma = {
	hash: "svelte-ifm9j5",
	code: ".select.svelte-ifm9j5 {position:relative;display:inline-block;min-width:180px;max-width:100%;}.trigger.svelte-ifm9j5 {display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;font:inherit;font-size:calc(13px * var(--ui-scale, 1));color:var(--text);background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius-sm);padding:5px 9px;text-align:left;}.trigger.svelte-ifm9j5:hover {border-color:var(--text-faint);}.trigger.svelte-ifm9j5:focus-visible, .trigger[aria-expanded=\"true\"].svelte-ifm9j5 {outline:none;border-color:var(--accent);}.cur.svelte-ifm9j5 {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}svg.svelte-ifm9j5 {flex:none;color:var(--text-muted);}.menu.svelte-ifm9j5 {position:absolute;z-index:50;top:calc(100% + 4px);left:0;min-width:100%;max-width:460px;max-height:300px;overflow:auto;margin:0;padding:4px;list-style:none;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius-sm);box-shadow:var(--shadow-pop);}li.svelte-ifm9j5 {display:flex;flex-direction:column;gap:1px;padding:5px 9px;border-radius:4px;cursor:pointer;color:var(--text);font-size:calc(13px * var(--ui-scale, 1));}li.on.svelte-ifm9j5 {background:var(--bg-hover);}li.cur.svelte-ifm9j5 .l:where(.svelte-ifm9j5) {color:var(--accent);font-weight:600;}.n.svelte-ifm9j5 {color:var(--text-muted);font-size:.86em;}"
};
function Na(e, t) {
	Ke(t, !0), ui(e, Ma);
	let n = /* @__PURE__ */ P(!1), r = /* @__PURE__ */ P(0), i, a = /* @__PURE__ */ P(void 0), o = /* @__PURE__ */ M(() => t.options.find((e) => e.value === t.value));
	xn(() => {
		if (U(n)) return Da(() => F(n, !1));
	});
	function s() {
		F(r, Math.max(0, t.options.findIndex((e) => e.value === t.value)), !0), F(n, !0), requestAnimationFrame(() => U(a)?.querySelector(".on")?.scrollIntoView({ block: "nearest" }));
	}
	function c(e) {
		F(n, !1), t.options[e] && t.options[e].value !== t.value && t.onchange(t.options[e].value), i.querySelector("button")?.focus();
	}
	function l(e) {
		if (!U(n)) [
			"Enter",
			" ",
			"ArrowDown",
			"ArrowUp"
		].includes(e.key) && (e.preventDefault(), s());
		else {
			if (e.key === "Escape") e.preventDefault(), e.stopPropagation(), F(n, !1);
			else if (e.key === "ArrowDown") e.preventDefault(), F(r, Math.min(t.options.length - 1, U(r) + 1), !0);
			else if (e.key === "ArrowUp") e.preventDefault(), F(r, Math.max(0, U(r) - 1), !0);
			else if (e.key === "Enter" || e.key === " ") e.preventDefault(), c(U(r));
			else if (e.key.length === 1) {
				let n = t.options.findIndex((t) => t.label.toLowerCase().startsWith(e.key.toLowerCase()));
				n >= 0 && F(r, n, !0);
			} else return;
			requestAnimationFrame(() => U(a)?.children[U(r)]?.scrollIntoView({ block: "nearest" }));
		}
	}
	function u(e) {
		i.contains(e.relatedTarget) || F(n, !1);
	}
	var d = ja(), f = L(d), p = R(L(f), !0);
	ke(2), D(f);
	var m = z(f, 2), h = (e) => {
		var n = Aa();
		X(n, 21, () => t.options, ei, (e, n, i) => {
			var a = ka();
			let o;
			var s = L(a), l = R(s, !0), u = z(s), d = (e) => {
				var t = Oa(), r = R(t, !0);
				B(() => J(r, U(n).note)), q(e, t);
			};
			Y(u, (e) => {
				U(n).note && e(d);
			}), D(a), B(() => {
				Q(a, "aria-selected", U(n).value === t.value), o = Z(a, 1, "svelte-ifm9j5", null, o, {
					on: i === U(r),
					cur: U(n).value === t.value
				}), J(l, U(n).label);
			}), G("mousedown", a, (e) => {
				e.preventDefault(), c(i);
			}), G("mousemove", a, () => F(r, i, !0)), q(e, a);
		}), D(n), Qi(n, (e) => F(a, e), () => U(a)), q(e, n);
	};
	Y(m, (e) => {
		U(n) && e(h);
	}), D(d), Qi(d, (e) => i = e, () => i), B(() => {
		Q(f, "id", t.id), Q(f, "aria-expanded", U(n)), Q(f, "aria-label", t.label), Q(f, "title", U(o)?.note), J(p, U(o)?.label ?? t.value);
	}), G("focusout", d, u), G("click", f, () => U(n) ? F(n, !1) : s()), G("keydown", f, l), q(e, d), qe();
}
kr([
	"focusout",
	"click",
	"keydown",
	"mousedown",
	"mousemove"
]);
// ui/src/lib/icons.ts
var Pa = {
	superscript: "<path d=\"m4 7 9 11M13 7l-9 11\"/><path d=\"M20 10h-4c0-1.5 4-2.2 4-4.2a1.9 1.9 0 0 0-3.6-.6\"/>",
	subscript: "<path d=\"m4 5 9 11M13 5 4 16\"/><path d=\"M20 20h-4c0-1.5 4-2.2 4-4.2a1.9 1.9 0 0 0-3.6-.6\"/>",
	mic: "<rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7\"/>",
	camera: "<path d=\"M4 8.5A2 2 0 0 1 6 6.5h2l1.5-2h5l1.5 2h2a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"/><circle cx=\"12\" cy=\"13\" r=\"3.5\"/>",
	indent: "<path d=\"M11 6h9M11 12h9M11 18h9\"/><path d=\"m4 9 3 3-3 3\"/>",
	outdent: "<path d=\"M11 6h9M11 12h9M11 18h9\"/><path d=\"m7 9-3 3 3 3\"/>",
	brackets: "<path d=\"M7 4H4.5v16H7M10 4H8.5v16H10M17 4h2.5v16H17M14 4h1.5v16H14\"/>",
	"keyboard-down": "<rect x=\"3\" y=\"3.5\" width=\"18\" height=\"11\" rx=\"2\"/><path d=\"M7 7.5h.01M11 7.5h.01M15 7.5h.01M8 11h8\"/><path d=\"m9 18 3 3 3-3\"/>",
	key: "<circle cx=\"7.5\" cy=\"15.5\" r=\"4\"/><path d=\"m10.4 12.6 9.1-9.1M16 7l2.5 2.5M18.5 4.5 21 7\"/>",
	user: "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4.5 20.5a7.5 7.5 0 0 1 15 0\"/>",
	plugin: "<path d=\"M9 3.5v4M15 3.5v4\"/><path d=\"M6 7.5h12v4a6 6 0 0 1-12 0z\"/><path d=\"M12 17.5v3\"/>",
	today: "<rect x=\"3\" y=\"4.5\" width=\"18\" height=\"16.5\" rx=\"2.5\"/><path d=\"M8 2.5v4M16 2.5v4M3 10h18\"/><path d=\"M8.5 15l2.3 2.3L15.5 12.8\"/>",
	home: "<path d=\"M3.5 10.5 12 3.5l8.5 7\"/><path d=\"M5.5 9v10a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V9\"/><path d=\"M10 21v-5.5h4V21\"/>",
	files: "<path d=\"M4 6.5A2.5 2.5 0 0 1 6.5 4h3.3l2 2.2h5.7A2.5 2.5 0 0 1 20 8.7v8.8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5z\"/>",
	search: "<circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"m20 20-4.3-4.3\"/>",
	lecture: "<path d=\"M2.5 6.5 12 3l9.5 3.5L12 10z\"/><path d=\"M6 8.3v5.2c0 1.4 2.7 3 6 3s6-1.6 6-3V8.3\"/><path d=\"M21.5 6.5v6\"/>",
	command: "<path d=\"M9 6.5V17.5M15 6.5V17.5M6.5 9H17.5M6.5 15H17.5\"/><path d=\"M9 6.5a2.5 2.5 0 1 0-2.5 2.5M15 6.5A2.5 2.5 0 1 1 17.5 9M9 17.5A2.5 2.5 0 1 1 6.5 15M15 17.5a2.5 2.5 0 1 0 2.5-2.5\"/>",
	file: "<path d=\"M14 3H7.5A2.5 2.5 0 0 0 5 5.5v13A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V8z\"/><path d=\"M14 3v5h5\"/>",
	"file-plus": "<path d=\"M14 3H7.5A2.5 2.5 0 0 0 5 5.5v13A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V8z\"/><path d=\"M14 3v5h5M12 11.5v6M9 14.5h6\"/>",
	"file-text": "<path d=\"M14 3H7.5A2.5 2.5 0 0 0 5 5.5v13A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V8z\"/><path d=\"M14 3v5h5M9 13h6M9 17h4\"/>",
	"file-code": "<path d=\"M14 3H7.5A2.5 2.5 0 0 0 5 5.5v13A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V8z\"/><path d=\"M14 3v5h5M10 12.5l-2 2 2 2M14 12.5l2 2-2 2\"/>",
	pdf: "<path d=\"M14 3H7.5A2.5 2.5 0 0 0 5 5.5v13A2.5 2.5 0 0 0 7.5 21h9a2.5 2.5 0 0 0 2.5-2.5V8z\"/><path d=\"M14 3v5h5\"/><path d=\"M8.5 17.5c2-1.2 4.5-4.6 4.2-6.6-.3-1.6-2.2-.6-1.4 1.4.9 2.4 3.3 4.4 4.9 4.6\"/>",
	image: "<rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><circle cx=\"9\" cy=\"9.5\" r=\"1.8\"/><path d=\"m21 15.5-4.5-4.5L6 20.5\"/>",
	terminal: "<rect x=\"2.5\" y=\"4\" width=\"19\" height=\"16\" rx=\"2.5\"/><path d=\"m7 9.5 3 2.5-3 2.5M12.5 15h4.5\"/>",
	claude: "<path d=\"M12 3.5v4M12 16.5v4M3.5 12h4M16.5 12h4M6 6l2.8 2.8M15.2 15.2 18 18M18 6l-2.8 2.8M8.8 15.2 6 18\"/>",
	globe: "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M3.5 12h17M12 3.5c2.5 2.6 3.6 5.4 3.6 8.5s-1.1 5.9-3.6 8.5c-2.5-2.6-3.6-5.4-3.6-8.5s1.1-5.9 3.6-8.5z\"/>",
	mail: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2.5\"/><path d=\"m3.5 7 8.5 6 8.5-6\"/>",
	bell: "<path d=\"M6 9.5a6 6 0 0 1 12 0c0 5.5 2.5 7 2.5 7h-17S6 15 6 9.5z\"/><path d=\"M10 20a2 2 0 0 0 4 0\"/>",
	inbox: "<path d=\"M3 13h5l1.5 2.5h5L16 13h5\"/><path d=\"M5.5 5h13L21 13v5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18v-5z\"/>",
	server: "<rect x=\"3.5\" y=\"4\" width=\"17\" height=\"7\" rx=\"2\"/><rect x=\"3.5\" y=\"13\" width=\"17\" height=\"7\" rx=\"2\"/><path d=\"M7.5 7.5h.01M7.5 16.5h.01\"/>",
	folder: "<path d=\"M4 6.5A2.5 2.5 0 0 1 6.5 4h3.3l2 2.2h5.7A2.5 2.5 0 0 1 20 8.7v8.8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5z\"/>",
	"folder-open": "<path d=\"M4 17.5V6.5A2.5 2.5 0 0 1 6.5 4h3.3l2 2.2h5.2A2.5 2.5 0 0 1 19.5 8.7V10\"/><path d=\"M4 17.5 6.3 11.6A2 2 0 0 1 8.2 10.3h12a1.3 1.3 0 0 1 1.2 1.8l-2.2 5.9a3 3 0 0 1-2.8 2H6.5A2.5 2.5 0 0 1 4 17.5z\"/>",
	chevron: "<path d=\"m9.5 6 6 6-6 6\"/>",
	undo: "<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 0 11H11\"/>",
	redo: "<path d=\"m15 14 5-5-5-5\"/><path d=\"M20 9H9.5a5.5 5.5 0 0 0 0 11H13\"/>",
	pen: "<path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z\"/><path d=\"m14.5 5.5 3 3\"/>",
	ballpoint: "<path d=\"M18.5 3.5 20.5 5.5 9 17l-3.5 1.5L7 15z\"/><path d=\"m5.5 18.5-2 2\"/>",
	highlighter: "<path d=\"m9 11-5 5v3.5h3.5l5-5\"/><path d=\"m9 11 6.5-6.5a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3L13 15z\"/><path d=\"M14 20.5h7\"/>",
	eraser: "<path d=\"m7 21-4.3-4.3a1.5 1.5 0 0 1 0-2.1l9.9-9.9a1.5 1.5 0 0 1 2.1 0l5.6 5.6a1.5 1.5 0 0 1 0 2.1L13 21\"/><path d=\"M7 21h14M5.5 12.5l6 6\"/>",
	pointer: "<path d=\"m4 4 7 17 2.5-7.5L21 11z\"/>",
	hand: "<path d=\"M18 11V6.5a1.5 1.5 0 0 0-3 0V11M15 10.5V4.5a1.5 1.5 0 0 0-3 0v6M12 10.5V5.5a1.5 1.5 0 0 0-3 0V14\"/><path d=\"M18 8.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-1.5a7 7 0 0 1-5.4-2.6L3.6 15a1.5 1.5 0 0 1 2.3-1.9L9 16\"/>",
	"external-link": "<path d=\"M14 4h6v6\"/><path d=\"M20 4l-8.5 8.5\"/><path d=\"M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10\"/>",
	maximize: "<path d=\"M8 3.5H5A1.5 1.5 0 0 0 3.5 5v3M20.5 8V5A1.5 1.5 0 0 0 19 3.5h-3M16 20.5h3a1.5 1.5 0 0 0 1.5-1.5v-3M3.5 16v3A1.5 1.5 0 0 0 5 20.5h3\"/>",
	sliders: "<path d=\"M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0\"/><circle cx=\"16\" cy=\"6\" r=\"2\"/><circle cx=\"10\" cy=\"12\" r=\"2\"/><circle cx=\"18\" cy=\"18\" r=\"2\"/>",
	"arrow-up": "<path d=\"M12 19V5M5.5 11.5 12 5l6.5 6.5\"/>",
	"arrow-down": "<path d=\"M12 5v14M5.5 12.5 12 19l6.5-6.5\"/>",
	"folder-plus": "<path d=\"M3.5 7.5v10a1.5 1.5 0 0 0 1.5 1.5h14a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 19 8h-7l-2-2.5H5A1.5 1.5 0 0 0 3.5 7v.5\"/><path d=\"M12 11v5M9.5 13.5h5\"/>",
	upload: "<path d=\"M12 15.5V4.5M7 9l5-5 5 5\"/><path d=\"M5 19.5h14\"/>",
	columns: "<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"1.5\"/><path d=\"M12 4.5v15\"/>",
	download: "<path d=\"M12 4v11M7 10.5l5 5 5-5\"/><path d=\"M5 19.5h14\"/>",
	"arrow-left": "<path d=\"M19 12H5M11 6l-6 6 6 6\"/>",
	"arrow-right": "<path d=\"M5 12h14M13 6l6 6-6 6\"/>",
	error: "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"m9 9 6 6M15 9l-6 6\"/>",
	warning: "<path d=\"M10.3 4.3 2.8 17.5A2 2 0 0 0 4.5 20.5h15a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0z\"/><path d=\"M12 9.5v4M12 17h.01\"/>",
	pin: "<path d=\"M12 17v4.5\"/><path d=\"M9 3.5h6l-1 5.2 3.5 3.3v2H6.5v-2L10 8.7z\"/>",
	projects: "<path d=\"M12 3.5 20.5 8 12 12.5 3.5 8z\"/><path d=\"M3.5 12 12 16.5 20.5 12M3.5 16 12 20.5 20.5 16\"/>",
	"folder-tree": "<path d=\"M13 4h2.6l1.1 1.4H20a1 1 0 0 1 1 1v2.6a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z\"/><path d=\"M13 14h2.6l1.1 1.4H20a1 1 0 0 1 1 1v2.6a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1V15a1 1 0 0 1 1-1z\"/><path d=\"M4 3v13a2 2 0 0 0 2 2h4M4 6.5a2 2 0 0 0 2 2h4\"/>",
	"move-out": "<path d=\"M4 5v14\"/><path d=\"M20 12H8\"/><path d=\"m14 6 6 6-6 6\"/>",
	"move-in": "<path d=\"M20 5v14\"/><path d=\"M4 12h12\"/><path d=\"m10 6-6 6 6 6\"/>",
	bold: "<path d=\"M7 5h6.5a3.5 3.5 0 0 1 0 7H7z\"/><path d=\"M7 12h7.5a3.5 3.5 0 0 1 0 7H7z\"/>",
	italic: "<path d=\"M10 5h8M6 19h8M14.5 5l-5 14\"/>",
	code: "<path d=\"m9 8-4 4 4 4M15 8l4 4-4 4\"/>",
	heading: "<path d=\"M6 5v14M18 5v14M6 12h12\"/>",
	list: "<path d=\"M10 7h10M10 12h10M10 17h10\"/><circle cx=\"5\" cy=\"7\" r=\".9\"/><circle cx=\"5\" cy=\"12\" r=\".9\"/><circle cx=\"5\" cy=\"17\" r=\".9\"/>",
	"list-ordered": "<path d=\"M11 7h9M11 12h9M11 17h9\"/><path d=\"M4.5 5.5 6 4.8V9.5M4.5 15.2c.4-.5 2.4-.7 2.2.6-.2.9-2.2 1.9-2.2 2.7h2.4\"/>",
	"list-todo": "<rect x=\"3.5\" y=\"4.5\" width=\"6\" height=\"6\" rx=\"1.2\"/><path d=\"m4.8 15.8 1.6 1.6 3-3.2M13 7.5h7.5M13 16h7.5\"/>",
	quote: "<path d=\"M5 18c2.8-1.2 4-3.4 4-6.5V7H5v5h3M14 18c2.8-1.2 4-3.4 4-6.5V7h-4v5h3\"/>",
	"panel-left": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2.5\"/><path d=\"M9.5 4v16\"/>",
	close: "<path d=\"M7 7l10 10M17 7 7 17\"/>",
	edit: "<path d=\"M15.5 4.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z\"/>",
	trash: "<path d=\"M4 6.5h16M9.5 6.5V4.5h5v2\"/><path d=\"M6.5 6.5l1 13a1.5 1.5 0 0 0 1.5 1.5h6a1.5 1.5 0 0 0 1.5-1.5l1-13\"/><path d=\"M10 10.5v6.5M14 10.5v6.5\"/>",
	calendar: "<rect x=\"4\" y=\"5.5\" width=\"16\" height=\"14.5\" rx=\"2\"/><path d=\"M4 10h16M8.5 3.5v4M15.5 3.5v4\"/>",
	flag: "<path d=\"M5.5 21V4.5M5.5 4.5h11l-2.5 4 2.5 4h-11\"/>",
	repeat: "<path d=\"M17 3.5 20 6.5 17 9.5\"/><path d=\"M4 11.5v-1a4 4 0 0 1 4-4h12M7 20.5 4 17.5 7 14.5\"/><path d=\"M20 12.5v1a4 4 0 0 1-4 4H4\"/>",
	"chevrons-up": "<path d=\"m7 11.5 5-5 5 5M7 17.5l5-5 5 5\"/>",
	"chevrons-down": "<path d=\"m7 6.5 5 5 5-5M7 12.5l5 5 5-5\"/>",
	return: "<path d=\"M19 5.5v6a3 3 0 0 1-3 3H5.5\"/><path d=\"m9 10.5-4 4 4 4\"/>",
	hash: "<path d=\"M4 9h16M4 15h16M10 3 8 21M16 3l-2 18\"/>",
	sigma: "<path d=\"M18 7V4.5H6l6 7.5-6 7.5h12V17\"/>",
	check: "<path d=\"m5 12.5 4.5 4.5L19 7.5\"/>",
	circle: "<circle cx=\"12\" cy=\"12\" r=\"7.5\"/>",
	settings: "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z\"/>",
	git: "<circle cx=\"6\" cy=\"6\" r=\"2.5\"/><circle cx=\"6\" cy=\"18\" r=\"2.5\"/><circle cx=\"18\" cy=\"8\" r=\"2.5\"/><path d=\"M6 8.5v7M18 10.5c0 4-6 3-10.5 6\"/>",
	"panel-bottom": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2.5\"/><path d=\"M3 14.5h18\"/>",
	"panel-right": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2.5\"/><path d=\"M14.5 4v16\"/>",
	outline: "<path d=\"M4 6h16M8 11h12M8 16h12M4 11h.01M4 16h.01\"/>",
	film: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M7 3v18M17 3v18M3 12h18M3 7.5h4M3 16.5h4M17 7.5h4M17 16.5h4\"/>",
	headphones: "<path d=\"M3 18v-6a9 9 0 0 1 18 0v6\"/><path d=\"M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z\"/>",
	library: "<path d=\"M5 4.5h3.5v15H5zM10.5 4.5H14v15h-3.5z\"/><path d=\"m16 5.2 3.3-.9 3.2 14.6-3.3.9z\"/>",
	scissors: "<circle cx=\"6\" cy=\"6\" r=\"2.6\"/><circle cx=\"6\" cy=\"18\" r=\"2.6\"/><path d=\"M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12\"/>",
	clipboard: "<rect x=\"5\" y=\"5\" width=\"14\" height=\"16\" rx=\"2\"/><rect x=\"9\" y=\"3\" width=\"6\" height=\"4\" rx=\"1\"/>",
	"select-all": "<path d=\"M5 3a2 2 0 0 0-2 2M19 3a2 2 0 0 1 2 2M21 19a2 2 0 0 1-2 2M5 21a2 2 0 0 1-2-2M9 3h1M9 21h1M14 3h1M14 21h1M3 9v1M21 9v1M3 14v1M21 14v1\"/><rect x=\"8\" y=\"8\" width=\"8\" height=\"8\" rx=\"1\"/>",
	copy: "<rect x=\"8.5\" y=\"8.5\" width=\"11.5\" height=\"11.5\" rx=\"2.2\"/><path d=\"M15.5 8.5V6A2 2 0 0 0 13.5 4h-7.5A2 2 0 0 0 4 6v7.5a2 2 0 0 0 2 2h2.5\"/>",
	link: "<path d=\"M10 14a4.5 4.5 0 0 0 6.4 0l3-3A4.5 4.5 0 0 0 13 4.6l-1 1\"/><path d=\"M14 10a4.5 4.5 0 0 0-6.4 0l-3 3A4.5 4.5 0 0 0 11 19.4l1-1\"/>",
	grid: "<rect x=\"4\" y=\"4\" width=\"6.5\" height=\"6.5\" rx=\"1.5\"/><rect x=\"13.5\" y=\"4\" width=\"6.5\" height=\"6.5\" rx=\"1.5\"/><rect x=\"4\" y=\"13.5\" width=\"6.5\" height=\"6.5\" rx=\"1.5\"/><rect x=\"13.5\" y=\"13.5\" width=\"6.5\" height=\"6.5\" rx=\"1.5\"/>",
	rows: "<path d=\"M8.5 6h11.5M8.5 12h11.5M8.5 18h11.5\"/><circle cx=\"4.5\" cy=\"6\" r=\".9\"/><circle cx=\"4.5\" cy=\"12\" r=\".9\"/><circle cx=\"4.5\" cy=\"18\" r=\".9\"/>",
	table: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2.5\"/><path d=\"M3 9.5h18M3 15h18M9.5 9.5V20\"/>",
	chart: "<path d=\"M3.5 3.5v17h17\"/><path d=\"m7 15 4-5 3.5 3L20 6.5\"/>",
	"chevron-down": "<path d=\"m6 9 6 6 6-6\"/>",
	commit: "<circle cx=\"12\" cy=\"12\" r=\"3.5\"/><path d=\"M3 12h5.5M15.5 12H21\"/>",
	clock: "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5V12l3 2\"/>",
	sun: "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4\"/>",
	eye: "<path d=\"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
	moon: "<path d=\"M20 14.5A8.5 8.5 0 1 1 9.5 4a6.6 6.6 0 0 0 10.5 10.5z\"/>",
	plus: "<path d=\"M12 5v14M5 12h14\"/>",
	minus: "<path d=\"M5 12h14\"/>",
	more: "<circle cx=\"12\" cy=\"5.5\" r=\"0.9\"/><circle cx=\"12\" cy=\"12\" r=\"0.9\"/><circle cx=\"12\" cy=\"18.5\" r=\"0.9\"/>",
	refresh: "<path d=\"M20 11.5A8 8 0 0 0 6 6.6L4 8.5M4 4v4.5h4.5M4 12.5A8 8 0 0 0 18 17.4l2-1.9M20 20v-4.5h-4.5\"/>",
	zoom: "<circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"m20 20-4.3-4.3M8.5 11h5M11 8.5v5\"/>",
	contents: "<path d=\"M9 6h11M9 12h11M9 18h11\"/><circle cx=\"4.5\" cy=\"6\" r=\"1\"/><circle cx=\"4.5\" cy=\"12\" r=\"1\"/><circle cx=\"4.5\" cy=\"18\" r=\"1\"/>",
	pages: "<rect x=\"7\" y=\"3\" width=\"13\" height=\"15\" rx=\"2\"/><path d=\"M4 7v11.5A2.5 2.5 0 0 0 6.5 21H16\"/>",
	bookmark: "<path d=\"M18 21l-6-4-6 4V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z\"/>",
	notes: "<path d=\"M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8z\"/><path d=\"M15 3v4a2 2 0 0 0 2 2h4M7.5 13h7M7.5 17h4\"/>",
	text: "<path d=\"M6 4h12\"/><path d=\"M12 4v16\"/>",
	underline: "<path d=\"M6.5 4v6a5.5 5.5 0 0 0 11 0V4\"/><path d=\"M4.5 20.5h15\"/>",
	strike: "<path d=\"M16 5.5c-.8-1.3-2.3-2-4.2-2-2.6 0-4.3 1.4-4.3 3.3 0 1.4.8 2.4 2.5 3.2\"/><path d=\"M8 17.5c.8 1.6 2.3 2.5 4.3 2.5 2.7 0 4.5-1.5 4.5-3.6 0-.9-.3-1.7-1-2.4\"/><path d=\"M3.5 12h17\"/>",
	help: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.6 9.2a2.5 2.5 0 0 1 4.8.8c0 1.7-2.4 2.2-2.4 3.7\"/><path d=\"M12 17.2h.01\"/>",
	sticky: "<path d=\"M15.5 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5z\"/><path d=\"M15 3v6h6\"/>",
	crop: "<path d=\"M6 2.5V16a2 2 0 0 0 2 2h13.5\"/><path d=\"M18 21.5V8a2 2 0 0 0-2-2H2.5\"/>",
	stamp: "<path d=\"m12 2.5 2.9 5.9 6.6 1-4.8 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5-4.8-4.6 6.6-1z\"/>",
	share: "<path d=\"M12 3v12M7.5 7.5 12 3l4.5 4.5\"/><path d=\"M5 12v6.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V12\"/>"
}, Fa = (e) => Object.hasOwn(Pa, e);
function Ia(e, t = 16) {
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Pa[e] ?? Pa.plugin ?? ""}</svg>`;
}
// ui/src/components/Icon.svelte
var La = /* @__PURE__ */ K("<span class=\"icon svelte-1yrfdk4\"></span>"), Ra = {
	hash: "svelte-1yrfdk4",
	code: "\n  /* sized by the interface's scale (Settings → font size, a tab's zoom), as the text beside it */.icon.svelte-1yrfdk4 {display:inline-flex;align-items:center;justify-content:center;flex:none;line-height:0;}.icon.svelte-1yrfdk4 svg {width:100%;height:100%;}"
};
function za(e, t) {
	Ke(t, !0), ui(e, Ra);
	let n = ta(t, "size", 3, 16);
	var r = La();
	let i;
	li(r, () => Ia(t.name, n()), !0), D(r), B(() => i = Si(r, "", i, {
		width: `calc(${n() ?? ""}px * var(--ui-scale, 1))`,
		height: `calc(${n() ?? ""}px * var(--ui-scale, 1))`
	})), q(e, r), qe();
}
// plugins/beta/catalog/ui/src/Icon.svelte
function $(e, t) {
	Ke(t, !0);
	let n = ta(t, "size", 3, 16);
	{
		let r = /* @__PURE__ */ M(() => Fa(t.name) ? t.name : "library");
		za(e, {
			get name() {
				return U(r);
			},
			get size() {
				return n();
			}
		});
	}
	qe();
}
// plugins/beta/catalog/ui/src/LibraryCover.svelte
var Ba = /* @__PURE__ */ K("<img alt=\"\"/>"), Va = /* @__PURE__ */ K("<div aria-hidden=\"true\"> </div>"), Ha = /* @__PURE__ */ K("<div><!></div>"), Ua = {
	hash: "svelte-enia8e",
	code: ".cover.svelte-enia8e {width:100%;aspect-ratio:2 / 3;object-fit:cover;border-radius:var(--radius-sm);background:var(--bg-alt);box-shadow:var(--shadow-sm);}.cover.big.svelte-enia8e {aspect-ratio:auto;max-height:280px;width:auto;max-width:100%;margin-bottom:10px;}.tile.svelte-enia8e {display:grid;place-items:center;font-size:2.2em;font-weight:600;box-shadow:none;background:hsl(var(--hue) 32% 50% / .22);color:hsl(var(--hue) 40% 42%);} /* literal: a hue per title */\n  /* the panel's: a tile its column's width while the picture is missing or on its way, not a blank column */.tile.big.svelte-enia8e {aspect-ratio:2 / 3;width:100%;max-height:240px;font-size:3em;}.wrap.svelte-enia8e {width:100%;min-height:1px;}"
};
function Wa(e, t) {
	Ke(t, !0), ui(e, Ua);
	let n = ta(t, "big", 3, !1), r = /* @__PURE__ */ P(null), i = /* @__PURE__ */ P(void 0);
	async function a(e) {
		let r = typeof e == "function" ? await e() : e;
		return r ? /^(https?:|data:|blob:)/i.test(r) ? r : t.atlas.thumbUrl(r.replace(/^!?\[\[|\]\]$/g, "").split("|")[0], n() ? 520 : 260) : null;
	}
	xn(() => {
		let e = t.cover, n = U(i);
		if (!n) return;
		let o = !0;
		F(r, null);
		let s = new IntersectionObserver((t) => {
			t.some((e) => e.isIntersecting) && (s.disconnect(), a(e).then((e) => {
				o && F(r, e, !0);
			}, () => {}));
		}, { rootMargin: "400px" });
		return s.observe(n), () => {
			o = !1, s.disconnect();
		};
	});
	let o = /* @__PURE__ */ M(() => t.title.replace(/[^\p{L}\p{N}]/gu, "").charAt(0).toUpperCase() || "?"), s = /* @__PURE__ */ M(() => [...t.title].reduce((e, t) => (e * 31 + t.charCodeAt(0)) % 360, 7));
	var c = Ha();
	let l;
	var u = L(c), d = (e) => {
		var t = Ba();
		let i;
		B(() => {
			i = Z(t, 1, "cover svelte-enia8e", null, i, { big: n() }), Q(t, "src", U(r));
		}), q(e, t);
	}, f = (e) => {
		var t = Va();
		let r, i;
		var a = R(t, !0);
		B(() => {
			r = Z(t, 1, "cover tile svelte-enia8e", null, r, { big: n() }), i = Si(t, "", i, { "--hue": U(s) }), J(a, U(o));
		}), q(e, t);
	};
	Y(u, (e) => {
		U(r) ? e(d) : e(f, -1);
	}), D(c), Qi(c, (e) => F(i, e), () => U(i)), B(() => l = Z(c, 1, "wrap svelte-enia8e", null, l, { big: n() })), q(e, c), qe();
}
// plugins/beta/catalog/ui/src/Stars.svelte
var Ga = /* @__PURE__ */ K("<button type=\"button\" class=\"svelte-n96ndj\">★</button>"), Ka = /* @__PURE__ */ K("<span class=\"stars svelte-n96ndj\" role=\"group\"></span>"), qa = /* @__PURE__ */ K("<span class=\"s svelte-n96ndj\">★</span>"), Ja = /* @__PURE__ */ K("<span class=\"stars svelte-n96ndj\" role=\"img\"></span>"), Ya = {
	hash: "svelte-n96ndj",
	code: ".stars.svelte-n96ndj {display:inline-flex;line-height:1;}button.svelte-n96ndj, .s.svelte-n96ndj {padding:0;border:0;font:inherit;color:transparent;background:linear-gradient(to right, var(--accent) var(--fill), var(--border) var(--fill));background-clip:text;-webkit-background-clip:text;}button.svelte-n96ndj {padding:4px 1px;font-size:calc(19px * var(--ui-scale, 1));cursor:pointer;}"
};
function Xa(e, t) {
	Ke(t, !0), ui(e, Ya);
	let n = /* @__PURE__ */ P(0), r = /* @__PURE__ */ M(() => U(n) || t.value), i = (e, t) => {
		let n = e.currentTarget.getBoundingClientRect();
		return e.detail && e.clientX - n.left < n.width / 2 ? t - .5 : t;
	}, a = (e) => `${Math.max(0, Math.min(1, U(r) - e + 1)) * 100}%`;
	var o = Lr(), s = ln(o), c = (e) => {
		var r = Ka();
		X(r, 20, () => [
			1,
			2,
			3,
			4,
			5
		], (e) => e, (e, r) => {
			var o = Ga();
			let s;
			B((e) => {
				Q(o, "aria-label", `${r ?? ""} of 5`), Q(o, "title", U(n) ? `${U(n)} of 5${U(n) === t.value ? " (press to take it away)" : ""}` : `${r} of 5`), s = Si(o, "", s, { "--fill": e });
			}, [() => a(r)]), G("mousemove", o, (e) => F(n, e.clientX - e.currentTarget.getBoundingClientRect().left < e.currentTarget.clientWidth / 2 ? r - .5 : r, !0)), Or("mouseleave", o, () => F(n, 0)), G("click", o, (e) => {
				let a = i(e, r);
				F(n, 0), t.set(a === t.value ? 0 : a);
			}), q(e, o);
		}), D(r), B(() => Q(r, "aria-label", t.value ? `Your rating: ${t.value} of 5` : "Not rated")), q(e, r);
	}, l = (e) => {
		var n = Ja();
		X(n, 20, () => [
			1,
			2,
			3,
			4,
			5
		], (e) => e, (e, t) => {
			var n = qa();
			let r;
			B((e) => r = Si(n, "", r, { "--fill": e }), [() => a(t)]), q(e, n);
		}), D(n), B(() => Q(n, "aria-label", `${t.value ?? ""} of 5`)), q(e, n);
	};
	Y(s, (e) => {
		t.set ? e(c) : e(l, -1);
	}), q(e, o), qe();
}
kr(["mousemove", "click"]);
// plugins/beta/catalog/ui/src/Library.svelte
var Za = /* @__PURE__ */ K("<button><!> </button>"), Qa = /* @__PURE__ */ K("<div class=\"drop-hint svelte-7gk24t\"> </div>"), $a = /* @__PURE__ */ K("<button role=\"radio\"> </button>"), eo = /* @__PURE__ */ K("<div class=\"atlas-seg\" role=\"radiogroup\" aria-label=\"Layout\"></div>"), to = /* @__PURE__ */ K("<button class=\"btn svelte-7gk24t\" title=\"Row height\" aria-label=\"Row height\"><!> </button> <button class=\"btn svelte-7gk24t\" title=\"Choose columns\" aria-haspopup=\"menu\"><!> Columns</button>", 1), no = /* @__PURE__ */ K("<button class=\"btn home svelte-7gk24t\"><!> <!></button>"), ro = /* @__PURE__ */ K("<form class=\"add svelte-7gk24t\"><input spellcheck=\"false\" class=\"svelte-7gk24t\"/> <button class=\"btn primary svelte-7gk24t\"> </button></form>"), io = /* @__PURE__ */ K("<label class=\"cols-row svelte-7gk24t\"><input type=\"checkbox\" class=\"svelte-7gk24t\"/> </label>"), ao = /* @__PURE__ */ K("<button class=\"scrim bare svelte-7gk24t\" aria-label=\"Close\"></button> <div class=\"cols-menu svelte-7gk24t\" role=\"menu\"><div class=\"cols-head svelte-7gk24t\">Columns</div> <!></div>", 1), oo = /* @__PURE__ */ K("<button> <span class=\"c svelte-7gk24t\"> </span></button>"), so = /* @__PURE__ */ K("<div class=\"types svelte-7gk24t\" role=\"toolbar\" aria-label=\"Type\"><button>All <span class=\"c svelte-7gk24t\"> </span></button> <!></div>"), co = /* @__PURE__ */ K("<button class=\"btn primary svelte-7gk24t\"> </button>"), lo = /* @__PURE__ */ K("<p class=\"muted pad svelte-7gk24t\"> <!></p>"), uo = /* @__PURE__ */ K("<span class=\"bar svelte-7gk24t\"></span>"), fo = /* @__PURE__ */ K("<button class=\"go svelte-7gk24t\"><!> <span class=\"t svelte-7gk24t\"></span> <!></button>"), po = /* @__PURE__ */ K("<section class=\"continue svelte-7gk24t\" aria-label=\"Continue\"><h4 class=\"svelte-7gk24t\">Continue</h4> <div class=\"strip svelte-7gk24t\"></div></section>"), mo = /* @__PURE__ */ K("<button class=\"twisty svelte-7gk24t\"><!></button>"), ho = /* @__PURE__ */ K("<span class=\"twisty svelte-7gk24t\"></span>"), go = /* @__PURE__ */ K("<div class=\"tree-row svelte-7gk24t\"><!> <button><!><span class=\"n svelte-7gk24t\"> </span><span class=\"c svelte-7gk24t\"> </span></button></div>"), _o = /* @__PURE__ */ K("<button><!><span class=\"n svelte-7gk24t\"> </span><span class=\"c svelte-7gk24t\"> </span></button>"), vo = /* @__PURE__ */ K("<h4 class=\"svelte-7gk24t\"> </h4> <!>", 1), yo = /* @__PURE__ */ K("<button><span class=\"hash svelte-7gk24t\">#</span><span class=\"n svelte-7gk24t\"> </span><span class=\"c svelte-7gk24t\"> </span></button>"), bo = /* @__PURE__ */ K("<button class=\"h4 svelte-7gk24t\"><!>Tags <span class=\"c svelte-7gk24t\"> </span></button> <!>", 1), xo = /* @__PURE__ */ K("<nav class=\"side svelte-7gk24t\"><button><!><span class=\"n svelte-7gk24t\"> </span><span class=\"c svelte-7gk24t\"> </span></button> <!> <!></nav>"), So = /* @__PURE__ */ K("<span class=\"th-grip svelte-7gk24t\" role=\"separator\"></span>"), Co = /* @__PURE__ */ K("<button role=\"columnheader\"><span class=\"th-t svelte-7gk24t\"> </span> <!> <!></button>"), wo = /* @__PURE__ */ K("<div class=\"thead svelte-7gk24t\"></div>"), To = /* @__PURE__ */ K("<button class=\"btn from-home svelte-7gk24t\"> <!></button>"), Eo = /* @__PURE__ */ K("<div class=\"from-head svelte-7gk24t\" role=\"heading\" aria-level=\"3\"><!><span class=\"fh svelte-7gk24t\"> </span> <span class=\"fc svelte-7gk24t\"> </span> <!></div>"), Do = /* @__PURE__ */ K("<span class=\"m svelte-7gk24t\"> </span>"), Oo = /* @__PURE__ */ K("<button><!> <!> <span class=\"t svelte-7gk24t\"></span> <!></button>"), ko = /* @__PURE__ */ K("<span class=\"td t svelte-7gk24t\"><!><span class=\"td-tt svelte-7gk24t\"></span></span>"), Ao = /* @__PURE__ */ K("<span> </span>"), jo = /* @__PURE__ */ K("<button></button>"), Mo = /* @__PURE__ */ K("<span class=\"flags svelte-7gk24t\"></span>"), No = /* @__PURE__ */ K("<button><span class=\"t svelte-7gk24t\"></span> <!> <!> <!></button>"), Po = /* @__PURE__ */ K("<!> <!>", 1), Fo = /* @__PURE__ */ K("<p class=\"muted pad none svelte-7gk24t\"> <!></p>"), Io = /* @__PURE__ */ K("<li class=\"svelte-7gk24t\"></li>"), Lo = /* @__PURE__ */ K("<li class=\"muted svelte-7gk24t\"> </li>"), Ro = /* @__PURE__ */ K("<aside class=\"detail many svelte-7gk24t\" aria-label=\"Picked\"><div class=\"kind svelte-7gk24t\"> </div> <ul class=\"picked svelte-7gk24t\"><!><!></ul> <div class=\"actions svelte-7gk24t\"><!><button class=\"btn svelte-7gk24t\">Clear</button></div></aside>"), zo = /* @__PURE__ */ K("<button class=\"scrim svelte-7gk24t\" aria-label=\"Close\"></button>"), Bo = /* @__PURE__ */ K("<button class=\"close icon-btn svelte-7gk24t\" aria-label=\"Close\" title=\"Close\"><!></button>"), Vo = /* @__PURE__ */ K("<span class=\"hint svelte-7gk24t\"> </span>"), Ho = /* @__PURE__ */ K("<textarea class=\"svelte-7gk24t\"></textarea>"), Uo = /* @__PURE__ */ K("<input class=\"svelte-7gk24t\"/>"), Wo = /* @__PURE__ */ K("<label> <!> <!></label>"), Go = /* @__PURE__ */ K("<form class=\"edit svelte-7gk24t\"><!> <div class=\"actions svelte-7gk24t\"><button class=\"btn primary svelte-7gk24t\">Save</button><button type=\"button\" class=\"btn svelte-7gk24t\">Cancel</button></div></form>"), Ko = /* @__PURE__ */ K("<button class=\"btn more-corner svelte-7gk24t\" aria-label=\"More\"><!></button>"), qo = /* @__PURE__ */ K("<div class=\"kind svelte-7gk24t\"> </div>"), Jo = /* @__PURE__ */ K("<p> </p>"), Yo = /* @__PURE__ */ K("<span class=\"muted\"> </span>"), Xo = /* @__PURE__ */ K("<div class=\"rate svelte-7gk24t\"><!><!></div>"), Zo = /* @__PURE__ */ K("<h3 class=\"svelte-7gk24t\"> </h3><p class=\"abstract own svelte-7gk24t\"> </p>", 1), Qo = /* @__PURE__ */ K("<div class=\"facts-pic svelte-7gk24t\"><!></div>"), $o = /* @__PURE__ */ K("<dt class=\"svelte-7gk24t\"> </dt><dd class=\"svelte-7gk24t\"> </dd>", 1), es = /* @__PURE__ */ K("<dl class=\"svelte-7gk24t\"></dl>"), ts = /* @__PURE__ */ K("<div><!> <!></div>"), ns = /* @__PURE__ */ K("<div class=\"choice svelte-7gk24t\" role=\"radiogroup\"><span class=\"svelte-7gk24t\"> </span> <!></div>"), rs = /* @__PURE__ */ K("<a target=\"_blank\" rel=\"noreferrer\" class=\"svelte-7gk24t\"><!> </a>"), is = /* @__PURE__ */ K("<div class=\"links svelte-7gk24t\"></div>"), as = /* @__PURE__ */ K("<button class=\"tag coll svelte-7gk24t\"><!> </button>"), os = /* @__PURE__ */ K("<button class=\"tag svelte-7gk24t\"> </button>"), ss = /* @__PURE__ */ K("<div class=\"tags svelte-7gk24t\"><!> <!></div>"), cs = /* @__PURE__ */ K("<h3 class=\"svelte-7gk24t\"> </h3><p class=\"abstract svelte-7gk24t\"> </p>", 1), ls = /* @__PURE__ */ K("<h3 class=\"svelte-7gk24t\">Your notes</h3><p class=\"abstract own svelte-7gk24t\"> </p><button class=\"atlas-btn more-notes svelte-7gk24t\">Open the notes</button>", 1), us = /* @__PURE__ */ K("<div></div>"), ds = /* @__PURE__ */ K("<div class=\"links-bar svelte-7gk24t\"><!></div>"), fs = /* @__PURE__ */ K("<!> <aside class=\"detail svelte-7gk24t\"><!> <!> <!> <!> <h2 class=\"svelte-7gk24t\"></h2> <!> <!> <!> <div class=\"actions svelte-7gk24t\"></div> <!> <!> <!> <!> <!> <!> <!></aside>", 1), ps = /* @__PURE__ */ K("<aside class=\"detail none svelte-7gk24t\" aria-label=\"Details\"><p> <span class=\"keys-only\"><br/>↑ ↓ move, Enter opens.</span></p></aside>"), ms = /* @__PURE__ */ K("<div tabindex=\"0\" role=\"application\"><!> <header class=\"svelte-7gk24t\"><h1 class=\"svelte-7gk24t\"><!> <span class=\"count svelte-7gk24t\"> </span></h1> <input class=\"search svelte-7gk24t\" spellcheck=\"false\"/> <!> <!> <!> <!> <!> <!></header> <!> <!> <!> <!> <div><!> <div><!> <!></div> <!></div></div>"), hs = {
	hash: "svelte-7gk24t",
	code: ".types.svelte-7gk24t {display:flex;gap:6px;flex-wrap:wrap;padding:0 16px 10px;}.chip.svelte-7gk24t {display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:999px;border:1px solid var(--border);color:var(--text-muted);font-size:calc(12.5px * var(--ui-scale, 1));}.chip.svelte-7gk24t:hover {background:var(--bg-hover);color:var(--text);}.chip.on.svelte-7gk24t {background:var(--accent-soft);border-color:color-mix(in srgb, var(--accent) 45%, transparent);color:var(--accent);}.chip.svelte-7gk24t .c:where(.svelte-7gk24t) {color:var(--text-faint);font-variant-numeric:tabular-nums;}.library.svelte-7gk24t {height:100%;display:flex;flex-direction:column;background:var(--bg);outline:none;position:relative;}.library.dragging.svelte-7gk24t {box-shadow:inset 0 0 0 2px var(--accent);}.drop-hint.svelte-7gk24t {position:absolute;inset:0;z-index:5;display:grid;place-items:center;pointer-events:none;background:color-mix(in srgb, var(--bg) 70%, transparent);color:var(--accent);font-size:calc(16px * var(--ui-scale, 1));font-weight:600;}header.svelte-7gk24t {display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:12px 16px;border-bottom:1px solid var(--border);}h1.svelte-7gk24t {display:inline-flex;gap:8px;align-items:center;margin:0 8px 0 0;font-size:calc(17px * var(--ui-scale, 1));color:var(--heading);}.count.svelte-7gk24t {font-size:.7em;font-weight:500;color:var(--text-faint);}input.svelte-7gk24t {font:inherit;font-size:calc(13px * var(--ui-scale, 1));color:var(--text);background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius-sm);padding:5px 9px;}input.svelte-7gk24t:focus {outline:none;border-color:var(--accent);}.search.svelte-7gk24t {flex:1;min-width:220px;}.add.svelte-7gk24t {display:flex;gap:6px;}.add.svelte-7gk24t input:where(.svelte-7gk24t) {width:270px;} /* the placeholder whole (clipped text is a bug) */.btn.svelte-7gk24t {display:inline-flex;gap:6px;align-items:center;border:1px solid var(--border-strong);}.btn.svelte-7gk24t:hover:not(:disabled) {background:var(--bg-hover);}.btn.svelte-7gk24t:disabled {opacity:.45;cursor:default;}.btn.danger.svelte-7gk24t {color:var(--red);}.edit.svelte-7gk24t {display:grid;grid-template-columns:1fr 2fr;gap:8px;margin:0 0 14px;padding:12px;border:1px solid var(--border-strong);border-radius:var(--radius-sm);background:var(--bg-alt);}.edit.svelte-7gk24t label:where(.svelte-7gk24t) {grid-column:1 / -1;display:flex;flex-direction:column;gap:3px;color:var(--text-muted);font-size:calc(12px * var(--ui-scale, 1));}.edit.svelte-7gk24t label.half:where(.svelte-7gk24t) {grid-column:auto;}.edit.svelte-7gk24t .actions:where(.svelte-7gk24t) {grid-column:1 / -1;}.edit.svelte-7gk24t textarea:where(.svelte-7gk24t) {font:inherit;font-size:calc(13px * var(--ui-scale, 1));color:var(--text);background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius-sm);padding:5px 9px;resize:vertical;}.hint.svelte-7gk24t {color:var(--text-faint);font-weight:400;}.body.svelte-7gk24t {flex:1;min-height:0;display:grid;grid-template-columns:210px minmax(300px, 1.15fr) minmax(280px, 1fr);}.body.bare.svelte-7gk24t {grid-template-columns:minmax(300px, 1.4fr) minmax(280px, 1fr);}.list.empty-list.svelte-7gk24t {grid-column:span 2;} /* nothing to list: its words get the detail's column too */.detail.none.svelte-7gk24t {display:grid;place-content:center;text-align:center;color:var(--text-faint);}.side.svelte-7gk24t {overflow:auto;border-right:1px solid var(--border);padding:8px 6px;background:var(--bg-alt);display:flex;flex-direction:column;gap:1px;}.side.svelte-7gk24t h4:where(.svelte-7gk24t), .side.svelte-7gk24t .h4:where(.svelte-7gk24t) {display:flex;align-items:center;gap:4px;margin:12px 8px 4px;padding:0;font-size:calc(10.5px * var(--ui-scale, 1));font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:var(--text-muted);text-align:left;}.side.svelte-7gk24t .h4:where(.svelte-7gk24t):hover {color:var(--text);}.item.svelte-7gk24t {display:flex;align-items:center;gap:7px;width:100%;padding:4px 8px;border-radius:var(--radius-sm);color:var(--text);text-align:left;font-size:calc(12.5px * var(--ui-scale, 1));}.item.svelte-7gk24t:hover {background:var(--bg-hover);}.item.on.svelte-7gk24t {background:var(--accent-soft);color:var(--heading);box-shadow:inset 2px 0 0 var(--accent);}.item.drop.svelte-7gk24t {outline:2px dashed var(--accent);outline-offset:-2px;background:var(--accent-soft);}.item.svelte-7gk24t .n:where(.svelte-7gk24t) {flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.c.svelte-7gk24t {color:var(--text-faint);font-size:.85em;font-variant-numeric:tabular-nums;}.hash.svelte-7gk24t {color:var(--text-faint);width:14px;text-align:center;}.tagitem.svelte-7gk24t {color:var(--text-muted);}.tag.coll.svelte-7gk24t {display:inline-flex;gap:4px;align-items:center;color:var(--text);}.list.svelte-7gk24t {overflow:hidden auto; /* the grid wraps: a horizontal offset only ever hid the first column */border-right:1px solid var(--border);padding:6px;position:relative;user-select:none;-webkit-user-select:none;}.list.svelte-7gk24t .marquee {position:absolute;z-index:2;pointer-events:none;border:1px solid var(--accent);background:color-mix(in srgb, var(--accent) 12%, transparent);border-radius:2px;}.tree-row.svelte-7gk24t {display:flex;align-items:center;min-width:0;}.tree-row.svelte-7gk24t .item:where(.svelte-7gk24t) {flex:1;min-width:0;}.twisty.svelte-7gk24t {flex:none;width:16px;height:22px;display:grid;place-items:center;color:var(--text-faint);padding:0;}.twisty.svelte-7gk24t:hover {color:var(--text);}.picked.svelte-7gk24t {margin:8px 0 12px;padding-left:18px;font-size:.9em;color:var(--text-muted);}.picked.svelte-7gk24t li:where(.svelte-7gk24t) {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.list.covers.svelte-7gk24t {display:grid;grid-template-columns:repeat(auto-fill, minmax(140px, 1fr));gap:16px 14px;align-content:start;padding:14px;}\n  /* a service's things, apart from the vault's: a band across the list with the way into the service's own app */.from-head.svelte-7gk24t {grid-column:1 / -1;display:flex;align-items:center;gap:8px;margin:14px 0 2px;padding:8px 10px;border-radius:var(--radius-sm);background:var(--bg-alt);border:1px solid var(--border);color:var(--text-muted);font-size:calc(12px * var(--ui-scale, 1));}.from-head.svelte-7gk24t:first-child {margin-top:0;}.from-head.svelte-7gk24t .fh:where(.svelte-7gk24t) {font-weight:600;letter-spacing:.02em;color:var(--heading);}.from-head.svelte-7gk24t .fc:where(.svelte-7gk24t) {color:var(--text-faint);font-variant-numeric:tabular-nums;}.home.svelte-7gk24t {display:inline-flex;align-items:center;gap:6px;}.from-home.svelte-7gk24t {margin-left:auto;display:inline-flex;align-items:center;gap:5px;}.mine-none.svelte-7gk24t {grid-column:1 / -1;margin:4px 2px 0;color:var(--text-muted);}.row.svelte-7gk24t {display:grid;grid-template-columns:minmax(0, 1fr) auto;gap:2px 10px;width:100%;text-align:left;padding:8px 10px;border-radius:var(--radius-sm);}.row.svelte-7gk24t:hover {background:var(--bg-hover);}.row.sel.svelte-7gk24t {background:var(--accent-soft);box-shadow:inset 2px 0 0 var(--accent);}.card.svelte-7gk24t {display:flex;flex-direction:column;gap:4px;text-align:left;padding:4px;border-radius:var(--radius-sm);min-width:0;}\n  /* a library of thousands: items out of view are not laid out or painted (still in the page, for the marquee and keys) */.row.svelte-7gk24t {content-visibility:auto;contain-intrinsic-size:auto 52px;}\n  /* never a card: its height (a cover's 2:3 at the column's width, then two lines) is not one number, and WebKit kept\n     the guessed one for cards laid out again after the pane came back (titles drawn over the covers); covers already\n     load only near the view (LibraryCover) */.card.svelte-7gk24t:hover {background:var(--bg-hover);}.card.sel.svelte-7gk24t {background:var(--accent-soft);box-shadow:0 0 0 2px var(--accent);}.card.svelte-7gk24t .t:where(.svelte-7gk24t) {font-size:.92em;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;}.card.svelte-7gk24t .m:where(.svelte-7gk24t) {font-size:.8em;}.t.svelte-7gk24t {grid-column:1;color:var(--heading);font-weight:550;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.m.svelte-7gk24t {grid-column:1;color:var(--text-muted);font-size:.9em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}\n  /* how far along: a thin bar, the done part in the accent */.bar.svelte-7gk24t {display:block;height:3px;border-radius:2px;background:linear-gradient(to right, var(--accent) calc(var(--p) * 100%), var(--border) 0);}.row.svelte-7gk24t .bar:where(.svelte-7gk24t) {grid-column:1 / -1;margin-top:3px;}.continue.svelte-7gk24t {flex:none;padding:8px 16px 10px;border-bottom:1px solid var(--border);}.continue.svelte-7gk24t h4:where(.svelte-7gk24t) {margin:0 0 6px;font-size:calc(10.5px * var(--ui-scale, 1));font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:var(--text-muted);}.strip.svelte-7gk24t {display:flex;gap:12px;overflow-x:auto;scrollbar-width:thin;padding-bottom:2px;}.go.svelte-7gk24t {flex:none;width:104px;display:flex;flex-direction:column;gap:4px;padding:3px;border-radius:var(--radius-sm);text-align:left;}.go.svelte-7gk24t:hover {background:var(--bg-hover);}.go.svelte-7gk24t .t:where(.svelte-7gk24t) {font-size:.82em;font-weight:500;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;}.narrow.svelte-7gk24t .continue:where(.svelte-7gk24t) {padding:6px 12px 8px;}.flags.svelte-7gk24t {grid-column:2;grid-row:1 / span 2;display:flex;gap:4px;align-items:center;}.flag.svelte-7gk24t {font-size:calc(11px * var(--ui-scale, 1));padding:1px 6px;border-radius:999px;background:var(--bg-hover);color:var(--text-muted);}.flag.red.svelte-7gk24t {color:var(--red);background:color-mix(in srgb, var(--red) 14%, transparent);}\n  /* a column; the linked mentions follow the item (at the bottom of a short card they stood apart, the column blank) */.detail.svelte-7gk24t {overflow:auto;padding:18px 22px 40px;display:flex;flex-direction:column;container-type:inline-size;}.detail.svelte-7gk24t > * {flex-shrink:0;}.facts.svelte-7gk24t {display:grid;gap:14px;margin:8px 0 4px;}\n  /* the picture a fixed, modest width: the fields get the rest (beside a 42 % picture they broke letter by letter) */.facts.pic.svelte-7gk24t {grid-template-columns:120px minmax(0, 1fr);align-items:start;}.facts-pic.svelte-7gk24t .cover.big {width:120px;}.facts-pic.svelte-7gk24t .cover.big {max-height:240px;margin:0;}.facts.svelte-7gk24t dl:where(.svelte-7gk24t) {margin:0;}.narrow.svelte-7gk24t .facts.pic:where(.svelte-7gk24t) {grid-template-columns:96px minmax(0, 1fr);}\n  /* a narrow panel (the usual ~300 px column): the picture on its own line, the fields the panel's whole width —\n     beside it the values broke inside words */\n  @container (max-width: 460px) {.facts.pic.svelte-7gk24t {grid-template-columns:minmax(0, 1fr);}.facts-pic.svelte-7gk24t .cover.big {width:auto;max-width:140px;max-height:190px;}\n  }\n  /* the mentions follow the item, open (an item's panel is where they matter), never pinned under an empty column */.links-bar.svelte-7gk24t {margin:22px -22px 0;padding-top:4px;display:flex;flex-direction:column;}\n  /* folded, the bar alone would stand mid-column over blank space: it goes to the column's foot instead; open, the\n     mentions follow the item and take the rest of the column (no third of it, as under a note) */.links-bar.svelte-7gk24t:has(.backlinks:not(.open)) {margin-top:auto;}.links-bar.svelte-7gk24t .backlinks.open {max-height:none;}.rate.svelte-7gk24t {display:flex;align-items:center;gap:8px;margin:6px 0 4px;}.abstract.own.svelte-7gk24t {white-space:pre-line;}.more-notes.svelte-7gk24t {align-self:flex-start;margin-top:4px;}.kind.svelte-7gk24t {text-transform:uppercase;letter-spacing:.07em;font-size:calc(11px * var(--ui-scale, 1));color:var(--text-faint);}h2.svelte-7gk24t {margin:4px 0 6px;font-size:calc(19px * var(--ui-scale, 1));color:var(--heading);line-height:1.3;}.authors.svelte-7gk24t {margin:0;color:var(--text);}.venue.svelte-7gk24t {margin:2px 0 0;color:var(--text-muted);font-style:italic;}dl.svelte-7gk24t {display:grid;grid-template-columns:max-content minmax(0, 1fr);gap:3px 12px;font-size:.9em;margin:10px 0;}dt.svelte-7gk24t {color:var(--text-faint);}dd.svelte-7gk24t {margin:0;overflow-wrap:anywhere;}.actions.svelte-7gk24t {display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 8px;}\n  /* in the card's corner, beside its kind line (the card is a column of rows: a float has no say in it) */.more-corner.svelte-7gk24t {align-self:flex-end;margin:-4px 0 -24px 8px;padding:0 8px;z-index:1;}.choice.svelte-7gk24t {display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:4px 0 10px;}.choice.svelte-7gk24t span:where(.svelte-7gk24t) {color:var(--text-faint);font-size:.85em;margin-right:2px;}.links.svelte-7gk24t {display:flex;flex-wrap:wrap;gap:14px;margin:6px 0;}.links.svelte-7gk24t a:where(.svelte-7gk24t) {display:inline-flex;gap:5px;align-items:center;color:var(--link, var(--accent));text-decoration:none;font-size:.92em;}.links.svelte-7gk24t a:where(.svelte-7gk24t):hover {text-decoration:underline;}.tags.svelte-7gk24t {display:flex;flex-wrap:wrap;gap:6px;margin:8px 0;}.tag.svelte-7gk24t {font-size:calc(11.5px * var(--ui-scale, 1));padding:2px 9px;border-radius:999px;border:1px solid var(--border-strong);color:var(--text-muted);}.tag.svelte-7gk24t:hover {color:var(--text);border-color:var(--accent);}h3.svelte-7gk24t {margin:18px 0 6px;font-size:calc(11px * var(--ui-scale, 1));text-transform:uppercase;letter-spacing:.07em;color:var(--text-muted);}.abstract.svelte-7gk24t {margin:0;line-height:1.6;color:var(--text);}.pad.svelte-7gk24t {padding:12px 16px;}\n  /* the covers are a grid: the \"nothing here\" line spans all its columns (on a phone it sat in one, a word a line) */.list.svelte-7gk24t .none:where(.svelte-7gk24t) {grid-column:1 / -1;} /* only the list's: the detail's empty column must stay in its own column */\n\n  /* narrow: one column; groups as a row of chips; the card as a sheet over the list */.narrow.svelte-7gk24t header:where(.svelte-7gk24t) {padding:10px 12px;gap:8px;}.narrow.svelte-7gk24t .search:where(.svelte-7gk24t) {flex:1 1 100%;min-width:0;order:1;}.narrow.svelte-7gk24t .add:where(.svelte-7gk24t) {flex:1 1 100%;order:2;}.narrow.svelte-7gk24t .add:where(.svelte-7gk24t) input:where(.svelte-7gk24t) {flex:1;width:auto;min-width:0;}.narrow.svelte-7gk24t .types:where(.svelte-7gk24t) {padding:0 12px 8px;flex-wrap:nowrap;overflow-x:auto;}.narrow.svelte-7gk24t .body:where(.svelte-7gk24t), .narrow.svelte-7gk24t .body.bare:where(.svelte-7gk24t) {display:flex;flex-direction:column;}.narrow.svelte-7gk24t .side:where(.svelte-7gk24t) {flex:none;flex-direction:row;align-items:center;gap:6px;overflow-x:auto;overflow-y:hidden;border-right:0;border-bottom:1px solid var(--border);padding:6px 12px;}.narrow.svelte-7gk24t .side:where(.svelte-7gk24t) h4:where(.svelte-7gk24t), .narrow.svelte-7gk24t .side:where(.svelte-7gk24t) .h4:where(.svelte-7gk24t) {margin:0 2px 0 6px;flex:none;}.narrow.svelte-7gk24t .side:where(.svelte-7gk24t) .item:where(.svelte-7gk24t) {width:auto;flex:none;max-width:70vw;padding:5px 10px;border-radius:999px;border:1px solid var(--border);}.narrow.svelte-7gk24t .side:where(.svelte-7gk24t) .item.on:where(.svelte-7gk24t) {box-shadow:none;border-color:color-mix(in srgb, var(--accent) 45%, transparent);}.narrow.svelte-7gk24t .list:where(.svelte-7gk24t) {flex:1;border-right:0;}.narrow.svelte-7gk24t .list.covers:where(.svelte-7gk24t) {grid-template-columns:repeat(auto-fill, minmax(104px, 1fr));gap:12px 10px;padding:10px 12px;}.scrim.svelte-7gk24t {position:absolute;inset:0;z-index:6;background:var(--scrim);border:0;padding:0;cursor:default;}.narrow.svelte-7gk24t .detail:where(.svelte-7gk24t) {position:absolute;left:0;right:0;bottom:0;z-index:7;max-height:80%;padding:18px 16px calc(24px + env(safe-area-inset-bottom, 0px));background:var(--bg-elev);border-top:1px solid var(--border-strong);border-radius:14px 14px 0 0;box-shadow:var(--shadow-pop);}\n  /* a thin pane under a mouse is no phone: the page stays in reach above the sheet */\n  @media not all and (pointer: coarse) {.narrow.svelte-7gk24t .body:where(.svelte-7gk24t) .scrim:where(.svelte-7gk24t) {display:none;}.narrow.svelte-7gk24t .detail:where(.svelte-7gk24t) {max-height:55%;}\n  }.narrow.svelte-7gk24t .detail:where(.svelte-7gk24t) .cover.big {max-height:180px;}\n  /* stays at the sheet's top right while its card scrolls */.close.svelte-7gk24t {position:sticky;top:0;float:right;z-index:1;margin:-8px -6px 0 8px;width:36px;height:36px;display:grid;place-items:center;border-radius:50%;background:var(--bg-hover);}\n\n  /* ---- table layout: sortable, resizable columns (Zotero/Calibre-style) --------------------------------------- */.list.table.svelte-7gk24t {display:block;padding:0;}.thead.svelte-7gk24t {position:sticky;top:0;z-index:3;display:grid;grid-template-columns:var(--cols);background:var(--bg-alt);border-bottom:1px solid var(--border-strong);}.th.svelte-7gk24t {position:relative;display:flex;align-items:center;gap:4px;padding:7px 10px;text-align:left;min-width:0;font-size:calc(11.5px * var(--ui-scale, 1));font-weight:600;color:var(--text-muted);text-transform:uppercase;letter-spacing:.04em;}.th.svelte-7gk24t:hover {color:var(--text);}.th.num.svelte-7gk24t {justify-content:flex-end;}.th-t.svelte-7gk24t {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.th-grip.svelte-7gk24t {position:absolute;right:-3px;top:0;width:7px;height:100%;cursor:col-resize;z-index:1;touch-action:none;}.th-grip.svelte-7gk24t:hover {background:linear-gradient(var(--accent), var(--accent)) center / 2px 60% no-repeat;}.trow.svelte-7gk24t {display:grid;grid-template-columns:var(--cols);align-items:center;width:100%;text-align:left;border-bottom:1px solid var(--border);content-visibility:auto;contain-intrinsic-size:auto 38px;}.trow.svelte-7gk24t:hover {background:var(--bg-hover);}.trow.sel.svelte-7gk24t {background:var(--accent-soft);box-shadow:inset 2px 0 0 var(--accent);}.td.svelte-7gk24t {padding:8px 10px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:calc(12.5px * var(--ui-scale, 1));color:var(--text-muted);}.td.num.svelte-7gk24t {text-align:right;font-variant-numeric:tabular-nums;}.td.t.svelte-7gk24t {display:flex;align-items:center;gap:6px;color:var(--heading);font-weight:550;}.td.t.svelte-7gk24t svg {flex:none;color:var(--text-faint);}.td-tt.svelte-7gk24t {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.list.table.compact.svelte-7gk24t .td:where(.svelte-7gk24t) {padding:4px 10px;}.list.table.compact.svelte-7gk24t .trow:where(.svelte-7gk24t) {contain-intrinsic-size:auto 28px;}.cols-menu.svelte-7gk24t {position:fixed;z-index:30;min-width:172px;max-height:70vh;overflow:auto;padding:6px;background:var(--bg-elev);border:1px solid var(--border-strong);border-radius:var(--radius-sm);box-shadow:var(--shadow-pop);display:flex;flex-direction:column;gap:1px;}.cols-head.svelte-7gk24t {font-size:calc(10.5px * var(--ui-scale, 1));text-transform:uppercase;letter-spacing:.06em;color:var(--text-faint);padding:2px 8px 5px;}.cols-row.svelte-7gk24t {display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:var(--radius-sm);font-size:calc(12.5px * var(--ui-scale, 1));color:var(--text);cursor:pointer;}.cols-row.svelte-7gk24t:hover {background:var(--bg-hover);}.scrim.bare.svelte-7gk24t {position:fixed;inset:0;z-index:29;background:transparent;border:0;padding:0;}.narrow.svelte-7gk24t .list.table:where(.svelte-7gk24t) .thead:where(.svelte-7gk24t) {display:none;} /* a phone: the title cell alone reads as a list */.narrow.svelte-7gk24t .list.table:where(.svelte-7gk24t) .trow:where(.svelte-7gk24t) {grid-template-columns:1fr;}.narrow.svelte-7gk24t .list.table:where(.svelte-7gk24t) .td:where(.svelte-7gk24t):not(.t) {display:none;}"
};
function gs(e, t) {
	Ke(t, !0), ui(e, hs);
	let n = (e, t = d) => {
		var n = Za();
		let r;
		var i = L(n), a = (e) => {
			$(e, {
				get name() {
					return t().icon;
				},
				size: 14
			});
		};
		Y(i, (e) => {
			t().icon && e(a);
		});
		var o = z(i);
		D(n), B(() => {
			r = Z(n, 1, "btn svelte-7gk24t", null, r, {
				primary: t().primary,
				danger: t().danger
			}), n.disabled = t().disabled, Q(n, "title", t().title), J(o, ` ${t().label ?? ""}`);
		}), G("click", n, () => void Me(t())), q(e, n);
	}, r = (e, n, r = "info", i) => t.atlas.toast(e, n, r, { timeout: i }), i = (e) => t.atlas.richTitle(e), a = /* @__PURE__ */ P(I(W(() => la.get(t.source.id) ?? []))), o = /* @__PURE__ */ P(""), s = /* @__PURE__ */ P(I(W(() => ua.get(t.source.id)?.q ?? ""))), c = W(() => ua.get(t.source.id)), l = /* @__PURE__ */ P(I(c?.scope ?? { kind: "all" })), u = /* @__PURE__ */ P(I(c?.tab ?? null)), f = /* @__PURE__ */ P(!1), p = /* @__PURE__ */ P(I(W(() => ua.get(t.source.id)?.selId ?? null))), m = W(() => t.atlas.settings ?? {}), g = /* @__PURE__ */ P(I(W(() => ua.get(t.source.id)?.sortId ?? t.source.sorts[0]?.id ?? ""))), _ = /* @__PURE__ */ P(I(W(() => {
		let e = ua.get(t.source.id)?.layout, n = m.default_layout;
		return e ?? (n && t.source.layouts.includes(n) ? n : t.source.layouts[0]);
	}))), v = /* @__PURE__ */ P(I(W(() => ua.get(t.source.id)?.density ?? m.default_density ?? "comfortable"))), y = /* @__PURE__ */ P(I([])), b, x = /* @__PURE__ */ M(() => t.source.columns ?? []), ee = /* @__PURE__ */ M(() => U(x)[0]), te = () => U(x).filter((e) => e.on !== !1).map((e) => e.key), S = /* @__PURE__ */ P(I(W(() => ua.get(t.source.id)?.table ?? {
		shown: te(),
		widths: {},
		by: null,
		desc: !1
	}))), ne = /* @__PURE__ */ M(() => [U(ee), ...U(S).shown.map((e) => U(x).find((t) => t.key === e)).filter((e) => !!e && e !== U(ee))].filter(Boolean)), re = (e, t) => U(S).widths[e] ?? U(x).find((t) => t.key === e)?.width ?? t, ie = /* @__PURE__ */ P(null);
	function ae(e) {
		F(S, {
			...U(S),
			shown: U(S).shown.includes(e) ? U(S).shown.filter((t) => t !== e) : [...U(S).shown, e]
		}, !0);
	}
	function oe(e) {
		F(S, U(S).by === e ? {
			...U(S),
			desc: !U(S).desc
		} : {
			...U(S),
			by: e,
			desc: !1
		}, !0);
	}
	let se = null;
	function ce(e, t) {
		e.preventDefault(), e.stopPropagation(), se = {
			key: t,
			x0: e.clientX,
			w0: re(t, 120)
		}, e.currentTarget.setPointerCapture(e.pointerId);
	}
	function le(e) {
		if (!se) return;
		let t = Math.max(56, Math.min(520, se.w0 + (e.clientX - se.x0)));
		F(S, {
			...U(S),
			widths: {
				...U(S).widths,
				[se.key]: t
			}
		}, !0);
	}
	let ue = () => {
		se = null;
	};
	async function de() {
		try {
			let e = new Map(U(a).map((e) => [e.id, e])), n = await t.source.load();
			F(a, n.map((t) => {
				let n = e.get(t.id);
				return n && JSON.stringify(n) === JSON.stringify(t) ? n : t;
			}), !0), la.set(t.source.id, U(a)), F(o, "");
		} catch (e) {
			F(o, ia(e), !0);
		}
	}
	let fe = /* @__PURE__ */ M(() => ha(U(a), (e) => e.groups, t.source.groupOrder)), pe = /* @__PURE__ */ M(() => U(fe).some(([e]) => e.includes(fa))), me = /* @__PURE__ */ P(I([])), he = /* @__PURE__ */ P(I([])), ge = /* @__PURE__ */ M(() => new Set([...U(me), ...U(fe).map(([e]) => e.split(fa)[0])].filter((e) => !U(he).includes(e)))), _e = /* @__PURE__ */ M(() => U(pe) ? ma(U(fe), U(ge)) : []);
	function ve(e) {
		U(ge).has(e) ? (F(me, U(me).filter((t) => t !== e), !0), F(he, [...U(he), e], !0)) : (F(he, U(he).filter((t) => t !== e), !0), F(me, [...U(me), e], !0));
	}
	let ye = /* @__PURE__ */ M(() => ha(U(a), (e) => e.tags)), C = /* @__PURE__ */ M(() => {
		let e = U(a);
		return (typeof t.source.tabs == "function" ? t.source.tabs() : t.source.tabs ?? []).map((t) => ({
			...t,
			n: e.filter((e) => e.tab === t.id).length
		})).filter((e) => e.n || e.always);
	}), be = (e, t) => U(l).kind === e && (e === "all" || U(l).name === t), xe = (e) => (!U(u) || e.tab === U(u)) && (U(l).kind === "all" || (U(l).kind === "group" ? pa(e.groups, U(l).name) : (e.tags ?? []).includes(U(l).name))), Se = /* @__PURE__ */ M(() => U(a).filter((e) => xe(e) && da(e, U(s)))), Ce = (e) => e ? e.from ?? t.source.from ?? "" : "", w = /* @__PURE__ */ M(() => {
		let e = U(_) === "table" && U(S).by ? U(x).find((e) => e.key === U(S).by) : null, n = e ? sa(U(Se), e, U(S).desc) : oa(U(Se), t.source.sorts.find((e) => e.id === U(g)) ?? { id: "" }), r = [...new Set(n.map(Ce).filter(Boolean))];
		return [...n.filter((e) => !Ce(e)), ...r.flatMap((e) => n.filter((t) => Ce(t) === e))];
	}), we = /* @__PURE__ */ M(() => U(a).filter((e) => !Ce(e)).length), Te = (e) => t.source.homes?.find((t) => t.from === e), T = /* @__PURE__ */ M(() => U(w).find((e) => e.id === U(p)) ?? U(w)[0] ?? null), Ee = /* @__PURE__ */ M(() => U(s) || U(l).kind !== "all" ? [] : ca(U(a).filter((e) => (!U(u) || e.tab === U(u)) && (!U(we) || !Ce(e))), 8));
	function E(e) {
		t.source.open ? t.source.open(e) : (F(p, e.id, !0), F(k, [e.id], !0));
	}
	let De = /* @__PURE__ */ P(1e3), Oe = /* @__PURE__ */ M(() => U(De) < 700), Ae = /* @__PURE__ */ M(() => U(Oe) ? U(p) !== null && U(T)?.id === U(p) ? U(T) : null : U(T)), O = /* @__PURE__ */ P(null);
	xn(() => {
		let e = U(T);
		if (!e) {
			F(O, null);
			return;
		}
		let n = W(() => t.source.detail(e));
		if (!(n instanceof Promise)) {
			F(O, n, !0);
			return;
		}
		let r = !0;
		return n.then((e) => {
			r && F(O, e, !0);
		}, (e) => {
			r && F(o, ia(e), !0);
		}), () => {
			r = !1;
		};
	});
	let je = /* @__PURE__ */ P(null);
	async function Me(e) {
		"edit" in e ? F(je, {
			def: e.edit,
			values: Object.fromEntries(e.edit.fields.map((e) => [e.key, e.value]))
		}, !0) : "confirm" in e && !await t.atlas.confirm(e.confirm.title, {
			hint: e.confirm.hint,
			ok: e.confirm.button,
			danger: !0
		}) || await Ne(e.run);
	}
	async function Ne(e) {
		try {
			await e();
		} catch (e) {
			r("It did not work", ia(e), "error");
		}
		await de();
	}
	async function Pe() {
		if (U(je)) try {
			await U(je).def.save(U(je).values), F(je, null), await de();
		} catch (e) {
			r("Could not save", ia(e), "error");
		}
	}
	let Fe = /* @__PURE__ */ M(() => U(T)?.id);
	xn(() => {
		U(Fe), F(je, null);
	});
	let Ie = /* @__PURE__ */ P(!1), Le = /* @__PURE__ */ P("");
	async function Re() {
		if (t.source.add && U(Le).trim() && !U(Ie)) {
			F(Ie, !0);
			try {
				let e = await t.source.add.run(U(Le).trim());
				await de(), e && F(p, e, !0), F(Le, "");
			} catch (e) {
				r("Could not add it", ia(e), "error", 9e3);
			} finally {
				F(Ie, !1);
			}
		}
	}
	let ze = /* @__PURE__ */ P(!1);
	async function Be(e) {
		if (e.preventDefault(), F(ze, !1), !t.source.drop) return;
		let n = [...e.dataTransfer?.files ?? []].filter((e) => t.source.drop.accept.test(e.name));
		if (!n.length) {
			r("Nothing here can take these files");
			return;
		}
		let i = await t.source.drop.run(n);
		await de(), i && F(p, i, !0);
	}
	let Ve = "text/x-atlas-library", He = /* @__PURE__ */ P(null);
	function Ue(e, t) {
		let n = U(k).length > 1 && U(Ge).has(t.id) ? U(k) : [t.id];
		e.dataTransfer?.setData(Ve, JSON.stringify(n)), e.dataTransfer && (e.dataTransfer.effectAllowed = "move");
	}
	let We = (e) => ({
		ondragover: (n) => {
			t.source.regroup && n.dataTransfer?.types.includes(Ve) && (n.preventDefault(), F(He, e, !0));
		},
		ondragleave: () => {
			U(He) === e && F(He, null);
		},
		ondrop: async (n) => {
			let i = JSON.parse(n.dataTransfer?.getData(Ve) || "[]");
			if (t.source.regroup && i.length) {
				n.preventDefault(), n.stopPropagation(), F(He, null);
				try {
					await t.source.regroup(U(a).filter((e) => i.includes(e.id)), e);
				} catch (e) {
					r("Not moved", ia(e), "error");
				}
				await de();
			}
		}
	}), k = /* @__PURE__ */ P(I([])), A = null, Ge = /* @__PURE__ */ M(() => new Set(U(k))), Je = /* @__PURE__ */ M(() => U(w).filter((e) => U(Ge).has(e.id))), Ye = (e) => U(k).length > 1 ? U(Ge).has(e.id) : U(Ae)?.id === e.id;
	function Xe(e, n) {
		if (U(Oe) && matchMedia("(pointer: coarse)").matches && t.source.open && !e.ctrlKey && !e.metaKey && !e.shiftKey && e.target.closest(".wrap")) t.source.open(n);
		else {
			if (e.ctrlKey || e.metaKey) {
				let e = U(k).length ? U(k) : U(T) ? [U(T).id] : [];
				F(k, e.includes(n.id) ? e.filter((e) => e !== n.id) : [...e, n.id], !0);
			} else if (e.shiftKey && A) {
				let e = U(w).findIndex((e) => e.id === A), t = U(w).indexOf(n);
				F(k, e < 0 ? [n.id] : U(w).slice(Math.min(e, t), Math.max(e, t) + 1).map((e) => e.id), !0);
			} else F(k, [n.id], !0);
			e.shiftKey || (A = n.id), F(p, n.id, !0);
		}
	}
	async function Ze(e, n) {
		if (typeof t.atlas.shell.popMenu != "function") return;
		if (U(k).length > 1 && U(Ge).has(n.id)) {
			t.atlas.shell.popMenu(e, U(j).map((e) => ({
				label: e.label,
				icon: e.icon,
				danger: e.danger,
				disabled: e.disabled,
				run: () => Me(e)
			})));
			return;
		}
		F(k, [n.id], !0), A = n.id, F(p, n.id, !0);
		let r = t.source.detail(n), i = r instanceof Promise ? null : r, a = [];
		if (t.source.open && !i?.actions.some((e) => e.primary) && a.push({
			label: "Open",
			icon: "book-open",
			run: () => t.source.open(n)
		}), i) {
			let e = (e) => ({
				label: "confirm" in e ? `${e.label.replace(/…$/, "")}…` : e.label,
				icon: e.icon,
				danger: e.danger,
				disabled: e.disabled,
				run: () => Me(e)
			});
			if (a.push(...i.actions.filter((e) => !e.more && !e.danger).map(e)), i.choice) {
				a.push(null);
				for (let e of i.choice.options) a.push({
					label: `${e.on ? "✓ " : ""}${e.label}`,
					detail: i.choice.label,
					disabled: e.on,
					run: () => Ne(e.run)
				});
			}
			a.push(null, ...i.actions.filter((e) => e.more && !e.danger).map(e)), a.push(null, ...i.actions.filter((e) => e.danger).map(e));
		}
		t.atlas.shell.popMenu(e, a.map((e) => e && {
			...e,
			run: async () => {
				await e.run();
			}
		}), {
			path: n.note,
			openLabel: t.source.open ? "Open its note" : "Open"
		});
	}
	function Qe(e, n) {
		typeof t.atlas.shell.popMenu == "function" && t.atlas.shell.popMenu(e, n.map((e) => ({
			label: e.label,
			icon: e.icon,
			danger: e.danger,
			disabled: e.disabled,
			run: async () => {
				await Me(e);
			}
		})));
	}
	let $e = [];
	function et(e, t) {
		t ? $e.length || ($e = U(k)) : $e = [], F(k, [.../* @__PURE__ */ new Set([...$e, ...e])], !0), e.length && F(p, e.at(-1), !0);
	}
	let j = /* @__PURE__ */ M(() => {
		let e = U(Je);
		if (e.length < 2) return [];
		let n = t.source.open;
		return [...n ? [{
			label: `Open ${e.length}`,
			icon: "folder-open",
			primary: !0,
			run: () => {
				for (let t of e.slice(0, 20)) n(t);
			}
		}] : [], ...t.source.many?.(e) ?? []];
	});
	function tt(e) {
		if (!U(w).length) return;
		let t = Math.max(0, Math.min(U(w).length - 1, (U(T) ? U(w).indexOf(U(T)) : -1) + e));
		F(p, U(w)[t].id, !0), F(k, [U(p)], !0), A = U(p);
		let n = !!b?.contains(document.activeElement);
		requestAnimationFrame(() => {
			let e = b?.querySelector(".row.sel, .card.sel, .trow.sel");
			e?.scrollIntoView({ block: "nearest" }), n && e?.focus();
		});
	}
	function nt(e) {
		if (e.target.closest("input, select, textarea")) return;
		if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "a") {
			e.preventDefault(), F(k, U(w).map((e) => e.id), !0);
			return;
		}
		if (e.key === "Escape" && U(k).length > 1) {
			e.preventDefault(), F(k, U(T) ? [U(T).id] : [], !0);
			return;
		}
		if (e.ctrlKey || Ca(e) || e.altKey) return;
		let n = e.key;
		if (n === "ArrowDown" || n === "j" || U(_) === "covers" && n === "ArrowRight") tt(1);
		else if (n === "ArrowUp" || n === "k" || U(_) === "covers" && n === "ArrowLeft") tt(-1);
		else if (n === "Enter" && U(T) && t.source.open) t.source.open(U(T));
		else if (U(T) && t.source.keys?.[n]) t.source.keys[n](U(T));
		else return;
		e.preventDefault();
	}
	function rt(e, n) {
		return { destroy: t.atlas.mountBlock(e, {
			type: "backlinks",
			path: n,
			open: !0
		}) };
	}
	xn(() => {
		ua.set(t.source.id, {
			scope: U(l),
			tab: U(u),
			q: U(s),
			selId: U(p),
			sortId: U(g),
			layout: U(_),
			density: U(v),
			table: U(S),
			scroll: W(() => ua.get(t.source.id)?.scroll ?? 0)
		});
	});
	let at = () => {
		let e = ua.get(t.source.id);
		e && b && (e.scroll = b.scrollTop);
	};
	na(() => {
		let e = ua.get(t.source.id)?.scroll ?? 0;
		c?.reveal ? requestAnimationFrame(() => b?.querySelector(".row.sel, .card.sel, .trow.sel")?.scrollIntoView({ block: "center" })) : e && b && requestAnimationFrame(() => {
			b.scrollTop = e;
		}), b?.addEventListener("scroll", at, { passive: !0 }), de(), t.source.tools?.().then((e) => F(y, e, !0), () => {});
		let n, r = t.source.watch?.(() => {
			clearTimeout(n), n = setTimeout(de, 1200);
		});
		return () => {
			r?.(), clearTimeout(n), b?.removeEventListener("scroll", at);
		};
	});
	var ot = ms();
	let st;
	var ct = L(ot), lt = (e) => {
		var n = Qa(), r = R(n, !0);
		B(() => J(r, t.source.drop.hint)), q(e, n);
	};
	Y(ct, (e) => {
		U(ze) && t.source.drop && e(lt);
	});
	var ut = z(ct, 2), dt = L(ut), ft = L(dt);
	$(ft, {
		get name() {
			return t.source.icon;
		},
		size: 18
	});
	var pt = z(ft), mt = R(z(pt), !0);
	D(dt);
	var ht = z(dt, 2);
	zi(ht);
	var gt = z(ht, 2), _t = (e) => {
		{
			let n = /* @__PURE__ */ M(() => t.source.sorts.map((e) => ({
				value: e.id,
				label: `Sort: ${e.label}`
			})));
			Na(e, {
				get value() {
					return U(g);
				},
				label: "Sort by",
				onchange: (e) => F(g, e, !0),
				get options() {
					return U(n);
				}
			});
		}
	};
	Y(gt, (e) => {
		t.source.sorts.length > 1 && e(_t);
	});
	var vt = z(gt, 2), yt = (e) => {
		var n = eo();
		X(n, 20, () => t.source.layouts, (e) => e, (e, t) => {
			var n = $a();
			let r;
			var i = R(n, !0);
			B(() => {
				Q(n, "aria-checked", U(_) === t), r = Z(n, 1, "", null, r, { on: U(_) === t }), J(i, t === "covers" ? "Covers" : t === "table" ? "Table" : "List");
			}), G("click", n, () => F(_, t, !0)), q(e, n);
		}), D(n), q(e, n);
	};
	Y(vt, (e) => {
		t.source.layouts.length > 1 && e(yt);
	});
	var bt = z(vt, 2), xt = (e) => {
		var t = to(), n = ln(t), r = L(n);
		{
			let e = /* @__PURE__ */ M(() => U(v) === "compact" ? "rows" : "menu");
			$(r, {
				get name() {
					return U(e);
				},
				size: 14
			});
		}
		var i = z(r);
		D(n);
		var a = z(n, 2);
		$(L(a), {
			name: "columns",
			size: 14
		}), ke(), D(a), B(() => J(i, ` ${U(v) === "compact" ? "Compact" : "Cozy"}`)), G("click", n, () => F(v, U(v) === "compact" ? "comfortable" : "compact", !0)), G("click", a, (e) => F(ie, U(ie) ? null : {
			x: e.clientX,
			y: e.currentTarget.getBoundingClientRect().bottom + 4
		}, !0)), q(e, t);
	};
	Y(bt, (e) => {
		U(_) === "table" && U(x).length > 1 && e(xt);
	});
	var St = z(bt, 2);
	X(St, 17, () => (t.source.homes ?? []).filter((e) => !U(w).some((t) => Ce(t) === e.from)), (e) => e.from, (e, t) => {
		var n = no(), r = L(n);
		$(r, {
			name: "server",
			size: 14
		});
		var i = z(r);
		$(z(i), {
			name: "external-link",
			size: 12
		}), D(n), B(() => {
			Q(n, "title", `Open ${U(t).from ?? ""} in its own tab: what is there, yours or not`), J(i, ` ${U(t).label ?? ""} `);
		}), G("click", n, () => void Ne(U(t).run)), q(e, n);
	});
	var N = z(St, 2), Ct = (e) => {
		var n = ro(), r = L(n);
		zi(r);
		var i = z(r, 2), a = R(i, !0);
		D(n), B((e) => {
			Q(r, "placeholder", t.source.add.placeholder), r.disabled = U(Ie), i.disabled = e, J(a, U(Ie) ? t.source.add.busy : "Add");
		}, [() => !U(Le).trim() || U(Ie)]), Or("submit", n, (e) => {
			e.preventDefault(), Re();
		}), Ki(r, () => U(Le), (e) => F(Le, e)), q(e, n);
	};
	Y(N, (e) => {
		t.source.add && e(Ct);
	}), X(z(N, 2), 17, () => U(y), (e) => e.label, (e, t) => {
		n(e, () => U(t));
	}), D(ut);
	var wt = z(ut, 2), Tt = (e) => {
		var t = ao(), n = ln(t), r = z(n, 2);
		let i;
		X(z(L(r), 2), 17, () => U(x).slice(1), (e) => e.key, (e, t) => {
			var n = io(), r = L(n);
			zi(r);
			var i = z(r);
			D(n), B((e) => {
				Bi(r, e), J(i, ` ${U(t).label ?? ""}`);
			}, [() => U(S).shown.includes(U(t).key)]), G("change", r, () => ae(U(t).key)), q(e, n);
		}), D(r), B(() => i = Si(r, "", i, {
			left: `${U(ie).x ?? ""}px`,
			top: `${U(ie).y ?? ""}px`
		})), G("click", n, () => F(ie, null)), q(e, t);
	};
	Y(wt, (e) => {
		U(ie) && e(Tt);
	});
	var Et = z(wt, 2), Dt = (e) => {
		var t = so(), n = L(t);
		let r;
		var i = R(z(L(n)), !0);
		D(n), X(z(n, 2), 17, () => U(C), (e) => e.id, (e, t) => {
			var n = oo();
			let r;
			var i = L(n), a = R(z(i), !0);
			D(n), B(() => {
				r = Z(n, 1, "chip svelte-7gk24t", null, r, { on: U(u) === U(t).id }), Q(n, "aria-pressed", U(u) === U(t).id), J(i, `${U(t).title ?? ""} `), J(a, U(t).n);
			}), G("click", n, () => F(u, U(u) === U(t).id ? null : U(t).id, !0)), q(e, n);
		}), D(t), B(() => {
			r = Z(n, 1, "chip svelte-7gk24t", null, r, { on: !U(u) }), J(i, U(a).length);
		}), G("click", n, () => F(u, null)), q(e, t);
	};
	Y(Et, (e) => {
		U(C).length > 1 && e(Dt);
	});
	var Ot = z(Et, 2), kt = (e) => {
		var n = lo(), r = L(n, !0), i = z(r), a = (e) => {
			var n = co(), r = R(n, !0);
			B(() => J(r, t.source.setup.label)), G("click", n, () => void Ne(async () => {
				await t.source.setup?.run(), await de();
			})), q(e, n);
		};
		Y(i, (e) => {
			t.source.setup && e(a);
		}), D(n), B(() => J(r, t.source.setup ? t.source.empty : U(o))), q(e, n);
	};
	Y(Ot, (e) => {
		U(o) && e(kt);
	});
	var At = z(Ot, 2), jt = (e) => {
		var n = po(), r = z(L(n), 2);
		X(r, 21, () => U(Ee), (e) => e.id, (e, n) => {
			var r = fo(), a = L(r);
			Wa(a, {
				get atlas() {
					return t.atlas;
				},
				get cover() {
					return U(n).cover;
				},
				get title() {
					return U(n).title;
				}
			});
			var o = z(a, 2);
			li(o, () => i(U(n).title), !0), D(o);
			var s = z(o, 2), c = (e) => {
				var t = uo();
				let r;
				B((e) => {
					Q(t, "aria-label", `${e ?? ""} %`), r = Si(t, "", r, { "--p": U(n).progress });
				}, [() => Math.round(U(n).progress * 100)]), q(e, t);
			};
			Y(s, (e) => {
				U(n).progress && e(c);
			}), D(r), B(() => Q(r, "title", t.source.open ? `Open ${U(n).title}` : U(n).title)), G("click", r, () => E(U(n))), q(e, r);
		}), D(r), D(n), q(e, n);
	};
	Y(At, (e) => {
		U(Ee).length && e(jt);
	});
	var Mt = z(At, 2);
	let Nt;
	var Pt = L(Mt), Ft = (e) => {
		var n = xo(), r = L(n);
		let i;
		var o = L(r);
		$(o, {
			get name() {
				return t.source.icon;
			},
			size: 14
		});
		var s = z(o), c = R(s), u = R(z(s), !0);
		D(r);
		var d = z(r, 2), p = (e) => {
			var n = vo(), r = ln(n), i = R(r, !0), a = z(r, 2), o = (e) => {
				var t = Lr();
				X(ln(t), 17, () => U(_e), (e) => e.path, (e, t) => {
					var n = go();
					let r;
					var i = L(n), a = (e) => {
						var n = mo(), r = L(n);
						{
							let e = /* @__PURE__ */ M(() => U(ge).has(U(t).path) ? "chevron-down" : "chevron");
							$(r, {
								get name() {
									return U(e);
								},
								size: 12
							});
						}
						D(n), B((e, t) => {
							Q(n, "aria-label", e), Q(n, "aria-expanded", t);
						}, [() => U(ge).has(U(t).path) ? `Close ${U(t).name}` : `Open ${U(t).name}`, () => U(ge).has(U(t).path)]), G("click", n, () => ve(U(t).path)), q(e, n);
					}, o = (e) => {
						q(e, ho());
					};
					Y(i, (e) => {
						U(t).kids ? e(a) : e(o, -1);
					});
					var s = z(i, 2);
					let c;
					var u = L(s);
					{
						let e = /* @__PURE__ */ M(() => U(ge).has(U(t).path) && U(t).kids ? "folder-open" : "folder");
						$(u, {
							get name() {
								return U(e);
							},
							size: 14
						});
					}
					var d = z(u), f = R(d, !0), p = R(z(d), !0);
					D(s), D(n), B((e) => {
						r = Si(n, "", r, { "padding-left": `${U(t).depth * 12}px` }), c = Z(s, 1, "item svelte-7gk24t", null, c, { on: e }), Q(s, "title", U(t).path), J(f, U(t).name), J(p, U(t).count);
					}, [() => be("group", U(t).path)]), G("click", s, () => F(l, {
						kind: "group",
						name: U(t).path
					}, !0)), G("dblclick", s, () => U(t).kids && ve(U(t).path)), q(e, n);
				}), q(e, t);
			}, s = (e) => {
				var t = Lr();
				X(ln(t), 17, () => U(fe), ([e, t]) => e, (e, t) => {
					var n = /* @__PURE__ */ M(() => h(U(t), 2));
					let r = () => U(n)[0], i = () => U(n)[1];
					var a = _o(), o = () => F(l, {
						kind: "group",
						name: r()
					}, !0);
					Hi(a, (e, t) => ({
						class: "item",
						onclick: o,
						title: r(),
						...e,
						[Ai]: {
							on: t,
							drop: U(He) === r()
						}
					}), [() => We(r()), () => be("group", r())], void 0, void 0, "svelte-7gk24t");
					var s = L(a);
					$(s, {
						name: "folder",
						size: 14
					});
					var c = z(s), u = R(c, !0), d = R(z(c), !0);
					D(a), B(() => {
						J(u, r()), J(d, i());
					}), q(e, a);
				}), q(e, t);
			};
			Y(a, (e) => {
				U(pe) ? e(o) : e(s, -1);
			}), B(() => J(i, t.source.groupsTitle ?? "Groups")), q(e, n);
		};
		Y(d, (e) => {
			U(fe).length && e(p);
		});
		var m = z(d, 2), g = (e) => {
			var t = bo(), n = ln(t), r = L(n);
			{
				let e = /* @__PURE__ */ M(() => U(f) ? "chevron-down" : "chevron");
				$(r, {
					get name() {
						return U(e);
					},
					size: 12
				});
			}
			var i = R(z(r, 2), !0);
			D(n);
			var a = z(n, 2), o = (e) => {
				var t = Lr();
				X(ln(t), 17, () => U(ye), ([e, t]) => e, (e, t) => {
					var n = /* @__PURE__ */ M(() => h(U(t), 2));
					let r = () => U(n)[0], i = () => U(n)[1];
					var a = Lr(), o = ln(a), s = (e) => {
						var t = yo();
						let n;
						var a = z(L(t)), o = R(a, !0), s = R(z(a), !0);
						D(t), B((e) => {
							n = Z(t, 1, "item tagitem svelte-7gk24t", null, n, { on: e }), Q(t, "title", r()), J(o, r()), J(s, i());
						}, [() => be("tag", r())]), G("click", t, () => F(l, {
							kind: "tag",
							name: r()
						}, !0)), q(e, t);
					}, c = /* @__PURE__ */ M(() => U(f) || be("tag", r()));
					Y(o, (e) => {
						U(c) && e(s);
					}), q(e, a);
				}), q(e, t);
			};
			Y(a, (e) => {
				(U(f) || U(l).kind === "tag") && e(o);
			}), B(() => {
				Q(n, "aria-expanded", U(f)), J(i, U(ye).length);
			}), G("click", n, () => F(f, !U(f))), q(e, t);
		};
		Y(m, (e) => {
			U(ye).length && e(g);
		}), D(n), B((e) => {
			Q(n, "aria-label", t.source.groupsTitle ?? "Groups"), i = Z(r, 1, "item svelte-7gk24t", null, i, { on: e }), J(c, `All ${t.source.noun ?? ""}`), J(u, U(a).length);
		}, [() => be("all")]), G("click", r, () => F(l, { kind: "all" }, !0)), q(e, n);
	};
	Y(Pt, (e) => {
		(U(fe).length || U(ye).length) && e(Ft);
	});
	var It = z(Pt, 2);
	let Lt;
	var Rt = L(It), zt = (e) => {
		var n = wo();
		X(n, 23, () => U(ne), (e) => e.key, (e, n, r) => {
			var i = Co();
			let a;
			var o = L(i), s = R(o, !0), c = z(o, 2), l = (e) => {
				{
					let t = /* @__PURE__ */ M(() => U(S).desc ? "chevron-down" : "chevron-up");
					$(e, {
						get name() {
							return U(t);
						},
						size: 12
					});
				}
			};
			Y(c, (e) => {
				U(S).by === U(n).key && e(l);
			});
			var u = z(c, 2), d = (e) => {
				var t = So();
				B(() => Q(t, "aria-label", `Resize ${U(n).label ?? ""}`)), G("pointerdown", t, (e) => ce(e, U(n).key)), G("pointermove", t, le), G("pointerup", t, ue), q(e, t);
			};
			Y(u, (e) => {
				U(r) < U(ne).length - 1 && e(d);
			}), D(i), B((e) => {
				a = Z(i, 1, "th svelte-7gk24t", null, a, { num: U(n).align === "right" }), Q(i, "aria-sort", U(S).by === U(n).key ? U(S).desc ? "descending" : "ascending" : "none"), J(s, e);
			}, [() => U(r) === 0 ? t.source.noun.replace(/^./, (e) => e.toUpperCase()) : U(n).label]), G("click", i, () => oe(U(n).key)), q(e, i);
		}), D(n), q(e, n);
	};
	Y(Rt, (e) => {
		U(_) === "table" && U(a).length && e(zt);
	}), X(z(Rt, 2), 19, () => U(w), (e) => e.id, (e, n, r) => {
		var a = Po(), o = ln(a), s = (e) => {
			let t = /* @__PURE__ */ M(() => Te(Ce(U(n))));
			var r = Eo(), i = L(r);
			$(i, {
				name: "server",
				size: 14
			});
			var a = z(i), o = R(a), s = z(a, 2), c = R(s, !0), l = z(s, 2), u = (e) => {
				var n = To(), r = L(n);
				$(z(r), {
					name: "external-link",
					size: 12
				}), D(n), B(() => J(r, `${U(t).label ?? ""} `)), G("click", n, () => void Ne(U(t).run)), q(e, n);
			};
			Y(l, (e) => {
				U(t) && e(u);
			}), D(r), B((e, t) => {
				J(o, `From ${e ?? ""}`), J(c, t);
			}, [() => Ce(U(n)), () => U(w).filter((e) => Ce(e) === Ce(U(n))).length]), q(e, r);
		}, c = /* @__PURE__ */ M(() => Ce(U(n)) && Ce(U(n)) !== Ce(U(w)[U(r) - 1]));
		Y(o, (e) => {
			U(c) && e(s);
		});
		var l = z(o, 2), u = (e) => {
			var r = Oo();
			let a;
			var o = L(r);
			Wa(o, {
				get atlas() {
					return t.atlas;
				},
				get cover() {
					return U(n).cover;
				},
				get title() {
					return U(n).title;
				}
			});
			var s = z(o, 2), c = (e) => {
				var t = uo();
				let r;
				B((e) => {
					Q(t, "aria-label", `${e ?? ""} %`), r = Si(t, "", r, { "--p": U(n).progress });
				}, [() => Math.round(U(n).progress * 100)]), q(e, t);
			};
			Y(s, (e) => {
				U(n).progress && e(c);
			});
			var l = z(s, 2);
			li(l, () => i(U(n).title), !0), D(l);
			var u = z(l, 2), d = (e) => {
				var t = Do(), r = R(t, !0);
				B(() => J(r, U(n).sub)), q(e, t);
			};
			Y(u, (e) => {
				U(n).sub && e(d);
			}), D(r), B((e) => {
				a = Z(r, 1, "card svelte-7gk24t", null, a, { sel: e }), Q(r, "data-pick", U(n).id), Q(r, "draggable", t.source.regroup ? "true" : void 0), Q(r, "title", U(n).sub);
			}, [() => Ye(U(n))]), Or("dragstart", r, (e) => Ue(e, U(n))), G("click", r, (e) => Xe(e, U(n))), G("dblclick", r, () => t.source.open?.(U(n))), G("contextmenu", r, (e) => void Ze(e, U(n))), q(e, r);
		}, d = (e) => {
			var r = jo();
			let a;
			X(r, 23, () => U(ne), (e) => e.key, (e, t, r) => {
				var a = Lr(), o = ln(a), s = (e) => {
					let r = /* @__PURE__ */ M(() => U(t).icon?.(U(n)));
					var a = ko(), o = L(a), s = (e) => {
						$(e, {
							get name() {
								return U(r);
							},
							size: 13
						});
					};
					Y(o, (e) => {
						U(r) && e(s);
					});
					var c = z(o);
					li(c, () => i(U(n).title), !0), D(c), D(a), q(e, a);
				}, c = (e) => {
					var r = Ao();
					let i;
					var a = R(r, !0);
					B((e, n) => {
						i = Z(r, 1, "td svelte-7gk24t", null, i, { num: U(t).align === "right" }), Q(r, "title", e), J(a, n);
					}, [() => U(t).value(U(n)), () => U(t).value(U(n))]), q(e, r);
				};
				Y(o, (e) => {
					U(r) === 0 ? e(s) : e(c, -1);
				}), q(e, a);
			}), D(r), B((e) => {
				a = Z(r, 1, "trow svelte-7gk24t", null, a, { sel: e }), Q(r, "data-pick", U(n).id), Q(r, "draggable", t.source.regroup ? "true" : void 0);
			}, [() => Ye(U(n))]), Or("dragstart", r, (e) => Ue(e, U(n))), G("click", r, (e) => Xe(e, U(n))), G("dblclick", r, () => t.source.open?.(U(n))), G("contextmenu", r, (e) => void Ze(e, U(n))), q(e, r);
		}, f = (e) => {
			var r = No();
			let a;
			var o = L(r);
			li(o, () => i(U(n).title), !0), D(o);
			var s = z(o, 2), c = (e) => {
				var t = Do(), r = R(t, !0);
				B(() => J(r, U(n).sub)), q(e, t);
			};
			Y(s, (e) => {
				U(n).sub && e(c);
			});
			var l = z(s, 2), u = (e) => {
				var t = Mo();
				X(t, 21, () => U(n).flags, (e) => e.label, (e, t) => {
					var n = Ao();
					let r;
					var i = R(n, !0);
					B(() => {
						r = Z(n, 1, "flag svelte-7gk24t", null, r, { red: U(t).tone === "red" }), J(i, U(t).label);
					}), q(e, n);
				}), D(t), q(e, t);
			};
			Y(l, (e) => {
				U(n).flags?.length && e(u);
			});
			var d = z(l, 2), f = (e) => {
				var t = uo();
				let r;
				B((e) => {
					Q(t, "aria-label", `${e ?? ""} %`), r = Si(t, "", r, { "--p": U(n).progress });
				}, [() => Math.round(U(n).progress * 100)]), q(e, t);
			};
			Y(d, (e) => {
				U(n).progress && e(f);
			}), D(r), B((e) => {
				a = Z(r, 1, "row svelte-7gk24t", null, a, { sel: e }), Q(r, "data-pick", U(n).id), Q(r, "draggable", t.source.regroup ? "true" : void 0);
			}, [() => Ye(U(n))]), Or("dragstart", r, (e) => Ue(e, U(n))), G("click", r, (e) => Xe(e, U(n))), G("dblclick", r, () => t.source.open?.(U(n))), G("contextmenu", r, (e) => void Ze(e, U(n))), q(e, r);
		};
		Y(l, (e) => {
			U(_) === "covers" ? e(u) : U(_) === "table" ? e(d, 1) : e(f, -1);
		}), q(e, a);
	}, (e) => {
		var n = Fo(), r = L(n, !0), i = z(r), o = (e) => {
			var n = co(), r = R(n, !0);
			B(() => J(r, t.source.setup.label)), G("click", n, () => void Ne(async () => {
				await t.source.setup?.run(), await de();
			})), q(e, n);
		};
		Y(i, (e) => {
			!U(a).length && t.source.setup && e(o);
		}), D(n), B(() => J(r, U(a).length ? "Nothing matches." : t.source.empty)), q(e, n);
	}), D(It), Qi(It, (e) => b = e, () => b), di(It, (e, t) => Ta?.(e, t), () => ({ pick: et }));
	var Bt = z(It, 2), Vt = (e) => {
		var r = Ro(), a = L(r), o = R(a), s = z(a, 2), c = L(s);
		X(c, 17, () => U(Je).slice(0, 12), (e) => e.id, (e, t) => {
			var n = Io();
			li(n, () => i(U(t).title), !0), D(n), q(e, n);
		});
		var l = z(c), u = (e) => {
			var t = Lo(), n = R(t);
			B(() => J(n, `and ${U(Je).length - 12} more`)), q(e, t);
		};
		Y(l, (e) => {
			U(Je).length > 12 && e(u);
		}), D(s);
		var d = z(s, 2), f = L(d);
		X(f, 17, () => U(j), (e) => e.label, (e, t) => {
			n(e, () => U(t));
		});
		var p = z(f);
		D(d), D(r), B(() => J(o, `${U(Je).length ?? ""} ${t.source.noun ?? ""} picked`)), G("click", p, () => F(k, U(T) ? [U(T).id] : [], !0)), q(e, r);
	}, Ht = (e) => {
		var r = fs(), a = ln(r), o = (e) => {
			var t = zo();
			G("click", t, () => F(p, null)), q(e, t);
		};
		Y(a, (e) => {
			U(Oe) && e(o);
		});
		var s = z(a, 2), c = L(s), u = (e) => {
			var t = Bo();
			$(L(t), {
				name: "close",
				size: 16
			}), D(t), G("click", t, () => F(p, null)), q(e, t);
		};
		Y(c, (e) => {
			U(Oe) && e(u);
		});
		var d = z(c, 2), f = (e) => {
			var t = Go(), n = L(t);
			X(n, 17, () => U(je).def.fields, (e) => e.key, (e, t) => {
				var n = Wo();
				let r;
				var i = L(n, !0), a = z(i), o = (e) => {
					var n = Vo(), r = R(n, !0);
					B(() => J(r, U(t).hint)), q(e, n);
				};
				Y(a, (e) => {
					U(t).hint && e(o);
				});
				var s = z(a, 2), c = (e) => {
					var n = Ho();
					it(n), B(() => Q(n, "rows", U(t).rows)), Ki(n, () => U(je).values[U(t).key], (e) => U(je).values[U(t).key] = e), q(e, n);
				}, l = (e) => {
					var n = Uo();
					zi(n), Ki(n, () => U(je).values[U(t).key], (e) => U(je).values[U(t).key] = e), q(e, n);
				};
				Y(s, (e) => {
					U(t).rows ? e(c) : e(l, -1);
				}), D(n), B(() => {
					r = Z(n, 1, "svelte-7gk24t", null, r, { half: U(t).half }), J(i, U(t).label);
				}), q(e, n);
			});
			var r = z(n, 2), i = z(L(r));
			D(r), D(t), Or("submit", t, (e) => {
				e.preventDefault(), Pe();
			}), G("keydown", t, (e) => {
				e.key === "Escape" && (e.stopPropagation(), F(je, null));
			}), G("click", i, () => F(je, null)), q(e, t);
		};
		Y(d, (e) => {
			U(je) && e(f);
		});
		var m = z(d, 2), g = (e) => {
			let t = /* @__PURE__ */ M(() => U(O).actions.filter((e) => e.more));
			var n = Ko();
			$(L(n), {
				name: "more",
				size: 14
			}), D(n), B((e) => Q(n, "title", `More: ${e ?? ""}`), [() => U(t).map((e) => e.label).join(", ")]), G("click", n, (e) => Qe(e, U(t))), q(e, n);
		}, _ = /* @__PURE__ */ M(() => U(O).actions.some((e) => e.more));
		Y(m, (e) => {
			U(_) && e(g);
		});
		var v = z(m, 2), y = (e) => {
			var t = qo(), n = R(t, !0);
			B(() => J(n, U(O).kind)), q(e, t);
		};
		Y(v, (e) => {
			U(O).kind && e(y);
		});
		var b = z(v, 2);
		li(b, () => i(U(O).title), !0), D(b);
		var x = z(b, 2);
		X(x, 17, () => U(O).lines ?? [], ei, (e, t) => {
			var n = Jo(), r = R(n, !0);
			B(() => {
				Z(n, 1, hi(U(t).muted ? "venue" : "authors"), "svelte-7gk24t"), J(r, U(t).text);
			}), q(e, n);
		});
		var ee = z(x, 2), te = (e) => {
			let t = /* @__PURE__ */ M(() => U(O).rating);
			var n = Xo(), r = L(n);
			Xa(r, {
				get value() {
					return U(t).value;
				},
				set: (e) => Ne(() => U(t).set(e))
			});
			var i = z(r), a = (e) => {
				var n = Yo(), r = R(n, !0);
				B(() => J(r, U(t).value)), q(e, n);
			};
			Y(i, (e) => {
				U(t).value && e(a);
			}), D(n), q(e, n);
		};
		Y(ee, (e) => {
			U(O).rating && e(te);
		});
		var S = z(ee, 2), ne = (e) => {
			var t = Zo(), n = ln(t), r = R(n, !0), i = R(z(n), !0);
			B(() => {
				J(r, U(O).notes.title), J(i, U(O).notes.text);
			}), q(e, t);
		};
		Y(S, (e) => {
			U(O).notes?.title && e(ne);
		});
		var re = z(S, 2);
		X(re, 21, () => U(O).actions.filter((e) => !e.more), (e) => e.label, (e, t) => {
			n(e, () => U(t));
		}), D(re);
		var ie = z(re, 2), ae = (e) => {
			var n = ts();
			let r;
			var i = L(n), a = (e) => {
				var n = Qo();
				$r(L(n), () => U(T).id, (e) => {
					Wa(e, {
						get atlas() {
							return t.atlas;
						},
						get cover() {
							return U(T).cover;
						},
						get title() {
							return U(T).title;
						},
						big: !0
					});
				}), D(n), q(e, n);
			};
			Y(i, (e) => {
				U(T).cover && e(a);
			});
			var o = z(i, 2), s = (e) => {
				var t = es();
				X(t, 21, () => U(O).fields, ei, (e, t) => {
					var n = /* @__PURE__ */ M(() => h(U(t), 2));
					let r = () => U(n)[0], i = () => U(n)[1];
					var a = $o(), o = ln(a), s = R(o, !0), c = R(z(o), !0);
					B(() => {
						J(s, r()), J(c, i());
					}), q(e, a);
				}), D(t), q(e, t);
			};
			Y(o, (e) => {
				U(O).fields?.length && e(s);
			}), D(n), B(() => r = Z(n, 1, "facts svelte-7gk24t", null, r, { pic: !!U(T).cover })), q(e, n);
		};
		Y(ie, (e) => {
			(U(T).cover || U(O).fields?.length) && e(ae);
		});
		var oe = z(ie, 2), se = (e) => {
			var t = ns(), n = L(t), r = R(n, !0);
			X(z(n, 2), 17, () => U(O).choice.options, (e) => e.label, (e, t) => {
				var n = $a();
				let r;
				var i = R(n, !0);
				B(() => {
					r = Z(n, 1, "chip svelte-7gk24t", null, r, { on: U(t).on }), Q(n, "aria-checked", U(t).on), J(i, U(t).label);
				}), G("click", n, () => void Ne(U(t).run)), q(e, n);
			}), D(t), B(() => {
				Q(t, "aria-label", U(O).choice.label), J(r, U(O).choice.label);
			}), q(e, t);
		};
		Y(oe, (e) => {
			U(O).choice && e(se);
		});
		var ce = z(oe, 2), le = (e) => {
			var t = is();
			X(t, 21, () => U(O).links, ei, (e, t) => {
				var n = rs(), r = L(n);
				$(r, {
					name: "link",
					size: 13
				});
				var i = z(r);
				D(n), B(() => {
					Q(n, "href", U(t).url), J(i, ` ${U(t).label ?? ""}`);
				}), q(e, n);
			}), D(t), q(e, t);
		};
		Y(ce, (e) => {
			U(O).links?.length && e(le);
		});
		var ue = z(ce, 2), de = (e) => {
			var t = ss(), n = L(t);
			X(n, 17, () => U(T).groups ?? [], ei, (e, t) => {
				var n = as(), r = L(n);
				$(r, {
					name: "folder",
					size: 12
				});
				var i = z(r, 1, !0);
				D(n), B(() => J(i, U(t))), G("click", n, () => F(l, {
					kind: "group",
					name: U(t)
				}, !0)), q(e, n);
			}), X(z(n, 2), 17, () => U(T).tags ?? [], ei, (e, t) => {
				var n = os(), r = R(n);
				B(() => J(r, `#${U(t) ?? ""}`)), G("click", n, () => F(l, {
					kind: "tag",
					name: U(t)
				}, !0)), q(e, n);
			}), D(t), q(e, t);
		};
		Y(ue, (e) => {
			(U(T).groups?.length || U(T).tags?.length) && e(de);
		});
		var fe = z(ue, 2), pe = (e) => {
			var t = cs(), n = ln(t), r = R(n, !0), i = R(z(n), !0);
			B(() => {
				J(r, U(O).body.title), J(i, U(O).body.text);
			}), q(e, t);
		};
		Y(fe, (e) => {
			U(O).body && e(pe);
		});
		var me = z(fe, 2), he = (e) => {
			var t = ls(), n = z(ln(t)), r = R(n, !0), i = z(n);
			B(() => J(r, U(O).notes.text)), G("click", i, () => U(O)?.notes?.open()), q(e, t);
		};
		Y(me, (e) => {
			U(O).notes && !U(O).notes.title && e(he);
		});
		var ge = z(me, 2), _e = (e) => {
			var t = ds();
			$r(L(t), () => U(T).note, (e) => {
				var t = us();
				di(t, (e, t) => rt?.(e, t), () => U(T).note), q(e, t);
			}), D(t), q(e, t);
		};
		Y(ge, (e) => {
			U(T).note && e(_e);
		}), D(s), q(e, r);
	}, Ut = (e) => {
		var n = ps(), r = L(n), i = L(r);
		ke(), D(r), D(n), B(() => J(i, `Pick one of the ${t.source.noun ?? ""} to see it here.`)), q(e, n);
	};
	Y(Bt, (e) => {
		U(Je).length > 1 ? e(Vt) : U(Ae) && U(O) ? e(Ht, 1) : !U(Oe) && U(a).length && e(Ut, 2);
	}), D(Mt), D(ot), B((e) => {
		st = Z(ot, 1, "library svelte-7gk24t", null, st, {
			dragging: U(ze),
			narrow: U(Oe)
		}), Q(ot, "aria-label", t.source.title), Q(ot, "data-source", t.source.id), J(pt, ` ${t.source.title ?? ""} `), J(mt, U(Se).length === U(a).length ? U(a).length : `${U(Se).length} / ${U(a).length}`), Q(ht, "placeholder", t.source.search), Nt = Z(Mt, 1, "body svelte-7gk24t", null, Nt, { bare: !U(fe).length && !U(ye).length }), Lt = Z(It, 1, "list svelte-7gk24t", null, Lt, {
			covers: U(_) === "covers",
			table: U(_) === "table",
			compact: U(v) === "compact",
			"empty-list": !U(a).length
		}), Si(It, e);
	}, [() => U(_) === "table" ? `--cols: minmax(0, 1fr) ${U(ne).slice(1).map((e) => re(e.key, 120) + "px").join(" ")}` : void 0]), G("keydown", ot, nt), Or("dragover", ot, (e) => {
		t.source.drop && e.dataTransfer?.types.includes("Files") && (e.preventDefault(), F(ze, !0));
	}), Or("dragleave", ot, (e) => {
		e.currentTarget === e.target && F(ze, !1);
	}), Or("drop", ot, Be), Ki(ht, () => U(s), (e) => F(s, e)), Xi(ot, "clientWidth", (e) => F(De, e)), q(e, ot), qe();
}
kr([
	"click",
	"keydown",
	"change",
	"dblclick",
	"pointerdown",
	"pointermove",
	"pointerup",
	"contextmenu"
]);
// plugins/beta/catalog/ui/src/start.ts
var _s = {
	maker: 1,
	cast: .5,
	genre: .4
}, vs = 2, ys = .25, bs = (e) => e.reduce((e, t) => e + t, 0) / e.length, xs = (e) => `★ ${Math.round(e * 10) / 10}`, Ss = (e) => e.replace(/ \(\d{4}\)$/, ""), Cs = (e) => `${e.as}\n${e.name.toLowerCase()}`, ws = (e) => Ss(e.title).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
function Ts(e, t = 8) {
	let n = e.filter((e) => (e.rating ?? 0) > 0), r = n.length ? bs(n.map((e) => e.rating)) : 0, i = /* @__PURE__ */ new Map();
	for (let e of n) for (let t of e.traits ?? []) i.set(Cs(t), [...i.get(Cs(t)) ?? [], e]);
	let a = (e) => {
		let t = 0, n = [];
		for (let a of e.traits ?? []) {
			let e = i.get(Cs(a));
			if (!e) continue;
			let o = bs(e.map((e) => e.rating));
			t += ((o * e.length + vs * r) / (e.length + vs) - r) * (_s[a.as] ?? .2);
			let s = e.reduce((e, t) => t.rating > e.rating ? t : e);
			a.as !== "genre" && s.rating >= r ? n.push({
				says: _s[a.as],
				text: `${a.as === "cast" ? "With" : "By"} ${a.name}: you gave ${Ss(s.title)} ${xs(s.rating)}`
			}) : a.as === "genre" && e.length >= 3 && o >= r + ys && n.push({
				says: _s.genre,
				text: `${a.name}: you give it ${xs(o)} on average`
			});
		}
		return {
			item: e,
			score: t,
			reason: n.sort((e, t) => t.says - e.says)[0]?.text ?? ""
		};
	}, o = new Set(e.filter((e) => !e.from).map(ws)), s = new Set(Es(e, Infinity).map(ws)), c = e.filter((e) => !e.from && e.stage === "waiting" && !s.has(ws(e))).map(a), l = e.filter((e) => e.from && !e.lastUsed && !o.has(ws(e))).map(a).filter((e) => e.reason && e.score > 0), u = (e) => e.score + (e.reason ? .2 : 0), d = (e, t) => u(t) - u(e) || ws(e.item).localeCompare(ws(t.item)), f = l.sort(d).slice(0, Math.max(t - c.length, Math.min(2, l.length)));
	return [...c.sort(d).slice(0, t - f.length), ...f];
}
function Es(e, t = 12) {
	return e.filter((e) => (e.progress ?? 0) < 1 && (e.lastUsed && e.stage !== "done" || e.stage === "begun")).sort((e, t) => (t.lastUsed ?? 0) - (e.lastUsed ?? 0) || e.title.localeCompare(t.title)).slice(0, t);
}
function Ds(e, t = 6) {
	return e.filter((e) => !e.from && (e.rating ?? 0) > 0).sort((e, t) => (t.doneAt ?? 0) - (e.doneAt ?? 0) || t.rating - e.rating).slice(0, t);
}
// plugins/beta/catalog/ui/src/Start.svelte
var Os = /* @__PURE__ */ K("<span class=\"bar svelte-rw4cs\"></span>"), ks = /* @__PURE__ */ K("<button class=\"card svelte-rw4cs\"><!> <!> <span class=\"t svelte-rw4cs\"></span> <span class=\"m svelte-rw4cs\"> </span></button>"), As = /* @__PURE__ */ K("<section class=\"svelte-rw4cs\"><h2 class=\"svelte-rw4cs\">Go on with</h2> <div class=\"strip svelte-rw4cs\"></div></section>"), js = /* @__PURE__ */ K("<span class=\"m svelte-rw4cs\"> </span>"), Ms = /* @__PURE__ */ K("<span class=\"from svelte-rw4cs\"><!> </span>"), Ns = /* @__PURE__ */ K("<button class=\"next svelte-rw4cs\"><span class=\"pic\"><!></span> <span class=\"words svelte-rw4cs\"><span class=\"t svelte-rw4cs\"></span> <!> <span class=\"why svelte-rw4cs\"> <!></span></span></button>"), Ps = /* @__PURE__ */ K("<section class=\"svelte-rw4cs\"><h2 class=\"svelte-rw4cs\">Next</h2> <div class=\"rows svelte-rw4cs\"></div></section>"), Fs = /* @__PURE__ */ K("<span class=\"review svelte-rw4cs\"> </span>"), Is = /* @__PURE__ */ K("<button class=\"next said svelte-rw4cs\"><span class=\"pic\"><!></span> <span class=\"words svelte-rw4cs\"><span class=\"t svelte-rw4cs\"></span> <span class=\"mark svelte-rw4cs\"><!></span> <!></span></button>"), Ls = /* @__PURE__ */ K("<section class=\"svelte-rw4cs\"><h2 class=\"svelte-rw4cs\">What you thought</h2> <div class=\"rows svelte-rw4cs\"></div></section>"), Rs = /* @__PURE__ */ K("<button class=\"link svelte-rw4cs\"> </button>"), zs = /* @__PURE__ */ K("<button class=\"card svelte-rw4cs\"><!> <span class=\"t svelte-rw4cs\"></span></button>"), Bs = /* @__PURE__ */ K("<section class=\"svelte-rw4cs\"><h2 class=\"svelte-rw4cs\"><!> <span class=\"n svelte-rw4cs\"> </span><!></h2> <div class=\"strip svelte-rw4cs\"></div></section>"), Vs = /* @__PURE__ */ K("<p class=\"lack svelte-rw4cs\"> <button class=\"atlas-btn\">Stop</button></p>"), Hs = /* @__PURE__ */ K("<p class=\"lack svelte-rw4cs\"> <button class=\"atlas-btn\">Look them up…</button></p>"), Us = /* @__PURE__ */ K("<p class=\"lack svelte-rw4cs\">Looking through your libraries…</p>"), Ws = /* @__PURE__ */ K("<div class=\"start svelte-rw4cs\"><!> <!> <!> <!> <!> <!></div>"), Gs = {
	hash: "svelte-rw4cs",
	code: ".start.svelte-rw4cs {overflow:auto;padding:8px 24px 40px;}section.svelte-rw4cs {max-width:1080px;padding:18px 0 20px;border-bottom:1px solid var(--border);}h2.svelte-rw4cs {display:flex;align-items:center;gap:7px;margin:0 0 12px;font-size:calc(15px * var(--ui-scale, 1));font-weight:650;color:var(--heading, var(--text));}h2.svelte-rw4cs .n:where(.svelte-rw4cs) {font-weight:500;font-size:.85em;color:var(--text-faint);}h2.svelte-rw4cs .link:where(.svelte-rw4cs) {margin-left:auto;font-weight:500;font-size:.85em;}.strip.svelte-rw4cs {display:grid;grid-auto-flow:column;grid-auto-columns:112px;gap:14px;overflow-x:auto;padding-bottom:6px;}.card.svelte-rw4cs {position:relative;display:flex;flex-direction:column;gap:3px;min-width:0;text-align:left;}.t.svelte-rw4cs {font-weight:600;font-size:calc(13px * var(--ui-scale, 1));color:var(--text);overflow-wrap:anywhere;}.card.svelte-rw4cs .t:where(.svelte-rw4cs) {margin-top:4px;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}.m.svelte-rw4cs {font-size:calc(12px * var(--ui-scale, 1));color:var(--text-muted);display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}.card.svelte-rw4cs:hover .t:where(.svelte-rw4cs), .next.svelte-rw4cs:hover .t:where(.svelte-rw4cs) {color:var(--accent);}.bar.svelte-rw4cs {height:3px;border-radius:2px;background:linear-gradient(to right, var(--accent) calc(var(--p) * 100%), var(--border) 0);}.rows.svelte-rw4cs {display:grid;grid-template-columns:repeat(auto-fill, minmax(310px, 1fr));gap:14px 28px;}.next.svelte-rw4cs {display:grid;grid-template-columns:58px minmax(0, 1fr);gap:12px;align-items:start;text-align:left;}.words.svelte-rw4cs {display:flex;flex-direction:column;gap:3px;min-width:0;}.next.svelte-rw4cs .t:where(.svelte-rw4cs) {font-size:calc(14px * var(--ui-scale, 1));}.why.svelte-rw4cs {font-size:calc(12.5px * var(--ui-scale, 1));line-height:1.4;color:var(--text-muted);}.from.svelte-rw4cs {display:inline-flex;align-items:center;gap:4px;margin-left:8px;color:var(--text-faint);}.mark.svelte-rw4cs {font-size:calc(14px * var(--ui-scale, 1));}.review.svelte-rw4cs {font-size:calc(13px * var(--ui-scale, 1));line-height:1.5;color:var(--text);display:-webkit-box;-webkit-line-clamp:3;line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;}.lack.svelte-rw4cs {display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:16px 0 0;font-size:calc(13px * var(--ui-scale, 1));color:var(--text-muted);}"
};
function Ks(e, t) {
	Ke(t, !0), ui(e, Gs);
	let n = /* @__PURE__ */ P([]), r = /* @__PURE__ */ P(1);
	async function i() {
		F(r, t.list.length, !0), await Promise.all(t.list.map(async (e) => {
			try {
				let t = await e.source(), r = (await t.load()).map((e) => ({
					...e,
					from: e.from ?? t.from
				}));
				F(n, [...U(n).filter((t) => t.entry.id !== e.id), {
					entry: e,
					source: t,
					items: r
				}]);
			} catch {} finally {
				Yt(r, -1);
			}
		})), U(d) || t.onempty();
	}
	na(() => {
		i();
		let e, n = t.atlas.onFilesChanged((t) => {
			(!t.length || t.some((e) => e.endsWith(".md"))) && (clearTimeout(e), e = setTimeout(() => {
				U(g) || i();
			}, 1500));
		});
		return () => {
			n(), clearTimeout(e);
		};
	});
	let a = /* @__PURE__ */ M(() => t.list.flatMap((e) => U(n).find((t) => t.entry.id === e.id)?.items ?? [])), o = /* @__PURE__ */ M(() => new Map(U(n).flatMap((e) => e.items.map((t) => [t, e])))), s = /* @__PURE__ */ M(() => Es(U(a))), c = /* @__PURE__ */ M(() => Ts(U(a))), l = /* @__PURE__ */ M(() => Ds(U(a))), u = /* @__PURE__ */ M(() => [...new Set(U(a).map((e) => e.from).filter((e) => !!e))].map((e) => {
		let t = U(a).filter((t) => t.from === e);
		return {
			from: e,
			n: t.length,
			items: t.filter((e) => !U(s).includes(e)).slice(0, 10),
			home: U(n).flatMap((e) => e.source.homes ?? []).find((t) => t.from === e)
		};
	})), d = /* @__PURE__ */ M(() => U(s).length + U(c).length + U(l).length + U(u).length > 0), f = (e) => {
		let n = U(o).get(e);
		n && t.show(n.entry.id, e.id);
	};
	function p(e) {
		let t = U(o).get(e);
		t?.source.open ? t.source.open(e) : f(e);
	}
	let m = /* @__PURE__ */ M(() => U(a).filter((e) => e.missing?.length && U(o).get(e)?.source.complete)), h = /* @__PURE__ */ M(() => [...new Set(U(m).flatMap((e) => e.missing ?? []))]), g = /* @__PURE__ */ P(null), _ = !1;
	async function v() {
		let e = U(m);
		if (!await t.atlas.confirm(`Look up ${e.length} things?`, {
			hint: "The services you use are asked about each one, and what they answer is written to the properties of its note. Your ratings and your text stay as they are. You can stop at any time.",
			ok: "Look them up",
			danger: !1
		})) return;
		_ = !1, F(g, {
			done: 0,
			of: e.length,
			failed: 0
		}, !0);
		let n = "";
		for (let t of e) {
			if (_) break;
			try {
				await U(o).get(t)?.source.complete?.(t);
			} catch (e) {
				U(g).failed++, n = ia(e);
			}
			U(g).done++;
		}
		let { done: r, failed: a } = U(g);
		F(g, null), await i(), t.atlas.toast(_ ? "Stopped" : "Looked up", `${r - a} of ${e.length} asked about${a ? `; ${a} not found (${n})` : ""}`, a === r && r ? "error" : "success");
	}
	let y = {
		cast: "cast",
		genres: "genres",
		director: "director",
		author: "author",
		artists: "artists"
	};
	var b = Ws(), x = L(b), ee = (e) => {
		var n = As(), r = z(L(n), 2);
		X(r, 20, () => U(s), (e) => e, (e, n) => {
			var r = ks(), i = L(r);
			Wa(i, {
				get atlas() {
					return t.atlas;
				},
				get cover() {
					return n.cover;
				},
				get title() {
					return n.title;
				}
			});
			var a = z(i, 2), o = (e) => {
				var t = Os();
				let r;
				B((e) => {
					Q(t, "aria-label", `${e ?? ""} %`), r = Si(t, "", r, { "--p": n.progress });
				}, [() => Math.round(n.progress * 100)]), q(e, t);
			};
			Y(a, (e) => {
				n.progress && e(o);
			});
			var s = z(a, 2);
			li(s, () => t.atlas.richTitle(n.title), !0), D(s);
			var c = R(z(s, 2), !0);
			D(r), B(() => {
				Q(r, "title", `Open ${n.title ?? ""}`), J(c, n.place ?? n.sub ?? "");
			}), G("click", r, () => p(n)), q(e, r);
		}), D(r), D(n), q(e, n);
	};
	Y(x, (e) => {
		U(s).length && e(ee);
	});
	var te = z(x, 2), S = (e) => {
		var n = Ps(), r = z(L(n), 2);
		X(r, 21, () => U(c), (e) => e.item, (e, n) => {
			var r = Ns(), i = L(r);
			Wa(L(i), {
				get atlas() {
					return t.atlas;
				},
				get cover() {
					return U(n).item.cover;
				},
				get title() {
					return U(n).item.title;
				}
			}), D(i);
			var a = z(i, 2), o = L(a);
			li(o, () => t.atlas.richTitle(U(n).item.title), !0), D(o);
			var s = z(o, 2), c = (e) => {
				var t = js(), r = R(t, !0);
				B(() => J(r, U(n).item.sub)), q(e, t);
			};
			Y(s, (e) => {
				U(n).item.sub && e(c);
			});
			var l = z(s, 2), u = L(l, !0), d = z(u), p = (e) => {
				var t = Ms(), r = L(t);
				$(r, {
					name: "server",
					size: 12
				});
				var i = z(r);
				D(t), B(() => J(i, ` ${U(n).item.from ?? ""}`)), q(e, t);
			};
			Y(d, (e) => {
				U(n).item.from && e(p);
			}), D(l), D(a), D(r), B(() => J(u, U(n).reason || "On your list")), G("click", r, () => f(U(n).item)), q(e, r);
		}), D(r), D(n), q(e, n);
	};
	Y(te, (e) => {
		U(c).length && e(S);
	});
	var ne = z(te, 2), re = (e) => {
		var n = Ls(), r = z(L(n), 2);
		X(r, 20, () => U(l), (e) => e, (e, n) => {
			var r = Is(), i = L(r);
			Wa(L(i), {
				get atlas() {
					return t.atlas;
				},
				get cover() {
					return n.cover;
				},
				get title() {
					return n.title;
				}
			}), D(i);
			var a = z(i, 2), o = L(a);
			li(o, () => t.atlas.richTitle(n.title), !0), D(o);
			var s = z(o, 2), c = L(s);
			{
				let e = /* @__PURE__ */ M(() => n.rating ?? 0);
				Xa(c, { get value() {
					return U(e);
				} });
			}
			D(s), Zr(z(s, 2), () => n.review?.(), null, (e, t) => {
				var n = Lr(), r = ln(n), i = (e) => {
					var n = Fs(), r = R(n, !0);
					B(() => J(r, U(t))), q(e, n);
				};
				Y(r, (e) => {
					U(t) && e(i);
				}), q(e, n);
			}), D(a), D(r), G("click", r, () => f(n)), q(e, r);
		}), D(r), D(n), q(e, n);
	};
	Y(ne, (e) => {
		U(l).length && e(re);
	});
	var ie = z(ne, 2);
	X(ie, 17, () => U(u), (e) => e.from, (e, n) => {
		var r = Bs(), i = L(r), a = L(i);
		$(a, {
			name: "server",
			size: 14
		});
		var o = z(a), s = z(o), c = R(s, !0), l = z(s), u = (e) => {
			let t = /* @__PURE__ */ M(() => U(n).home);
			var r = Rs(), i = R(r, !0);
			B(() => J(i, U(t).label)), G("click", r, () => void U(t).run()), q(e, r);
		};
		Y(l, (e) => {
			U(n).home && e(u);
		}), D(i);
		var d = z(i, 2);
		X(d, 20, () => U(n).items, (e) => e, (e, n) => {
			var r = zs(), i = L(r);
			Wa(i, {
				get atlas() {
					return t.atlas;
				},
				get cover() {
					return n.cover;
				},
				get title() {
					return n.title;
				}
			});
			var a = z(i, 2);
			li(a, () => t.atlas.richTitle(n.title), !0), D(a), D(r), B(() => Q(r, "title", n.title)), G("click", r, () => f(n)), q(e, r);
		}), D(d), D(r), B(() => {
			J(o, ` ${U(n).from ?? ""} `), J(c, U(n).n);
		}), q(e, r);
	});
	var ae = z(ie, 2), oe = (e) => {
		var t = Vs(), n = L(t), r = z(n);
		D(t), B(() => J(n, `Looking up ${U(g).done + 1} of ${U(g).of ?? ""}… `)), G("click", r, () => _ = !0), q(e, t);
	}, se = (e) => {
		var t = Hs(), n = L(t), r = z(n);
		D(t), B((e) => J(n, `${U(m).length ?? ""} of your things have no ${e ?? ""}. With them, the reasons above get better. `), [() => U(h).map((e) => y[e] ?? e).join(", ").replace(/, ([^,]*)$/, " or $1")]), G("click", r, () => void v()), q(e, t);
	};
	Y(ae, (e) => {
		U(g) ? e(oe) : U(m).length && e(se, 1);
	});
	var ce = z(ae, 2), le = (e) => {
		q(e, Us());
	};
	Y(ce, (e) => {
		U(r) > 0 && e(le);
	}), D(b), q(e, b), qe();
}
kr(["click"]);
// plugins/beta/catalog/ui/src/Libraries.svelte
var qs = /* @__PURE__ */ K("<button role=\"tab\"><!> </button>"), Js = /* @__PURE__ */ K("<span class=\"apart svelte-1hozhyt\" aria-hidden=\"true\"></span><span class=\"label svelte-1hozhyt\">On your servers</span> <!>", 1), Ys = /* @__PURE__ */ K("<div class=\"which svelte-1hozhyt\" role=\"tablist\" aria-label=\"Libraries\"><button role=\"tab\"><!>Start</button> <!> <!></div>"), Xs = /* @__PURE__ */ K("<p class=\"none svelte-1hozhyt\">Looking for your things…</p>"), Zs = /* @__PURE__ */ K("<p class=\"none svelte-1hozhyt\">No library in this vault yet. Show a folder as a library from its menu in the file explorer (“Show as a library”), or add one in Settings → Libraries.</p>"), Qs = /* @__PURE__ */ K("<p class=\"none svelte-1hozhyt\"> </p>"), $s = /* @__PURE__ */ K("<div class=\"libraries svelte-1hozhyt\"><!> <!></div>"), ec = {
	hash: "svelte-1hozhyt",
	code: ".libraries.svelte-1hozhyt {display:flex;flex-direction:column;height:100%;min-height:0;}.which.svelte-1hozhyt {display:flex;gap:4px;padding:6px 10px 0;overflow-x:auto;flex:none;border-bottom:1px solid var(--border);}.which.svelte-1hozhyt button:where(.svelte-1hozhyt) {display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border:none;background:none;color:var(--text-muted);border-bottom:2px solid transparent;white-space:nowrap;font:inherit;cursor:pointer;}.which.svelte-1hozhyt button:where(.svelte-1hozhyt):hover {color:var(--text);}.which.svelte-1hozhyt button.on:where(.svelte-1hozhyt) {color:var(--text);border-bottom-color:var(--accent);}.which.svelte-1hozhyt .apart:where(.svelte-1hozhyt) {flex:none;width:1px;margin:6px 6px 8px;background:var(--border-strong);}.which.svelte-1hozhyt .label:where(.svelte-1hozhyt) {flex:none;align-self:center;padding:0 4px 2px;color:var(--text-faint);font-size:calc(11px * var(--ui-scale, 1));text-transform:uppercase;letter-spacing:.06em;white-space:nowrap;}.libraries.svelte-1hozhyt > :last-child {flex:1;min-height:0;}.none.svelte-1hozhyt {padding:24px;color:var(--text-muted);}"
};
function tc(e, t) {
	Ke(t, !0), ui(e, ec);
	let n = "start", r = /* @__PURE__ */ P(W(() => t.atlas.libraries.list())), i = /* @__PURE__ */ M(() => ba(U(r))), a = /* @__PURE__ */ M(() => U(i).filter((e) => !e.from)), o = /* @__PURE__ */ M(() => U(i).filter((e) => e.from)), s = /* @__PURE__ */ P(I(W(() => t.atlas.anchor) || n));
	na(() => {
		let e = t.atlas.libraries.onChange((e) => F(r, e)), n = t.atlas.pane?.onAnchor((e) => F(s, e, !0));
		return () => {
			e(), n?.();
		};
	});
	let c = /* @__PURE__ */ P("");
	xn(() => {
		if (U(s) === n) return;
		let e = U(a).length ? U(a) : U(o), t = U(i)[0]?.id ?? "";
		if (U(i).some((e) => e.id === U(s) || e.members?.includes(U(s)))) return;
		let r = !0;
		Promise.all(e.map(async (e) => {
			let t = await Promise.resolve(e.source()).then((e) => e.load()).then((e) => e.filter((e) => !e.from).length, () => 0);
			return {
				id: e.id,
				n: t
			};
		})).then((e) => {
			let t = e.reduce((e, t) => t.n > e.n ? t : e, {
				id: "",
				n: 0
			});
			r && t.n && F(c, t.id, !0);
		});
		let l = setTimeout(() => {
			r && F(c, U(c) || t, !0);
		}, 4e3);
		return () => {
			r = !1, clearTimeout(l);
		};
	});
	let l = /* @__PURE__ */ M(() => U(i).find((e) => e.id === U(s) || e.members?.includes(U(s))) ?? U(i).find((e) => e.id === U(c))), u = /* @__PURE__ */ P(null), f = /* @__PURE__ */ P("");
	xn(() => {
		let e = U(l);
		if (F(u, null), F(f, ""), !e) return;
		let t = !0;
		return Promise.resolve(e.source()).then((e) => {
			t && F(u, e);
		}, (n) => {
			t && F(f, `${e.title}: ${ia(n)}`);
		}), () => {
			t = !1;
		};
	});
	function p(e, t) {
		let n = U(i).find((t) => t.id === e);
		t && n ? Promise.resolve(n.source()).then((n) => {
			let r = ua.get(n.id);
			ua.set(n.id, {
				sortId: n.sorts[0]?.id ?? "",
				layout: n.layouts[0],
				scroll: 0,
				...r,
				scope: { kind: "all" },
				tab: null,
				q: "",
				selId: t,
				reveal: !0
			}), F(s, e, !0);
		}) : F(s, e, !0);
	}
	var m = $s();
	{
		let e = (e, t = d) => {
			var n = qs();
			let r;
			var i = L(n);
			$(i, {
				get name() {
					return t().icon;
				},
				size: 14
			});
			var a = z(i, 1, !0);
			D(n), B(() => {
				Q(n, "aria-selected", t() === U(l)), r = Z(n, 1, "svelte-1hozhyt", null, r, { on: t() === U(l) }), J(a, t().title);
			}), G("click", n, () => F(s, t().id, !0)), q(e, n);
		};
		var h = L(m), g = (t) => {
			var r = Ys(), i = L(r);
			let c;
			$(L(i), {
				name: "home",
				size: 14
			}), ke(), D(i);
			var l = z(i, 2);
			X(l, 17, () => U(a), (e) => e.id, (t, n) => {
				e(t, () => U(n));
			});
			var u = z(l, 2), d = (t) => {
				var n = Js();
				X(z(ln(n), 3), 17, () => U(o), (e) => e.id, (t, n) => {
					e(t, () => U(n));
				}), q(t, n);
			};
			Y(u, (e) => {
				U(o).length && e(d);
			}), D(r), B(() => {
				Q(i, "aria-selected", U(s) === n), c = Z(i, 1, "svelte-1hozhyt", null, c, { on: U(s) === n });
			}), G("click", i, () => F(s, n)), q(t, r);
		};
		Y(h, (e) => {
			U(i).length > 1 && e(g);
		});
		var _ = z(h, 2), v = (e) => {
			Ks(e, {
				get atlas() {
					return t.atlas;
				},
				get list() {
					return U(i);
				},
				show: p,
				onempty: () => {
					U(s) === n && F(s, "");
				}
			});
		}, y = (e) => {
			q(e, Xs());
		}, b = (e) => {
			q(e, Zs());
		}, x = (e) => {
			var t = Qs(), n = R(t, !0);
			B(() => J(n, U(f))), q(e, t);
		}, ee = (e) => {
			var n = Lr();
			$r(ln(n), () => U(u), (e) => {
				gs(e, {
					get atlas() {
						return t.atlas;
					},
					get source() {
						return U(u);
					}
				});
			}), q(e, n);
		};
		Y(_, (e) => {
			U(s) === n && U(i).length ? e(v) : !U(l) && U(i).length ? e(y, 1) : U(l) ? U(f) ? e(x, 3) : U(u) && e(ee, 4) : e(b, 2);
		}), D(m);
	}
	q(e, m), qe();
}
kr(["click"]);
// plugins/beta/catalog/ui/src/view.ts
function nc(e, t) {
	e.style.height = "100%";
	let n = Hr(tc, {
		target: e,
		props: { atlas: t }
	});
	return () => void Kr(n);
}
function rc(e, t, n) {
	e.style.height = "100%";
	let r = Hr(gs, {
		target: e,
		props: {
			atlas: n,
			source: t
		}
	});
	return () => void Kr(r);
}
function ic(e, t, n) {
	let r = Hr(Xa, {
		target: e,
		props: {
			value: t,
			set: n
		}
	});
	return () => void Kr(r);
}
export { nc as default, rc as mountLibrary, ic as mountStars };
