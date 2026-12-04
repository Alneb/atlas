// \0rolldown/runtime.js
var e = Object.defineProperty, t = (t, n) => {
	let r = {};
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n || e(r, Symbol.toStringTag, { value: "Module" }), r;
}, n = {};
function r(e) {
	let t = n[e];
	if (t) return t;
	t = n[e] = [];
	for (let e = 0; e < 128; e++) {
		let n = String.fromCharCode(e);
		t.push(n);
	}
	for (let n = 0; n < e.length; n++) {
		let r = e.charCodeAt(n);
		t[r] = "%" + ("0" + r.toString(16).toUpperCase()).slice(-2);
	}
	return t;
}
function i(e, t) {
	typeof t != "string" && (t = i.defaultChars);
	let n = r(t);
	return e.replace(/(%[a-f0-9]{2})+/gi, function(e) {
		let t = "";
		for (let r = 0, i = e.length; r < i; r += 3) {
			let a = parseInt(e.slice(r + 1, r + 3), 16);
			if (a < 128) t += n[a];
			else {
				if ((a & 224) == 192 && r + 3 < i) {
					let n = parseInt(e.slice(r + 4, r + 6), 16);
					if ((n & 192) == 128) {
						let e = a << 6 & 1984 | n & 63;
						t += e < 128 ? "��" : String.fromCharCode(e), r += 3;
						continue;
					}
				}
				if ((a & 240) == 224 && r + 6 < i) {
					let n = parseInt(e.slice(r + 4, r + 6), 16), i = parseInt(e.slice(r + 7, r + 9), 16);
					if ((n & 192) == 128 && (i & 192) == 128) {
						let e = a << 12 & 61440 | n << 6 & 4032 | i & 63;
						t += e < 2048 || e >= 55296 && e <= 57343 ? "���" : String.fromCharCode(e), r += 6;
						continue;
					}
				}
				if ((a & 248) == 240 && r + 9 < i) {
					let n = parseInt(e.slice(r + 4, r + 6), 16), i = parseInt(e.slice(r + 7, r + 9), 16), o = parseInt(e.slice(r + 10, r + 12), 16);
					if ((n & 192) == 128 && (i & 192) == 128 && (o & 192) == 128) {
						let e = a << 18 & 1835008 | n << 12 & 258048 | i << 6 & 4032 | o & 63;
						e < 65536 || e > 1114111 ? t += "����" : (e -= 65536, t += String.fromCharCode(55296 + (e >> 10), 56320 + (e & 1023))), r += 9;
						continue;
					}
				}
				t += "�";
			}
		}
		return t;
	});
}
i.defaultChars = ";/?:@&=+$,#", i.componentChars = "";
// ui/node_modules/mdurl/lib/encode.mjs
var a = {};
function o(e) {
	let t = a[e];
	if (t) return t;
	t = a[e] = [];
	for (let e = 0; e < 128; e++) {
		let n = String.fromCharCode(e);
		/^[0-9a-z]$/i.test(n) ? t.push(n) : t.push("%" + ("0" + e.toString(16).toUpperCase()).slice(-2));
	}
	for (let n = 0; n < e.length; n++) t[e.charCodeAt(n)] = e[n];
	return t;
}
function s(e, t, n) {
	typeof t != "string" && (n = t, t = s.defaultChars), n === void 0 && (n = !0);
	let r = o(t), i = "";
	for (let t = 0, a = e.length; t < a; t++) {
		let o = e.charCodeAt(t);
		if (n && o === 37 && t + 2 < a && /^[0-9a-f]{2}$/i.test(e.slice(t + 1, t + 3))) i += e.slice(t, t + 3), t += 2;
		else if (o < 128) i += r[o];
		else if (o >= 55296 && o <= 57343) {
			if (o >= 55296 && o <= 56319 && t + 1 < a) {
				let n = e.charCodeAt(t + 1);
				if (n >= 56320 && n <= 57343) {
					i += encodeURIComponent(e[t] + e[t + 1]), t++;
					continue;
				}
			}
			i += "%EF%BF%BD";
		} else i += encodeURIComponent(e[t]);
	}
	return i;
}
s.defaultChars = ";/?:@&=+$,-_.!~*'()#", s.componentChars = "-_.!~*'()";
// ui/node_modules/mdurl/lib/format.mjs
function c(e) {
	let t = "";
	return t += e.protocol || "", t += e.slashes ? "//" : "", t += e.auth ? e.auth + "@" : "", e.hostname && e.hostname.indexOf(":") !== -1 ? t += "[" + e.hostname + "]" : t += e.hostname || "", t += e.port ? ":" + e.port : "", t += e.pathname || "", t += e.search || "", t += e.hash || "", t;
}
// ui/node_modules/mdurl/lib/parse.mjs
function l() {
	this.protocol = null, this.slashes = null, this.auth = null, this.port = null, this.hostname = null, this.hash = null, this.search = null, this.pathname = null;
}
var u = /^([a-z0-9.+-]+:)/i, d = /:[0-9]*$/, f = /^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/, p = [
	"%",
	"/",
	"?",
	";",
	"#",
	"'",
	"{",
	"}",
	"|",
	"\\",
	"^",
	"`",
	"<",
	">",
	"\"",
	"`",
	" ",
	"\r",
	"\n",
	"	"
], m = [
	"/",
	"?",
	"#"
], h = 255, g = /^[+a-z0-9A-Z_-]{0,63}$/, _ = /^([+a-z0-9A-Z_-]{0,63})(.*)$/, v = {
	javascript: !0,
	"javascript:": !0
}, y = {
	http: !0,
	https: !0,
	ftp: !0,
	gopher: !0,
	file: !0,
	"http:": !0,
	"https:": !0,
	"ftp:": !0,
	"gopher:": !0,
	"file:": !0
};
function b(e, t) {
	if (e && e instanceof l) return e;
	let n = new l();
	return n.parse(e, t), n;
}
l.prototype.parse = function(e, t) {
	let n, r, i, a = e;
	if (a = a.trim(), !t && e.split("#").length === 1) {
		let e = f.exec(a);
		if (e) return this.pathname = e[1], e[2] && (this.search = e[2]), this;
	}
	let o = u.exec(a);
	if (o && (o = o[0], n = o.toLowerCase(), this.protocol = o, a = a.substr(o.length)), (t || o || a.match(/^\/\/[^@\/]+@[^@\/]+/)) && (i = a.substr(0, 2) === "//", i && !(o && v[o]) && (a = a.substr(2), this.slashes = !0)), !v[o] && (i || o && !y[o])) {
		let e = -1;
		for (let t = 0; t < m.length; t++) r = a.indexOf(m[t]), r !== -1 && (e === -1 || r < e) && (e = r);
		let t, n;
		n = e === -1 ? a.lastIndexOf("@") : a.lastIndexOf("@", e), n !== -1 && (t = a.slice(0, n), a = a.slice(n + 1), this.auth = t), e = -1;
		for (let t = 0; t < p.length; t++) r = a.indexOf(p[t]), r !== -1 && (e === -1 || r < e) && (e = r);
		e === -1 && (e = a.length), a[e - 1] === ":" && e--;
		let i = a.slice(0, e);
		a = a.slice(e), this.parseHost(i), this.hostname = this.hostname || "";
		let o = this.hostname[0] === "[" && this.hostname[this.hostname.length - 1] === "]";
		if (!o) {
			let e = this.hostname.split(/\./);
			for (let t = 0, n = e.length; t < n; t++) {
				let n = e[t];
				if (n && !n.match(g)) {
					let r = "";
					for (let e = 0, t = n.length; e < t; e++) n.charCodeAt(e) > 127 ? r += "x" : r += n[e];
					if (!r.match(g)) {
						let r = e.slice(0, t), i = e.slice(t + 1), o = n.match(_);
						o && (r.push(o[1]), i.unshift(o[2])), i.length && (a = i.join(".") + a), this.hostname = r.join(".");
						break;
					}
				}
			}
		}
		this.hostname.length > h && (this.hostname = ""), o && (this.hostname = this.hostname.substr(1, this.hostname.length - 2));
	}
	let s = a.indexOf("#");
	s !== -1 && (this.hash = a.substr(s), a = a.slice(0, s));
	let c = a.indexOf("?");
	return c !== -1 && (this.search = a.substr(c), a = a.slice(0, c)), a && (this.pathname = a), y[n] && this.hostname && !this.pathname && (this.pathname = ""), this;
}, l.prototype.parseHost = function(e) {
	let t = d.exec(e);
	t && (t = t[0], t !== ":" && (this.port = t.substr(1)), e = e.substr(0, e.length - t.length)), e && (this.hostname = e);
};
// ui/node_modules/mdurl/index.mjs
var x = /* @__PURE__ */ t({
	decode: () => i,
	encode: () => s,
	format: () => c,
	parse: () => b
}), S = /* @__PURE__ */ t({
	Any: () => C,
	Cc: () => ee,
	Cf: () => te,
	P: () => ne,
	S: () => w,
	Z: () => re
}), C = /[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, ee = /[\0-\x1F\x7F-\x9F]/, te = /[\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/, ne = /[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B4E\u1B4F\u1B5A-\u1B60\u1B7D-\u1B7F\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDD6E\uDEAD\uDED0\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9\uDFD4\uDFD5\uDFD7\uDFD8]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09\uDFE1]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDD6D-\uDD6F\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD839\uDDFF|\uD83A[\uDD5E\uDD5F]/, w = /[\$\+<->\^`\|~\xA2-\xA6\xA8\xA9\xAC\xAE-\xB1\xB4\xB8\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0384\u0385\u03F6\u0482\u058D-\u058F\u0606-\u0608\u060B\u060E\u060F\u06DE\u06E9\u06FD\u06FE\u07F6\u07FE\u07FF\u0888\u09F2\u09F3\u09FA\u09FB\u0AF1\u0B70\u0BF3-\u0BFA\u0C7F\u0D4F\u0D79\u0E3F\u0F01-\u0F03\u0F13\u0F15-\u0F17\u0F1A-\u0F1F\u0F34\u0F36\u0F38\u0FBE-\u0FC5\u0FC7-\u0FCC\u0FCE\u0FCF\u0FD5-\u0FD8\u109E\u109F\u1390-\u1399\u166D\u17DB\u1940\u19DE-\u19FF\u1B61-\u1B6A\u1B74-\u1B7C\u1FBD\u1FBF-\u1FC1\u1FCD-\u1FCF\u1FDD-\u1FDF\u1FED-\u1FEF\u1FFD\u1FFE\u2044\u2052\u207A-\u207C\u208A-\u208C\u20A0-\u20C1\u2100\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F\u218A\u218B\u2190-\u2307\u230C-\u2328\u232B-\u2429\u2440-\u244A\u249C-\u24E9\u2500-\u2767\u2794-\u27C4\u27C7-\u27E5\u27F0-\u2982\u2999-\u29D7\u29DC-\u29FB\u29FE-\u2B73\u2B76-\u2BFF\u2CE5-\u2CEA\u2E50\u2E51\u2E80-\u2E99\u2E9B-\u2EF3\u2F00-\u2FD5\u2FF0-\u2FFF\u3004\u3012\u3013\u3020\u3036\u3037\u303E\u303F\u309B\u309C\u3190\u3191\u3196-\u319F\u31C0-\u31E5\u31EF\u3200-\u321E\u322A-\u3247\u3250\u3260-\u327F\u328A-\u32B0\u32C0-\u33FF\u4DC0-\u4DFF\uA490-\uA4C6\uA700-\uA716\uA720\uA721\uA789\uA78A\uA828-\uA82B\uA836-\uA839\uAA77-\uAA79\uAB5B\uAB6A\uAB6B\uFB29\uFBB2-\uFBD2\uFD40-\uFD4F\uFD90\uFD91\uFDC8-\uFDCF\uFDFC-\uFDFF\uFE62\uFE64-\uFE66\uFE69\uFF04\uFF0B\uFF1C-\uFF1E\uFF3E\uFF40\uFF5C\uFF5E\uFFE0-\uFFE6\uFFE8-\uFFEE\uFFFC\uFFFD]|\uD800[\uDD37-\uDD3F\uDD79-\uDD89\uDD8C-\uDD8E\uDD90-\uDD9C\uDDA0\uDDD0-\uDDFC]|\uD802[\uDC77\uDC78\uDEC8]|\uD803[\uDD8E\uDD8F\uDED1-\uDED8]|\uD805\uDF3F|\uD807[\uDFD5-\uDFF1]|\uD81A[\uDF3C-\uDF3F\uDF45]|\uD82F\uDC9C|\uD833[\uDC00-\uDCEF\uDCFA-\uDCFC\uDD00-\uDEB3\uDEBA-\uDED0\uDEE0-\uDEF0\uDF50-\uDFC3]|\uD834[\uDC00-\uDCF5\uDD00-\uDD26\uDD29-\uDD64\uDD6A-\uDD6C\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDDEA\uDE00-\uDE41\uDE45\uDF00-\uDF56]|\uD835[\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85\uDE86]|\uD838[\uDD4F\uDEFF]|\uD83B[\uDCAC\uDCB0\uDD2E\uDEF0\uDEF1]|\uD83C[\uDC00-\uDC2B\uDC30-\uDC93\uDCA0-\uDCAE\uDCB1-\uDCBF\uDCC1-\uDCCF\uDCD1-\uDCF5\uDD0D-\uDDAD\uDDE6-\uDE02\uDE10-\uDE3B\uDE40-\uDE48\uDE50\uDE51\uDE60-\uDE65\uDF00-\uDFFF]|\uD83D[\uDC00-\uDED8\uDEDC-\uDEEC\uDEF0-\uDEFC\uDF00-\uDFD9\uDFE0-\uDFEB\uDFF0]|\uD83E[\uDC00-\uDC0B\uDC10-\uDC47\uDC50-\uDC59\uDC60-\uDC87\uDC90-\uDCAD\uDCB0-\uDCBB\uDCC0\uDCC1\uDCD0-\uDCD8\uDD00-\uDE57\uDE60-\uDE6D\uDE70-\uDE7C\uDE80-\uDE8A\uDE8E-\uDEC6\uDEC8\uDECD-\uDEDC\uDEDF-\uDEEA\uDEEF-\uDEF8\uDF00-\uDF92\uDF94-\uDFEF\uDFFA]/, re = /[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/, ie = [
	8364,
	0,
	8218,
	402,
	8222,
	8230,
	8224,
	8225,
	710,
	8240,
	352,
	8249,
	338,
	0,
	381,
	0,
	0,
	8216,
	8217,
	8220,
	8221,
	8226,
	8211,
	8212,
	732,
	8482,
	353,
	8250,
	339,
	0,
	382,
	376
];
function T(e) {
	return e === 0 || e >= 55296 && e <= 57343 || e > 1114111;
}
function ae(e) {
	return T(e) ? 65533 : e >= 128 && e <= 159 && ie[e - 128] || e;
}
function E(e) {
	return e - 1 >>> 0 < 127 || e - 160 >>> 0 < 55136 ? String.fromCharCode(e) : String.fromCodePoint(ae(e));
}
// ui/node_modules/entities/dist/internal/decode-shared.js
var D = /* #__PURE__ */ (() => {
	let e = /* @__PURE__ */ new Uint8Array(127), t = 0;
	for (let n = 33; n <= 126; n++) n !== 34 && n !== 36 && n !== 92 && (e[n] = t++);
	return e;
})();
function O(e, t, n, r, i, a) {
	let o = e.length, s = a * 90, c = 0, l = () => {
		let t = D[e.charCodeAt(c++)];
		return t < a ? t : t * 91 - s + D[e.charCodeAt(c++)];
	}, u = n - r, d = n + i, f = new Int32Array(d);
	f.fill(-1, r, a), f.fill(-1, a + u, d);
	let p = new Int32Array(d), m = new Int32Array(d);
	function h(t, n) {
		let r = 0, i = n, a = n + t;
		for (; i < a;) {
			let t = D[e.charCodeAt(c++)];
			if (t < 89) r += t, f[i++] = r;
			else if (t === 89) {
				let t = D[e.charCodeAt(c++)] + 2;
				for (; t--;) f[i++] = ++r;
			} else {
				let t = D[e.charCodeAt(c++)];
				r += 89 + (t < 90 ? t * 91 + D[e.charCodeAt(c++)] : D[e.charCodeAt(c++)] * 8281 + D[e.charCodeAt(c++)] * 91 + D[e.charCodeAt(c++)]), f[i++] = r;
			}
		}
	}
	h(r, 0), h(u, a);
	let g = new Int32Array(i * 2), _ = 0, v = 0;
	function y(e, t) {
		for (let n = 0; n < e; n++) {
			let e = t + n, r = l(), i = l();
			g[v * 2] = r, g[v * 2 + 1] = i, v += 1, p[e] = _;
			let a = (f[r] < 0 ? m[r] : 1) + (f[i] < 0 ? m[i] : 1);
			m[e] = a, _ += a;
		}
	}
	y(i - a + r, a + u), y(a - r, r);
	let b = new Uint16Array(_), x = 0;
	for (let e = 0; e < v; e++) for (let t = 0; t < 2; t++) {
		let n = g[e * 2 + t], r = f[n];
		if (r < 0) {
			let e = p[n], t = e + m[n];
			for (; e < t;) b[x++] = b[e++];
		} else b[x++] = r;
	}
	let S = new Uint16Array(t), C = 0;
	for (; c < o;) {
		let t = D[e.charCodeAt(c++)];
		t >= a && (t = t * 91 - s + D[e.charCodeAt(c++)]);
		let n = f[t];
		if (n < 0) {
			let e = p[t], n = e + m[t];
			for (; e < n;) S[C++] = b[e++];
		} else S[C++] = n;
	}
	return S;
}
// ui/node_modules/entities/dist/generated/decode-data-html.js
var oe = /* #__PURE__ */ O("!}.&u%}'&}*'~!6*)%&,~!J~!J~%L~y<~!R,~~%Lu~~#GD~~#|)1#%}^%}2%+#.##%##%}&%##%'#%##&%#%#'%#&#%#&#'#%%#&#%##%#)%''%&%#%#'%#%%#%%}%%%#%#&(23#%%#&-%0%('1#(##%#'##+%'*.:1}#%#6-+(%'%%#%%%}#L'2351&('%}&/N'(0(/*-%(%%}#'+&T%7.2}#&%&#%#36/5##%&%%#&#%%#))2%%##%&&'0~!#*+&'%1~!%).'3q?&%'1~!.##%6(~!+%%%(Gw'rT~!E#<nA%#jZ~!H%(~!42##~!*31&~!G%U~#)5~#`3~!J~!Z~%]~%Y~%C~!q~!u~#kz~%#~!6'~!D~!U~!?~#T~!c%~!G#'~%7|~!G~!J~!G&~#pb~(Df}#%}*&}#%##%##%##&#-}&'#'&%#.++}%mI,#,@&(}*%}*'%&##&#%##%}&0}#.},U},%}+%}&%}#%##&}B%(}(%}+%)})%##%#&}&%##%&}<%}>%#%&}*%}(%}9%}/%})%}*%}*%}?&}&%}3%}&*#%})%#%#)}#&#-#+*%E%%'%'#%}#*V##&##I}#&&##%&%#&&Qf%%))w/0+&%#(#.%-''''++++7}>%4'',##1,#%#&%##&#'##&#*#9)%&%}#*}%,#+P(%A&%#'&##wSD',9E00#y#@}(+}&%&>~!#~!X}#*}(&&}(&}(,%}%&#+&}#&}I%#%}%)#(},'%#*}4%%#%}(''}#/##(##),%-##%%)#&}(.}&%#&}%%}*&#%},&&}&%}#%*'#%})%}D&}&%}-&}6&#&}-,%}#%})-(~+`~,=?~I9'9%~!,#%})%})%}@%}?%}(~!?~#<~#pP~#BG~#=1#%K+~#?#~%;)~#A~#mF1~#A'~'X%'~#lR~#N~'N~#r~#m#-~#i'?%#'%~#B%##%,%#~#_%#0%~#]732~,w~2+#:&#%&'0%&>%}#>##F+)#%&&#(+_}4&}-%}(&}@&}O7Fdf0@+/v4}&WU##&/0#&'('B#%}.%}'+#%}#%%&#&%#%##+#&#)#6#'#.},%}c%},%#%##%&#&%#&~#>'*-.%##%##%}#%%}%'~#)D1}#%*&~#_%%'(~#S2%'.}#~#=##*'*-%}&'%'##&&~'E%.#&~#M4}%%##&'%#~#O1##%&#'+~#<B%##%%'%+~#;#@%}#&%#&&%#(~#H1}'%'##&&~#?A}&'~#D#%32}'&&&&~#[}'(#%}'~#;C})&}%%#%~#=&%,3}%'(#%%~#^'#&&)#%'~#Y%-~#d-%'~#^%%&#&&&}#~#b~2t*&'~&(~&@~0%~e~3}%*''0})&}+~!9##-}#%-hD*)1fC#%/&/fB#40~!+#)*4~!+~!K'&:~!/*7~!.#~!H~!L':~%x&~!H#~!*~%1~!I#~!+A~#p'~!F~~#-#~,,(~.Z~!V~%;'B'mq-W~!N~%I%#&&#&}#%},%%}'%}+X#%}#&}(%}'%}<%}#%}%%'}'%}:~![)9@~%>~#UA%-%##&~!C%~!-.9:~!1~!-^2/:a~!y,D*J#-5)/4~%23,~#G~!L1~!0X3`~!2+~!!0-~&E~!W~!o,>Y&]~%cZx_&~#O*9#A#'#+I'%#)~!0B*-5A+-((F&*M#)(-7-5+'-3a5Vi~!Y~!?+[)%3),ERHm~!+:D,VG.+)?fB%%*(%)'(#&80%1'8`K8?`+'Z#&O&'H5#*9)A%%5&3))0%39+.*7#()&&*=4@**L)<'_&*+..;(#*+)./&0#3)%')-8(4ixD(&.}%,('aI:,)%,k2231T)I'#/-W7,/'Q#.'Y24+h')37</31&83##&0#),H(?'&?/1##%#&&#%''-%&&&#(&''&#.-'%#%%(,')*'&#&#'##%(%(#%('#&##%%%%('%#%#%%#%#&%##h>w+v<ayvyvcg.uuhKr}g/v|g>u9i[~>g5uI~=RvdwEg;v/g;uk!!TTSx]@RT!U!#!@VBRUU!'UTe-d0c`e&gSdicedFcrdTaqb.kYcAohdYd@a3e+d}dMdtd.aJ#bqcK`dle/e.e'dwdPdodddjbEb}ogd^ofdpduc6j?l%d{drdqc)d7bacOdQ%T#Y)X.sR[yH>6Vyv3[xwLu>vo'!*.[yBacahoj>6Rew3[xqdZa#!a&#^(X-[yG>6Vyu3[xvg3sEr|g.u/Ri9db0T#^(Xa)!-[y;>6Vylg4wKs{JwNZt3@3r=c4Z([xlg;wKt!cpq's@v7A'*a(a+!-a#[y<3Dt?3Dt'>6Vym3[xmg9rxsNJwLZt4~?r?db1T#`-!(Xa,!0[yS>6Vz%NuQs.g4wKtnJwNZtS@3r>c4Z([y%g;wKtrdga8!a(!#&T*Y-Xa#!a0<or[yc3Dtq>6Vz43[y3JwNZtf@3s!Ju}!%Dti:pm3c_%X#tjB5pkd6q!r]u?voC'*-a.a2!0a&a+[yI3DtI3Ds~3DtH>6Vyw3[xx;:s#~<5pKJwNZtE@3r~d`a)!a2T#a.(!+U.X1[yT3Dt`3Dtv>6Vz&3[y&g9rxwzcxstPu.<rAJwLZtT~?r@dZa%!a.&^*Za(/Reu[ya>6Vz23[y1g3sEr}wkg{NuQRg{ci(U#5@b`~,cg#U(2WnH5wugcRh7dX#T(Y,a'Ta!!a,[yZ<]mj>6Vz,3[y+Pv#5ReZKu+=,%!H}7ABwkaS?Rh:BcW(X#<]mrj:ubv/ARekdg%!(!a.*Ta(Y.X1!#sP>Rl*Dt6[y>>6Vyo3Wf*jOvuumvuRgRJuq*!:9<B@bX~3jVv&v@s@5Re[d/rQt{uAvo&a&a*)a2!,0Wf!3Dt0=Bs'>6Re}3[xy~<5s%JwJZt1~Gs)c;&!#2sJkNuXvzq7rxu,Re8dka4!a8(aEZ+a@Y.X1Xa)[yd=Bs(3DtP>6Vz53[y4cX#X&Re:avRe9~<5s&JwJZtQ~Gs*i^rzvdRg+Jv{%!2sbB@bX}kdga,!Za?&^*T1/!a'Dt+[y6>6Vyf3Wf%g/u;s4hGu6?Rh-JvZ,!c%#&RoX54Rivj7uyvf8RgTKvZB%*!2sGh<vu5Rgq<=C::9bb~#dZ#T&Ta6Y.X*Dt>[y93Wf)coZ(T,6VyifluvRgC@95@B@bX~/hFu34cC#T,k/unq8w8Q5RkUklwQuzunq8w8Q5Rk8d/rJu?v8w9)-&!a0a;a&aIWejg3sEr/h1s<DtDJvyZqY5aws3Jvy!&Wei~Hr1:au5@Bag>23E~5c:Z&bX};kKv?w&unuVu5Rjc;>bs)#~@:Rh.=ay<a]C;b`}Vd6s/t{uAvoaxa()!a,a7%-a#a2Dt,[yF2Wo[>6Vyt3[xuNuPRi&NuPwpi#RoWh?vf8Ri%Jv]!%Ri:KvxD!.'2WeAjZu`q9rxu,Re7woeAg-unLq(qA_/*2Wg_g3u5q^9:4E}/jTrxrzv=Wkkd~0UX#^^Xa-a1a5T&a=U1a'*aEa]!a*aPaA-adok[y54Rn>;:p3~Dp5g9rpsFNvZqjg3uJp4~<5p0Pw;5qlJwNZt*@3p1Pw:5p/Ou!5p2JvG'!6Vye=<qnJvh_[xhg3v,Rh3kOwOw-sDuev/Re^dha[a%!%!a+#Ta7)-5TaCaO!aka!a)sf[yb2>Rl!9ARiq5E}Qg=ucRkBE|oJrJ_@Wk~@Wk{JrJ_@Wk|@WkyJrJ_@Wk}@WkzJvO_[y2g-vMRmiKuYC!)&>Ri;>Ri<@3RkNc](X#@9Rk=g5vuRmhKvDB!+'=]meg3u4Rmgd)#Y'Vz3CARmfd`a+!%T'!+#Ta1Ta6TaM-sTDt9[yA9sYd'%Y#s[[xpj:ueunaXRgEjRq,v-vuqdd2'`#6Rev<32@5>:2<E}5xIo9a*X#Y(;5RePJvD_g>vyRgNj8w)v8<wggs:RgXiZt|vjx,hSq3ah!-(~@:Ro/Ou!5RhWj^v(pyw8unRhUdx-UY#^Ua.a3a70!)%UX1TaDa)'omRiRRhE[y:3Dsz=Br,>6Vyj3[xkg6ruwjcqsrPw;5r*Ku]D'Zt-@3r(~?r.i[vwv]dU1a--U#`a4(g/vsRhPOu!5RhLj:rmu9Wo!~@:wdh@g/vsRiTjXuvvNr}:RhBj^v(pyw8unRn]dz1UYa'a+^Y(!aETZalaRY.Ta?a4[yDJw1!#qLsW>6Vyrfzq-pLflpwRe|Js>%!Dt@3Dt&Jvy_[xs~HrnjMuwpsw'RecKu+D#'!t<~Grl~?rjg5u-x,gwp{ah!-(~@:Rg~Ou!5Rh'jXuvvNr}:Rh#cW#X/c;&!#2sLi[v7u7RgpJv)(!iLrxu,Re6j7v@s@5Se[e7d`aW!Za(a`T.a#!a3!&aDa-!9)Dt_=6s+3[x~~DR|h~DS6avhGun5RkZj3w)v-]mkKunB!&*]kb97R|i<ARk<c:Z(6Vy}Juh'!wziMRoS:F|vkLuauJv5vtvQRh1d='T+Y#VyO~DR|jcF#T'7R|g97R|kJv3'!ay<Rj,Jvh&!:ReXcsa6*a+#a#_aIRf9aLRf?c,Z&Rf5Rf7c.Z&Rf;Rf>cQ#%T'p-Rf8Rf=ct#%'(*!,p,Rf4p+Rf6Rf:Rf<d~'Ua%U*^UYa(!a,-!#a4YaTalaEX0a8a<Weo3Dt/3Dsx=Br93Wen~Dr;~<5p<JwNZt2@3p=Pw:5p;Ou!5r3c7&!#:p>3Ds}KvGB)_6Vyk2sM=<r7x'eovA(!hFu1ARf}cV#X&@r5j6rvwQa^Rf3c=Za'wkghJv__g;unRggA53B9=b^}%j6uduo5Jq;!(hIv%2Re`Ou4ARe_e%a#^^^Xa&!a*a2!&a6YaP!*ad!#a:aE/5Rn?[y@>6Vyp;:pE~DrY~<5pBJwNZt8@3pCh=rt3rWPw:5pAJup_[xoNuPpF9c!#'45pD5ARn)d8#X'X*3@rU72s]h>v<<sSjJpqvewOJq/(!hNw'5ReBk0s2u3w/w'5ReE5@Jq.!a+JQ!&WeU23d(#Y&RjG5]jBk!u7w&u0udARjEe#+^^^Ub#!a2/a`Z(agT1!a-a;|@TaG!aS[yV=Re~fow'RguNuPRe?bz#'>RoUWeL>:Cbb|?JwPZtVg6ruRmzJvD'!6Vz(g/vmRh~Jvy_[y(g9voRgyx*cy(#2>Ri2B9b]~9kIw9u7rluJu3Rg]dI#a%UY'@=p%CAx.gQZ&RhwwygtRm{x5g_Z'+ABqR9Woa=Bp&dV#^*Xa'!&@o{g4v]Rk;Jv{!%Rk[wkkiA5RkiwwfUB=x,fUuqC&*!>RfTg8v0RfV~ARfSd;rJsAuAv9wR'ae+/aO!a@aza/a#[yQ@Wg!2Wemg3sEr0JvB_g>uvReWg2v+Re=KupB_+[y!2AbY~-~Hr2AJwD!(h<~El>h<~El?Kun@+_:9b`}Kg-v/Ri3g;vtwyk_9]k_d=&T#*U.6qh@Ab`|K9:H|CJv[!&3Dtex'fDwC%!Rf[9WlMd[(^X,!a%Z06Vz!@WgBg=v~Rgvg,QRe@awd,#Y+jTv|Q~EfWj]uNr|~FRfXdy#Y&^Ua%!aO.!(a)Ua;=!a@aKap!a-,a!Ta]a[rSa]p?[y82sK=Bq~;:p:~<5p8Pw:5p7d'#Y'Wf(;RnRi[u4w&RgJJvG'!6Vyh=<r#ijuuv/sIKuYD'ZtG@3p9~Gr&d2#`(g<vtRgFj`u5w&rqpxRf2CJuY!+:wfnTOu!5Rg}jNs1ucv&RfwJvA!&3@q|BDcC#T,k/unq8w8Q5RkTklwQuzunq8w8Q5Rk9dga#!a'!a=#a0!:+Tb*b@aO.a4!aba8aFJv^}?!VyR~Dr<g;u%Rn.~<5p[x'e`wNZtR@3p]Pw:5pZhNvjBp.woe_g5u-r4JwF!%DtO3:ooc7&!#:p^3DtpLuGw(!+%)Dtk6Vz#2sd=<r8d'#Y([y#<x3gJt`w@!)%}MRiowzikRij=]ilxAf3,U(#B2Rf#g0v-Rm[ck{`U#]giKv3>)!&6Ri154s,KuGB_%@r68r:dJ|t`#X(9<E|u2@H|rx3gJu?w'!+'1Nu7Reg4=H~+9<wxgY95Rm]xLggZ-`(X}U2:Ri4h<uOawRmsJv__5@bb{jbV~3dka#a'a]!,#a+U=a>b6a3b%!/aKa/)!arwve^VyJ;:pR~DpTg3uJpS~<5pOPw;5qmPw:5pNOu!5pQJvG'!6Vyx=<qoJvA!{~Jup!%@qk7Rn/KvyD!}''[xz;>wkh'?Rh,x8gyt`w5D!&),(SgyccRgztJ@3pPB5p#d'(Y#<]mmifubw&RgoJvE&!82s^JvF&!8Rf,ADb]~;x=h'rNu]vK!,%'*0RnORh)4Rh*AqQg-vaRnNg;wHwkh'ba~4cE#Ta*x3gctyw@'!+%RnFRnD<4Rn@hFvK5RnCxWg[#`&a0Ua()`1Rm75Rg[c]%X#qi8Rg^NvdRj>BwzgZauwji7Rm6A4wgg]d1#&(*,.0a#Rm;Rm<Rm=Rm>Rm?Rm@RmARmBe%#^^^Xaea?aC/b+(,!a+a#!a/!>a&Ta<aKbD!2wphBRnk[yPw}hE|.=Br-3Dtm>6Vy~g6urRf.x,hPrNav!%'RnqRo%Ro#Nu;q[Pw;5r+JwNZtM@3r)d'#Y'Weh;xChL#`&RnmRnoKu}>%(!Rne~Bs-;2wjcussJv+'!aYSO}6@B<5?ba~8LrNvj!.%*ROwungw~ng~:9;Ri^>wtnig;wHRnixDh@|(UZ.x1h@|)!#:2<H|*xHn]#-UX'3Ro)z=iT}6ARns=Bwsn_wpnaRncw]aR(#UXa&Ua*a/=]iPd'#Y&Ro'WnXf{QRm2hNvj]nZd`'T~&1`{|`#9b]{}c:'!#Wl{>@=be}]?cl{{U#:5Abb}Jds#^YaF!a*b4a#a3aPa>&Tb!bH!*a_!Eau?/a&RjY<]gj>6Vz*;:pe~DrZg,QRj1JwNZtX@wihspcJvZ&!VyX9WmOJu|!|N2WmHJvh&!]ht~Bpbcn&T(!#RmQ<s7Nu;padH#X'`+WmJ@>RmKCARhnKup=!)&Wf+:RhqNuPpf9c!#'45pd5AwghpARn(Ls@w!%,)!RmP@Wfe<E|IJva!&WmNg8vsRmLd`*.`#Y'Xa!axRn*]hrA8Rhug5s@rXg8u!RmMd8#X'X*3@rV72smdI*#UY&RmICARho~GsgxVgd)Ta'U-Y&Xa!T#RnEWnA@Wffg1uDRi0hFvK5RnBxGnG&#`%owp)@wsf+bX}Ze-*1!a*^^^Ua|!#a.aq&Ya2!a>.a6!a:aO`aJDtL[y`@Wg#>6Vz12@wzoYRoZNuPRi!NuPRhzg=ucRi,@=b`{Yg=ucRi-ACJvB!&Sh[ebSh]ebi`wUuFRm4Jw2_[y0JvB!.<Ju(!&SoG}6Shd}6<Ju(!&SoH}6She}6Kur@._g5vHRieJvx!{L2G{Kx6gd'T#?Rh82Wi5cZ#X(g1w)Rm5dW-Y(Ta#!a)!#aYa=wnfE=su2>>bU{0j9udv:<svj8uQv-7RgHdE%#^'sq9sp=>Bb_{TJv`!&g/r|snj6v(us5d,#Y(56H}[978H}]Jw5!&g1rushJvB!+j;v{u5?zDhd}6}bj;v{u5?zDhe}6}ce*#`(^^^a[aea!=!a6a*aoXb1a.!aAbL!b>,b'aL!aV@Wf|2Wlg3[y/JwNZt^@3piPw:5pgJunZou3@rsJva&!Vy_g<v~Rm#JvG'!6Vz0=<r{Ju{%!:pj@WfsiXuJu3Rm:JvZ&!WfA~Bph@c4Z&Dtwax5rubx(#:awRk1@d,#Y&RfjRfid1#,Y(@Wfp2Wlrg5s@ryKu[@!,'=]ig9wlk?Rk>g5u-rqJvy'!@9RkQcH(T#=>Ri~@<wkj(Wj(KuZB*!&<7rw@9RkRcH(T#=>Ri}@<wkj)Wj)dg(Ta2Xa9X#`-!a*CARhg@@=I}d9x;c~#X%so=<sj>2@@=aybb}XjWv0Q~EfEj3vLv;<d,#Y(56H}`978H}_dgaPaFa'a/!#a3Y0a_a;a|!1(a7-[yE3[xt;:pJNvZrrg3uJrvJwNZt=@3pIh=rt3rxPw:5pGOu!5rpJvG'!6Vys=<rz@c4Z&Dt(ax5rtJvZ!&~BpH@wsfNg-vaRlNci*U#=<wei<F}a5@Jq.!a*JQ!%@qZ23d(#Y&RjH5]jCk!u7w&u0udARjFd/prq=tyvpaEa(a:.!a1aZ(@@=I}:9wpd%=<sX55w_h}@@=I{t=ay<aU@@=I}T=ay<2@@=I})?C9:9au@9Cb]}DP~=x-fAZ(2Wl1=ay<aU@@=I}>5@d##Y+jTv|vV~EfFj]uNpn~FRfGdgaK!Z2&!a8a-Tb({E!acTbM*!a(DtY[yYd'%Y#sl[y*hHvh>Re5x2c{Z}.j4uCvcawRiMd+#X+_x&d!},<5RkX;2Hzw@x,gavfB-!{CcF&T#Roe;RodwWbBg5urRgaKvHC*_6Vz+<4opieuew&Rmq@d]&Y)X,T#X0Rh}<BqP=4qS9:ReMg/ujReNJw0!/<Jui%!bd{kawwnemRelAxUa?a3#*.&UX(Ya+a/RhvRnQ<o}9Wmtd-#Y&RgSRmw9;Rmxay=Rmyg-vaRmuxEhSrNu,v-voC!%(aR.a(a7+1Ro1>Ro5CE{A9b]{@;5x#eO{:g;urRi+KrNA!%(Ro3>Ro79;Ri_Ku@>{;&!x%gX|{KunA_+g5QRj/g3u5Rj#g>uERj%wio/xRhS&!,!#^1U}wba{8>>@=be}qC@:D5ba{7Ku+A&!}x?ba}t>>@=be}se(aA^^^Uat!b0#{pa+awUazbGa#aLb9bgaWac'a5TbS=Br!d1#`%scp_Jvl!#rT>Re0JvX&!VyN=H{Fcm#U&:pY=ReaJv2&!]h0=]nUJvG'!6Vy|=<r%JrM_=]h2@Wlud'#)U'Wf'b]{i=]h/Jvh!&~BpWg=v]RnMx+ny#'Nu;pVwjnu=]nwxJnx,T#`&Reqwjnt=]nvieu9vrRjLLuYwP(#+!th@wih5pX~Gr'g5v/Rh4KunA'!-CARnP@wwiN:Rm_9x'cvw>!|l=<saKvAA!0&3@q}>w^e1bp#&Re2Re3BDx7gH#T|f5H|eKuZ>!%(:qNAH{]Jv6!+3B2B9=b^{X<5<B92:E{ZLvhwA(a;a%!igQuyRmad+#Y}m@3Rh5d8#X'X*:AqUAHzmaxwbh<aXRnVcF}RT#Nw&cj#U(BWnug/vsRntdka)(a3+.Zb7aYYan1!bVa@Xa}[y^@b[{G=H{+hFu73Rj&Pv#5ReQcK%T#sig1v{Rj'Ku+D#'!t]~Grm~?rkKuMB!01d5#`'Vy.ta3Dtu~Hroc8#'{^45s85AwZbP&!#Rn!wghxWn#KvEA!)&2RlA2RlBx:h|#(T,=]j09Wobz>x]z/@awRoTd+#Y(az]hFhCrm4d,#Y+jTv|Q~EfMj]uNr|~FRfOdCa!Xa9_X#@<plJvf!%b`{(9;Rgwc;.!#2x7cw#T|UDb]|T5Ju={(!=@E{&Jv)&!Ab`{'awJvf!~*>>@=be{#KuY>!+&4Ezyi[ugv&RjIdea+T)#UXa&T-T&a!Rh9auRmW=]kLg5vuRn+g3u4Rn-Ow6ARn,hHus5xNk?#UX(U~)/g8v0RkD~AwkkF?Ri.OuNBwkkA?Ri/d|a2`a*^UYa.!aBTZaTa'Xa;!(!2!-a#b2[yC>6Vyq3[xr2Wi?g1rusVh%s?DtF~<5rbJs;%!DtBfswKtCj[uvuSsEu3RgVx3o:u+wN'*Zt;@3rd~Grh~?rfg8w)Lq)qE&-a%!>bI|`jWv0vV~EfCjTv|vV~Ef@j]uNpn~FRfBcK#T']gWNu7x,k7q4ai(0!hHv8<RhmkMu9vrsBuev/RhlCJvB!,g<v{wchh~@:Rhji[vrv{wchi~@:RhkdS&a5UY#Ta!RgPwwiI5BwciI~@:Rh`x'iJvj'!5]iJPu8Bwch]~@:Rhach)U#h3rp]gLh@t|Ax,hTq3ah!-(~@:Ro0Ou!5RhXj^v(pyw8unRhVd|)`,^UYas!a?/a2Z'a^Ta{Tb7Ta(a#!a,Wf&9sZ3DtAadamov=Bqt3[xig8vsRm~>waiL2b`{QJv*_Ouv2qgj<v]v2BqfdR'X*X#Y-@3qr~Gqv~?p6hHv-]glPup5Lq+q?_%*b_{qF{n9b^{rOu4ARhpKvCD!+&~Bqp:5Dbb}nwoiKl&unuTuBv]v+ueunaXRf0=Jvh!0nKufu8v1w&w7q%w&uHrz:Rgnj5w,uxDJq/(!hNw'5ReCk0s2u3w/w'5ReFd>Za&!*UaA=<wkgsRnSJv^!%Refifw3vyRgOKu_B'!,<]gkiiu:w&Rh<=C@a^<B57@2F{[<B5@aW:=3away9A5aW=<B=C@a^<B57@2F{Ie-#`(^^^bCara.b8aza6!/bZ,!adTbnTbOb+aFaS!aAT9@Wf~2Wli3Dtl2@d,#Y&RfnRfmJwJZtN~GqyJva&!VyMg<v~Rm%iXuJu3Rm9Jv[_=]ih9wlkDRkCd1#`(@Wg>2Wls3cH#T(@<Rj*=>Ri|b~'#23s9h<~El.d'#Y&Dtxi^rzvdRl#d*#U%(o|B2s`hJwSaxRmDKv4B&!1:Rmdd5#`'Vx}to~Hq{x'f1v3(!BA5ba|bJv_&!Wfug1v]ReIdO+U/Y#&G}-8wze=Rh{g1v]ReHg/uQRf/by#)ibQwERl/cH#T(@<Rj+=>Ri{cNu+vlax-!(#a0qa9<Rii2;;bU{H;x<i=&X#Rk`<4wwi=C9H~8xAI(Y#<azRi@45wXI<B9;5bb~7dL(X#Xa(+!aL6Vy{g5QqOau:5au2@ay547EzbxOcU(UX-T#Ta#:Cbb|A?wjh/b_|SOw6ARgtihr}u7Rhy<d1#T)X1@@=I|~=ay<2@@=aybb}Sj3vLv;<d,#Y(56H}A978H}@dGpvs@uAu`vcw9*!aFa+ai%(b!aXa8.a?a[ozWey=sU2@G}Nch&U#Rf_WexKu+D#'!t:~Gr`~?r^j]uNr|~FRg*j^psurwJt|RmcKv)@&!)7Rkv~Br[@wxfO:Rl3co#U'6Rezj_q#vIuavjRltwzeyh@vr5JqD0!>aY?C9:9au@9Cb]}9cl#U*5;5<H||jbuus1ucv&Rfvg1v~d/pppzqFr^a--a~!aMat1(hFv;Wiz@@=Izoj5uuv-7Rix~Cw`fk2WlVcZ#X,k)u3vWs@u2]ktg;wEx'fBq(_2Wg/jTv|vV~EfoJv]!15x'hzqG!(P~EfU~CRl_j6v(us5x4i-#T(2WmZ?C2F|d>Kq<aj1!*jTqIsBv=Wl`~Cw`fi2WlWj`v0u*~>RlR=c>Z,k#u3vWs@u2]kr<c1Z+jTqIsBv=Wla~Cw`fm2WlXdmb3!a{(arZa`bkTa%TbQTa-a9+c'!aM!/[yL=Bqug.w'RifhFvyDRj.g>vgwyk^9]k^Jv3_@WfbAARkhJw2_[x|JvB_wkoIRoKwkoJRoLd'(Y#<]gm=<9<H|yd'%_X#skDtb3awwqkgNulRkgdB#^',9:p'hJwSaxRmEBwVb8@4=H|qLu+w50&!)@3qs~?pU>Awwn;;Rn=c:Z'ARn<=<qwKvC@!/&~BqqJv6!&]eVb^z^xRge'/a%+^`#Sge}6<4Rn3=]n0Pw2>Rn8Jw0!&>Rn:>Rn6cY#a7+!a&=<wkaNw~h3z_c5Z{=wjh#=]nLKv^D!&)Vyz=bW|swYb<WetcG#T(2wxa@qVx@gD#Y&b^|V5JwG&!5bb|pg/w&RgD@x=kHs=uAvn!a%%/'+RmSRh694Ro`g-vaRmRhHv-]mlxCcS#`&ba~.5cD#Ta)P~=d,#Y(56H{>978H{Dd_#{2^Y%_+qbbb{6g3sERhsbU{?dfa.,`a(Xa<!aiX#(55RiG54RiHcI#T'WiU3RiVNvdwtfcRlKNvdd,#Y&RlHRlExQgf.1*^T'X#Sgf}6Wn4=]hfPrk>Rn7Jw0!&>Rn5>Rn9Lunw?&a2!,5<oq@@wqfdRlJj5Q~=d,#Y(~ARfcOuN]fdDKw;ay(}i!547E}j?cI#T(@5bV}iCbV}hdv(^^Tb?a40,b##Tbo!a*bR!a<b|a/!aKai!aU[yK=]o^g:v>ReGJwPZtK<7Rh+h<~El,Pv#5ReR@awwxjCg,ulRjDJv6&!]j!z?aQeeg>w=Sh<eeJw;!&axEzOg,Qosc!#*:wkeJ]eJ>x'h-u(!%Ro.w~h.zPdNZ(X,Ya![x{;9ReY;wkgxRiF:x?ap#Y&RmUg<s2Rkod]+UY0TZ'!a&A9sw<=bczLNvuw{gqzNhJwSaxRmCKuLay!#&s_Rf-55b^{uJvZa!!c%#(55Ri654wmiu5RiuawLu,vp!+}^%b_}Y9;wkgxba}o>A9:=b^}zKuh=a''!3awRk3c*'!#aHRk6c+Z&Rk5Rk4Jv)&!awRjSawd9*`#0?C2@EzMj8u<uJ5RmbjQrquJu3x,k>uq@_+=ayb^|W~ARkEOuN]k@7dhzV^X/X&a-#zRzSb`zXcJzTT#2WkVKvDBzW!%FzY9;5bbzWjQrquJu3Jw3%!b`zU=ayb^zQd:#X(T-a!6Vyywxh}=b]{Jg=u1RiAdGp~qHtzv!w(wA+a+a;<!aJaYai'anasb(=azRmV:Cbb{MLq2vb!%')RjuRjrRjtRjqx3jnqCw3!%')Rk(Rk+Rk&Rk)Lq2vb!%')Rj{RjxRjzRjwLq2vb!%')RjsRjpRjfRjex3jcqCw3!%')Rk'Rk*RjkRjl9<CbbzfOu4ARhxLq2vb!%')RjyRjvRjhRjgx=joq*uKvb!%')+-Rk.Rk%Rj~Rk-Rk#Rj}x=jdq*uKvb!%')+-Rk,Rk!Rj|RjmRjjRjidAq&qKs@uAv8Aa.'*-a@a&0!aM@a5[y73Dsy3Ds|3Dt):wxgI2sHJwJZt.~Gqxwsf0ikrzt}Rl0Jvy_[xj~HqzKv_A|D!&WfP8axRoVcf,U#k(v]v+ueunaXRf1Ju}'!g8u#Ri=jQw!sCunLprq>!,')~<5qeGzq9F{W=c##%s5au:5aU3CBE|;d4#X(D!a&6Vygx(b;#(=]ed?C2F{N<capoq2r[a&!aPa9,'Pw;5s:@@=I|,55w_h|@@=IzcP~=x'fCqB_2Wl2>aU@@=I|1OuNBc1Z+jTqIsBv=Wlc~Cw`fl2WlZ~AcTa%!Z+jTqIsBv=Wlb~Cw`fh2WlYk+uNqJsBv=WlSg,u3dca3#UXaMYa)TaB-=cM|7T#<bI}l5@B932:aV2G{BOuNBJq:|M!5Ezt=<B=C@a^<B57@2F{v>cB{/T#=ay<bI{3Jv6!a.6BKq0ah&+!5E}HP~Ef{978BaU@@=Iza<7d#.Y#978BaU@@=IzH~AJq0!(@@=IzG978BaU@@=IzFe,aU*Y&^^^bvJb,b:bFad!a,c2Ta>aL.bo6!a#CbTa'T#Re{2Wlh2@G{yg6t~Ro_NvdRfticuRQRllJv3&!x&c|zs@Jw3!%RflwpfkRlpKuL;%(!Re<@G|C2GzdhIvuBwgjAg-u0RjAKQB%!(GzZ@G|5NuuRl7d='T+Y#Vy[g<v~Rm!==G|>JvA!)@wma=]m1ifuaw&RmnLs@vT'!|/+[y,g:v>ReTJw1!#qX=x!eC{bLu+wT&)ZtZauq_~Graci&U#F|89:r_Lupvq!.)&2RlG8RfaC=x!eF{_h?rpWlmd&'!#X|&]k::xJey#`'T|+<E|&2@H|%dE#(^,g;u.RiEg6vjRiC9xCkA{O|zY#g=ucRmXKs0@!&*@G|m@awRknJuh!,3d(}gY}eJvj!%Rm):Jw3!%Rm+Rm-Ls0w(&!a(a#@b[|6cZ#X'7RkxWgAOu4ARn'dH'U#Y*Vz-Wm'CARm}d]*#a%^a*T'aK!a<9bV{PC=p*Jw4!&SgxcbB5r]idw(wBRmF7xFkt#&`(Rm/Rm8E|!JuY_9:Rl5=wrgr2:bbxd@xXfB(a*#T+!.X0X1Ta/a'T&RlDRfL>RlyARl9b[z[>RfZ:RlL:RfRwlg/ARl;9;RlxKv,A/!%7s69<74=BA5ba{-8Bde#`a<XaKYa1,a'P~=wxfB2bZ}}?C972@@=I}r8@55B9;5bb}G978B2@@=aybb}3j3vLv;<Jw3&!>Rfk=ayb^}4~Ad1#`*@@=aybb{w2@>==<bbz]dx+UY#^UaF!a9!bB'Ya1.!ajXa#%olRhD[y=3Dt#Ov5BrHKuMB%!(Rf^Wep~HrJwkiQjKr|~FRg)Ku+D#'!t5~GrF~?rDdV)UY,Z/_7RkuG{<~BrBg,rlsO:235B@bX}|d?a1!#`(6Vyn5@d##Y+jTv|vV~EfIj]uNpn~FRfH7Lq2vb1!a9-978BaU@@=Iz9978BbU}#~AJq0!(@@=Iz8978BaU@@=Iz7~AJQ|}!978BbU}!JvkaK!AdUa21-U#`a+(g/vsRn~Ou!5RPj:rmu9WhOjXuvvNr}:RhAj^v(pyw8unRn[kPr}p|u7vwv]RiSBd;pppzq@qHQa?(b.!a.a`@.|xa(hFv;Wiyj5uuv-7Riw~Cw`fg2WlU978BbU|wOuNBJqG!(P~EfD~CRlQcZ#X,k)u3vWs@u2]ksg;wEx'f@q1_2Wg.j]uNpn~FRfqJv]!15x'h{qG!(@@=IzK~CRl^j6v(us5x4i,#T(2WmY?C2F{1>Kq<aj1!*jTqIsBv=Wld~Cw`fj2Wl[j`v0u*~>RlT=c>Z,k#u3vWs@u2]kq<c1Z+jTqIsBv=Wle~Cw`fn2Wl]dn1#c(a(b^a2!b/bAT(bj!aDa7bu,a_a{c0!2T0g:v>ReD2@G{42@G{5~DpM~<5rc=Bx6i>{RT#RnI@zCx]y]z:2Jv[!zr5Awyk]9]k]dD(Y+X#6Vz.g=wKtgwhaCwgmTWj2Lu,w%_+/[y-B;b^xeg3u3Rj-2@bX{*KrJ<!+'@Wg(g?QRlC@Jv`!%b[zIwsfII}8JQ_@w|kW|=Jv(%!AqcOuNBJvEzh!bYzjLs@wP#(0!oy@>RkdJwMZtc3Dtd@BcG#T'9bWxg2@2Fznd*#Y+;2x'c}w<zizixNgwa#Z'U+!/!a'!a+w~g~z6wcn{Rn}wcnzRn|5Rh%=]nJg5vuRmvNvdRlvcprJu}w*az*a#!%.a.'Bot9qT]kj@Wg'ay2Gzv@Jv`!%b[zEwsfHI}1;ck#Ux`<Cbbx_Lu+w!a&0*!wko*wwo,So,}6Juqxf!E}PigQuyRm`d3(`#8>Rn%:A5B;bZ~%KvhCa!a2!x>k7#Uxb@b{#xaRk7Jw0!)>wwhlShl}6>wwhmShm}6CJvB!.x'hhvj{!!5Bwkhhbaz}x'hivjz~!5Bwkhibaz|xEhTrNu,v-vpD!a%&/)a3a.,%Ro2t[CE{)@3re9b]{%wjo09:rgc:Z&Ro6=<riifuaw&RmoKrNA!%(Ro4>Ro89;Ri`dSaL'UYzxZb)7Rka3xRhT&!,!#^1U}vbaz{>>@=be}yC@:D5bazzKu+A&!}{?ba}y>>@=be}wxBh[t`u~vJvr!%a!a()a,a0a4RoC=]o;Ju(!%RoGRhdwjh`=]oAg>w#Ro?g5vuRo=NvdRl|Ku]C.!&;RoEJvB!%RoORoMBx'h[v+_?w~h`}~5?w~hd~!xKh]oiptu-utv.vp!#%&a30a@a'a+(a/aOp(o~p!RoDJu(!%RoHRhewjha=]oBNvdRl}g>w#Ro@g5vuRo>c[#X']o<CauRoRAd-#Y':RkpauRoQKu]C.!&;RoFJvB!%RoNRoPBx'h]v+_?w~ha}t5?w~he}ue!/UbhYacXaW^Tc&a;b:a-c/#b&aja1(!cL+!bKbt!bmcRc9aIc?8[yW3Dtt94Rg`Jv}!&SiRMzBhEebShEMNuPRe>x7gL#TzuwjirRipc<Z&>on;>z=h-MSh.Mwqczx'a7vj&!>Re4@=ResJt__NuPRi*NuPRi)j]uNr|~FRfzKrJ>_+@Wfy@Wf]2WocKrJ<!+'@Wg%g/QRl@@Jv`!&awRl<wsfFIzgLu(w*!.*&ShBMwvhIRhI9;RhNx1hK'!#Sn]Mx1hK~0!#:2<H~7cNu+w7D*'1ZtW>Rn1~?rOc:Z&Rn2=<rQ<7wjh&=BSnLMc]#X(6Vz)w[b=a!U#9wzgMc3#&(RgMRitRis<x,gKt`ax!&+SioM=BSilMc3#&(RgKRinRimKurB,!&SiQMzBhDebShDM6BJQ!(P~Efx978B2@@=I}WLrJw!!,a*&@G}O@9wkibRid@@x'fKwC!&SlDMSfLMjUv~Q~EfKKv3@a+!(hFv-]mpx/hYZ(C5RiWz<o/MwkhY?So/M@x,gbvfB*&!SgEM:SoeeehFu3:Rgbda(,^TZa)X/7Sg[eb:2RgI~BrMC@wgkc:wwkcRerx3h(uUvK!&*,SnOM4Sh*MArRg;wHRh(x=h;rJvPwI!a4',a'0@Wg&=BSh/Mg>w=Rh=g3w*wwgGRgGcW(X#;Sg}M2Gzk@Jv`!&awRl=wsfGIz`dKZ*T'Y-:RhR7RhQg5u-p`j6v(us5d,#Y+~Awkia?RicOuNBwkibba}Ld6p~tyu_vbAa'a+!a/'a3aEa8a!>Sh,ebJv{!&Sh@ebSaReb9;SgwebNuPRi(NvdRl)NuPRi'hHu^<Rm^Jvv_@Wl(g;u1Si/ebKu'B&!*Sh?eb@Wl'z@aPeb95Si.ebcpputyvjB)!,&a+0a%ShAMWeK@G}C@WfJ9;RhMwvhH9w{ia}ix,hJvRA1(!zAn[MRhHx1hJ~*!#hFv(BSn[MBJQ!(@@=I~'978B2@@=I}2db.Ua<'X}+T#a0XaG2G}E;wkg|wuh!Rh!x,hZu,@)!&So0MVy)C5RiXACJvB!&5RiY5RiZg8w)cG}*T#2@bU}=KsA>(!a.3wkhZba~(x,h^u(A!&(SoCMRhb5Bz=h[eb?w~hb~6x,h_u(A!&(SoDMRhc5Bz=h]eb?w~hc~6e)aA1T#T,^^^c-bMb&blcPaP(a/!0!bA=b5c@a(!bfbrc#2afwmhARnjwchORnp2Wlf3DtsNvdRl-2@wpa<]m0bx(#:awRk2@Jw3!%RfhwpfgRlnKQB%!(G{V@G|'NuuRl6d='T+Y#VyUg<v~Rl~==G|<Jv+'!aYShC}6@B<5?ba~8@Jw3'!g2QRljhLrpWlOd+#Y'g.w'rIg>w*wgj@g-u0Rj@Lu+wT&)ZtUauq]~GrGci&U#F|39:rELrNvj!.%*RhCwunfw~nf~:9;Ri]>wtnhg;wHRnhx3hDs@v~!/+'@Wfr@9RkSNu&Rlo=@<5GzoKs0@_+@Wl+@awRkmJuh!-3d(}pY#qWJvj!%Rm(:Jw3!%Rm,Rm*de&!1U-U#`)Re;@G|.@9Ri82@wjfvRlq=@<5GzpLvOvr!).&2RlF8Rf`C=x!eE{.Jw3_g2QRlkhLrpWlPde(!#U{s,UXa*Ta'[y'g:v>ReS;x0PZ&RnlRnn~HrKJw1}f!=x!eB|2w]aP(#Xa&a*Ta.Ua2a7=]iOd'#Y&Ro&WnWg;u.RiDg6vjRiBNvdRlzhNvj]nYJuW_2Wm3x)kFze{9d])!a.!,Y01!#&aC!a3RndC=ox~BrC@2b^{pg,rlse7x'ksuq!%Rm.E{xidw(wBRmGx9o+)X#wwo-So-}69:Rl4@xSf@a#XZ'X)X,Ta(/ARl8b[xc>RfY:RlI:RfQwlg.ARl:9;Rlwdn'#^XafaQa1X1TaHTa)@b[{zcZ#X'7RkwWg@Ou4ARn&x)kG#{,g7u/RkGdH'U#Y*Vz'Wm&CARm|bx#(A]gUbUzJj9Q~=d,#Y(56H}l978H{U7d,0#U*2>ABb_xZ978BbU{e~AJQ{g!978BbU{hxMh?ad{oUYZ.x1h?{l!#:2<H{mx3n[t{vl!,&a%3Ro(z=iS}6ARnr=Bwsn^wvn`Rnbd`*T}B0!#^X'BG{c9b]{a>>@=be}F?JvS!&BG{d7BG}(Bde#`a1X,Ya@!a'P~=wxf@2bZ}I56B2@@=aybb}08@55B9;5bb}<j3vLv;<Jw3&!>Rfg=ayb^}&OuNBKuLA!)a!P~=x#fD{f2@>==<bbzl?C972@@=Ix^d6rSu,v7w*C(0a)a6#B+a%!sQ[y?3Dt%3[xn~<5rLOu!5p@Ku+D#'!t7~GrP~?rNKvlaya7'!h+v-5qMg=t|cd,U#5AAaa5Abb{S@52B5@a[@52B5Gx[iXueu;d<#`a(!/549C;ag>23ExY5@Dah89b^~689Jv)!~2b[~1Lv'w(%*!a#bX|aPrmawRe]keu7uhv-q6rxu,q`xTo]/a5aU!bNaDXbi!b-!ao!b<bwA!#5@B932:aV2G|:d-)Y#hJrL>RhG<7@C5<H|_=Cau:5aj5@B932:bJ|ng>vIbs)#?C2F|9jPv0w.vISh-MKvUaz(.!9ABbb|[5;5<H|Eg>unwfh;9:4E|YjQsBt|vjx'hYq3!(?C2F|J:2<BaY?C2F|GOu!5x,g|p{ah!-(?C2F|c9:4E|OjXuvvNr}:Rh&i[w*t|cd+U#jJvsu)vsSn~Mkfrmu9p}u7vwv]So!McW#Xa!ax5@A5aY:5;5<H|>kJv~vYrquJu3x4ib#T)2@SmZM?C2F|Bj:rmu9@xPhI(a*a#U#`a3-5Abb|L~@:RhK9:4E|0@52B5G|#C::aY?C2F|-:2<BaY?C2F|.5Jvk!a)javYrquJu3x4ia#T)2@SmYM?C2F|HAxPhH(!a#U#`a*-5Abb|4~@:RhJ9:4E|R@52B5G|F:2<BaY?C2F|Sc^#Xa2j=Qq5CJvB!-g<v{z;hhM?C2F|Zi[vrv{z;hiM?C2F|XKsA>!a)-g<v{z;h[eb?C2F|]i[vrv{z;h]eb?C2F|^iZu.vix,hZq3ah!.(?C2F|QOu!5ShXM:2<BaY?C2F|P", 13494, 2713, 49, 25, 61), k;
(function(e) {
	e[e.VALUE_LENGTH = 49152] = "VALUE_LENGTH", e[e.FLAG13 = 8192] = "FLAG13", e[e.BRANCH_LENGTH = 8064] = "BRANCH_LENGTH", e[e.JUMP_TABLE = 127] = "JUMP_TABLE", e[e.VALUE_MASK = 8191] = "VALUE_MASK";
})(k ||= {});
// ui/node_modules/entities/dist/decode.js
var A;
(function(e) {
	e[e.AMP = 38] = "AMP", e[e.NUM = 35] = "NUM", e[e.SEMI = 59] = "SEMI", e[e.EQUALS = 61] = "EQUALS", e[e.ZERO = 48] = "ZERO", e[e.NINE = 57] = "NINE", e[e.LOWER_A = 97] = "LOWER_A", e[e.LOWER_X = 120] = "LOWER_X";
})(A ||= {});
var se = 32, j = 21, ce = 2097151, le = 2047, ue = 0;
function M(e) {
	let t = e >>> j;
	return t === le ? ue : t;
}
function de(e) {
	return e - A.ZERO >>> 0 <= 9;
}
function fe(e) {
	return (e | se) - A.LOWER_A >>> 0 <= 5;
}
function pe(e) {
	return (e | se) - A.LOWER_A >>> 0 <= 25;
}
function me(e) {
	return e === A.EQUALS || pe(e) || de(e);
}
var he;
(function(e) {
	e[e.EntityStart = 0] = "EntityStart", e[e.NumericStart = 1] = "NumericStart", e[e.NumericDecimal = 2] = "NumericDecimal", e[e.NumericHex = 3] = "NumericHex", e[e.NamedEntity = 4] = "NamedEntity";
})(he ||= {});
var ge;
(function(e) {
	e[e.Legacy = 0] = "Legacy", e[e.Strict = 1] = "Strict", e[e.Attribute = 2] = "Attribute";
})(ge ||= {});
function _e(e, t, n, r) {
	let i = (t & k.BRANCH_LENGTH) >> 7, a = t & k.JUMP_TABLE;
	if (a) {
		if (i === 0) return r === a ? n : -1;
		let t = r - a;
		if (t >>> 0 >= i) return -1;
		let o = e[n + t];
		return o === 0 ? -1 : n + i + o - 1 & 65535;
	}
	if (i === 0) return -1;
	let o = i + 1 >> 1, s = n + o + i;
	for (let t = 0; t < i; t++) {
		let i = e[n + (t >> 1)] >> ((t & 1) << 3) & 255;
		if (i === r) return s + e[n + o + t] & 65535;
		if (i > r) return -1;
	}
	return -1;
}
function N(e, t, n) {
	return n === 1 ? String.fromCharCode(e[t] & k.VALUE_MASK) : n === 2 ? String.fromCharCode(e[t + 1]) : String.fromCharCode(e[t + 1], e[t + 2]);
}
function ve(e, t, n) {
	let r = t + 1, i = 0, a = r;
	if (r < n && (e.charCodeAt(r) | se) === A.LOWER_X) for (r += 1, a = r; r < n;) {
		let t = e.charCodeAt(r);
		if (de(t)) i = i * 16 + (t - A.ZERO);
		else if (fe(t)) i = i * 16 + ((t | se) - A.LOWER_A + 10);
		else break;
		r += 1;
	}
	else for (; r < n;) {
		let t = e.charCodeAt(r) - A.ZERO;
		if (t >>> 0 > 9) break;
		i = i * 10 + t, r += 1;
	}
	if (r === a) return 0;
	r < n && e.charCodeAt(r) === A.SEMI && (r += 1), i > 1114111 && (i = 1114112);
	let o = r - t;
	return o >= le && (ue = o, o = le), o << j | i;
}
function ye(e, t, n) {
	let r = oe, i = e.indexOf("&");
	if (i < 0) return e;
	let a = e.length, o = 0, s = "", c = r[0], l = c & k.JUMP_TABLE, u = (c & k.BRANCH_LENGTH) >> 7;
	do {
		let c = i + 1, d = e.charCodeAt(c), f, p;
		if (d === A.NUM) {
			let n = ve(e, c, a);
			f = M(n), t && f > 0 && e.charCodeAt(c + f - 1) !== A.SEMI && (f = 0), p = f === 0 ? "" : E(n & ce);
		} else if (pe(d)) {
			f = 0, p = "";
			let n = d - l, i;
			if (n >>> 0 < u) {
				let e = r[1 + n];
				i = e === 0 ? -1 : u + e & 65535;
			} else i = -1;
			let o = 0, s = 0, m = i < 0 ? 0 : r[i], h = c + 1;
			trie: for (; h < a;) {
				for (; (m & (k.VALUE_LENGTH | k.FLAG13)) === 0 && (m & k.JUMP_TABLE) !== 0;) {
					let t = m & k.JUMP_TABLE, n = (m & k.BRANCH_LENGTH) >> 7;
					if (n === 0) {
						if (e.charCodeAt(h) !== t) break trie;
						i += 1;
					} else {
						let a = e.charCodeAt(h) - t;
						if (a >>> 0 >= n) break trie;
						let o = r[i + 1 + a];
						if (o === 0) break trie;
						i = i + n + o & 65535;
					}
					if (m = r[i], h += 1, h >= a) break trie;
				}
				if ((m & (k.VALUE_LENGTH | k.FLAG13)) === k.FLAG13) {
					let t = (m & k.BRANCH_LENGTH) >> 7;
					if (e.charCodeAt(h) !== (m & k.JUMP_TABLE)) break;
					h += 1;
					let n = t - 1, a = i + 1, o = 0;
					for (; o + 1 < n; o += 2) {
						let t = r[a];
						if (e.charCodeAt(h) !== (t & 255) || (h += 1, e.charCodeAt(h) !== (t >> 8 & 255))) break trie;
						h += 1, a += 1;
					}
					if (o < n) {
						if (e.charCodeAt(h) !== (r[a] & 255)) break;
						h += 1;
					}
					i += 1 + (t >> 1), m = r[i];
					continue;
				}
				let n = m >>> 14, l = e.charCodeAt(h);
				if (n !== 0) {
					if (l === A.SEMI) {
						f = h - c + 1, p = n === 1 ? String.fromCharCode(m & k.VALUE_MASK) : N(r, i, n);
						break;
					}
					if (!t && (m & k.FLAG13) === 0 && (f = h - c, o = i, s = n), n === 1) break;
				}
				let u = _e(r, m, i + (n || 1), l);
				if (u < 0) break;
				i = u, m = r[i], h += 1;
			}
			if (p === "") {
				let e = m >>> 14;
				e !== 0 && !t && (m & k.FLAG13) === 0 && (f = h - c, o = i, s = e), f > 0 && (p = N(r, o, s));
			}
		} else f = 0, p = "";
		f === 0 || n && d !== A.NUM && e.charCodeAt(c + f - 1) !== A.SEMI && c + f < a && me(e.charCodeAt(c + f)) ? i = c : (o < i && (s += e.slice(o, i)), s += p, i = o = c + f), e.charCodeAt(i) !== A.AMP && (i = e.indexOf("&", i));
	} while (i >= 0);
	return s + e.slice(o);
}
function be(e) {
	return ye(e, !0, !1);
}
// ui/node_modules/linkify-it/build/index.mjs
var xe = class {
	src_Any = C.source;
	src_Cc = ee.source;
	src_Z = re.source;
	src_P = ne.source;
	src_ZPCc = [
		this.src_Z,
		this.src_P,
		this.src_Cc
	].join("|");
	src_ZCc = [this.src_Z, this.src_Cc].join("|");
	cache = {};
	opts = {
		maxLength: 1e4,
		urlAuth: !1,
		schema_names: []
	};
	constructor(e = {}) {
		this.opts = {
			...this.opts,
			...e
		};
	}
	set(e = {}) {
		return this.opts = {
			...this.opts,
			...e
		}, this.cache = {}, this;
	}
	escapeRE(e) {
		return e.replace(/[.?*+^$[\]\\(){}|-]/g, "\\$&");
	}
	nestedPairRE(e, t, n = 4) {
		let r = this.escapeRE(e), i = this.escapeRE(t), a = `(?:(?!${this.src_ZCc}|${r}|${i}).)`, o = `${r}${a}{0,1000}${i}`;
		for (let e = 2; e <= n; e++) o = `${r}(?:${a}|${o}){0,1000}${i}`;
		return o;
	}
	get_text_separators() {
		return this.cache.text_separators ??= /[><\uff5c]/;
	}
	get_pseudo_letter() {
		return this.cache.src_pseudo_letter ??= RegExp(`(?:(?!${this.get_text_separators().source}|${this.src_ZPCc})${this.src_Any})`);
	}
	get_ipv4_addr() {
		return this.cache.src_ip4 ??= /* @__PURE__ */ RegExp("(?:(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])[.]){3}(?:25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])");
	}
	get_ipv6_addr() {
		let e = "[0-9A-Fa-f]{1,4}", t = `(?:(?:${e}:${e})|${this.get_ipv4_addr().source})`;
		return this.cache.src_ip6_addr ??= RegExp(`(?:(?:${e}:){6}${t}|::(?:${e}:){5}${t}|(?:${e})?::(?:${e}:){4}${t}|(?:(?:${e}:){0,1}${e})?::(?:${e}:){3}${t}|(?:(?:${e}:){0,2}${e})?::(?:${e}:){2}${t}|(?:(?:${e}:){0,3}${e})?::${e}:${t}|(?:(?:${e}:){0,4}${e})?::${t}|(?:(?:${e}:){0,5}${e})?::${e}|(?:(?:${e}:){0,6}${e})?::)`);
	}
	get_ipv6_url_host() {
		return this.cache.src_ip6_host ??= RegExp(`\\[${this.get_ipv6_addr().source}\\]`);
	}
	get_ipv6_mail_host() {
		return this.cache.src_ipv6_mail_host ??= RegExp(`\\[IPv6:${this.get_ipv6_addr().source}\\]`);
	}
	get_auth() {
		return this.cache.src_auth ??= RegExp(`(?:(?:(?!${this.src_ZCc}|[@/\\[\\]()]).){1,50}@)?`);
	}
	get_port() {
		return this.cache.src_port ??= /* @__PURE__ */ RegExp("(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?");
	}
	get_host_terminator() {
		return this.cache.src_host_terminator ??= RegExp(`(?=$|${this.get_text_separators().source}|${this.src_ZPCc})(?!${this.opts["---"] ? "-(?!--)|" : "-|"}_|:\\d|\\.-|\\.(?!$|${this.src_ZPCc}))`);
	}
	get_path_terminator() {
		return this.cache.src_path_terminator ??= RegExp(`${this.src_ZPCc}|${this.get_text_separators().source}`);
	}
	get_path() {
		return this.cache.src_path ??= RegExp(`(?:[/?#](?:${this.nestedPairRE("[", "]")}|${this.nestedPairRE("(", ")")}|${this.nestedPairRE("{", "}")}|\\"(?:(?!${this.src_ZCc}|["]).){1,100}\\"|\\'(?:(?!${this.src_ZCc}|[']).){1,100}\\'|\\'(?=${this.get_pseudo_letter().source}|[-])|\\.{2,20}[:]?[a-zA-Z0-9%/&]|\\.(?!${this.src_ZCc}|[.]|$)|` + (this.opts["---"] ? "\\-(?!--(?:[^-]|$))(?:-{0,19})|" : "\\-{1,20}|") + `,(?!${this.src_ZCc}|$)|;(?!${this.src_ZCc}|$)|\\!{1,20}(?!${this.src_ZCc}|[!]|$)|\\?(?!${this.src_ZCc}|[?]|$)|` + this.get_path_extra().source + `[\\\\/:%@#&=_~*]|(?!${this.get_path_terminator().source}).){1,${this.opts.maxLength}}|\\/)?`);
	}
	get_mail_name() {
		return this.cache.src_mail_name ??= /* @__PURE__ */ RegExp("[-!#$%&'*+/=?^_`{|}~a-zA-Z0-9](?:[-!#$%&'*+/=?^_`{|}~a-zA-Z0-9]|[.](?=[-!#$%&'*+/=?^_`{|}~a-zA-Z0-9])){0,63}");
	}
	get_xn() {
		return this.cache.src_xn ??= /* @__PURE__ */ RegExp("xn--[a-z0-9\\-]{1,59}");
	}
	get_tld() {
		if (this.cache.tld) return this.cache.tld;
		let e = [...new Set(this.opts.tlds || [])].sort().reverse().join("|");
		return this.cache.tld = RegExp(`${e || "$#none#$"}|${this.get_xn().source}`), this.cache.tld;
	}
	get_domain_root() {
		return this.cache.src_domain_root ??= RegExp("(?:" + this.get_xn().source + `|${this.get_pseudo_letter().source}{1,63})`);
	}
	get_domain() {
		return this.cache.src_domain ??= RegExp("(?:" + this.get_xn().source + `|(?:${this.get_pseudo_letter().source})|(?:${this.get_pseudo_letter().source}(?:-|${this.get_pseudo_letter().source}){0,61}${this.get_pseudo_letter().source}))`);
	}
	get_url_host_port() {
		return this.cache.url_host_port ??= RegExp("(?:" + this.get_ipv6_url_host().source + `|(?:(?:(?:${this.get_domain().source})\\.){0,10}${this.get_domain().source}))` + this.get_port().source + this.get_host_terminator().source);
	}
	get_fuzzy_url_host_port() {
		return this.cache.fuzzy_url_host_port ??= RegExp("(?:" + (this.opts.fuzzyIP ? this.get_ipv4_addr().source + "|" : "") + `(?:(?:(?:${this.get_domain().source})\\.){1,10}(?:${this.get_tld().source})))` + this.get_host_terminator().source);
	}
	get_mail_host() {
		return this.cache.src_mail_host ??= RegExp("(?:" + this.get_ipv6_mail_host().source + `|(?:(?:(?:${this.get_domain().source})\\.){0,4}${this.get_domain().source}))` + this.get_host_terminator().source);
	}
	get_fuzzy_mail_host() {
		return this.cache.src_fuzzy_mail_host ??= RegExp("(?:" + this.get_ipv6_mail_host().source + `|(?:(?:(?:${this.get_domain().source})[.]){1,4}${this.get_domain_root().source}))` + this.get_host_terminator().source);
	}
	get_path_extra() {
		return this.cache.src_path_extra ??= /* @__PURE__ */ RegExp("");
	}
	get_fuzzy_mail_host_search() {
		return this.cache.mail_fuzzy_host_search ??= RegExp(`@${this.get_fuzzy_mail_host().source}`, "ig");
	}
	get_fuzzy_link_search() {
		return this.cache.link_fuzzy_search ??= RegExp(`(^|(?![.:/\\-_@])(?:[$+<=>^\`|\uff5c]|${this.src_ZPCc}))(?:(?![$+<=>^\`|\uff5c])${this.get_fuzzy_url_host_port().source}${this.get_path().source})`, "ig");
	}
	get_http_validator() {
		return this.cache.http_validator ??= RegExp("\\/\\/" + (this.opts.urlAuth ? this.get_auth().source : "") + this.get_url_host_port().source + this.get_path().source, "iy");
	}
	get_relative_proto_validator() {
		return this.cache.relative_proto_validator ??= RegExp((this.opts.urlAuth ? this.get_auth().source : "") + `(?:localhost|${this.get_ipv6_url_host().source}|(?:(?:${this.get_domain().source})[.]){1,10}${this.get_domain_root().source})` + this.get_port().source + this.get_host_terminator().source + this.get_path().source, "iy");
	}
	get_mail_name_validator() {
		return this.cache.mail_name_validator ??= RegExp(`(?:^|${this.get_text_separators().source}|"|\\(|${this.src_ZCc})(${this.get_mail_name().source})$`);
	}
	get_mailto_validator() {
		return this.cache.mailto_validator ??= RegExp(`${this.get_mail_name().source}@${this.get_mail_host().source}`, "iy");
	}
	get_schema_names() {
		return this.cache.schema_names ??= new RegExp((this.opts.schema_names || []).map((e) => this.escapeRE(e)).join("|"));
	}
	get_schema_search() {
		return this.cache.schema_search ??= RegExp(`(^|(?!_)(?:[><\uff5c]|${this.src_ZPCc}))(${this.get_schema_names().source})`, "ig");
	}
	get_schema_at_start() {
		return this.cache.schema_at_start ??= RegExp(`^${this.get_schema_search().source}`, "i");
	}
}, Se = {
	validate: (e, t, n) => {
		let r = n.re.get_http_validator();
		r.lastIndex = t;
		let i = r.exec(e);
		return i ? i[0].length : 0;
	},
	normalize: (e, t) => t.normalize(e)
}, Ce = {
	"http:": Se,
	"https:": Se,
	"ftp:": Se,
	"//": {
		validate: function(e, t, n) {
			let r = n.re.get_relative_proto_validator();
			r.lastIndex = t;
			let i = r.exec(e);
			return i ? t >= 3 && e[t - 3] === ":" || t >= 3 && e[t - 3] === "/" ? 0 : i[0].length : 0;
		},
		normalize: (e, t) => t.normalize(e)
	},
	"mailto:": {
		validate: function(e, t, n) {
			let r = n.re.get_mailto_validator();
			r.lastIndex = t;
			let i = r.exec(e);
			return i ? i[0].length : 0;
		},
		normalize: (e, t) => t.normalize(e)
	}
}, we = "a:cdefgilmnoqrstuwxz|b:abdefghijmnorstvwyz|c:acdfghiklmnoruvwxyz|d:ejkmoz|e:cegrstu|f:ijkmor|g:abdefghilmnpqrstuwy|h:kmnrtu|i:delmnoqrst|j:emop|k:eghimnprwyz|l:abcikrstuvy|m:acdeghklmnopqrstuvwxyz|n:acefgilopruz|o:m|p:aefghklmnrstwy|q:a|r:eosuw|s:abcdeghijklmnortuvxyz|t:cdfghjklmnortvwz|u:agksyz|v:aceginu|w:fs|y:et|z:amw", Te = "biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|рф";
function Ee() {
	let e = Te.split("|");
	return we.split("|").forEach((t) => {
		let n = t.indexOf(":"), r = t.slice(0, n);
		for (let i of t.slice(n + 1)) e.push(r + i);
	}), e;
}
var P = {
	fuzzyLink: !1,
	fuzzyEmail: !0,
	fuzzyIP: !1,
	"---": !1,
	tlds: Ee(),
	urlAuth: !1,
	maxLength: 1e4
}, De = class {
	schema;
	index;
	lastIndex;
	raw;
	text;
	url;
	constructor(e, t, n, r) {
		let i = e.slice(n, r);
		this.schema = t.toLowerCase(), this.index = n, this.lastIndex = r, this.raw = i, this.text = i, this.url = i;
	}
}, Oe = class {
	__opts__;
	__schemas__;
	re;
	constructor(e = {}) {
		let { rebuilder: t, ...n } = e;
		this.__opts__ = {
			...P,
			...n
		}, this.__schemas__ = { ...Ce }, this.re = t || new xe(), this.re.set({
			...this.__opts__,
			schema_names: Object.keys(this.__schemas__)
		});
	}
	add(e, t = null) {
		if (!t) delete this.__schemas__[e];
		else {
			let n = {
				normalize: (e, t) => t.normalize(e),
				...t
			};
			this.__schemas__[e] = n;
		}
		return this.re.set({
			...this.__opts__,
			schema_names: Object.keys(this.__schemas__)
		}), this;
	}
	set(e = {}) {
		return this.__opts__ = {
			...this.__opts__,
			...e
		}, this.re.set({
			...this.__opts__,
			schema_names: Object.keys(this.__schemas__)
		}), this;
	}
	test(e) {
		if (!e.length) return !1;
		let t, n;
		for (n = this.re.get_schema_search(), n.lastIndex = 0; (t = n.exec(e)) !== null;) if (this.testSchemaAt(e, t[2], n.lastIndex)) return !0;
		if (this.__opts__.fuzzyLink && this.__schemas__["http:"] && (n = this.re.get_fuzzy_link_search(), n.lastIndex = 0, n.exec(e) !== null)) return !0;
		if (this.__opts__.fuzzyEmail && this.__schemas__["mailto:"] && e.indexOf("@") >= 0) {
			let n = this.re.get_fuzzy_mail_host_search(), r = this.re.get_mail_name_validator();
			for (n.lastIndex = 0; (t = n.exec(e)) !== null;) {
				let n = e.slice(Math.max(0, t.index - 65), t.index);
				if (r.test(n)) return !0;
			}
		}
		return !1;
	}
	testSchemaAt(e, t, n) {
		return this.__schemas__[t.toLowerCase()] ? this.__schemas__[t.toLowerCase()].validate(e.slice(0, n + this.__opts__.maxLength), n, this) : 0;
	}
	match(e) {
		let t = [], n = this.re.get_schema_search(), r, i, a, o, s, c, l = !1, u = !1, d = !1, f = 0;
		if (!e.length) return null;
		for (n.lastIndex = 0, this.__opts__.fuzzyLink && this.__schemas__["http:"] && (r = this.re.get_fuzzy_link_search(), r.lastIndex = 0), this.__opts__.fuzzyEmail && this.__schemas__["mailto:"] && (i = this.re.get_fuzzy_mail_host_search(), i.lastIndex = 0, a = this.re.get_mail_name_validator());;) {
			let p = Math.max(f - 1, 0);
			if (i && a && !d && (!s || s.index < f)) for (i.lastIndex < p && (i.lastIndex = p);;) {
				let t = i.exec(e);
				if (!t) {
					d = !0, s = void 0;
					break;
				}
				let n = a.exec(e.slice(Math.max(0, t.index - 65), t.index));
				if (n) {
					if (s = {
						schema: "mailto:",
						index: t.index - n[1].length,
						lastIndex: t.index + t[0].length
					}, s.index >= f) break;
					i.lastIndex < p && (i.lastIndex = p);
				}
			}
			if (r && !u && (!o || o.index < f)) for (r.lastIndex < p && (r.lastIndex = p);;) {
				let t = r.exec(e);
				if (!t) {
					u = !0, o = void 0;
					break;
				}
				if (o = {
					schema: "",
					index: t.index + t[1].length,
					lastIndex: t.index + t[0].length
				}, o.index >= f) break;
				r.lastIndex < p && (r.lastIndex = p);
			}
			let m = s;
			(!m || o && (o.index < m.index || o.index === m.index && o.lastIndex > m.lastIndex)) && (m = o);
			let h;
			if (!l) for (;;) {
				if (!c) {
					n.lastIndex < p && (n.lastIndex = p);
					let t = n.exec(e);
					if (!t) {
						l = !0;
						break;
					}
					c = {
						schema: t[2],
						index: t.index + t[1].length,
						lastIndex: t.index + t[0].length
					};
				}
				if (c.index < f) {
					c = void 0;
					continue;
				}
				if (m && c.index > m.index) break;
				let t = c;
				c = void 0;
				let r = this.testSchemaAt(e, t.schema, t.lastIndex);
				if (r) {
					h = {
						schema: t.schema,
						index: t.index,
						lastIndex: t.lastIndex + r
					};
					break;
				}
			}
			let g = h;
			if ((!g || s && (s.index < g.index || s.index === g.index && s.lastIndex > g.lastIndex)) && (g = s), (!g || o && (o.index < g.index || o.index === g.index && o.lastIndex > g.lastIndex)) && (g = o), !g) break;
			g === s ? s = void 0 : g === o && (o = void 0);
			let _ = new De(e, g.schema, g.index, g.lastIndex);
			_.schema ? this.__schemas__[_.schema].normalize(_, this) : this.normalize(_), t.push(_), f = g.lastIndex;
		}
		return t.length ? t : null;
	}
	matchAtStart(e) {
		if (!e.length) return null;
		let t = this.re.get_schema_at_start().exec(e);
		if (!t) return null;
		let n = this.testSchemaAt(e, t[2], t[0].length);
		if (!n) return null;
		let r = new De(e, t[2], t.index + t[1].length, t.index + t[0].length + n);
		return this.__schemas__[r.schema].normalize(r, this), r;
	}
	tlds(e, t = !1) {
		return e = Array.isArray(e) ? e : [e], t ? this.__opts__.tlds = this.__opts__.tlds.concat(e) : this.__opts__.tlds = e, this.re.set({
			...this.__opts__,
			schema_names: Object.keys(this.__schemas__)
		}), this;
	}
	normalize(e) {
		e.schema || (e.url = `http://${e.url}`), e.schema === "mailto:" && !/^mailto:/i.test(e.url) && (e.url = `mailto:${e.url}`);
	}
}, F = 2147483647, I = 36, ke = 1, Ae = 26, je = 38, Me = 700, Ne = 72, Pe = 128, Fe = "-", L = /^xn--/, Ie = /[^\0-\x7F]/, Le = /[\x2E\u3002\uFF0E\uFF61]/g, Re = {
	overflow: "Overflow: input needs wider integers to process",
	"not-basic": "Illegal input >= 0x80 (not a basic code point)",
	"invalid-input": "Invalid input"
}, ze = 35, R = Math.floor, Be = String.fromCharCode;
function z(e) {
	throw RangeError(Re[e]);
}
function B(e, t) {
	let n = [], r = e.length;
	for (; r--;) n[r] = t(e[r]);
	return n;
}
function Ve(e, t) {
	let n = e.split("@"), r = "";
	n.length > 1 && (r = n[0] + "@", e = n[1]), e = e.replace(Le, ".");
	let i = B(e.split("."), t).join(".");
	return r + i;
}
function V(e) {
	let t = [], n = 0, r = e.length;
	for (; n < r;) {
		let i = e.charCodeAt(n++);
		if (i >= 55296 && i <= 56319 && n < r) {
			let r = e.charCodeAt(n++);
			(r & 64512) == 56320 ? t.push(((i & 1023) << 10) + (r & 1023) + 65536) : (t.push(i), n--);
		} else t.push(i);
	}
	return t;
}
var He = (e) => String.fromCodePoint(...e), Ue = function(e) {
	return e >= 48 && e < 58 ? 26 + (e - 48) : e >= 65 && e < 91 ? e - 65 : e >= 97 && e < 123 ? e - 97 : I;
}, We = function(e, t) {
	return e + 22 + 75 * (e < 26) - ((t != 0) << 5);
}, H = function(e, t, n) {
	let r = 0;
	for (e = n ? R(e / Me) : e >> 1, e += R(e / t); e > 455; r += I) e = R(e / ze);
	return R(r + 36 * e / (e + je));
}, Ge = function(e) {
	let t = [], n = e.length, r = 0, i = Pe, a = Ne, o = e.lastIndexOf(Fe);
	o < 0 && (o = 0);
	for (let n = 0; n < o; ++n) e.charCodeAt(n) >= 128 && z("not-basic"), t.push(e.charCodeAt(n));
	for (let s = o > 0 ? o + 1 : 0; s < n;) {
		let o = r;
		for (let t = 1, i = I;; i += I) {
			s >= n && z("invalid-input");
			let o = Ue(e.charCodeAt(s++));
			o >= I && z("invalid-input"), o > R((F - r) / t) && z("overflow"), r += o * t;
			let c = i <= a ? ke : i >= a + Ae ? Ae : i - a;
			if (o < c) break;
			let l = I - c;
			t > R(F / l) && z("overflow"), t *= l;
		}
		let c = t.length + 1;
		a = H(r - o, c, o == 0), R(r / c) > F - i && z("overflow"), i += R(r / c), r %= c, t.splice(r++, 0, i);
	}
	return String.fromCodePoint(...t);
}, Ke = function(e) {
	let t = [];
	e = V(e);
	let n = e.length, r = Pe, i = 0, a = Ne;
	for (let n of e) n < 128 && t.push(Be(n));
	let o = t.length, s = o;
	for (o && t.push(Fe); s < n;) {
		let n = F;
		for (let t of e) t >= r && t < n && (n = t);
		let c = s + 1;
		n - r > R((F - i) / c) && z("overflow"), i += (n - r) * c, r = n;
		for (let n of e) if (n < r && ++i > F && z("overflow"), n === r) {
			let e = i;
			for (let n = I;; n += I) {
				let r = n <= a ? ke : n >= a + Ae ? Ae : n - a;
				if (e < r) break;
				let i = e - r, o = I - r;
				t.push(Be(We(r + i % o, 0))), e = R(i / o);
			}
			t.push(Be(We(e, 0))), a = H(i, c, s === o), i = 0, ++s;
		}
		++i, ++r;
	}
	return t.join("");
}, qe = {
	version: "2.3.1",
	ucs2: {
		decode: V,
		encode: He
	},
	decode: Ge,
	encode: Ke,
	toASCII: function(e) {
		return Ve(e, function(e) {
			return Ie.test(e) ? "xn--" + Ke(e) : e;
		});
	},
	toUnicode: function(e) {
		return Ve(e, function(e) {
			return L.test(e) ? Ge(e.slice(4).toLowerCase()) : e;
		});
	}
}, U = Object.defineProperty, Je = (e, t) => {
	let n = {};
	for (var r in e) U(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || U(n, Symbol.toStringTag, { value: "Module" }), n;
}, Ye = /* @__PURE__ */ Je({
	arrayReplaceAt: () => Ze,
	asciiTrim: () => gt,
	callable: () => Xe,
	escapeHtml: () => K,
	escapeRE: () => lt,
	fromCodePoint: () => W,
	isMdAsciiPunct: () => pt,
	isPunctChar: () => dt,
	isPunctCharCode: () => ft,
	isSpace: () => q,
	isValidEntityCode: () => Qe,
	isWhiteSpace: () => ut,
	lib: () => _t,
	normalizeReference: () => mt,
	unescapeAll: () => G,
	unescapeMd: () => rt
});
function Xe(e) {
	let t = function(...n) {
		return Reflect.construct(e, n, new.target && new.target !== t ? new.target : e);
	};
	return Object.defineProperty(t, "name", { value: e.name }), Object.setPrototypeOf(t, e), t.prototype = e.prototype, t;
}
function Ze(e, t, n) {
	return [].concat(e.slice(0, t), n, e.slice(t + 1));
}
function Qe(e) {
	return !(e >= 55296 && e <= 57343 || e >= 64976 && e <= 65007 || (e & 65535) == 65535 || (e & 65535) == 65534 || e >= 0 && e <= 8 || e === 11 || e >= 14 && e <= 31 || e >= 127 && e <= 159 || e > 1114111);
}
function W(e) {
	if (e > 65535) {
		e -= 65536;
		let t = 55296 + (e >> 10), n = 56320 + (e & 1023);
		return String.fromCharCode(t, n);
	}
	return String.fromCharCode(e);
}
var $e = /\\([!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~])/g, et = RegExp(`${$e.source}|&([a-z#][a-z0-9]{1,31});`, "gi"), tt = /^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))$/i;
function nt(e, t) {
	if (t.charCodeAt(0) === 35 && tt.test(t)) {
		let n = t[1].toLowerCase() === "x" ? parseInt(t.slice(2), 16) : parseInt(t.slice(1), 10);
		return Qe(n) ? W(n) : e;
	}
	let n = be(e);
	return n === e ? e : n;
}
function rt(e) {
	return e.indexOf("\\") < 0 ? e : e.replace($e, "$1");
}
function G(e) {
	return e.indexOf("\\") < 0 && e.indexOf("&") < 0 ? e : e.replace(et, function(e, t, n) {
		return t || nt(e, n);
	});
}
var it = /[&<>"]/, at = /[&<>"]/g, ot = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
};
function st(e) {
	return ot[e];
}
function K(e) {
	return it.test(e) ? e.replace(at, st) : e;
}
var ct = /[.?*+^$[\]\\(){}|-]/g;
function lt(e) {
	return e.replace(ct, "\\$&");
}
function q(e) {
	switch (e) {
		case 9:
		case 32: return !0;
	}
	return !1;
}
function ut(e) {
	if (e >= 8192 && e <= 8202) return !0;
	switch (e) {
		case 9:
		case 10:
		case 11:
		case 12:
		case 13:
		case 32:
		case 160:
		case 5760:
		case 8239:
		case 8287:
		case 12288: return !0;
	}
	return !1;
}
function dt(e) {
	return ne.test(e) || w.test(e);
}
function ft(e) {
	return dt(W(e));
}
function pt(e) {
	switch (e) {
		case 33:
		case 34:
		case 35:
		case 36:
		case 37:
		case 38:
		case 39:
		case 40:
		case 41:
		case 42:
		case 43:
		case 44:
		case 45:
		case 46:
		case 47:
		case 58:
		case 59:
		case 60:
		case 61:
		case 62:
		case 63:
		case 64:
		case 91:
		case 92:
		case 93:
		case 94:
		case 95:
		case 96:
		case 123:
		case 124:
		case 125:
		case 126: return !0;
		default: return !1;
	}
}
function mt(e) {
	return e = e.trim().replace(/\s+/g, " "), e.toLowerCase().toUpperCase();
}
function ht(e) {
	return e === 32 || e === 9 || e === 10 || e === 13;
}
function gt(e) {
	let t = 0;
	for (; t < e.length && ht(e.charCodeAt(t)); t++);
	let n = e.length - 1;
	for (; n >= t && ht(e.charCodeAt(n)); n--);
	return e.slice(t, n + 1);
}
var _t = {
	mdurl: x,
	ucmicro: S
};
function vt(e, t, n) {
	let r, i, a, o, s = e.posMax, c = e.pos;
	for (e.pos = t + 1, r = 1; e.pos < s;) {
		if (a = e.src.charCodeAt(e.pos), a === 93 && (r--, r === 0)) {
			i = !0;
			break;
		}
		if (o = e.pos, e.md.inline.skipToken(e), a === 91) {
			if (o === e.pos - 1) r++;
			else if (n) return e.pos = c, -1;
		}
	}
	let l = -1;
	return i && (l = e.pos), e.pos = c, l;
}
function yt(e, t, n) {
	let r, i = t, a = {
		ok: !1,
		pos: 0,
		str: ""
	};
	if (e.charCodeAt(i) === 60) {
		for (i++; i < n;) {
			if (r = e.charCodeAt(i), r === 10 || r === 60) return a;
			if (r === 62) return a.pos = i + 1, a.str = G(e.slice(t + 1, i)), a.ok = !0, a;
			r === 92 && i + 1 < n ? i += 2 : i++;
		}
		return a;
	}
	let o = 0;
	for (; i < n && (r = e.charCodeAt(i), !(r === 32 || r < 32 || r === 127));) if (r === 92 && i + 1 < n) {
		if (e.charCodeAt(i + 1) === 32) {
			i++;
			continue;
		}
		i += 2;
	} else {
		if (r === 40 && (o++, o > 32)) return a;
		if (r === 41) {
			if (o === 0) break;
			o--;
		}
		i++;
	}
	return t === i || o !== 0 || (a.str = G(e.slice(t, i)), a.pos = i, a.ok = !0), a;
}
function bt(e, t, n, r) {
	let i, a = t, o = {
		ok: !1,
		can_continue: !1,
		pos: 0,
		str: "",
		marker: 0
	};
	if (r) o.str = r.str, o.marker = r.marker;
	else {
		if (a >= n) return o;
		let r = e.charCodeAt(a);
		if (r !== 34 && r !== 39 && r !== 40) return o;
		t++, a++, r === 40 && (r = 41), o.marker = r;
	}
	for (; a < n;) {
		if (i = e.charCodeAt(a), i === o.marker) return o.pos = a + 1, o.str += G(e.slice(t, a)), o.ok = !0, o;
		if (i === 40 && o.marker === 41) return o;
		i === 92 && a + 1 < n && a++, a++;
	}
	return o.can_continue = !0, o.str += G(e.slice(t, a)), o;
}
var xt = /* @__PURE__ */ Je({
	parseLinkDestination: () => yt,
	parseLinkLabel: () => vt,
	parseLinkTitle: () => bt
});
function St(e) {
	"@babel/helpers - typeof";
	return St = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, St(e);
}
function Ct(e, t) {
	if (St(e) != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (St(r) != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function wt(e) {
	var t = Ct(e, "string");
	return St(t) == "symbol" ? t : t + "";
}
function J(e, t, n) {
	return (t = wt(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
var Tt = class {
	constructor(e, t, n) {
		J(this, "map", null), J(this, "level", 0), J(this, "children", null), J(this, "content", ""), J(this, "markup", ""), J(this, "info", ""), J(this, "block", !1), J(this, "hidden", !1), this.type = e, this.tag = t, this.attrs = null, this.nesting = n, this.meta = null;
	}
	attrIndex(e) {
		if (!this.attrs) return -1;
		let t = this.attrs;
		for (let n = 0, r = t.length; n < r; n++) if (t[n][0] === e) return n;
		return -1;
	}
	attrPush(e) {
		this.attrs ? this.attrs.push(e) : this.attrs = [e];
	}
	attrSet(e, t) {
		let n = this.attrIndex(e), r = [e, t];
		n < 0 ? this.attrPush(r) : this.attrs[n] = r;
	}
	attrGet(e) {
		let t = this.attrIndex(e), n = null;
		return t >= 0 && (n = this.attrs[t][1]), n;
	}
	attrJoin(e, t) {
		let n = this.attrIndex(e);
		n < 0 ? this.attrPush([e, t]) : this.attrs[n][1] = `${this.attrs[n][1]} ${t}`;
	}
}, Et = class {
	constructor() {
		J(this, "__rules__", []), J(this, "__cache__", null);
	}
	__find__(e) {
		for (let t = 0; t < this.__rules__.length; t++) if (this.__rules__[t].name === e) return t;
		return -1;
	}
	__compile__() {
		let e = /* @__PURE__ */ new Set();
		this.__rules__.forEach((t) => {
			t.enabled && t.alt.forEach((t) => {
				t && e.add(t);
			});
		}), this.__cache__ = Object.create(null), this.__cache__[""] = [], this.__rules__.forEach((e) => {
			e.enabled && this.__cache__[""].push(e.fn);
		}), e.forEach((e) => {
			this.__cache__[e] = [], this.__rules__.forEach((t) => {
				t.enabled && t.alt.indexOf(e) >= 0 && this.__cache__[e].push(t.fn);
			});
		});
	}
	at(e, t, n = {}) {
		let r = this.__find__(e);
		if (r === -1) throw Error(`Parser rule not found: ${e}`);
		this.__rules__[r].fn = t, this.__rules__[r].alt = n.alt || [], this.__cache__ = null;
	}
	before(e, t, n, r = {}) {
		let i = this.__find__(e);
		if (i === -1) throw Error(`Parser rule not found: ${e}`);
		this.__rules__.splice(i, 0, {
			name: t,
			enabled: !0,
			fn: n,
			alt: r.alt || []
		}), this.__cache__ = null;
	}
	after(e, t, n, r = {}) {
		let i = this.__find__(e);
		if (i === -1) throw Error(`Parser rule not found: ${e}`);
		this.__rules__.splice(i + 1, 0, {
			name: t,
			enabled: !0,
			fn: n,
			alt: r.alt || []
		}), this.__cache__ = null;
	}
	push(e, t, n = {}) {
		this.__rules__.push({
			name: e,
			enabled: !0,
			fn: t,
			alt: n.alt || []
		}), this.__cache__ = null;
	}
	enable(e, t = !1) {
		Array.isArray(e) || (e = [e]);
		let n = [];
		return e.forEach((e) => {
			let r = this.__find__(e);
			if (r < 0) {
				if (t) return;
				throw Error(`Rules manager: invalid rule name ${e}`);
			}
			this.__rules__[r].enabled = !0, n.push(e);
		}), this.__cache__ = null, n;
	}
	enableOnly(e, t = !1) {
		Array.isArray(e) || (e = [e]), this.__rules__.forEach((e) => {
			e.enabled = !1;
		}), this.enable(e, t);
	}
	disable(e, t = !1) {
		Array.isArray(e) || (e = [e]);
		let n = [];
		return e.forEach((e) => {
			let r = this.__find__(e);
			if (r < 0) {
				if (t) return;
				throw Error(`Rules manager: invalid rule name ${e}`);
			}
			this.__rules__[r].enabled = !1, n.push(e);
		}), this.__cache__ = null, n;
	}
	getRules(e) {
		return this.__cache__ || this.__compile__(), this.__cache__[e] || [];
	}
}, Y = {};
Y.code_inline = function(e, t, n, r, i) {
	let a = e[t];
	return `<code${i.renderAttrs(a)}>${K(a.content)}</code>`;
}, Y.code_block = function(e, t, n, r, i) {
	let a = e[t];
	return `<pre${i.renderAttrs(a)}><code>${K(e[t].content)}</code></pre>\n`;
}, Y.fence = function(e, t, n, r, i) {
	let a = e[t], o = a.info ? G(a.info).trim() : "", s = "", c = "";
	if (o) {
		let e = o.split(/(\s+)/g);
		s = e[0], c = e.slice(2).join("");
	}
	let l;
	if (l = n.highlight && n.highlight(a.content, s, c) || K(a.content), l.indexOf("<pre") === 0) return l + "\n";
	if (o) {
		let e = a.attrIndex("class"), t = a.attrs ? a.attrs.slice() : [];
		e < 0 ? t.push(["class", `${n.langPrefix}${s}`]) : (t[e] = [t[e][0], t[e][1]], t[e][1] += ` ${n.langPrefix}${s}`);
		let r = { attrs: t };
		return `<pre><code${i.renderAttrs(r)}>${l}</code></pre>\n`;
	}
	return `<pre><code${i.renderAttrs(a)}>${l}</code></pre>\n`;
}, Y.image = function(e, t, n, r, i) {
	let a = e[t];
	return a.attrs[a.attrIndex("alt")][1] = i.renderInlineAsText(a.children, n, r), i.renderToken(e, t, n);
}, Y.hardbreak = function(e, t, n) {
	return n.xhtmlOut ? "<br />\n" : "<br>\n";
}, Y.softbreak = function(e, t, n) {
	return n.breaks ? n.xhtmlOut ? "<br />\n" : "<br>\n" : "\n";
}, Y.text = function(e, t) {
	return K(e[t].content);
}, Y.html_block = function(e, t) {
	return e[t].content;
}, Y.html_inline = function(e, t) {
	return e[t].content;
};
var Dt = class {
	constructor() {
		J(this, "rules", Object.assign({}, Y));
	}
	renderAttrs(e) {
		let t, n, r;
		if (!e.attrs) return "";
		for (r = "", t = 0, n = e.attrs.length; t < n; t++) r += ` ${K(e.attrs[t][0])}="${K(String(e.attrs[t][1]))}"`;
		return r;
	}
	renderToken(e, t, n) {
		let r = e[t], i = "";
		if (r.hidden) return "";
		let a = t - 1;
		for (; a >= 0 && e[a].hidden && e[a].nesting === 0;) a--;
		r.block && r.nesting !== -1 && a >= 0 && e[a].hidden && e[a].nesting === -1 && (i += "\n"), i += (r.nesting === -1 ? "</" : "<") + r.tag, i += this.renderAttrs(r), r.nesting === 0 && n.xhtmlOut && (i += " /");
		let o = !1;
		if (r.block && (o = !0, r.nesting === 1)) {
			let n = t + 1;
			for (; n < e.length && e[n].hidden && e[n].nesting === 0;) n++;
			if (n < e.length) {
				let t = e[n];
				(t.type === "inline" || t.hidden || t.nesting === -1 && t.tag === r.tag) && (o = !1);
			}
		}
		return i += o ? ">\n" : ">", i;
	}
	renderInline(e, t, n) {
		let r = "", i = this.rules;
		for (let a = 0, o = e.length; a < o; a++) {
			let o = e[a].type;
			i[o] === void 0 ? r += this.renderToken(e, a, t) : r += i[o](e, a, t, n, this);
		}
		return r;
	}
	renderInlineAsText(e, t, n) {
		let r = "";
		for (let i = 0, a = e.length; i < a; i++) switch (e[i].type) {
			case "text":
			case "code_inline":
				r += e[i].content;
				break;
			case "image":
				r += this.renderInlineAsText(e[i].children, t, n);
				break;
			case "html_inline":
			case "html_block":
				r += e[i].content;
				break;
			case "softbreak":
			case "hardbreak": r += "\n";
		}
		return r;
	}
	render(e, t, n) {
		let r = "", i = this.rules;
		for (let a = 0, o = e.length; a < o; a++) {
			let o = e[a].type;
			o === "inline" ? r += this.renderInline(e[a].children, t, n) : i[o] === void 0 ? r += this.renderToken(e, a, t) : r += i[o](e, a, t, n, this);
		}
		return r;
	}
}, Ot = class {
	constructor(e, t, n) {
		J(this, "tokens", []), J(this, "inlineMode", !1), J(this, "Token", Tt), this.src = e, this.env = n, this.md = t;
	}
}, kt = /\r\n?/g, At = /\0/g;
function jt(e) {
	let t;
	t = e.src.replace(kt, "\n"), t = t.replace(At, "�"), e.src = t;
}
function Mt(e) {
	let t;
	e.inlineMode ? (t = new e.Token("inline", "", 0), t.content = e.src, t.map = [0, 1], t.children = [], e.tokens.push(t)) : e.md.block.parse(e.src, e.md, e.env, e.tokens);
}
function Nt(e) {
	let t = e.tokens, n = 0;
	for (let e = 0; e < t.length; e++) t[e].type !== "reference_definition" && (e !== n && (t[n] = t[e]), n++);
	t.length !== n && (t.length = n);
}
function Pt(e) {
	let t = e.tokens;
	for (let n = 0, r = t.length; n < r; n++) {
		let r = t[n];
		r.type === "inline" && e.md.inline.parse(r.content, e.md, e.env, r.children);
	}
}
function Ft(e) {
	return /^<a[>\s]/i.test(e);
}
function It(e) {
	return /^<\/a\s*>/i.test(e);
}
function Lt(e) {
	let t = e.tokens;
	if (e.md.options.linkify) for (let n = 0, r = t.length; n < r; n++) {
		if (t[n].type !== "inline" || !e.md.linkify.test(t[n].content)) continue;
		let r = t[n].children, i = [], a = 0;
		for (let t = r.length - 1; t >= 0; t--) {
			let n = r[t];
			if (n.type === "link_close") for (t--; r[t].level !== n.level && r[t].type !== "link_open";) t--;
			else if (n.type === "html_inline" && (Ft(n.content) && a > 0 && a--, It(n.content) && a++), !(a > 0) && n.type === "text" && e.md.linkify.test(n.content)) {
				let a = n.content, o = e.md.linkify.match(a), s = [], c = n.level, l = 0;
				o.length > 0 && o[0].index === 0 && t > 0 && r[t - 1].type === "text_special" && (o = o.slice(1));
				for (let t = 0; t < o.length; t++) {
					let n = o[t].url, r = e.md.normalizeLink(n);
					if (!e.md.validateLink(r)) continue;
					let i = o[t].text;
					i = o[t].schema ? o[t].schema === "mailto:" && !/^mailto:/i.test(i) ? e.md.normalizeLinkText(`mailto:${i}`).replace(/^mailto:/, "") : e.md.normalizeLinkText(i) : e.md.normalizeLinkText(`http://${i}`).replace(/^http:\/\//, "");
					let u = o[t].index;
					if (u > l) {
						let t = new e.Token("text", "", 0);
						t.content = a.slice(l, u), t.level = c, s.push(t);
					}
					let d = new e.Token("link_open", "a", 1);
					d.attrs = [["href", r]], d.level = c++, d.markup = "linkify", d.info = "auto", s.push(d);
					let f = new e.Token("text", "", 0);
					f.content = i, f.level = c, s.push(f);
					let p = new e.Token("link_close", "a", -1);
					p.level = --c, p.markup = "linkify", p.info = "auto", s.push(p), l = o[t].lastIndex;
				}
				if (l < a.length) {
					let t = new e.Token("text", "", 0);
					t.content = a.slice(l), t.level = c, s.push(t);
				}
				i.push({
					index: t,
					nodes: s
				});
			}
		}
		if (i.length > 0) {
			let e = r.length;
			for (let t of i) e += t.nodes.length - 1;
			let a = Array(e), o = 0, s = 0;
			i.reverse();
			for (let e = 0; e < r.length; e++) {
				let t = i[o];
				if (t?.index === e) {
					for (let e of t.nodes) a[s++] = e;
					o++;
				} else a[s++] = r[e];
			}
			t[n].children = a;
		}
	}
}
var Rt = /\+-|\.\.|\?\?\?\?|!!!!|,,|--/, zt = /\((c|tm|r)\)/i, Bt = /\((c|tm|r)\)/gi, Vt = {
	c: "©",
	r: "®",
	tm: "™"
};
function Ht(e, t) {
	return Vt[t.toLowerCase()];
}
function Ut(e) {
	let t = 0;
	for (let n = e.length - 1; n >= 0; n--) {
		let r = e[n];
		r.type === "text" && !t && (r.content = r.content.replace(Bt, Ht)), r.type === "link_open" && r.info === "auto" && t--, r.type === "link_close" && r.info === "auto" && t++;
	}
}
function Wt(e) {
	let t = 0;
	for (let n = e.length - 1; n >= 0; n--) {
		let r = e[n];
		r.type === "text" && !t && Rt.test(r.content) && (r.content = r.content.replace(/\+-/g, "±").replace(/\.{2,}/g, "…").replace(/([?!])…/g, "$1..").replace(/([?!]){4,}/g, "$1$1$1").replace(/,{2,}/g, ",").replace(/(^|[^-])---(?=[^-]|$)/gm, "$1—").replace(/(^|\s)--(?=\s|$)/gm, "$1–").replace(/(^|[^-\s])--(?=[^-\s]|$)/gm, "$1–")), r.type === "link_open" && r.info === "auto" && t--, r.type === "link_close" && r.info === "auto" && t++;
	}
}
function Gt(e) {
	let t;
	if (e.md.options.typographer) for (t = e.tokens.length - 1; t >= 0; t--) e.tokens[t].type === "inline" && (zt.test(e.tokens[t].content) && Ut(e.tokens[t].children), Rt.test(e.tokens[t].content) && Wt(e.tokens[t].children));
}
var Kt = /['"]/, qt = /['"]/g, Jt = "’", Yt = 1e3;
function Xt(e, t, n) {
	for (; e.length > n;) {
		let n = e.pop();
		n.isSingleQuote ? t.single = n.prevSameQuoteIdx : t.double = n.prevSameQuoteIdx;
	}
}
function Zt(e, t, n, r) {
	e[t] || (e[t] = []), e[t].push({
		pos: n,
		ch: r
	});
}
function Qt(e, t) {
	let n = "", r = 0;
	t.sort((e, t) => e.pos - t.pos);
	for (let i = 0; i < t.length; i++) {
		let a = t[i];
		n += e.slice(r, a.pos) + a.ch, r = a.pos + 1;
	}
	return n + e.slice(r);
}
function $t(e, t) {
	let n, r = [], i = {
		single: -1,
		double: -1
	}, a = {};
	for (let o = 0; o < e.length; o++) {
		let s = e[o], c = e[o].level;
		for (n = r.length - 1; n >= 0 && !(r[n].level <= c); n--);
		if (Xt(r, i, n + 1), s.type !== "text") continue;
		let l = s.content, u = 0, d = l.length;
		OUTER: for (; u < d;) {
			qt.lastIndex = u;
			let s = qt.exec(l);
			if (!s) break;
			let f = !0, p = !0;
			u = s.index + 1;
			let m = s[0] === "'", h = 32;
			if (s.index - 1 >= 0) h = l.charCodeAt(s.index - 1);
			else for (n = o - 1; n >= 0 && e[n].type !== "softbreak" && e[n].type !== "hardbreak"; n--) if (e[n].content) {
				h = e[n].content.charCodeAt(e[n].content.length - 1);
				break;
			}
			let g = 32;
			if (u < d) g = l.charCodeAt(u);
			else for (n = o + 1; n < e.length && e[n].type !== "softbreak" && e[n].type !== "hardbreak"; n++) if (e[n].content) {
				g = e[n].content.charCodeAt(0);
				break;
			}
			let _ = pt(h) || ft(h), v = pt(g) || ft(g), y = ut(h), b = ut(g);
			if (b ? f = !1 : v && (y || _ || (f = !1)), y ? p = !1 : _ && (b || v || (p = !1)), g === 34 && s[0] === "\"" && h >= 48 && h <= 57 && (p = f = !1), f && p && (f = _, p = v), !f && !p) m && Zt(a, o, s.index, Jt);
			else {
				if (p && (n = m ? i.single : i.double, n >= 0 && r[n].level === c)) {
					let e = r[n], c, l;
					m ? (c = t.md.options.quotes[2], l = t.md.options.quotes[3]) : (c = t.md.options.quotes[0], l = t.md.options.quotes[1]), Zt(a, o, s.index, l), Zt(a, e.tokenIdx, e.contentPos, c), Xt(r, i, n);
					continue OUTER;
				}
				if (f) {
					if (r.length >= Yt) return;
					r.push({
						tokenIdx: o,
						contentPos: s.index,
						isSingleQuote: m,
						level: c,
						prevSameQuoteIdx: m ? i.single : i.double
					}), m ? i.single = r.length - 1 : i.double = r.length - 1;
				} else p && m && Zt(a, o, s.index, Jt);
			}
		}
	}
	Object.keys(a).forEach(function(t) {
		let n = Number(t);
		e[n].content = Qt(e[n].content, a[t]);
	});
}
function en(e) {
	if (e.md.options.typographer) for (let t = e.tokens.length - 1; t >= 0; t--) e.tokens[t].type === "inline" && Kt.test(e.tokens[t].content) && $t(e.tokens[t].children, e);
}
function tn(e) {
	let t, n, r = e.length;
	for (t = 0; t < r; t++) e[t].type === "text_special" && (e[t].type = "text");
	for (t = n = 0; t < r; t++) e[t].type === "text" && t + 1 < r && e[t + 1].type === "text" ? e[t + 1].content = e[t].content + e[t + 1].content : (t !== n && (e[n] = e[t]), n++);
	t !== n && (e.length = n);
}
function nn(e) {
	let t, n, r = e.tokens, i = r.length;
	for (let e = 0; e < i; e++) {
		if (r[e].type !== "inline") continue;
		let i = r[e].children, a = i.length;
		for (t = 0; t < a; t++) i[t].type === "text_special" && (i[t].type = "text"), i[t].children && tn(i[t].children);
		for (t = n = 0; t < a; t++) i[t].type === "text" && t + 1 < a && i[t + 1].type === "text" ? i[t + 1].content = i[t].content + i[t + 1].content : (t !== n && (i[n] = i[t]), n++);
		t !== n && (i.length = n);
	}
}
var rn = [
	["normalize", jt],
	["block", Mt],
	["strip_references", Nt],
	["inline", Pt],
	["linkify", Lt],
	["replacements", Gt],
	["smartquotes", en],
	["text_join", nn]
], an = class {
	constructor() {
		J(this, "ruler", new Et()), J(this, "State", Ot);
		for (let e = 0; e < rn.length; e++) this.ruler.push(rn[e][0], rn[e][1]);
	}
	process(e) {
		let t = this.ruler.getRules("");
		for (let n = 0, r = t.length; n < r; n++) t[n](e);
	}
}, on = class {
	constructor(e, t, n, r) {
		J(this, "bMarks", []), J(this, "eMarks", []), J(this, "tShift", []), J(this, "sCount", []), J(this, "bsCount", []), J(this, "blkIndent", 0), J(this, "line", 0), J(this, "lineMax", 0), J(this, "tight", !1), J(this, "listIndent", -1), J(this, "parentType", "root"), J(this, "level", 0), J(this, "Token", Tt), this.src = e, this.md = t, this.env = n, this.tokens = r;
		let i = this.src;
		for (let e = 0, t = 0, n = 0, r = 0, a = i.length, o = !1; t < a; t++) {
			let s = i.charCodeAt(t);
			if (!o) {
				if (q(s)) {
					n++, s === 9 ? r += 4 - r % 4 : r++;
					continue;
				}
				o = !0;
			}
			(s === 10 || t === a - 1) && (s !== 10 && t++, this.bMarks.push(e), this.eMarks.push(t), this.tShift.push(n), this.sCount.push(r), this.bsCount.push(0), o = !1, n = 0, r = 0, e = t + 1);
		}
		this.bMarks.push(i.length), this.eMarks.push(i.length), this.tShift.push(0), this.sCount.push(0), this.bsCount.push(0), this.lineMax = this.bMarks.length - 1;
	}
	push(e, t, n) {
		let r = new Tt(e, t, n);
		return r.block = !0, n < 0 && this.level--, r.level = this.level, n > 0 && this.level++, this.tokens.push(r), r;
	}
	isEmpty(e) {
		return this.bMarks[e] + this.tShift[e] >= this.eMarks[e];
	}
	skipEmptyLines(e) {
		for (let t = this.lineMax; e < t && !(this.bMarks[e] + this.tShift[e] < this.eMarks[e]); e++);
		return e;
	}
	skipSpaces(e) {
		for (let t = this.src.length; e < t && q(this.src.charCodeAt(e)); e++);
		return e;
	}
	skipSpacesBack(e, t) {
		if (e <= t) return e;
		for (; e > t;) if (!q(this.src.charCodeAt(--e))) return e + 1;
		return e;
	}
	skipChars(e, t) {
		for (let n = this.src.length; e < n && this.src.charCodeAt(e) === t; e++);
		return e;
	}
	skipCharsBack(e, t, n) {
		if (e <= n) return e;
		for (; e > n;) if (t !== this.src.charCodeAt(--e)) return e + 1;
		return e;
	}
	getLines(e, t, n, r) {
		if (e >= t) return "";
		let i = Array(t - e);
		for (let a = 0, o = e; o < t; o++, a++) {
			let e = 0, s = this.bMarks[o], c = s, l;
			for (l = o + 1 < t || r ? this.eMarks[o] + 1 : this.eMarks[o]; c < l && e < n;) {
				let t = this.src.charCodeAt(c);
				if (q(t)) t === 9 ? e += 4 - (e + this.bsCount[o]) % 4 : e++;
				else if (c - s < this.tShift[o]) e++;
				else break;
				c++;
			}
			e > n ? i[a] = Array(e - n + 1).join(" ") + this.src.slice(c, l) : i[a] = this.src.slice(c, l);
		}
		return i.join("");
	}
}, sn = 65536;
function cn(e, t) {
	let n = e.bMarks[t] + e.tShift[t], r = e.eMarks[t];
	return e.src.slice(n, r);
}
function ln(e) {
	let t = [], n = e.length, r = 0, i = e.charCodeAt(r), a = !1, o = 0, s = "";
	for (; r < n;) i === 124 && (a ? (s += e.substring(o, r - 1), o = r) : (t.push(s + e.substring(o, r)), s = "", o = r + 1)), a = i === 92, r++, i = e.charCodeAt(r);
	return t.push(s + e.substring(o)), t;
}
function un(e, t, n, r) {
	if (t + 2 > n) return !1;
	let i = t + 1;
	if (e.sCount[i] < e.blkIndent || e.sCount[i] - e.blkIndent >= 4) return !1;
	let a = e.bMarks[i] + e.tShift[i];
	if (a >= e.eMarks[i]) return !1;
	let o = e.src.charCodeAt(a++);
	if (o !== 124 && o !== 45 && o !== 58 || a >= e.eMarks[i]) return !1;
	let s = e.src.charCodeAt(a++);
	if (s !== 124 && s !== 45 && s !== 58 && !q(s) || o === 45 && q(s)) return !1;
	for (; a < e.eMarks[i];) {
		let t = e.src.charCodeAt(a);
		if (t !== 124 && t !== 45 && t !== 58 && !q(t)) return !1;
		a++;
	}
	let c = cn(e, t + 1), l = c.split("|"), u = [];
	for (let e = 0; e < l.length; e++) {
		let t = l[e].trim();
		if (!t) {
			if (e === 0 || e === l.length - 1) continue;
			return !1;
		}
		if (!/^:?-+:?$/.test(t)) return !1;
		t.charCodeAt(t.length - 1) === 58 ? u.push(t.charCodeAt(0) === 58 ? "center" : "right") : t.charCodeAt(0) === 58 ? u.push("left") : u.push("");
	}
	if (c = cn(e, t).trim(), c.indexOf("|") === -1 || e.sCount[t] - e.blkIndent >= 4) return !1;
	l = ln(c), l.length && l[0] === "" && l.shift(), l.length && l[l.length - 1] === "" && l.pop();
	let d = l.length;
	if (d === 0 || d !== u.length) return !1;
	if (r) return !0;
	let f = e.parentType;
	e.parentType = "table";
	let p = e.md.block.ruler.getRules("blockquote"), m = e.push("table_open", "table", 1), h = [t, 0];
	m.map = h;
	let g = e.push("thead_open", "thead", 1);
	g.map = [t, t + 1];
	let _ = e.push("tr_open", "tr", 1);
	_.map = [t, t + 1];
	for (let t = 0; t < l.length; t++) {
		let n = e.push("th_open", "th", 1);
		u[t] && (n.attrs = [["style", `text-align:${u[t]}`]]);
		let r = e.push("inline", "", 0);
		r.content = l[t].trim(), r.children = [], e.push("th_close", "th", -1);
	}
	e.push("tr_close", "tr", -1), e.push("thead_close", "thead", -1);
	let v, y = 0;
	for (i = t + 2; i < n && !(e.sCount[i] < e.blkIndent); i++) {
		let r = !1;
		for (let t = 0, a = p.length; t < a; t++) if (p[t](e, i, n, !0)) {
			r = !0;
			break;
		}
		if (r || (c = cn(e, i).trim(), !c) || e.sCount[i] - e.blkIndent >= 4 || (l = ln(c), l.length && l[0] === "" && l.shift(), l.length && l[l.length - 1] === "" && l.pop(), y += d - l.length, y > sn)) break;
		if (i === t + 2) {
			let n = e.push("tbody_open", "tbody", 1);
			n.map = v = [t + 2, 0];
		}
		let a = e.push("tr_open", "tr", 1);
		a.map = [i, i + 1];
		for (let t = 0; t < d; t++) {
			let n = e.push("td_open", "td", 1);
			u[t] && (n.attrs = [["style", `text-align:${u[t]}`]]);
			let r = e.push("inline", "", 0);
			r.content = l[t] ? l[t].trim() : "", r.children = [], e.push("td_close", "td", -1);
		}
		e.push("tr_close", "tr", -1);
	}
	return v && (e.push("tbody_close", "tbody", -1), v[1] = i), e.push("table_close", "table", -1), h[1] = i, e.parentType = f, e.line = i, !0;
}
function dn(e, t, n) {
	if (e.sCount[t] - e.blkIndent < 4) return !1;
	let r = t + 1, i = r;
	for (; r < n;) if (e.isEmpty(r)) r++;
	else if (e.sCount[r] - e.blkIndent >= 4) r++, i = r;
	else break;
	e.line = i;
	let a = e.push("code_block", "code", 0);
	return a.content = e.getLines(t, i, 4 + e.blkIndent, !1) + "\n", a.map = [t, e.line], !0;
}
function fn(e, t, n, r) {
	let i = e.bMarks[t] + e.tShift[t], a = e.eMarks[t];
	if (e.sCount[t] - e.blkIndent >= 4 || i + 3 > a) return !1;
	let o = e.src.charCodeAt(i);
	if (o !== 126 && o !== 96) return !1;
	let s = i;
	i = e.skipChars(i, o);
	let c = i - s;
	if (c < 3) return !1;
	let l = e.src.slice(s, i), u = e.src.slice(i, a);
	if (o === 96 && u.indexOf(String.fromCharCode(o)) >= 0) return !1;
	if (r) return !0;
	let d = t, f = !1;
	for (; d++, !(d >= n || (i = s = e.bMarks[d] + e.tShift[d], a = e.eMarks[d], i < a && e.sCount[d] < e.blkIndent));) if (e.src.charCodeAt(i) === o && !(e.sCount[d] - e.blkIndent >= 4) && (i = e.skipChars(i, o), !(i - s < c) && (i = e.skipSpaces(i), !(i < a)))) {
		f = !0;
		break;
	}
	c = e.sCount[t], e.line = d + +!!f;
	let p = e.push("fence", "code", 0);
	return p.info = u, p.content = e.getLines(t + 1, d, c, !0), p.markup = l, p.map = [t, e.line], !0;
}
function pn(e, t, n, r) {
	let i = e.bMarks[t] + e.tShift[t], a = e.eMarks[t], o = e.lineMax;
	if (e.sCount[t] - e.blkIndent >= 4 || e.src.charCodeAt(i) !== 62) return !1;
	if (r) return !0;
	let s = [], c = [], l = [], u = [], d = e.md.block.ruler.getRules("blockquote"), f = e.parentType;
	e.parentType = "blockquote";
	let p = !1, m;
	for (m = t; m < n; m++) {
		let t = e.sCount[m] < e.blkIndent;
		if (i = e.bMarks[m] + e.tShift[m], a = e.eMarks[m], i >= a) break;
		if (e.src.charCodeAt(i++) === 62 && !t) {
			let t = e.sCount[m] + 1, n, r;
			e.src.charCodeAt(i) === 32 ? (i++, t++, r = !1, n = !0) : e.src.charCodeAt(i) === 9 ? (n = !0, (e.bsCount[m] + t) % 4 == 3 ? (i++, t++, r = !1) : r = !0) : n = !1;
			let o = t;
			for (s.push(e.bMarks[m]), e.bMarks[m] = i; i < a;) {
				let t = e.src.charCodeAt(i);
				if (q(t)) t === 9 ? o += 4 - (o + e.bsCount[m] + +!!r) % 4 : o++;
				else break;
				i++;
			}
			p = i >= a, c.push(e.bsCount[m]), e.bsCount[m] = e.sCount[m] + 1 + +!!n, l.push(e.sCount[m]), e.sCount[m] = o - t, u.push(e.tShift[m]), e.tShift[m] = i - e.bMarks[m];
			continue;
		}
		if (p) break;
		let r = !1;
		for (let t = 0, i = d.length; t < i; t++) if (d[t](e, m, n, !0)) {
			r = !0;
			break;
		}
		if (r) {
			e.lineMax = m, e.blkIndent !== 0 && (s.push(e.bMarks[m]), c.push(e.bsCount[m]), u.push(e.tShift[m]), l.push(e.sCount[m]), e.sCount[m] -= e.blkIndent);
			break;
		}
		s.push(e.bMarks[m]), c.push(e.bsCount[m]), u.push(e.tShift[m]), l.push(e.sCount[m]), e.sCount[m] = -1;
	}
	let h = e.blkIndent;
	e.blkIndent = 0;
	let g = e.push("blockquote_open", "blockquote", 1);
	g.markup = ">";
	let _ = [t, 0];
	g.map = _, e.md.block.tokenize(e, t, m);
	let v = e.push("blockquote_close", "blockquote", -1);
	v.markup = ">", e.lineMax = o, e.parentType = f, _[1] = e.line;
	for (let n = 0; n < u.length; n++) e.bMarks[n + t] = s[n], e.tShift[n + t] = u[n], e.sCount[n + t] = l[n], e.bsCount[n + t] = c[n];
	return e.blkIndent = h, !0;
}
function mn(e, t, n, r) {
	let i = e.eMarks[t];
	if (e.sCount[t] - e.blkIndent >= 4) return !1;
	let a = e.bMarks[t] + e.tShift[t], o = e.src.charCodeAt(a++);
	if (o !== 42 && o !== 45 && o !== 95) return !1;
	let s = 1;
	for (; a < i;) {
		let t = e.src.charCodeAt(a++);
		if (t !== o && !q(t)) return !1;
		t === o && s++;
	}
	if (s < 3) return !1;
	if (r) return !0;
	e.line = t + 1;
	let c = e.push("hr", "hr", 0);
	return c.map = [t, e.line], c.markup = Array(s + 1).join(String.fromCharCode(o)), !0;
}
function hn(e, t) {
	let n = e.eMarks[t], r = e.bMarks[t] + e.tShift[t], i = e.src.charCodeAt(r++);
	return i !== 42 && i !== 45 && i !== 43 || r < n && !q(e.src.charCodeAt(r)) ? -1 : r;
}
function gn(e, t) {
	let n = e.bMarks[t] + e.tShift[t], r = e.eMarks[t], i = n;
	if (i + 1 >= r) return -1;
	let a = e.src.charCodeAt(i++);
	if (a < 48 || a > 57) return -1;
	for (;;) {
		if (i >= r) return -1;
		if (a = e.src.charCodeAt(i++), a >= 48 && a <= 57) {
			if (i - n >= 10) return -1;
		} else {
			if (a === 41 || a === 46) break;
			return -1;
		}
	}
	return i < r && (a = e.src.charCodeAt(i), !q(a)) ? -1 : i;
}
function _n(e, t) {
	let n = e.level + 2;
	for (let r = t + 2, i = e.tokens.length - 2; r < i; r++) e.tokens[r].level === n && e.tokens[r].type === "paragraph_open" && (e.tokens[r + 2].hidden = !0, e.tokens[r].hidden = !0, r += 2);
}
function vn(e, t, n, r) {
	let i, a, o, s, c = t, l = !0;
	if (e.sCount[c] - e.blkIndent >= 4 || e.listIndent >= 0 && e.sCount[c] - e.listIndent >= 4 && e.sCount[c] < e.blkIndent) return !1;
	let u = !1;
	r && e.parentType === "paragraph" && e.sCount[c] >= e.blkIndent && (u = !0);
	let d, f, p;
	if ((p = gn(e, c)) >= 0) {
		if (d = !0, o = e.bMarks[c] + e.tShift[c], f = Number(e.src.slice(o, p - 1)), u && f !== 1) return !1;
	} else if ((p = hn(e, c)) >= 0) d = !1;
	else return !1;
	if (u && e.skipSpaces(p) >= e.eMarks[c]) return !1;
	if (r) return !0;
	let m = e.src.charCodeAt(p - 1), h = e.tokens.length;
	d ? (s = e.push("ordered_list_open", "ol", 1), f !== 1 && (s.attrs = [["start", f]])) : s = e.push("bullet_list_open", "ul", 1);
	let g = [c, 0];
	s.map = g, s.markup = String.fromCharCode(m);
	let _ = !1, v = e.md.block.ruler.getRules("list"), y = e.parentType;
	for (e.parentType = "list"; c < n;) {
		a = p, i = e.eMarks[c];
		let t = e.sCount[c] + p - (e.bMarks[c] + e.tShift[c]), r = t;
		for (; a < i;) {
			let t = e.src.charCodeAt(a);
			if (t === 9) r += 4 - (r + e.bsCount[c]) % 4;
			else if (t === 32) r++;
			else break;
			a++;
		}
		let u = a, f;
		f = u >= i ? 1 : r - t, f > 4 && (f = 1);
		let h = t + f;
		s = e.push("list_item_open", "li", 1), s.markup = String.fromCharCode(m);
		let g = [c, 0];
		s.map = g, d && (s.info = e.src.slice(o, p - 1));
		let y = e.tight, b = e.tShift[c], x = e.sCount[c], S = e.listIndent;
		if (e.listIndent = e.blkIndent, e.blkIndent = h, e.tight = !0, e.tShift[c] = u - e.bMarks[c], e.sCount[c] = r, u >= i && e.isEmpty(c + 1) ? e.line = Math.min(e.line + 2, n) : e.md.block.tokenize(e, c, n), (!e.tight || _) && (l = !1), _ = e.line - c > 1 && e.isEmpty(e.line - 1), e.blkIndent = e.listIndent, e.listIndent = S, e.tShift[c] = b, e.sCount[c] = x, e.tight = y, s = e.push("list_item_close", "li", -1), s.markup = String.fromCharCode(m), c = e.line, g[1] = c, c >= n || e.sCount[c] < e.blkIndent || e.sCount[c] - e.blkIndent >= 4) break;
		let C = !1;
		for (let t = 0, r = v.length; t < r; t++) if (v[t](e, c, n, !0)) {
			C = !0;
			break;
		}
		if (C) break;
		if (d) {
			if (p = gn(e, c), p < 0) break;
			o = e.bMarks[c] + e.tShift[c];
		} else if (p = hn(e, c), p < 0) break;
		if (m !== e.src.charCodeAt(p - 1)) break;
	}
	return s = d ? e.push("ordered_list_close", "ol", -1) : e.push("bullet_list_close", "ul", -1), s.markup = String.fromCharCode(m), g[1] = c, e.line = c, e.parentType = y, l && _n(e, h), !0;
}
var yn = 999;
function bn(e) {
	let t = e.length;
	for (let n = 0; n < e.length - 1; n++) {
		let r = e.charCodeAt(n);
		if (r < 55296 || r > 56319) continue;
		let i = e.charCodeAt(n + 1);
		i >= 56320 && i <= 57343 && (t--, n++);
	}
	return t;
}
function xn(e, t) {
	return Math.min(e.eMarks[t] + 1, e.src.length);
}
function Sn(e, t) {
	let n = e.lineMax;
	if (t >= n || e.isEmpty(t)) return -1;
	let r = !1;
	if (e.sCount[t] - e.blkIndent > 3 && (r = !0), e.sCount[t] < 0 && (r = !0), !r) {
		let r = e.md.block.ruler.getRules("reference"), i = e.parentType;
		e.parentType = "reference";
		let a = !1;
		for (let i = 0, o = r.length; i < o; i++) if (r[i](e, t, n, !0)) {
			a = !0;
			break;
		}
		if (e.parentType = i, a) return -1;
	}
	return e.bMarks[t] + e.tShift[t];
}
function Cn(e, t, n, r) {
	let i = e.src, a = e.bMarks[t] + e.tShift[t], o = t + 1;
	if (e.sCount[t] - e.blkIndent >= 4 || i.charCodeAt(a) !== 91) return !1;
	let s = xn(e, t), c = "", l = -1, u = ++a;
	for (; a < s;) {
		if (c.length + a - u > yn * 2) return !1;
		let t = i.charCodeAt(a);
		if (t === 91) return !1;
		if (t === 93) {
			l = a;
			break;
		}
		if (t === 92 && (t = i.charCodeAt(++a)), t === 10 && a < s) {
			let t = Sn(e, o);
			if (t < 0) return !1;
			c += i.slice(u, s), a = u = t, s = xn(e, o++);
		} else a++;
	}
	if (l < 0 || i.charCodeAt(l + 1) !== 58 || (c += i.slice(u, l), c.length > yn && bn(c) > yn)) return !1;
	for (a = l + 2; a < s;) {
		let t = i.charCodeAt(a);
		if (t === 10) {
			let t = Sn(e, o);
			if (t < 0) break;
			a = t, s = xn(e, o++);
		} else if (q(t)) a++;
		else break;
	}
	let d = e.md.helpers.parseLinkDestination(i, a, s);
	if (!d.ok) return !1;
	let f = e.md.normalizeLink(d.str);
	if (!e.md.validateLink(f)) return !1;
	a = d.pos;
	let p = a, m = s, h = o;
	for (; a < s;) {
		let t = i.charCodeAt(a);
		if (t === 10) {
			let t = Sn(e, o);
			if (t < 0) break;
			a = t, s = xn(e, o++);
		} else if (q(t)) a++;
		else break;
	}
	let g = a, _ = e.md.helpers.parseLinkTitle(i, a, s);
	for (; _.can_continue;) {
		let t = Sn(e, o);
		if (t < 0) break;
		a = t, s = xn(e, o++), _ = e.md.helpers.parseLinkTitle(i, a, s, _);
	}
	let v;
	for (g !== p && _.ok ? (v = _.str, a = _.pos) : (v = "", a = p, s = m, o = h); a < s && q(i.charCodeAt(a));) a++;
	if (a < s && i.charCodeAt(a) !== 10 && v) for (v = "", a = p, s = m, o = h; a < s && q(i.charCodeAt(a));) a++;
	if (a < s && i.charCodeAt(a) !== 10) return !1;
	let y = mt(c);
	if (!y) return !1;
	/* istanbul ignore if */
	if (r) return !0;
	e.env.references === void 0 && (e.env.references = {}), e.env.references[y] === void 0 && (e.env.references[y] = {
		title: v,
		href: f
	});
	let b = e.push("reference_definition", "", 0);
	b.map = [t, o], b.hidden = !0;
	let x = Object.create(null);
	return x.label = y, b.meta = x, e.line = o, !0;
}
var wn = /* @__PURE__ */ "address.article.aside.base.basefont.blockquote.body.caption.center.col.colgroup.dd.details.dialog.dir.div.dl.dt.fieldset.figcaption.figure.footer.form.frame.frameset.h1.h2.h3.h4.h5.h6.head.header.hr.html.iframe.legend.li.link.main.menu.menuitem.nav.noframes.ol.optgroup.option.p.param.search.section.summary.table.tbody.td.tfoot.th.thead.title.tr.track.ul".split("."), Tn = "<[A-Za-z][A-Za-z0-9\\-]*(?:\\s+[a-zA-Z_:][a-zA-Z0-9:._-]*(?:\\s*=\\s*(?:[^\"'=<>`\\x00-\\x20]+|'[^']*'|\"[^\"]*\"))?)*\\s*\\/?>", En = "<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>";
RegExp(`^(?:${Tn}|${En}|<!---?>|<!--(?:[^-]|-[^-]|--[^>])*-->|<[?][\\s\\S]*?[?]>|<![A-Za-z][^>]*>|<!\\[CDATA\\[[\\s\\S]*?\\]\\]>)`);
var Dn = RegExp(`^(?:${Tn}|${En})`), On = [
	[
		/^<(script|pre|style|textarea)(?=(\s|>|$))/i,
		/<\/(script|pre|style|textarea)>/i,
		!0
	],
	[
		/^<!--/,
		/-->/,
		!0
	],
	[
		/^<\?/,
		/\?>/,
		!0
	],
	[
		/^<![A-Za-z]/,
		/>/,
		!0
	],
	[
		/^<!\[CDATA\[/,
		/\]\]>/,
		!0
	],
	[
		RegExp(`^</?(${wn.join("|")})(?=(\\s|/?>|$))`, "i"),
		/^$/,
		!0
	],
	[
		RegExp(`${Dn.source}\\s*$`),
		/^$/,
		!1
	]
];
function kn(e, t, n, r) {
	let i = e.bMarks[t] + e.tShift[t], a = e.eMarks[t];
	if (e.sCount[t] - e.blkIndent >= 4 || !e.md.options.html || e.src.charCodeAt(i) !== 60) return !1;
	let o = e.src.slice(i, a), s = 0;
	for (; s < On.length && !On[s][0].test(o); s++);
	if (s === On.length) return !1;
	if (r) return On[s][2];
	let c = t + 1, l = On[s][1].test("");
	if (!On[s][1].test(o)) {
		for (; c < n && !(e.sCount[c] < e.blkIndent && (l || !e.isEmpty(c))); c++) if (i = e.bMarks[c] + e.tShift[c], a = e.eMarks[c], o = e.src.slice(i, a), On[s][1].test(o)) {
			o.length !== 0 && c++;
			break;
		}
	}
	e.line = c;
	let u = e.push("html_block", "", 0);
	return u.map = [t, c], u.content = e.getLines(t, c, e.blkIndent, !0), !0;
}
function An(e, t, n, r) {
	let i = e.bMarks[t] + e.tShift[t], a = e.eMarks[t];
	if (e.sCount[t] - e.blkIndent >= 4) return !1;
	let o = e.src.charCodeAt(i);
	if (o !== 35 || i >= a) return !1;
	let s = 1;
	for (o = e.src.charCodeAt(++i); o === 35 && i < a && s <= 6;) s++, o = e.src.charCodeAt(++i);
	if (s > 6 || i < a && !q(o)) return !1;
	if (r) return !0;
	a = e.skipSpacesBack(a, i);
	let c = e.skipCharsBack(a, 35, i);
	c > i && q(e.src.charCodeAt(c - 1)) && (a = c), e.line = t + 1;
	let l = e.push("heading_open", `h${s}`, 1);
	l.markup = "########".slice(0, s), l.map = [t, e.line];
	let u = e.push("inline", "", 0);
	u.content = gt(e.src.slice(i, a)), u.map = [t, e.line], u.children = [];
	let d = e.push("heading_close", `h${s}`, -1);
	return d.markup = "########".slice(0, s), !0;
}
function jn(e, t, n) {
	let r = e.md.block.ruler.getRules("paragraph");
	if (e.sCount[t] - e.blkIndent >= 4) return !1;
	let i = e.parentType;
	e.parentType = "paragraph";
	let a = 0, o, s = t + 1;
	for (; s < n && !e.isEmpty(s); s++) {
		if (e.sCount[s] - e.blkIndent > 3) continue;
		if (e.sCount[s] >= e.blkIndent) {
			let t = e.bMarks[s] + e.tShift[s], n = e.eMarks[s];
			if (t < n && (o = e.src.charCodeAt(t), (o === 45 || o === 61) && (t = e.skipChars(t, o), t = e.skipSpaces(t), t >= n))) {
				a = o === 61 ? 1 : 2;
				break;
			}
		}
		if (e.sCount[s] < 0) continue;
		let t = !1;
		for (let i = 0, a = r.length; i < a; i++) if (r[i](e, s, n, !0)) {
			t = !0;
			break;
		}
		if (t) break;
	}
	if (!a) return e.parentType = i, !1;
	let c = gt(e.getLines(t, s, e.blkIndent, !1));
	e.line = s + 1;
	let l = e.push("heading_open", `h${a}`, 1);
	l.markup = String.fromCharCode(o), l.map = [t, e.line];
	let u = e.push("inline", "", 0);
	u.content = c, u.map = [t, e.line - 1], u.children = [];
	let d = e.push("heading_close", `h${a}`, -1);
	return d.markup = String.fromCharCode(o), e.parentType = i, !0;
}
function Mn(e, t, n) {
	let r = e.md.block.ruler.getRules("paragraph"), i = e.parentType, a = t + 1;
	for (e.parentType = "paragraph"; a < n && !e.isEmpty(a); a++) {
		if (e.sCount[a] - e.blkIndent > 3 || e.sCount[a] < 0) continue;
		let t = !1;
		for (let i = 0, o = r.length; i < o; i++) if (r[i](e, a, n, !0)) {
			t = !0;
			break;
		}
		if (t) break;
	}
	let o = gt(e.getLines(t, a, e.blkIndent, !1));
	e.line = a;
	let s = e.push("paragraph_open", "p", 1);
	s.map = [t, e.line];
	let c = e.push("inline", "", 0);
	return c.content = o, c.map = [t, e.line], c.children = [], e.push("paragraph_close", "p", -1), e.parentType = i, !0;
}
var Nn = [
	[
		"table",
		un,
		["paragraph", "reference"]
	],
	["code", dn],
	[
		"fence",
		fn,
		[
			"paragraph",
			"reference",
			"blockquote",
			"list"
		]
	],
	[
		"blockquote",
		pn,
		[
			"paragraph",
			"reference",
			"blockquote",
			"list"
		]
	],
	[
		"hr",
		mn,
		[
			"paragraph",
			"reference",
			"blockquote",
			"list"
		]
	],
	[
		"list",
		vn,
		[
			"paragraph",
			"reference",
			"blockquote"
		]
	],
	["reference", Cn],
	[
		"html_block",
		kn,
		[
			"paragraph",
			"reference",
			"blockquote"
		]
	],
	[
		"heading",
		An,
		[
			"paragraph",
			"reference",
			"blockquote"
		]
	],
	["lheading", jn],
	["paragraph", Mn]
], Pn = class {
	constructor() {
		J(this, "ruler", new Et()), J(this, "State", on);
		for (let e = 0; e < Nn.length; e++) this.ruler.push(Nn[e][0], Nn[e][1], { alt: (Nn[e][2] || []).slice() });
	}
	tokenize(e, t, n) {
		let r = this.ruler.getRules(""), i = r.length, a = e.md.options.maxNesting, o = t, s = !1;
		for (; o < n && (e.line = o = e.skipEmptyLines(o), !(o >= n || e.sCount[o] < e.blkIndent));) {
			if (e.level >= a) {
				e.line = n;
				break;
			}
			let t = e.line, c = !1;
			for (let a = 0; a < i; a++) if (c = r[a](e, o, n, !1), c) {
				if (t >= e.line) throw Error("block rule didn't increment state.line");
				break;
			}
			if (!c) throw Error("none of the block rules matched");
			e.tight = !s, e.isEmpty(e.line - 1) && (s = !0), o = e.line, o < n && e.isEmpty(o) && (s = !0, o++, e.line = o);
		}
	}
	parse(e, t, n, r) {
		if (!e) return;
		let i = new this.State(e, t, n, r);
		this.tokenize(i, i.line, i.lineMax);
	}
}, Fn = class {
	constructor(e, t, n, r) {
		J(this, "pos", 0), J(this, "level", 0), J(this, "pending", ""), J(this, "pendingLevel", 0), J(this, "cache", {}), J(this, "backticks", {}), J(this, "backticksScanned", !1), J(this, "skipHtmlSpecial", !1), J(this, "linkLevel", 0), J(this, "delimiters", []), J(this, "_prev_delimiters", []), J(this, "Token", Tt), this.src = e, this.env = n, this.md = t, this.tokens = r, this.tokens_meta = Array(r.length), this.posMax = this.src.length;
	}
	pushPending() {
		let e = new Tt("text", "", 0);
		return e.content = this.pending, e.level = this.pendingLevel, this.tokens.push(e), this.pending = "", e;
	}
	push(e, t, n) {
		this.pending && this.pushPending();
		let r = new Tt(e, t, n), i;
		return n < 0 && (this.level--, this.delimiters = this._prev_delimiters.pop()), r.level = this.level, n > 0 && (this.level++, this._prev_delimiters.push(this.delimiters), this.delimiters = [], i = { delimiters: this.delimiters }), this.pendingLevel = this.level, this.tokens.push(r), this.tokens_meta.push(i), r;
	}
	scanDelims(e, t) {
		let n = this.posMax, r = this.src.charCodeAt(e), i;
		if (e === 0) i = 32;
		else if (e === 1) i = this.src.charCodeAt(0), (i & 63488) == 55296 && (i = 65533);
		else if (i = this.src.charCodeAt(e - 1), (i & 64512) == 56320) {
			let t = this.src.charCodeAt(e - 2);
			i = (t & 64512) == 55296 ? 65536 + (t - 55296 << 10) + (i - 56320) : 65533;
		} else (i & 64512) == 55296 && (i = 65533);
		let a = e;
		for (; a < n && this.src.charCodeAt(a) === r;) a++;
		let o = a - e, s = a < n ? this.src.charCodeAt(a) : 32;
		if ((s & 64512) == 55296) {
			let e = this.src.charCodeAt(a + 1);
			s = (e & 64512) == 56320 ? 65536 + (s - 55296 << 10) + (e - 56320) : 65533;
		} else (s & 64512) == 56320 && (s = 65533);
		let c = pt(i) || ft(i), l = pt(s) || ft(s), u = ut(i), d = ut(s), f = !d && (!l || u || c), p = !u && (!c || d || l);
		return {
			can_open: f && (t || !p || c),
			can_close: p && (t || !f || l),
			length: o
		};
	}
};
function In(e) {
	switch (e) {
		case 10:
		case 33:
		case 35:
		case 36:
		case 37:
		case 38:
		case 42:
		case 43:
		case 45:
		case 58:
		case 60:
		case 61:
		case 62:
		case 64:
		case 91:
		case 92:
		case 93:
		case 94:
		case 95:
		case 96:
		case 123:
		case 125:
		case 126: return !0;
		default: return !1;
	}
}
function Ln(e, t) {
	let n = e.pos;
	for (; n < e.posMax && !In(e.src.charCodeAt(n));) n++;
	return n !== e.pos && (t || (e.pending += e.src.slice(e.pos, n)), e.pos = n, !0);
}
function Rn(e) {
	return e >= 65 && e <= 90 || e >= 97 && e <= 122;
}
function zn(e) {
	return e >= 65 && e <= 90 || e >= 97 && e <= 122 || e >= 48 && e <= 57 || e === 43 || e === 45 || e === 46;
}
function Bn(e, t) {
	if (!e.md.options.linkify || e.linkLevel > 0) return !1;
	let n = e.pos, r = e.posMax;
	if (n + 3 > r || e.src.charCodeAt(n) !== 58 || e.src.charCodeAt(n + 1) !== 47 || e.src.charCodeAt(n + 2) !== 47) return !1;
	let i = n - Math.min(10, e.pending.length, n), a = n;
	for (; a > i && zn(e.src.charCodeAt(a - 1));) a--;
	if (a === n || !Rn(e.src.charCodeAt(a))) return !1;
	let o = n - a, s = e.md.linkify.matchAtStart(e.src.slice(a));
	if (!s) return !1;
	let c = s.url;
	if (c.length <= o) return !1;
	let l = c.length;
	for (; l > 0 && c.charCodeAt(l - 1) === 42;) l--;
	l !== c.length && (c = c.slice(0, l));
	let u = e.md.normalizeLink(c);
	if (!e.md.validateLink(u)) return !1;
	if (!t) {
		e.pending = e.pending.slice(0, -o);
		let t = e.push("link_open", "a", 1);
		t.attrs = [["href", u]], t.markup = "linkify", t.info = "auto";
		let n = e.push("text", "", 0);
		n.content = e.md.normalizeLinkText(c);
		let r = e.push("link_close", "a", -1);
		r.markup = "linkify", r.info = "auto";
	}
	return e.pos += c.length - o, !0;
}
function Vn(e, t) {
	let n = e.pos;
	if (e.src.charCodeAt(n) !== 10) return !1;
	let r = e.pending.length - 1, i = e.posMax;
	if (!t) {
		if (r >= 0 && e.pending.charCodeAt(r) === 32) {
			if (r >= 1 && e.pending.charCodeAt(r - 1) === 32) {
				let t = r - 1;
				for (; t >= 1 && e.pending.charCodeAt(t - 1) === 32;) t--;
				e.pending = e.pending.slice(0, t), e.push("hardbreak", "br", 0);
			} else e.pending = e.pending.slice(0, -1), e.push("softbreak", "br", 0);
		} else e.push("softbreak", "br", 0);
	}
	for (n++; n < i && q(e.src.charCodeAt(n));) n++;
	return e.pos = n, !0;
}
var Hn = [];
for (let e = 0; e < 256; e++) Hn.push(0);
"\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach(function(e) {
	Hn[e.charCodeAt(0)] = 1;
});
function Un(e, t) {
	let n = e.pos, r = e.posMax;
	if (e.src.charCodeAt(n) !== 92 || (n++, n >= r)) return !1;
	let i = e.src.charCodeAt(n);
	if (i === 10) {
		for (t || e.push("hardbreak", "br", 0), n++; n < r && (i = e.src.charCodeAt(n), q(i));) n++;
		return e.pos = n, !0;
	}
	if (i === 32) {
		if (!t) {
			let t = e.push("text_special", "", 0);
			t.content = "\\", t.markup = "\\", t.info = "escape";
		}
		return e.pos = n, !0;
	}
	let a = e.src[n];
	if (i >= 55296 && i <= 56319 && n + 1 < r) {
		let t = e.src.charCodeAt(n + 1);
		t >= 56320 && t <= 57343 && (a += e.src[n + 1], n++);
	}
	let o = "\\" + a;
	if (!t) {
		let t = e.push("text_special", "", 0);
		t.content = i < 256 && Hn[i] !== 0 ? a : o, t.markup = o, t.info = "escape";
	}
	return e.pos = n + 1, !0;
}
function Wn(e) {
	let t = {}, n = 0;
	for (; (n = e.indexOf("`", n)) !== -1;) {
		let r = n;
		for (; e.charCodeAt(++n) === 96;);
		t[n - r] = r;
	}
	return t;
}
function Gn(e, t) {
	let n = e.pos;
	if (e.src.charCodeAt(n) !== 96) return !1;
	let r = e.posMax, i = n + 1;
	for (; i < r && e.src.charCodeAt(i) === 96;) i++;
	let a = e.src.slice(n, i), o = a.length;
	if (e.backticksScanned ||= (e.backticks = Wn(e.src), !0), (e.backticks[o] ?? -1) >= i) {
		let n = i, s;
		for (; (s = e.src.indexOf("`", n)) !== -1 && s < r;) {
			for (n = s + 1; e.src.charCodeAt(n) === 96;) n++;
			if (n > r) break;
			if (n - s === o) {
				if (!t) {
					let t = e.push("code_inline", "code", 0);
					t.markup = a;
					let n = e.src.slice(i, s).replace(/\n/g, " ");
					n.startsWith(" ") && n.endsWith(" ") && /[^ ]/.test(n) && (n = n.slice(1, -1)), t.content = n;
				}
				return e.pos = n, !0;
			}
		}
	}
	return t || (e.pending += a), e.pos = i, !0;
}
function Kn(e, t) {
	let n = e.pos, r = e.src.charCodeAt(n);
	if (t || r !== 126) return !1;
	let i = e.scanDelims(e.pos, !0), a = i.length, o = String.fromCharCode(r);
	if (a < 2) return !1;
	let s;
	a % 2 && (s = e.push("text", "", 0), s.content = o, a--);
	for (let t = 0; t < a; t += 2) s = e.push("text", "", 0), s.content = o + o, e.delimiters.push({
		marker: r,
		length: 0,
		token: e.tokens.length - 1,
		end: -1,
		open: i.can_open,
		close: i.can_close
	});
	return e.pos += i.length, !0;
}
function qn(e, t) {
	let n, r = [], i = t.length;
	for (let a = 0; a < i; a++) {
		let i = t[a];
		if (i.marker !== 126 || i.end === -1) continue;
		let o = t[i.end];
		n = e.tokens[i.token], n.type = "s_open", n.tag = "s", n.nesting = 1, n.markup = "~~", n.content = "", n = e.tokens[o.token], n.type = "s_close", n.tag = "s", n.nesting = -1, n.markup = "~~", n.content = "", e.tokens[o.token - 1].type === "text" && e.tokens[o.token - 1].content === "~" && r.push(o.token - 1);
	}
	for (; r.length;) {
		let t = r.pop(), i = t + 1;
		for (; i < e.tokens.length && e.tokens[i].type === "s_close";) i++;
		i--, t !== i && (n = e.tokens[i], e.tokens[i] = e.tokens[t], e.tokens[t] = n);
	}
}
function Jn(e) {
	let t = e.tokens_meta, n = e.tokens_meta.length;
	qn(e, e.delimiters);
	for (let r = 0; r < n; r++) {
		let n = t[r]?.delimiters;
		n && qn(e, n);
	}
}
var Yn = {
	tokenize: Kn,
	postProcess: Jn
};
function Xn(e, t) {
	let n = e.pos, r = e.src.charCodeAt(n);
	if (t || r !== 95 && r !== 42) return !1;
	let i = e.scanDelims(e.pos, r === 42);
	for (let t = 0; t < i.length; t++) {
		let t = e.push("text", "", 0);
		t.content = String.fromCharCode(r), e.delimiters.push({
			marker: r,
			length: i.length,
			token: e.tokens.length - 1,
			end: -1,
			open: i.can_open,
			close: i.can_close
		});
	}
	return e.pos += i.length, !0;
}
function Zn(e, t) {
	let n = t.length;
	for (let r = n - 1; r >= 0; r--) {
		let n = t[r];
		if (n.marker !== 95 && n.marker !== 42 || n.end === -1) continue;
		let i = t[n.end], a = r > 0 && t[r - 1].end === n.end + 1 && t[r - 1].marker === n.marker && t[r - 1].token === n.token - 1 && t[n.end + 1].token === i.token + 1, o = String.fromCharCode(n.marker), s = e.tokens[n.token];
		s.type = a ? "strong_open" : "em_open", s.tag = a ? "strong" : "em", s.nesting = 1, s.markup = a ? o + o : o, s.content = "";
		let c = e.tokens[i.token];
		c.type = a ? "strong_close" : "em_close", c.tag = a ? "strong" : "em", c.nesting = -1, c.markup = a ? o + o : o, c.content = "", a && (e.tokens[t[r - 1].token].content = "", e.tokens[t[n.end + 1].token].content = "", r--);
	}
}
function Qn(e) {
	let t = e.tokens_meta, n = e.tokens_meta.length;
	Zn(e, e.delimiters);
	for (let r = 0; r < n; r++) {
		let n = t[r]?.delimiters;
		n && Zn(e, n);
	}
}
var $n = {
	tokenize: Xn,
	postProcess: Qn
};
function er(e, t) {
	let n, r, i, a, o = "", s = "", c = e.pos, l = !0;
	if (e.src.charCodeAt(e.pos) !== 91) return !1;
	let u = e.pos, d = e.posMax, f = e.pos + 1, p = e.md.helpers.parseLinkLabel(e, e.pos, !0);
	if (p < 0) return !1;
	let m = p + 1;
	if (m < d && e.src.charCodeAt(m) === 40) {
		for (l = !1, m++; m < d && (n = e.src.charCodeAt(m), q(n) || n === 10); m++);
		if (m >= d) return !1;
		if (c = m, i = e.md.helpers.parseLinkDestination(e.src, m, e.posMax), i.ok) {
			for (o = e.md.normalizeLink(i.str), e.md.validateLink(o) ? m = i.pos : o = "", c = m; m < d && (n = e.src.charCodeAt(m), q(n) || n === 10); m++);
			if (i = e.md.helpers.parseLinkTitle(e.src, m, e.posMax), m < d && c !== m && i.ok) for (s = i.str, m = i.pos; m < d && (n = e.src.charCodeAt(m), q(n) || n === 10); m++);
		}
		(m >= d || e.src.charCodeAt(m) !== 41) && (l = !0), m++;
	}
	if (l) {
		if (e.env.references === void 0) return !1;
		if (m < d && e.src.charCodeAt(m) === 91 ? (c = m + 1, m = e.md.helpers.parseLinkLabel(e, m), m >= 0 ? r = e.src.slice(c, m++) : m = p + 1) : m = p + 1, r ||= e.src.slice(f, p), r = mt(r), a = e.env.references[r], !a) return e.pos = u, !1;
		o = a.href, s = a.title;
	}
	if (!t) {
		e.pos = f, e.posMax = p;
		let t = e.push("link_open", "a", 1), n = [["href", o]];
		if (t.attrs = n, s && n.push(["title", s]), r) {
			let e = Object.create(null);
			e.label = r, t.meta = e;
		}
		e.linkLevel++, e.md.inline.tokenize(e), e.linkLevel--, e.push("link_close", "a", -1);
	}
	return e.pos = m, e.posMax = d, !0;
}
function tr(e, t) {
	let n, r, i, a, o, s, c, l, u = "", d = e.pos, f = e.posMax;
	if (e.src.charCodeAt(e.pos) !== 33 || e.src.charCodeAt(e.pos + 1) !== 91) return !1;
	let p = e.pos + 2, m = e.md.helpers.parseLinkLabel(e, e.pos + 1, !1);
	if (m < 0) return !1;
	if (a = m + 1, a < f && e.src.charCodeAt(a) === 40) {
		for (a++; a < f && (n = e.src.charCodeAt(a), q(n) || n === 10); a++);
		if (a >= f) return !1;
		for (l = a, s = e.md.helpers.parseLinkDestination(e.src, a, e.posMax), s.ok && (u = e.md.normalizeLink(s.str), e.md.validateLink(u) ? a = s.pos : u = ""), l = a; a < f && (n = e.src.charCodeAt(a), q(n) || n === 10); a++);
		if (s = e.md.helpers.parseLinkTitle(e.src, a, e.posMax), a < f && l !== a && s.ok) for (c = s.str, a = s.pos; a < f && (n = e.src.charCodeAt(a), q(n) || n === 10); a++);
		else c = "";
		if (a >= f || e.src.charCodeAt(a) !== 41) return e.pos = d, !1;
		a++;
	} else {
		if (e.env.references === void 0) return !1;
		if (a < f && e.src.charCodeAt(a) === 91 ? (l = a + 1, a = e.md.helpers.parseLinkLabel(e, a), a >= 0 ? i = e.src.slice(l, a++) : a = m + 1) : a = m + 1, i ||= e.src.slice(p, m), i = mt(i), o = e.env.references[i], !o) return e.pos = d, !1;
		u = o.href, c = o.title;
	}
	if (!t) {
		r = e.src.slice(p, m);
		let t = [];
		e.md.inline.parse(r, e.md, e.env, t);
		let n = e.push("image", "img", 0), a = [["src", u], ["alt", ""]];
		if (n.attrs = a, n.children = t, n.content = r, c && a.push(["title", c]), i) {
			let e = Object.create(null);
			e.label = i, n.meta = e;
		}
	}
	return e.pos = a, e.posMax = f, !0;
}
var nr = /^([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)$/, rr = /^([a-zA-Z][a-zA-Z0-9+.-]{1,31}):([^<>\x00-\x20]*)$/;
function ir(e, t) {
	let n = e.pos;
	if (e.src.charCodeAt(n) !== 60) return !1;
	let r = e.pos, i = e.posMax;
	for (;;) {
		if (++n >= i) return !1;
		let t = e.src.charCodeAt(n);
		if (t === 60) return !1;
		if (t === 62) break;
	}
	let a = e.src.slice(r + 1, n);
	if (rr.test(a)) {
		let n = e.md.normalizeLink(a);
		if (!e.md.validateLink(n)) return !1;
		if (!t) {
			let t = e.push("link_open", "a", 1);
			t.attrs = [["href", n]], t.markup = "autolink", t.info = "auto";
			let r = e.push("text", "", 0);
			r.content = e.md.normalizeLinkText(a);
			let i = e.push("link_close", "a", -1);
			i.markup = "autolink", i.info = "auto";
		}
		return e.pos += a.length + 2, !0;
	}
	if (nr.test(a)) {
		let n = e.md.normalizeLink(`mailto:${a}`);
		if (!e.md.validateLink(n)) return !1;
		if (!t) {
			let t = e.push("link_open", "a", 1);
			t.attrs = [["href", n]], t.markup = "autolink", t.info = "auto";
			let r = e.push("text", "", 0);
			r.content = e.md.normalizeLinkText(a);
			let i = e.push("link_close", "a", -1);
			i.markup = "autolink", i.info = "auto";
		}
		return e.pos += a.length + 2, !0;
	}
	return !1;
}
function ar(e) {
	return /^<a[>\s]/i.test(e);
}
function or(e) {
	return /^<\/a\s*>/i.test(e);
}
function sr(e) {
	let t = e | 32;
	return t >= 97 && t <= 122;
}
function cr(e, t) {
	let n = e.src, r, i;
	if (n.startsWith("<!--", t)) {
		if (n.startsWith(">", t + 4)) return t + 5;
		if (n.startsWith("->", t + 4)) return t + 6;
		r = t + 4, i = "-->";
	} else if (n.startsWith("<![CDATA[", t)) r = t + 9, i = "]]>";
	else if (n.charCodeAt(t + 1) === 63) r = t + 2, i = "?>";
	else if (sr(n.charCodeAt(t + 2))) r = t + 3, i = ">";
	else return -1;
	if (e.skipHtmlSpecial) return -1;
	let a = n.indexOf(i, r);
	return a < 0 ? (e.skipHtmlSpecial = !0, -1) : a + i.length;
}
function lr(e, t) {
	if (!e.md.options.html) return !1;
	let n = e.posMax, r = e.pos;
	if (e.src.charCodeAt(r) !== 60 || r + 2 >= n) return !1;
	let i, a = e.src.charCodeAt(r + 1);
	if (a === 33 || a === 63) i = cr(e, r);
	else if (a === 47 || sr(a)) {
		let t = e.src.slice(r).match(Dn);
		i = t ? r + t[0].length : -1;
	} else return !1;
	if (i < 0) return !1;
	if (!t) {
		let t = e.push("html_inline", "", 0);
		t.content = e.src.slice(r, i), ar(t.content) && e.linkLevel++, or(t.content) && e.linkLevel--;
	}
	return e.pos = i, !0;
}
var ur = /^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i, dr = /^&([a-z][a-z0-9]{1,31});/i;
function fr(e, t) {
	let n = e.pos, r = e.posMax;
	if (e.src.charCodeAt(n) !== 38 || n + 1 >= r) return !1;
	if (e.src.charCodeAt(n + 1) === 35) {
		let r = e.src.slice(n).match(ur);
		if (r) {
			if (!t) {
				let t = r[1][0].toLowerCase() === "x" ? parseInt(r[1].slice(1), 16) : parseInt(r[1], 10), n = e.push("text_special", "", 0);
				n.content = Qe(t) ? W(t) : W(65533), n.markup = r[0], n.info = "entity";
			}
			return e.pos += r[0].length, !0;
		}
	} else {
		let r = e.src.slice(n).match(dr);
		if (r) {
			let n = be(r[0]);
			if (n !== r[0]) {
				if (!t) {
					let t = e.push("text_special", "", 0);
					t.content = n, t.markup = r[0], t.info = "entity";
				}
				return e.pos += r[0].length, !0;
			}
		}
	}
	return !1;
}
function pr(e) {
	let t = {}, n = e.length;
	if (!n) return;
	let r = 0, i = -2, a = [];
	for (let o = 0; o < n; o++) {
		let n = e[o];
		if (a.push(0), (e[r].marker !== n.marker || i !== n.token - 1) && (r = o), i = n.token, n.length = n.length || 0, !n.close) continue;
		t.hasOwnProperty(n.marker) || (t[n.marker] = [
			-1,
			-1,
			-1,
			-1,
			-1,
			-1
		]);
		let s = t[n.marker][(n.open ? 3 : 0) + n.length % 3], c = r - a[r] - 1, l = c;
		for (; c > s; c -= a[c] + 1) {
			let t = e[c];
			if (t.marker === n.marker && t.open && t.end < 0) {
				let r = !1;
				if ((t.close || n.open) && (t.length + n.length) % 3 == 0 && (t.length % 3 != 0 || n.length % 3 != 0) && (r = !0), !r) {
					let r = c > 0 && !e[c - 1].open ? a[c - 1] + 1 : 0;
					a[o] = o - c + r, a[c] = r, n.open = !1, t.end = o, t.close = !1, l = -1, i = -2;
					break;
				}
			}
		}
		l !== -1 && (t[n.marker][(n.open ? 3 : 0) + (n.length || 0) % 3] = l);
	}
}
function mr(e) {
	let t = e.tokens_meta, n = e.tokens_meta.length;
	pr(e.delimiters);
	for (let e = 0; e < n; e++) {
		let n = t[e]?.delimiters;
		n && pr(n);
	}
}
function hr(e) {
	let t, n, r = 0, i = e.tokens, a = e.tokens.length;
	for (t = n = 0; t < a; t++) i[t].nesting < 0 && r--, i[t].level = r, i[t].nesting > 0 && r++, i[t].type === "text" && t + 1 < a && i[t + 1].type === "text" ? i[t + 1].content = i[t].content + i[t + 1].content : (t !== n && (i[n] = i[t]), n++);
	t !== n && (i.length = n);
}
var gr = [
	["text", Ln],
	["linkify", Bn],
	["newline", Vn],
	["escape", Un],
	["backticks", Gn],
	["strikethrough", Yn.tokenize],
	["emphasis", $n.tokenize],
	["link", er],
	["image", tr],
	["autolink", ir],
	["html_inline", lr],
	["entity", fr]
], _r = [
	["balance_pairs", mr],
	["strikethrough", Yn.postProcess],
	["emphasis", $n.postProcess],
	["fragments_join", hr]
], vr = class {
	constructor() {
		J(this, "ruler", new Et()), J(this, "ruler2", new Et()), J(this, "State", Fn);
		for (let e = 0; e < gr.length; e++) this.ruler.push(gr[e][0], gr[e][1]);
		for (let e = 0; e < _r.length; e++) this.ruler2.push(_r[e][0], _r[e][1]);
	}
	skipToken(e) {
		let t = e.pos, n = this.ruler.getRules(""), r = n.length, i = e.md.options.maxNesting, a = e.cache;
		if (a[t] !== void 0) {
			e.pos = a[t];
			return;
		}
		let o = !1;
		if (e.level < i) {
			for (let i = 0; i < r; i++) if (e.level++, o = n[i](e, !0), e.level--, o) {
				if (t >= e.pos) throw Error("inline rule didn't increment state.pos");
				break;
			}
		} else e.pos = e.posMax;
		o || e.pos++, a[t] = e.pos;
	}
	tokenize(e) {
		let t = this.ruler.getRules(""), n = t.length, r = e.posMax, i = e.md.options.maxNesting;
		for (; e.pos < r;) {
			let a = e.pos, o = !1;
			if (e.level < i) {
				for (let r = 0; r < n; r++) if (o = t[r](e, !1), o) {
					if (a >= e.pos) throw Error("inline rule didn't increment state.pos");
					break;
				}
			}
			if (o) {
				if (e.pos >= r) break;
			} else e.pending += e.src[e.pos++];
		}
		e.pending && e.pushPending();
	}
	parse(e, t, n, r) {
		let i = new this.State(e, t, n, r);
		this.tokenize(i);
		let a = this.ruler2.getRules(""), o = a.length;
		for (let e = 0; e < o; e++) a[e](i);
	}
}, yr = {
	default: {
		options: {
			html: !1,
			xhtmlOut: !1,
			breaks: !1,
			langPrefix: "language-",
			linkify: !1,
			typographer: !1,
			quotes: "“”‘’",
			highlight: null,
			maxNesting: 100
		},
		components: {
			core: {},
			block: {},
			inline: {}
		}
	},
	zero: {
		options: {
			html: !1,
			xhtmlOut: !1,
			breaks: !1,
			langPrefix: "language-",
			linkify: !1,
			typographer: !1,
			quotes: "“”‘’",
			highlight: null,
			maxNesting: 20
		},
		components: {
			core: { rules: [
				"normalize",
				"block",
				"strip_references",
				"inline",
				"text_join"
			] },
			block: { rules: ["paragraph"] },
			inline: {
				rules: ["text"],
				rules2: ["balance_pairs", "fragments_join"]
			}
		}
	},
	commonmark: {
		options: {
			html: !0,
			xhtmlOut: !0,
			breaks: !1,
			langPrefix: "language-",
			linkify: !1,
			typographer: !1,
			quotes: "“”‘’",
			highlight: null,
			maxNesting: 20
		},
		components: {
			core: { rules: [
				"normalize",
				"block",
				"strip_references",
				"inline",
				"text_join"
			] },
			block: { rules: [
				"blockquote",
				"code",
				"fence",
				"heading",
				"hr",
				"html_block",
				"lheading",
				"list",
				"reference",
				"paragraph"
			] },
			inline: {
				rules: [
					"autolink",
					"backticks",
					"emphasis",
					"entity",
					"escape",
					"html_inline",
					"image",
					"link",
					"newline",
					"text"
				],
				rules2: [
					"balance_pairs",
					"emphasis",
					"fragments_join"
				]
			}
		}
	}
}, br = /^(vbscript|javascript|file|data):/, xr = /^data:image\/(gif|png|jpeg|webp);/, Sr = [
	"http:",
	"https:",
	"mailto:"
], X = class {
	validateLink(e) {
		let t = e.trim().toLowerCase();
		return !br.test(t) || xr.test(t);
	}
	normalizeLink(e) {
		let t = b(e, !0);
		if (t.hostname && (!t.protocol || Sr.indexOf(t.protocol) >= 0)) try {
			t.hostname = qe.toASCII(t.hostname);
		} catch {}
		return t.auth &&= s(t.auth), t.hostname &&= s(t.hostname), t.pathname &&= s(t.pathname), t.search &&= s(t.search), t.hash &&= s(t.hash), c(t);
	}
	normalizeLinkText(e) {
		let t = b(e, !0);
		if (t.hostname && (!t.protocol || Sr.indexOf(t.protocol) >= 0)) try {
			t.hostname = qe.toUnicode(t.hostname);
		} catch {}
		return i(c(t), i.defaultChars + "%");
	}
	constructor(...e) {
		J(this, "inline", new vr()), J(this, "block", new Pn()), J(this, "core", new an()), J(this, "renderer", new Dt()), J(this, "linkify", new Oe()), J(this, "utils", Ye), J(this, "helpers", Object.assign({}, xt));
		let [t, n] = e;
		typeof t == "string" ? (this.configure(t), n && this.set(n)) : (this.configure("default"), this.set(t || {}));
	}
	set(e) {
		return Object.assign(this.options, e), this;
	}
	configure(e) {
		let t;
		if (typeof e == "string") {
			let n = e;
			if (t = yr[n], !t) throw Error(`Wrong 'markdown-it' preset "${n}", check name`);
		} else t = e;
		if (!t) throw Error("Wrong `markdown-it` preset, can't be empty");
		t.options && (this.options = { ...t.options });
		let n = t.components;
		if (n) {
			[
				"core",
				"block",
				"inline"
			].forEach((e) => {
				let t = n[e]?.rules;
				t && this[e].ruler.enableOnly(t);
			});
			let e = n.inline?.rules2;
			e && this.inline.ruler2.enableOnly(e);
		}
		return this;
	}
	enable(e, t = !1) {
		let n = [];
		Array.isArray(e) || (e = [e]), [
			"core",
			"block",
			"inline"
		].forEach((t) => {
			n = n.concat(this[t].ruler.enable(e, !0));
		}), n = n.concat(this.inline.ruler2.enable(e, !0));
		let r = e.filter((e) => n.indexOf(e) < 0);
		if (r.length && !t) throw Error(`MarkdownIt. Failed to enable unknown rule(s): ${r}`);
		return this;
	}
	disable(e, t = !1) {
		let n = [];
		Array.isArray(e) || (e = [e]), [
			"core",
			"block",
			"inline"
		].forEach((t) => {
			n = n.concat(this[t].ruler.disable(e, !0));
		}), n = n.concat(this.inline.ruler2.disable(e, !0));
		let r = e.filter((e) => n.indexOf(e) < 0);
		if (r.length && !t) throw Error(`MarkdownIt. Failed to disable unknown rule(s): ${r}`);
		return this;
	}
	use(e, ...t) {
		return e.apply(e, [this, ...t]), this;
	}
	parse(e, t) {
		if (typeof e != "string") throw Error("Input data should be a String");
		let n = new this.core.State(e, this, t);
		return this.core.process(n), n.tokens;
	}
	render(e, t = {}) {
		return this.renderer.render(this.parse(e, t), this.options, t);
	}
	parseInline(e, t) {
		let n = new this.core.State(e, this, t);
		return n.inlineMode = !0, this.core.process(n), n.tokens;
	}
	renderInline(e, t = {}) {
		return this.renderer.render(this.parseInline(e, t), this.options, t);
	}
};
J(X, "Token", Tt), J(X, "Ruler", Et), J(X, "Renderer", Dt), J(X, "ParserCore", an), J(X, "StateCore", Ot), J(X, "ParserBlock", Pn), J(X, "StateBlock", on), J(X, "ParserInline", vr), J(X, "StateInline", Fn);
var Cr = Xe(X);
// ui/src/lib/agent-chat/md.ts
function wr(e, t) {
	let n = e.src, r = e.pos;
	for (let [i, a, o] of [
		[
			"$$",
			"$$",
			!0
		],
		[
			"\\[",
			"\\]",
			!0
		],
		[
			"\\(",
			"\\)",
			!1
		],
		[
			"$",
			"$",
			!1
		]
	]) {
		if (!n.startsWith(i, r)) continue;
		if (i === "$" && (/\s/.test(n[r + 1] ?? " ") || n[r + 1] === "$")) return !1;
		let s = n.indexOf(a, r + i.length);
		for (; i === "$" && s > 0 && n[s - 1] === "\\";) s = n.indexOf(a, s + 1);
		if (s < 0 || s === r + i.length || i === "$" && /\s/.test(n[s - 1])) return !1;
		if (!t) {
			let t = e.push(o ? "math_display" : "math_inline", "", 0);
			t.content = n.slice(r + i.length, s);
		}
		return e.pos = s + a.length, !0;
	}
	return !1;
}
function Tr(e, t, n, r) {
	let i = (t) => e.src.slice(e.bMarks[t] + e.tShift[t], e.eMarks[t]), a = i(t), o = a.startsWith("$$") ? "$$" : a.startsWith("\\[") ? "\\]" : null;
	if (!o) return !1;
	let s = a.slice(2), c, l = t;
	if (s.trim() !== "" && s.trimEnd().endsWith(o)) c = [s.trimEnd().slice(0, -o.length)];
	else {
		for (c = [s], l = t + 1; l < n; l++) {
			let e = i(l);
			if (e.trimEnd().endsWith(o)) {
				c.push(e.trimEnd().slice(0, -o.length));
				break;
			}
			c.push(e);
		}
		if (l >= n) return !1;
	}
	if (r) return !0;
	let u = e.push("math_display", "", 0);
	return u.content = c.join("\n").trim(), u.map = [t, l + 1], e.line = l + 1, !0;
}
function Er(e, t) {
	let n = e.src, r = e.pos, i = n.startsWith("![[", r);
	if (!i && !n.startsWith("[[", r)) return !1;
	let a = r + (i ? 3 : 2), o = n.indexOf("]]", a);
	if (o < 0 || o === a || n.slice(a, o).includes("\n")) return !1;
	if (!t) {
		let [t, r] = n.slice(a, o).split("|"), i = e.push("wikilink", "", 0);
		i.meta = {
			target: t.trim(),
			label: (r ?? "").trim()
		};
	}
	return e.pos = o + 2, !0;
}
function Dr() {
	let e = new Cr({
		html: !1,
		linkify: !0,
		breaks: !1
	});
	e.inline.ruler.before("escape", "math", wr), e.inline.ruler.before("link", "wikilink", Er), e.block.ruler.before("fence", "math", Tr, { alt: [
		"paragraph",
		"reference",
		"blockquote",
		"list"
	] });
	let t = e.utils.escapeHtml;
	return e.renderer.rules.math_inline = (e, n) => `<span class="ac-math" data-tex="${t(e[n].content)}">${t(e[n].content)}</span>`, e.renderer.rules.math_display = (e, n) => `<div class="ac-math ac-display" data-tex="${t(e[n].content)}">${t(e[n].content)}</div>`, e.renderer.rules.wikilink = (e, n) => {
		let { target: r, label: i } = e[n].meta, a = i || r.split("#")[0].split("/").pop() || r;
		return `<a class="internal-link" data-href="${t(r)}" href="#">${t(a)}</a>`;
	}, e.renderer.rules.fence = (e, n) => {
		let r = e[n].info.trim().split(/\s+/)[0] ?? "";
		return `<div class="ac-code"><div class="ac-code-head"><span>${t(r || "text")}</span><button class="ac-copy" type="button">Copy</button></div><pre><code>${t(e[n].content)}</code></pre></div>`;
	}, e;
}
// ui/src/lib/agent-chat/tools.ts
function Or(e) {
	return e.replace(/\x1b\][^\x07\x1b]*(?:\x07|\x1b\\)/g, "").replace(/\x1b\[[0-?]*[ -/]*[@-~]/g, "").replace(/\x1b[@-Z\\-_]/g, "").replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, "");
}
var Z = (e, t = "", n) => {
	let r = document.createElement(e);
	return t && (r.className = t), n !== void 0 && (r.textContent = n), r;
}, Q = (e) => typeof e == "string" ? e : e == null ? "" : JSON.stringify(e, null, 2), $ = (e) => Q(e.file_path ?? e.notebook_path ?? e.path ?? e.file), kr = (e) => e.replace(/^\/(?:home|Users)\/[^/]+\//, "~/");
function Ar(e) {
	if (Array.isArray(e)) {
		let t = e.map(String), n = t.findIndex((e) => e === "-lc" || e === "-c");
		return n >= 0 && t[n + 1] !== void 0 ? t.slice(n + 1).join(" ") : t.join(" ");
	}
	return Q(e);
}
var jr = (e) => typeof e == "string" && e.trimStart().startsWith("*** Begin Patch");
function Mr(e, t) {
	if (!t) return "other";
	if (t.command !== void 0 || t.cmd !== void 0) {
		let e = Ar(t.command ?? t.cmd);
		return /^\s*(ls|cat|rg|grep|find|head|tail|wc|sed -n|nl|tree|fd|git (status|log|diff|show))\b/.test(e) ? "read" : "command";
	}
	return jr(t.patch) || jr(t.input) ? "patch" : t.old_string !== void 0 || Array.isArray(t.edits) ? "edit" : typeof t.content == "string" && $(t) ? "write" : Array.isArray(t.questions) && t.questions.some((e) => Array.isArray(e?.options)) ? "ask" : Array.isArray(t.todos) || Array.isArray(t.plan) ? "plan" : typeof t.plan == "string" ? "doc" : typeof t.prompt == "string" && (t.subagent_type !== void 0 || /^(task|agent)$/i.test(e)) ? "agent" : typeof t.url == "string" || /web/i.test(e) ? "web" : t.pattern !== void 0 || t.query !== void 0 && !/web/i.test(e) ? "search" : $(t) ? "read" : "other";
}
function Nr(e) {
	let t = [];
	for (let n of e.split("\n")) {
		let e = /^\*\*\* (Add|Update|Delete) File: (.+)$/.exec(n);
		if (e) {
			t.push({
				verb: e[1],
				path: e[2].trim(),
				lines: []
			});
			continue;
		}
		let r = /^\*\*\* Move to: (.+)$/.exec(n);
		r && t.length ? t[t.length - 1].path += ` → ${r[1].trim()}` : t.length && /^[+\- @]/.test(n) && !n.startsWith("***") && t[t.length - 1].lines.push(n);
	}
	return t;
}
function Pr(e) {
	if (!e) return [];
	let t = (e, t) => {
		let n = /* @__PURE__ */ new Map();
		for (let t of e ? e.split("\n") : []) n.set(t, (n.get(t) ?? 0) + 1);
		let r = 0;
		for (let e of t ? t.split("\n") : []) {
			let t = n.get(e) ?? 0;
			t > 0 ? n.set(e, t - 1) : r++;
		}
		let i = 0;
		for (let e of n.values()) i += e;
		return {
			added: r,
			removed: i
		};
	}, n = jr(e.patch) ? Q(e.patch) : jr(e.input) ? Q(e.input) : "";
	if (n) return Nr(n).map((e) => ({
		path: e.path,
		added: e.lines.filter((e) => e.startsWith("+")).length,
		removed: e.lines.filter((e) => e.startsWith("-")).length
	}));
	if (Array.isArray(e.edits)) {
		let n = e.edits.map((e) => t(Q(e.old_string), Q(e.new_string)));
		return [{
			path: $(e),
			added: n.reduce((e, t) => e + t.added, 0),
			removed: n.reduce((e, t) => e + t.removed, 0)
		}];
	}
	return e.old_string === void 0 ? typeof e.content == "string" && $(e) ? [{
		path: $(e),
		added: t("", e.content.replace(/\n$/, "")).added,
		removed: 0
	}] : [] : [{
		path: $(e),
		...t(Q(e.old_string), Q(e.new_string))
	}];
}
function Fr(e, t, n = !0) {
	let r = Z("div", "ac-field");
	return r.append(Z("span", "ac-key", e), Z(n ? "code" : "span", "ac-val", t)), r;
}
function Ir(e, t = "", n = 30) {
	let r = Z("div", `ac-io ${t}`), i = e.replace(/\n$/, "").split("\n"), a = Z("pre", "", i.slice(0, n).join("\n"));
	if (r.append(a), i.length > n) {
		r.classList.add("folded");
		let e = Z("button", "ac-more", `Show all ${i.length} lines`);
		e.addEventListener("click", () => {
			a.textContent = i.join("\n"), r.classList.remove("folded"), e.remove();
		}), r.append(e);
	}
	return r;
}
function Lr(e, t) {
	let n = e.split("\n"), r = t.split("\n"), i = 0;
	for (; i < n.length && i < r.length && n[i] === r[i];) i++;
	let a = 0;
	for (; a < n.length - i && a < r.length - i && n[n.length - 1 - a] === r[r.length - 1 - a];) a++;
	return Rr([
		...n.slice(Math.max(0, i - 2), i).map((e) => ["ctx", ` ${e}`]),
		...n.slice(i, n.length - a).map((e) => ["del", `-${e}`]),
		...r.slice(i, r.length - a).map((e) => ["add", `+${e}`]),
		...n.slice(n.length - a, Math.min(n.length, n.length - a + 2)).map((e) => ["ctx", ` ${e}`])
	]);
}
function Rr(e) {
	let t = Z("div", "ac-io ac-diff"), n = Z("pre"), r = (t) => {
		n.replaceChildren();
		for (let [r, i] of t ? e : e.slice(0, 40)) n.append(Z("span", r, `${i}\n`));
	};
	if (r(!1), t.append(n), e.length > 40) {
		let n = Z("button", "ac-more", `Show all ${e.length} lines`);
		n.addEventListener("click", () => {
			r(!0), n.remove();
		}), t.append(n);
	}
	return t;
}
function zr(e, t, n, r) {
	let i = n ? kr($(n)) : "";
	switch (t) {
		case "command": return {
			verb: "Ran",
			object: Ar(n?.command ?? n?.cmd) || r
		};
		case "read": return n?.command === void 0 ? {
			verb: "Read",
			object: i || r
		} : {
			verb: "Looked",
			object: Ar(n.command)
		};
		case "edit": return {
			verb: "Edited",
			object: i || r
		};
		case "write": return {
			verb: "Wrote",
			object: i || r
		};
		case "patch": return {
			verb: "Changed",
			object: Nr(Q(n?.patch ?? n?.input)).map((e) => kr(e.path)).join(", ") || r
		};
		case "search": return {
			verb: "Searched",
			object: Q(n?.pattern ?? n?.query) || r
		};
		case "web": return {
			verb: n?.url ? "Fetched" : "Searched the web",
			object: Q(n?.url ?? n?.query) || r
		};
		case "plan": return {
			verb: "Planned",
			object: `${(n?.todos ?? n?.plan).length} steps`
		};
		case "agent": return {
			verb: "Asked a sub-agent",
			object: Q(n?.description) || r
		};
		case "ask": return {
			verb: "Asked you",
			object: (n?.questions ?? []).map((e) => Q(e.header) || Q(e.question)).join(" · ") || r
		};
		case "doc": return {
			verb: "Proposed a plan",
			object: (Q(n?.plan).split("\n").find((e) => e.trim()) ?? "").replace(/^#+\s*/, "") || r
		};
		default: return {
			verb: e.replace(/^mcp__([^_]+)__/, "$1 · "),
			object: r
		};
	}
}
function Br(e, t) {
	if (!t || typeof t != "object") return null;
	let n = Z("div", "ac-input");
	switch (e) {
		case "command": {
			let e = Ar(t.command ?? t.cmd);
			return !e.includes("\n") && e.length < 90 && !t.description ? null : (n.append(Ir(`$ ${e}`, "ac-cmd", 14)), t.description && n.prepend(Z("div", "ac-note", Q(t.description))), n);
		}
		case "read": return null;
		case "edit":
			if (Array.isArray(t.edits)) for (let e of t.edits) n.append(Lr(Q(e.old_string), Q(e.new_string)));
			else n.append(Lr(Q(t.old_string), Q(t.new_string)));
			return t.replace_all && n.append(Fr("", "every occurrence", !1)), n;
		case "write": return n.append(Ir(Q(t.content), "", 16)), n;
		case "patch":
			for (let e of Nr(Q(t.patch ?? t.input))) n.append(Z("div", "ac-file", `${e.verb === "Update" ? "" : `${e.verb} `}${e.path}`)), n.append(Rr(e.lines.map((e) => [e.startsWith("+") ? "add" : e.startsWith("-") ? "del" : e.startsWith("@@") ? "hunk" : "ctx", e])));
			return n;
		case "search": return t.path && n.append(Fr("in", Q(t.path))), (t.glob || t.type) && n.append(Fr("files", Q(t.glob ?? t.type))), n.childElementCount ? n : null;
		case "web": return t.prompt && n.append(Fr("asks", Q(t.prompt), !1)), n.childElementCount ? n : null;
		case "plan": return n.append(Vr(t)), n;
		case "agent": return n.append(Ir(Q(t.prompt), "ac-prompt", 10)), n;
		case "ask":
		case "doc": return null;
		default: {
			let e = Object.keys(t);
			if (!e.length) return null;
			for (let r of e) {
				let e = t[r], i = Q(e);
				i.includes("\n") || i.length > 120 || typeof e == "object" && e ? n.append(Z("div", "ac-key ac-key-block", r), Ir(i, "", 16)) : n.append(Fr(r, i, typeof e != "string"));
			}
			return n;
		}
	}
}
function Vr(e) {
	let t = Z("ul", "ac-plan");
	for (let n of e.todos ?? e.plan ?? []) {
		let e = Q(n.status), r = Z("li", e.replace(/[^a-z_]/g, ""));
		r.append(Z("span", "ac-box", e === "completed" ? "✓" : e === "in_progress" ? "◐" : ""), Z("span", "", Q(n.content ?? n.step))), t.append(r);
	}
	return t;
}
function Hr(e, t) {
	let n = e || "(nothing)", r = n.trim();
	if (r.startsWith("{") && r.endsWith("}") || r.startsWith("[") && r.endsWith("]")) try {
		n = JSON.stringify(JSON.parse(r), null, 2);
	} catch {}
	return Ir(n, t ? "ac-out failed" : "ac-out", 18);
}
function Ur(e) {
	let t = (e, t) => Or(RegExp(`<${t}>([\\s\\S]*?)</${t}>`).exec(e)?.[1] ?? "").trim();
	return [...e.matchAll(/<task-notification>([\s\S]*?)<\/task-notification>/g)].map((e) => ({
		summary: t(e[1], "summary") || "A background task reported back",
		status: t(e[1], "status"),
		detail: [t(e[1], "event"), t(e[1], "result")].filter(Boolean).join("\n\n")
	}));
}
function Wr(e) {
	let t = (e) => RegExp(`<${e}>([\\s\\S]*?)</${e}>`, "g"), n = e.replace(t("task-notification"), "").replace(t("system-reminder"), "").replace(t("local-command-caveat"), "").replace(t("environment_context"), "").replace(t("user_instructions"), "").replace(/<command-message>[\s\S]*?<\/command-message>/g, ""), r = /<command-name>([\s\S]*?)<\/command-name>/.exec(n)?.[1]?.trim(), i = /<command-args>([\s\S]*?)<\/command-args>/.exec(n)?.[1]?.trim();
	n = n.replace(/<command-name>[\s\S]*?<\/command-name>/g, "").replace(/<command-args>[\s\S]*?<\/command-args>/g, "");
	let a = (e, t) => {
		let n = Or(t).trim();
		return n ? "\n```\n" + n + "\n```\n" : "";
	};
	return n = n.replace(t("local-command-stdout"), a).replace(t("bash-stdout"), a).replace(t("bash-stderr"), a), n = n.replace(t("bash-input"), (e, t) => "\n```\n$ " + t.trim() + "\n```\n"), r && (n = `\`${r}${i ? ` ${i}` : ""}\`\n\n${n}`), n.replace(/\n{3,}/g, "\n\n").trim();
}
function Gr(e) {
	let t = e.map((e) => Or(e).replace(/[│┃╭╮╰╯]/g, " ").replace(/\s+$/, "")), n = t.findIndex((e) => /enter to (select|confirm)|esc to cancel|to navigate/i.test(e)), r = (e) => /^[─━—-]{3,}$/.test(e), i = [], a = -1;
	for (let e = 0; e < t.length && (n < 0 || e < n); e++) {
		let n = /^\s*([❯›>]\s*)?(\d{1,2})\.\s+(.+)$/.exec(t[e]), o = t[e].trim();
		if (n) a < 0 && (a = e), i.push({
			n: n[2],
			label: n[3].trim(),
			hint: "",
			on: !!n[1]
		});
		else if (i.length && o && !r(o)) {
			let e = i[i.length - 1];
			e.hint = e.hint ? `${e.hint} ${o}` : o;
		}
	}
	if (i.length < 2 || n < 0 && !i.some((e) => /^yes\b/i.test(e.label))) return null;
	let o = [], s = "";
	for (let e = a - 1; e >= 0; e--) {
		let n = t[e].trim();
		if (!n) {
			if (!o.length) continue;
			let n = t.slice(0, e).reverse().find((e) => e.trim())?.trim() ?? "";
			/←.*→/.test(n) && (s = n.replace(/^←\s*|\s*→$/g, ""));
			break;
		}
		if (r(n)) break;
		if (/←.*→/.test(n)) {
			s = n.replace(/^←\s*|\s*→$/g, "");
			break;
		}
		o.unshift(n);
	}
	return {
		tabs: s,
		question: o.join(" "),
		options: i
	};
}
function Kr(e) {
	let t = e.map((e) => Or(e).replace(/[│┃]/g, " ").replace(/\s+$/, "")), n = t.findLastIndex((e) => /\bto send now\s*$/i.test(e));
	if (n < 0) return null;
	let r = [], i = [];
	for (let e = n - 1; e >= 0; e--) {
		let n = t[e].trim();
		if (!n || /^[─━╭╰]/.test(n) || /esc to (interrupt|cancel)/i.test(n)) break;
		let a = /^[❯›>]\s?(.*)$/.exec(n);
		i.unshift(a ? a[1] : n), a && (r.unshift(i.join(" ").trim()), i = []);
	}
	if (!r.length) return null;
	let a = (/((?:ctrl\+[a-z]\s*)+)to send now/i.exec(t[n])?.[1] ?? "").trim();
	return {
		texts: r,
		sendNow: a ? a.split(/\s+/).map((e) => String.fromCharCode(e.toLowerCase().charCodeAt(5) - 96)).join("") : ""
	};
}
function qr(e, t, n = []) {
	let r = /* @__PURE__ */ new Map(), i = /^User (?:selected|provided custom input): ([\s\S]*)$/.exec(e.trim());
	if (i && t.length) return r.set(t[0], i[1].trim()), r;
	if (e.startsWith("User answers:")) {
		let i = e.slice(e.indexOf("\n") + 1).trim();
		try {
			let e = JSON.parse(i);
			for (let [i, a] of Object.entries(e)) {
				let e = n.indexOf(i);
				e >= 0 && r.set(t[e], Array.isArray(a) ? a.map(String).join(", ") : String(a));
			}
			if (r.size) return r;
		} catch {}
		for (let i of e.split("\n").slice(1)) {
			let e = /^([^:]+):\s*(.*)$/.exec(i), a = e ? n.indexOf(e[1].trim()) : -1;
			e && a >= 0 && r.set(t[a], e[2].replace(/^\[(.*)\]$/, "$1").trim());
		}
		return r;
	}
	let a = t.map((t) => ({
		q: t,
		at: e.indexOf(`"${t}"="`)
	})).filter((e) => e.at >= 0).sort((e, t) => e.at - t.at);
	return a.forEach(({ q: t, at: n }, i) => {
		let o = n + t.length + 4, s = i + 1 < a.length ? e.lastIndexOf("\", ", a[i + 1].at) : -1;
		if (s < o) {
			let t = e.indexOf("\". ", o);
			s = t >= 0 ? t : e.lastIndexOf("\"");
		}
		s >= o && r.set(t, e.slice(o, s));
	}), r;
}
// ui/src/lib/agent-chat/style.ts
var Jr = "\n.ac { --ac-w: 62em; position: relative; display: flex; flex-direction: column; height: 100%; min-height: 0; background: var(--bg); color: var(--text);\n  font-family: var(--font-ui); font-size: calc(14px * var(--ui-scale, 1)); line-height: 1.6; outline: none; }\n.ac-head { display: flex; align-items: center; gap: .8em; padding: .5em 1.1em; padding-right: 9em; /* the tab's switch sits at the top centre */\n  border-bottom: 1px solid var(--border); min-height: 2.6em; box-sizing: border-box; }\n.ac-title { flex: 1; min-width: 0; display: flex; align-items: baseline; gap: .6em; }\n.ac-title b { font-weight: 600; }\n.ac-title small { color: var(--text-faint); font-size: .82em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.ac-title small.error { color: var(--red); }\n.ac-mode { font: inherit; font-size: .78em; padding: .05em .6em; border-radius: 1em; border: 1px solid var(--border); background: none; color: var(--text-muted); cursor: pointer; white-space: nowrap; }\n.ac-mode:hover:not(:disabled) { color: var(--text); border-color: var(--text-faint); }\n.ac-mode:disabled { cursor: default; }\n.ac-mode.danger { color: var(--red); border-color: color-mix(in srgb, var(--red) 45%, transparent); }\n.ac-meter { display: flex; align-items: center; gap: .45em; font-size: .78em; color: var(--text-muted); font-variant-numeric: tabular-nums; }\n.ac-meter i { width: 4.5em; height: .42em; border-radius: 1em; background: var(--border); overflow: hidden; position: relative; }\n.ac-meter i::after { content: \"\"; position: absolute; inset: 0 auto 0 0; width: var(--w); background: var(--accent); border-radius: inherit; }\n.ac-meter.high i::after { background: var(--orange, #d97757); }\n.ac-scroll { flex: 1; min-height: 0; overflow: auto; }\n.ac-list { max-width: var(--ac-w); margin: 0 auto; padding: 1.4em clamp(1em, 5%, 3em) 2em; display: flex; flex-direction: column; gap: 1.6em; }\n.ac-turn { display: flex; flex-direction: column; gap: .7em; min-width: 0; content-visibility: auto; contain-intrinsic-size: auto 200px; }\n.ac-empty { color: var(--text-faint); text-align: center; padding: 3em 0; }\n.ac-earlier { align-self: center; }\n\n/* you */\n.ac-you { align-self: flex-end; max-width: 85%; background: var(--bg-elev, var(--bg-alt)); border: 1px solid var(--border); border-radius: .9em .9em .25em .9em;\n  padding: .45em .85em; }\n.ac-you .ac-text > :first-child { margin-top: 0; } .ac-you .ac-text > :last-child { margin-bottom: 0; }\n.ac-pics { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: .4em; }\n.ac-pic { max-width: 160px; max-height: 120px; border-radius: 6px; border: 1px solid var(--border); cursor: zoom-in; object-fit: cover; }\n.ac-pic.big { max-width: 100%; max-height: none; cursor: zoom-out; }\n.ac-pic-gone { font-size: .85em; color: var(--text-muted); font-style: italic; }\n\n/* the agent's text */\n.ac-text { min-width: 0; overflow-wrap: anywhere; }\n.ac-text p { margin: .45em 0; }\n.ac-text h1, .ac-text h2, .ac-text h3 { font-size: 1.05em; margin: .9em 0 .3em; }\n.ac-text ul, .ac-text ol { margin: .35em 0; padding-left: 1.4em; }\n.ac-text code { font-family: var(--font-mono); font-size: .88em; background: var(--code-bg, var(--bg-alt)); padding: .05em .3em; border-radius: .3em; }\n.ac-text code.ac-path { cursor: pointer; text-decoration: underline dotted; }\n.ac-text table { border-collapse: collapse; font-size: .92em; }\n.ac-text th, .ac-text td { border: 1px solid var(--border); padding: .2em .55em; }\n.ac-text a { color: var(--accent); } .ac-text a.is-unresolved { color: var(--red); opacity: .85; }\n.ac-text blockquote { margin: .4em 0; padding-left: .8em; border-left: 3px solid var(--border); color: var(--text-muted); }\n.ac-code { border: 1px solid var(--border); border-radius: .5em; overflow: hidden; margin: .5em 0; }\n.ac-code-head { display: flex; justify-content: space-between; align-items: center; padding: .15em .7em; font-size: .78em; color: var(--text-faint); background: var(--bg-alt, var(--bg)); }\n.ac-code pre { margin: 0; padding: .6em .8em; overflow: auto; font-size: .85em; background: var(--code-bg, var(--bg)); }\n.ac-code pre code { background: none; padding: 0; }\n.ac-copy { border: 0; background: none; color: var(--text-muted); font: inherit; cursor: pointer; }\n.ac-display { display: block; text-align: center; margin: .5em 0; overflow-x: auto; }\n\n/* thinking, compaction */\n.ac-think, .ac-compact { color: var(--text-muted); font-size: .92em; }\n.ac-think summary, .ac-compact summary { cursor: pointer; font-style: italic; color: var(--text-faint); list-style: none; }\n.ac-think summary::before, .ac-compact summary::before { content: \"› \"; }\n.ac-think[open] summary::before, .ac-compact[open] summary::before { content: \"⌄ \"; }\n.ac-think-text { border-left: 2px solid var(--border); padding-left: .8em; margin-top: .3em; }\n\n/* the steps: a rail of dots */\n.ac-rail { display: flex; flex-direction: column; position: relative; margin-left: .3em; }\n.ac-rail::before { content: \"\"; position: absolute; left: .32em; top: .9em; bottom: .9em; width: 1px; background: var(--border); }\n.ac-step { position: relative; min-width: 0; }\n.ac-step-line { display: flex; align-items: baseline; gap: .5em; width: 100%; border: 0; background: none; color: var(--text-muted); font: inherit; font-size: .92em;\n  text-align: left; padding: .18em 0; cursor: pointer; min-width: 0; }\n.ac-step-line:hover { color: var(--text); }\n.ac-step-line b { font-weight: 600; color: var(--text); white-space: nowrap; }\n.ac-obj { font-family: var(--font-mono); font-size: .9em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }\n.ac-obj-plain { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.ac-dot { flex: none; width: .66em; height: .66em; border-radius: 50%; background: var(--text-faint); position: relative; top: .05em; box-shadow: 0 0 0 .22em var(--bg); }\n.ac-step.failed > .ac-step-line .ac-dot { background: var(--red); }\n.ac-step.running > .ac-step-line .ac-dot { background: var(--accent); animation: ac-pulse 1.2s ease-in-out infinite; }\n.ac-step.edit > .ac-step-line .ac-dot, .ac-step.patch > .ac-step-line .ac-dot, .ac-step.write > .ac-step-line .ac-dot { background: var(--green, #4a9); }\n@keyframes ac-pulse { 50% { opacity: .35; } }\n.ac-step-body { display: none; margin: .2em 0 .5em 1.2em; }\n/* an opened step (an edit's diff, a tool's in/out) scrolls within itself past this height, so a very long one does not\n   bury the conversation — click the step line again to hide it */\n.ac-step.open > .ac-step-body { display: block; max-height: 22em; overflow: auto; overscroll-behavior: contain; }\n.ac-group-body .ac-step-line { font-size: .95em; }\n.ac-group-body .ac-dot { width: .5em; height: .5em; }\n.ac-input, .ac-out { margin: .25em 0; }\n/* a harness notice (a background task or monitor reporting back): one muted line, its detail a click away */\n.ac-event { font-size: .86em; color: var(--text-muted); border-left: .18em solid var(--border); padding: .1em .6em; }\n.ac-event > summary { cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; list-style: none; }\n.ac-event > summary::before { content: \"⚙ \"; color: var(--text-faint); }\n.ac-event.bare > summary { cursor: default; }\n.ac-event.failed { border-left-color: var(--red); }\n.ac-event > :not(summary) { margin-top: .3em; }\n.ac-note { color: var(--text-muted); font-size: .9em; margin-bottom: .2em; }\n.ac-field { display: flex; gap: .6em; font-size: .88em; } .ac-key { color: var(--text-faint); min-width: 3.5em; } .ac-key-block { margin-top: .3em; }\n.ac-val { font-family: var(--font-mono); overflow-wrap: anywhere; }\n.ac-file { font-family: var(--font-mono); font-size: .85em; color: var(--text-muted); margin-top: .4em; }\n.ac-io { border: 1px solid var(--border); border-radius: .45em; background: var(--code-bg, var(--bg-alt)); overflow: hidden; }\n.ac-io pre { margin: 0; padding: .5em .75em; font-family: var(--font-mono); font-size: .82em; line-height: 1.45; overflow: auto; max-height: 32em; white-space: pre-wrap; overflow-wrap: anywhere; }\n.ac-io.failed { border-color: color-mix(in srgb, var(--red) 50%, var(--border)); }\n.ac-io.failed pre { color: var(--red); }\n.ac-io.folded pre { mask-image: linear-gradient(to bottom, #000 70%, transparent); }\n.ac-diff .add { background: color-mix(in srgb, var(--green, #4a9) 16%, transparent); color: var(--text); display: block; }\n.ac-diff .del { background: color-mix(in srgb, var(--red) 14%, transparent); color: var(--text); display: block; }\n.ac-diff .hunk { color: var(--text-faint); display: block; } .ac-diff .ctx { color: var(--text-muted); display: block; }\n.ac-more { display: block; width: 100%; border: 0; border-top: 1px solid var(--border); background: none; color: var(--accent); font: inherit; font-size: .82em; padding: .25em; cursor: pointer; }\n.ac-plan { list-style: none; margin: .2em 0; padding: 0; font-size: .92em; }\n.ac-plan li { display: flex; gap: .55em; align-items: baseline; padding: .08em 0; }\n.ac-plan li.completed { color: var(--text-faint); text-decoration: line-through; }\n.ac-plan li.in_progress { font-weight: 600; }\n.ac-box { flex: none; width: 1em; height: 1em; border: 1px solid var(--border-strong, var(--border)); border-radius: .25em; font-size: .8em; display: inline-grid; place-items: center; }\n\n/* the turn's changes */\n.ac-changes { display: flex; flex-wrap: wrap; align-items: center; gap: .4em .5em; font-size: .85em; padding: .45em .7em; border: 1px solid var(--border); border-radius: .6em; background: var(--bg-alt, var(--bg)); }\n.ac-changes-sum { font-weight: 600; }\n.ac-changes .add { color: var(--green, #4a9); font-variant-numeric: tabular-nums; } .ac-changes .del { color: var(--red); font-variant-numeric: tabular-nums; }\n.ac-chip { border: 1px solid var(--border); background: var(--bg); color: var(--text); border-radius: 1em; padding: 0 .6em; font: inherit; font-size: .95em; font-family: var(--font-mono); cursor: pointer; }\n.ac-chip:hover { border-color: var(--accent); }\n\n/* the foot: a question, the plan, the working bar, waiting messages, the prompt */\n.ac-foot { flex: none; max-width: var(--ac-w); width: 100%; margin: 0 auto; padding: 0 clamp(1em, 5%, 3em) .8em; box-sizing: border-box; display: flex; flex-direction: column; gap: .45em; }\n.ac-jump { position: absolute; left: 50%; transform: translateX(-50%); bottom: 7.5em; border: 1px solid var(--border); background: var(--bg-elev, var(--bg)); color: var(--text); border-radius: 1em;\n  padding: .15em .9em; font: inherit; font-size: .85em; cursor: pointer; box-shadow: var(--shadow-sm, none); display: none; z-index: 2; }\n.ac-jump.on { display: block; }\n/* an author display rule beats the hidden attribute: hidden always hides inside the chat */\n.ac [hidden] { display: none !important; }\n.ac-status { display: flex; align-items: center; gap: .6em; font-size: .88em; color: var(--text-muted); }\n.ac-status-text { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.ac-status-time { font-variant-numeric: tabular-nums; color: var(--text-faint); }\n.ac-spin { width: .8em; height: .8em; border: .16em solid var(--border); border-top-color: var(--accent); border-radius: 50%; animation: ac-turn 0.9s linear infinite; flex: none; }\n@keyframes ac-turn { to { transform: rotate(360deg); } }\n.ac-stop, .ac-btn { border: 1px solid var(--border); background: var(--bg); color: var(--text); border-radius: .45em; padding: .1em .75em; font: inherit; font-size: .9em; cursor: pointer; white-space: nowrap; }\n.ac-stop:hover, .ac-btn:hover { background: var(--bg-hover, var(--bg-alt)); }\n.ac-ask { display: flex; flex-wrap: wrap; align-items: center; gap: .4em .55em; padding: .45em .7em; border: 1px solid color-mix(in srgb, var(--orange, #d97757) 55%, var(--border)); border-radius: .6em;\n  background: color-mix(in srgb, var(--orange, #d97757) 9%, var(--bg)); font-size: .9em; }\n/* the question takes the first line and truncates; its buttons wrap below it when the pane is too narrow for one row */\n.ac-ask-q { flex: 1 1 60%; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.ac-ask .ac-btn { max-width: 100%; overflow: hidden; text-overflow: ellipsis; }\n.ac-ask-dot { width: .6em; height: .6em; border-radius: 50%; background: var(--orange, #d97757); flex: none; animation: ac-pulse 1.2s ease-in-out infinite; }\n.ac-plan-card { border: 1px solid var(--border); border-radius: .6em; padding: .4em .75em; background: var(--bg-alt, var(--bg)); max-height: 10em; overflow: auto; }\n.ac-plan-head { font-size: .8em; color: var(--text-faint); margin-bottom: .15em; }\n.ac-queue { display: flex; flex-direction: column; gap: .3em; }\n.ac-given { display: flex; flex-wrap: wrap; gap: .3em; }\n.ac-given-pic { display: inline-flex; align-items: center; height: 3em; padding: 0 .4em; border: 1px dashed var(--border-strong, var(--border)); border-radius: .4em; font-size: .85em; color: var(--text-faint); }\n.ac-given-pic img { height: 2.6em; max-width: 6em; object-fit: cover; border-radius: .25em; }\n.ac-queue:empty { display: none; }\n.ac-queued { display: flex; align-items: center; gap: .5em; font-size: .88em; border: 1px dashed var(--border-strong, var(--border)); border-radius: .5em; padding: .2em .3em .2em .6em; }\n.ac-queued-label { color: var(--text-faint); font-size: .85em; white-space: nowrap; }\n.ac-queued-text { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.ac-queued button { border: 0; background: none; color: var(--text-muted); cursor: pointer; font: inherit; padding: 0 .3em; }\n.ac-hints { border: 1px solid var(--border); border-radius: .5em; background: var(--bg-elev, var(--bg)); overflow: hidden; }\n.ac-hints button { display: flex; gap: .8em; width: 100%; border: 0; background: none; color: var(--text); font: inherit; font-size: .9em; padding: .25em .7em; text-align: left; cursor: pointer; }\n.ac-hints button.on, .ac-hints button:hover { background: var(--accent-soft, var(--bg-hover)); }\n.ac-hints span { color: var(--text-faint); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.ac-prompt { display: flex; align-items: flex-end; gap: .4em; border: 1px solid var(--border-strong, var(--border)); border-radius: .8em; padding: .35em .4em .35em .8em; background: var(--bg-elev, var(--bg)); }\n.ac-prompt:focus-within { border-color: var(--accent); box-shadow: 0 0 0 .2em color-mix(in srgb, var(--accent) 14%, transparent); }\n.ac.working .ac-prompt { border-style: dashed; }\n.ac-input-box { flex: 1; border: 0; outline: none; resize: none; background: none; color: var(--text); font: inherit; line-height: 1.45; max-height: 15em; padding: .25em 0; }\n.ac-send { flex: none; width: 2em; height: 2em; border: 0; border-radius: .55em; background: var(--accent); color: var(--accent-text, #fff); font-weight: 700; cursor: pointer; }\n.ac-controls { display: flex; align-items: center; gap: .35em; flex-wrap: wrap; justify-content: flex-end; }\n.ac-ctl { font: inherit; font-size: .78em; padding: .1em .65em; border-radius: 1em; border: 1px solid var(--border); background: none; color: var(--text-muted); cursor: pointer; white-space: nowrap; max-width: 16em; overflow: hidden; text-overflow: ellipsis; }\n.ac-ctl.menu::after { content: \" ▾\"; color: var(--text-faint); }\n.ac-ctl:hover:not(:disabled) { color: var(--text); border-color: var(--text-faint); }\n.ac-ctl:disabled { opacity: .55; cursor: progress; }\n.ac-menu { position: absolute; z-index: 20; min-width: 15em; max-width: 26em; max-height: 22em; overflow: auto; display: flex; flex-direction: column; padding: .3em; border: 1px solid var(--border); border-radius: .6em; background: var(--bg); box-shadow: 0 .5em 1.6em rgb(0 0 0 / .22); }\n.ac-menu button { display: flex; flex-direction: column; align-items: flex-start; gap: .05em; text-align: left; font: inherit; font-size: .86em; padding: .35em .6em; border: 0; border-radius: .4em; background: none; color: var(--text); cursor: pointer; }\n.ac-menu button span { color: var(--text-faint); font-size: .88em; }\n.ac-menu button.on b::before { content: \"✓ \"; color: var(--accent); }\n.ac-menu button:hover, .ac-menu button.on { background: color-mix(in srgb, var(--accent) 14%, transparent); }\n.ac-spend { font-size: .78em; color: var(--text-muted); font-variant-numeric: tabular-nums; white-space: nowrap; }\n.ac-note { color: var(--text-faint); font-size: .9em; margin-left: .5em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }\n.ac-turn-cost { align-self: flex-end; font-size: .76em; color: var(--text-faint); font-variant-numeric: tabular-nums; }\n.ac-ask.menu { flex-direction: column; align-items: stretch; gap: .5em; }\n.ac-ask-head { display: flex; align-items: baseline; gap: .55em; flex-wrap: wrap; }\n.ac-ask.menu .ac-ask-q { white-space: normal; font-weight: 600; flex: 1 1 20em; }\n.ac-ask-tabs { font-size: .8em; color: var(--text-faint); }\n.ac-ask-opts { display: flex; flex-direction: column; gap: .3em; }\n.ac-ask-opt { display: flex; flex-direction: column; align-items: flex-start; gap: .1em; text-align: left; font: inherit; padding: .4em .7em; border: 1px solid var(--border); border-radius: .5em; background: var(--bg); color: var(--text); cursor: pointer; }\n.ac-ask-opt span { color: var(--text-muted); font-size: .88em; }\n.ac-ask-opt:hover:not(:disabled), .ac-ask-opt.on { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 10%, var(--bg)); }\n.ac-ask.menu > .ac-btn { align-self: flex-end; }\n.ac-asked { display: flex; flex-direction: column; gap: .6em; }\n.ac-q { border: 1px solid var(--border); border-radius: .6em; padding: .55em .75em; display: flex; flex-direction: column; gap: .35em; }\n.ac-q-head { font-size: .78em; color: var(--text-faint); text-transform: uppercase; letter-spacing: .04em; }\n.ac-q-text p { margin: 0; }\n.ac-q-opts { display: flex; flex-direction: column; gap: .3em; }\n.ac-q-opt { padding: .3em .6em; border-radius: .45em; border: 1px solid transparent; }\n.ac-q-opt .ac-q-desc { color: var(--text-muted); font-size: .9em; }\n.ac-q-opt .ac-q-desc p { margin: .1em 0 0; }\n.ac-q.answered .ac-q-opt:not(.chosen) { opacity: .55; }\n.ac-q-opt.chosen { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 10%, transparent); }\n.ac-q-opt.chosen > b::before { content: \"✓ \"; color: var(--accent); }\n.ac-q-rec { margin-left: .5em; font-size: .75em; color: var(--accent-strong, var(--accent)); text-transform: uppercase; letter-spacing: .04em; }\n.ac-q-bar { display: flex; gap: .5em; flex-wrap: wrap; align-items: center; margin-top: .45em; }\n.ac-q-own { border-left: 3px solid var(--accent); padding: .2em 0 .2em .7em; }\n.ac-report { border-left: 2px solid var(--border); padding-left: .8em; }\n.ac { container: ac / inline-size; }\n.ac-head { display: grid; grid-template-columns: minmax(0, 1fr) 15em minmax(0, 1fr); padding-right: 1.1em; }\n.ac-head > .ac-title { grid-column: 1; }\n.ac-right { grid-column: 3; display: flex; align-items: center; justify-content: flex-end; gap: .6em; flex-wrap: wrap; min-width: 0; }\n.ac-head > .ac-title b { flex: 0 1 auto; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.ac-head > .ac-title small { flex: 1 1 0; min-width: 3em; }\n@container ac (max-width: 46em) {\n  /* too narrow to keep the middle free: below the switch, the title on a row of its own and the controls under it */\n  .ac-head { grid-template-columns: minmax(0, 1fr); padding-top: 2.4em; row-gap: .35em; }\n  .ac-right { grid-column: 1; justify-content: flex-start; }\n}\n.ac .ac-input-box:focus, .ac .ac-input-box:focus-visible { outline: none; box-shadow: none; }\n", Yr = 6 << 20, Xr = 800, Zr = 6e5, Qr = 2e3, $r = (e) => !Or(e).trim();
function ei(e, t, n, r) {
	let i = Dr(), a = Z("div", "ac");
	a.tabIndex = -1;
	let o = Z("style");
	o.textContent = Jr;
	let s = Z("b", "", n.name), c = Z("small", "", ""), l = Z("button", "ac-mode", "");
	l.hidden = !0;
	let u = Z("div", "ac-meter");
	u.hidden = !0;
	let d = Z("div", "ac-controls"), f = Z("span", "ac-spend", "");
	f.hidden = !0;
	let p = Z("header", "ac-head"), m = Z("div", "ac-title");
	m.append(s, c, l);
	let h = Z("div", "ac-right");
	h.append(d, f, u), p.append(m, h);
	let g = Z("div", "ac-list"), _ = Z("div", "ac-scroll"), v = Z("button", "ac-jump", "↓ Latest");
	_.append(g);
	let y = Z("div", "ac-status");
	y.hidden = !0;
	let b = Z("span", "ac-status-text", ""), x = Z("span", "ac-status-time", ""), S = Z("button", "ac-stop", "Stop");
	S.title = "Stop the agent's turn (its Escape key, in the terminal)", y.append(Z("i", "ac-spin"), b, x, S);
	let C = Z("div", "ac-ask");
	C.hidden = !0;
	let ee = Z("div", "ac-plan-card");
	ee.hidden = !0;
	let te = Z("footer", "ac-foot");
	te.append(C, ee, y), a.append(o, p, _, v, te), e.append(a);
	let ne = typeof t.editor?.drawMath == "function" ? t.editor.drawMath : null, w = t.links;
	function re(e) {
		if (!w || !e) return null;
		let t = e.replace(/^\.\//, "").split("/").filter(Boolean);
		for (let e = 0; e < t.length; e++) {
			let n = w.resolve(t.slice(e).join("/"));
			if (n) return n;
		}
		return null;
	}
	function ie(e, n = !1) {
		let r = re(e);
		r && t.open(r, void 0, n ? { beside: !0 } : void 0);
	}
	function T(e, n = "ac-text") {
		let r = Z("div", n);
		if (r.innerHTML = i.render(Or(e)), ne) for (let e of r.querySelectorAll(".ac-math")) {
			let t = e.dataset.tex ?? "";
			e.textContent = "";
			try {
				ne(e, t, e.classList.contains("ac-display"));
			} catch {
				e.textContent = t;
			}
		}
		for (let e of r.querySelectorAll("a.internal-link")) {
			let t = e.dataset.href ?? "";
			w && !t.startsWith("#") && !w.resolve(t) && e.classList.add("is-unresolved"), e.addEventListener("click", (e) => {
				e.preventDefault(), w?.open(t);
			}), e.addEventListener("auxclick", (e) => {
				e.button === 1 && (e.preventDefault(), w?.open(t, { beside: !0 }));
			});
		}
		for (let e of r.querySelectorAll("a[href]:not(.internal-link)")) e.addEventListener("click", (n) => {
			n.preventDefault(), t.openLink(e.href);
		});
		for (let e of r.querySelectorAll(":not(pre) > code")) {
			let n = (e.textContent ?? "").trim();
			if (!/^[\w.~/-][^\s`]*\.[A-Za-z0-9]{1,8}(:\d+)?$/.test(n) || /^https?:/.test(n)) continue;
			let r = re(n.replace(/:\d+$/, ""));
			r && (e.classList.add("ac-path"), e.title = `Open ${r}`, e.addEventListener("click", () => t.open(r)), e.addEventListener("auxclick", (e) => {
				e.button === 1 && (e.preventDefault(), t.open(r, void 0, { beside: !0 }));
			}));
		}
		for (let e of r.querySelectorAll(".ac-copy")) e.addEventListener("click", () => {
			navigator.clipboard?.writeText(e.closest(".ac-code")?.querySelector("code")?.textContent ?? "").then(() => {
				e.textContent = "Copied", setTimeout(() => e.textContent = "Copy", 1200);
			});
		});
		return r;
	}
	let ae = (e) => {
		let t = new Date(e);
		return isNaN(t.getTime()) ? "" : t.toLocaleTimeString([], {
			hour: "2-digit",
			minute: "2-digit"
		});
	}, E = null, D = null, O = null, oe = /* @__PURE__ */ new Map(), k = [], A = /* @__PURE__ */ new Map(), se = "", j = null, ce = "", le = "", ue = null, M = null, de = null, fe = (e) => e >= 1e6 ? `${(e / 1e6).toFixed(1)}M` : e >= 1e3 ? `${(e / 1e3).toFixed(1)}k` : String(e), pe = (e) => e >= 1 ? `$${e.toFixed(2)}` : e >= .01 ? `$${e.toFixed(3)}` : `$${e.toFixed(4)}`;
	function me() {
		if (!E || !M || !M.requests) return;
		let e = de ?? Z("div", "ac-turn-cost");
		de = e;
		let t = M.input + M.cached, n = [`${M.requests} request${M.requests === 1 ? "" : "s"}`, pe(M.cost)];
		t > 0 && n.push(`${Math.round(M.cached / t * 100)}% from cache`), M.output && n.push(`${fe(M.output)} written`), e.textContent = n.join(" · "), e.title = `This turn: ${fe(M.input)} tokens read fresh, ${fe(M.cached)} from the cache, ${fe(M.output)} written; ${pe(M.cost)}`, E.append(e);
	}
	function he() {
		if (!E || !A.size) return;
		let e = ue ?? Z("div", "ac-changes");
		ue = e;
		let t = 0, n = 0;
		for (let e of A.values()) t += e.added, n += e.removed;
		e.replaceChildren(Z("span", "ac-changes-sum", `${A.size} file${A.size === 1 ? "" : "s"} changed`), Z("span", "add", `+${t}`), Z("span", "del", `−${n}`));
		for (let [t, n] of A) {
			let r = Z("button", "ac-chip", t.split("/").pop() ?? t);
			r.title = `${t}\n+${n.added} −${n.removed}${re(t) ? "\nClick: open it" : ""}`, r.addEventListener("click", () => ie(t)), e.append(r);
		}
		E.append(e);
	}
	function ge() {
		he(), me(), E = null, D = null, O = null, A = /* @__PURE__ */ new Map(), k = [], ue = null, M = null, de = null;
	}
	function _e() {
		return ge(), E = Z("section", "ac-turn"), g.append(E), E;
	}
	let N = () => E ?? _e();
	function ve() {
		if (!D) {
			let e = N();
			D = Z("div", "ac-rail"), e.append(D);
		}
		return D;
	}
	function ye(e) {
		let t = Mr(e.name, e.input), { verb: n, object: i } = zr(e.name, t, e.input, e.what), a = Z("div", `ac-step ${t}`), o = Z("button", "ac-step-line");
		o.append(Z("i", "ac-dot"), Z("b", "", n), Z("code", "ac-obj", i)), e.note && o.append(Z("span", "ac-note", e.note)), o.title = `${e.name}${e.what && e.what !== i ? ` — ${e.what}` : ""}${e.note ? `\n${e.note}` : ""}`;
		let s = Z("div", "ac-step-body"), c = t === "ask" ? Se(e.input) : t === "doc" ? T(Q(e.input?.plan)) : Br(t, e.input);
		c && s.append(c), a.append(o, s);
		let l = {
			row: a,
			body: s,
			kind: t,
			done: !1,
			open: t === "edit" || t === "patch" || t === "write" || t === "ask" || t === "doc",
			input: e.input
		};
		a.classList.toggle("open", l.open), o.addEventListener("click", () => {
			l.open = !l.open, a.classList.toggle("open", l.open);
		}), a.classList.add("running");
		for (let t of Pr(e.input)) {
			let e = A.get(t.path) ?? {
				added: 0,
				removed: 0
			};
			A.set(t.path, {
				added: e.added + t.added,
				removed: e.removed + t.removed
			});
		}
		if (t === "plan" && e.input && (j = e.input, Ee()), t === "read" || t === "search") {
			if (!O) {
				let e = ve(), t = Z("div", "ac-step ac-group"), n = Z("button", "ac-step-line"), r = Z("div", "ac-step-body ac-group-body");
				t.append(n, r), n.addEventListener("click", () => t.classList.toggle("open")), O = {
					row: t,
					reads: 0,
					searches: 0,
					looks: 0,
					inner: r
				}, e.append(t);
			}
			t === "search" ? O.searches++ : e.input?.command === void 0 ? O.reads++ : O.looks++;
			let n = [
				O.reads && `${O.reads} file${O.reads === 1 ? "" : "s"}`,
				O.searches && `${O.searches} search${O.searches === 1 ? "" : "es"}`,
				O.looks && `${O.looks} look${O.looks === 1 ? "" : "s"}`
			].filter(Boolean);
			O.row.firstElementChild.replaceChildren(Z("i", "ac-dot"), Z("b", "", "Explored"), Z("span", "ac-obj-plain", n.join(", "))), O.inner.append(a);
		} else O = null, ve().append(a);
		e.id && oe.set(e.id, l), k.push(l), t === "ask" && r && be(l);
	}
	function be(e) {
		if (e.done || !r) return;
		let t = Z("div", "ac-q-bar"), i = Z("button", "ac-btn", `Answer in ${n.name}`);
		i.title = `Answer in ${n.name}'s own dialog (the terminal)`, i.addEventListener("click", () => r.show()), t.append(Z("span", "ac-note", `Answer in ${n.name}'s dialog`), i), e.body.append(t);
	}
	function xe(e) {
		let t = e.for && oe.get(e.for) || k.find((e) => !e.done);
		if (!t) return;
		t.done = !0, k = k.filter((e) => e !== t), t.row.classList.remove("running"), e.error && (t.row.classList.add("failed", "open"), t.open = !0), t.kind === "ask" && t.body.querySelector(".ac-q-bar")?.remove(), t.kind === "ask" && !e.error ? Ce(t, e.text) : e.text && t.kind === "agent" && !e.error ? t.body.append(T(e.text, "ac-text ac-report")) : e.text && t.kind === "doc" && !e.error ? t.body.append(Z("div", "ac-note", e.text.split("\n")[0])) : e.text && t.kind !== "plan" && t.body.append(Hr(e.text, e.error));
		let n = t.row.closest(".ac-group");
		n && (n.classList.toggle("failed", !!n.querySelector(".ac-step.failed")), n.classList.toggle("running", !!n.querySelector(".ac-step.running")));
	}
	function Se(e) {
		let t = Z("div", "ac-asked");
		for (let n of e?.questions ?? []) {
			let e = Z("div", "ac-q");
			e.dataset.q = Q(n.question), e.dataset.id = Q(n.id);
			let r = !!(n.multiSelect ?? n.multi);
			r && (e.dataset.multi = "1"), n.header && e.append(Z("span", "ac-q-head", Q(n.header) + (r ? " · several" : ""))), e.append(T(Q(n.question), "ac-text ac-q-text"));
			let i = Z("div", "ac-q-opts");
			for (let [e, t] of (n.options ?? []).entries()) {
				let r = Z("div", "ac-q-opt");
				r.dataset.label = Q(t.label), t.value !== void 0 && Q(t.value) !== Q(t.label) && (r.dataset.value = Q(t.value)), r.dataset.k = String(e), r.append(Z("b", "", Q(t.label))), n.recommended === e && r.append(Z("span", "ac-q-rec", "recommended")), t.description && r.append(T(Q(t.description), "ac-text ac-q-desc")), i.append(r);
			}
			e.append(i), t.append(e);
		}
		return t;
	}
	function Ce(e, t) {
		let n = [...e.body.querySelectorAll(".ac-q")], r = qr(t, n.map((e) => e.dataset.q ?? ""), n.map((e) => e.dataset.id ?? ""));
		for (let e of n) {
			let t = r.get(e.dataset.q ?? "");
			if (t === void 0) continue;
			let n = [...e.querySelectorAll(".ac-q-opt")], i = t.split(", "), a = n.filter((e) => {
				let n = e.dataset.label ?? "", r = e.dataset.value ?? "";
				return t === n || t === r || i.includes(n) || r && i.includes(r);
			});
			for (let e of a) e.classList.add("chosen");
			if (e.classList.add("answered"), !a.length) {
				let n = Z("div", "ac-q-own");
				n.append(Z("span", "ac-q-head", "Your answer"), T(t.replace(/^"|"$/g, ""), "ac-text")), e.append(n);
			}
		}
		!r.size && t.trim() && e.body.append(Hr(t, !1));
	}
	let we = /* @__PURE__ */ new Set();
	function Te(e) {
		if (e.role === "user") {
			for (let t of e.blocks) if (t.kind === "text") for (let e of Ur(t.text)) {
				let t = Z("details", "ac-event" + (/fail|error|kill/i.test(e.status) ? " failed" : ""));
				t.append(Z("summary", "", e.summary)), e.detail ? t.append(T(e.detail)) : t.classList.add("bare"), O = null, D = null, N().append(t);
			}
			let t = e.blocks.filter((e) => e.kind === "image"), n = e.blocks.filter((e) => e.kind === "text").map((e) => Wr(e.text)).map((e) => t.length ? e.replace(/\[Image #\d+\]\s?/g, "").trim() : e).filter(Boolean).join("\n\n");
			if ((!n || $r(n)) && !t.length) return;
			if (e.queued) we.add(n);
			else if (we.delete(n)) return;
			let r = _e(), i = Z("div", "ac-you");
			if (t.length) {
				let e = Z("div", "ac-pics");
				for (let n of t) {
					if (!n.data) {
						e.append(Z("span", "ac-pic-gone", "a picture (too big to show here)"));
						continue;
					}
					let t = Z("img", "ac-pic");
					t.src = `data:${n.media};base64,${n.data}`, t.alt = "a picture you gave", t.addEventListener("click", () => t.classList.toggle("big")), e.append(t);
				}
				i.append(e);
			}
			n && i.append(T(n, "ac-text"));
			let a = ae(e.time);
			a && (i.title = a), r.append(i), se = e.time;
		} else if (e.role === "summary") {
			ge();
			let t = Z("details", "ac-compact");
			t.append(Z("summary", "", "The conversation was compacted to free up context")), t.append(T(e.blocks.map((e) => "text" in e ? e.text : "").join("\n\n"))), g.append(t);
		} else {
			if (e.usage) {
				let t = e.usage;
				M ??= {
					cost: 0,
					input: 0,
					cached: 0,
					output: 0,
					requests: 0
				}, M.cost += t.cost ?? 0, M.input += t.input ?? 0, M.cached += t.cached ?? 0, M.output += t.output ?? 0, M.requests++, N();
			}
			for (let t of e.blocks) {
				if (t.kind === "text") {
					if (!t.text.trim() || $r(t.text)) continue;
					O = null, D = null, N().append(T(t.text));
				} else if (t.kind === "thinking") {
					O = null, D = null;
					let e = Z("details", "ac-think");
					e.append(Z("summary", "", "Thinking"), T(t.text, "ac-text ac-think-text")), N().append(e);
				} else t.kind === "tool" ? ye(t) : t.kind === "result" && xe(t);
				le = t.kind;
			}
		}
		ce = e.role;
	}
	function Ee() {
		let e = j?.todos ?? j?.plan ?? [], t = e.filter((e) => e.status !== "completed").length;
		if (ee.hidden = !e.length || !t || !P, ee.hidden || !j) return;
		let n = Z("div", "ac-plan-head", `Plan · ${e.length - t} of ${e.length} done`);
		ee.replaceChildren(n, Vr(j));
	}
	let P = !1, De = 0, Oe = null, F = null;
	function I(e, t = !1) {
		return e ? !0 : t && Oe !== "working" || Date.now() - De > Zr ? !1 : Oe ? Oe === "working" : ce === "user" || ce === "tool" || ce === "assistant" && (le === "tool" || le === "thinking");
	}
	let ke = (e) => e.map((e) => e.trim()).reverse().find((e) => /esc to (interrupt|cancel)/i.test(e)) ?? "", Ae = (e) => e.replace(/[│╭╮╰╯─]/g, "").replace(/\s*[·(]?\s*esc to (interrupt|cancel)\)?/i, "").replace(/\s+/g, " ").trim();
	function je(e, t, r) {
		if (P && !e && (he(), me()), P = e, y.hidden = !e, a.classList.toggle("working", e), e) {
			b.textContent = t ? Ae(t) : `${n.name} is working…`;
			let e = r ?? Date.parse(se);
			if (isNaN(e)) x.textContent = "";
			else {
				let t = Math.max(0, Math.round((Date.now() - e) / 1e3));
				x.textContent = t < 60 ? `${t}s` : `${Math.floor(t / 60)}m ${t % 60}s`;
			}
		}
		Ee(), Ke();
	}
	let Me = "", Ne = (e) => !/^\s*[⎿└]/.test(e) && /do you want|allow|approve|proceed|permission/i.test(e) && /\?|\(y\/n\)|\[y\/n\]/i.test(e);
	function Pe(e) {
		let t = Gr(e), i = t ? -1 : e.findIndex(Ne), a = t ? JSON.stringify(t) : i >= 0 ? e[i] : "";
		if (a === Me || (Me = a, C.hidden = !t && i < 0, C.classList.toggle("menu", !!t), C.hidden)) return;
		let o = () => {
			let e = Z("button", "ac-btn", "Answer in the terminal");
			return e.addEventListener("click", () => r?.show()), e;
		};
		if (!t) {
			C.replaceChildren(Z("i", "ac-ask-dot"), Z("span", "ac-ask-q", Ae(e[i])), ...r ? [o()] : []);
			return;
		}
		let s = Z("div", "ac-ask-head");
		s.append(Z("i", "ac-ask-dot"), Z("span", "ac-ask-q", t.question || `${n.name} asks`)), t.tabs && s.append(Z("span", "ac-ask-tabs", t.tabs));
		let c = Z("div", "ac-ask-opts");
		for (let e of t.options) {
			let t = Z("button", `ac-ask-opt${e.on ? " on" : ""}`);
			t.append(Z("b", "", `${e.n}. ${e.label}`), ...e.hint ? [Z("span", "", e.hint)] : []), t.disabled = !r;
			let n = /type something|^other\b|tell .* differently/i.test(e.label);
			t.title = n ? "Choose it and answer in the terminal" : `Answer ${e.n} (the key ${e.n} in the terminal)`, t.addEventListener("click", () => {
				r?.keys(e.n), n && r?.show();
			}), c.append(t);
		}
		C.replaceChildren(s, c, ...r ? [o()] : []);
	}
	S.addEventListener("click", () => r?.keys(n.stopKeys ?? "\x1B")), r && n.modeKeys ? l.addEventListener("click", () => r.keys(n.modeKeys)) : l.disabled = !0;
	function Fe(e) {
		let t = e.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[-_]/g, " ").toLowerCase();
		l.hidden = !e || e === "default", l.textContent = t, l.classList.toggle("danger", /bypass|never|danger|full/i.test(e)), l.title = `What ${n.name} may do without asking: ${t}${n.modeKeys && r ? "\nClick: the next mode (as Shift+Tab in the terminal)" : ""}`;
	}
	S.hidden = !r;
	let L = [], Ie = Z("div", "ac-queue"), Le = Z("div", "ac-queue"), Re = "";
	function ze(e) {
		let t = P ? Kr(e) : null, i = t ? JSON.stringify(t) : "";
		i !== Re && (Re = i, Le.replaceChildren(...(t?.texts ?? []).map((e) => {
			let i = Z("div", "ac-queued");
			if (i.title = e, i.append(Z("span", "ac-queued-label", `Waiting in ${n.name}`), Z("span", "ac-queued-text", e)), t.sendNow && r) {
				let e = Z("button", "", "↑");
				e.title = "Send it now (into the turn that is running)", e.addEventListener("click", () => r?.keys(t.sendNow)), i.append(e);
			}
			return i;
		})));
	}
	let R = [], Be = Z("div", "ac-given");
	Be.hidden = !0;
	function z() {
		Be.hidden = !R.length, Be.replaceChildren(...R.map((e, t) => {
			let r = Z("span", "ac-given-pic");
			if (r.title = `In ${n.name}'s prompt as [Image #${t + 1}]: it goes with the next message`, e) {
				let t = Z("img");
				t.src = e, t.alt = "a picture given", r.append(t);
			} else r.textContent = `[Image #${t + 1}]`;
			return r;
		}));
	}
	let B = Z("textarea", "ac-input-box"), Ve = Z("button", "ac-send", "↑"), V = Z("div", "ac-hints");
	if (V.hidden = !0, r) {
		B.rows = 1, B.placeholder = `Message ${n.name}…`, B.title = "Enter sends · Shift+Enter: a new line · / for commands (Tab completes one)", Ve.title = "Send (Enter)";
		let e = Z("div", "ac-prompt");
		e.append(B, Ve), te.append(Le, Ie, Be, V, e);
		let i = () => {
			B.style.height = "auto", B.style.height = `${Math.min(B.scrollHeight, 220)}px`;
		};
		B.addEventListener("input", () => {
			i(), Ue();
		}), B.addEventListener("paste", (e) => {
			let a = [...e.clipboardData?.files ?? []].filter((e) => e.type.startsWith("image/")), o = !a.length && !(e.clipboardData?.getData("text/plain") ?? "");
			n.imageKeys && (a.length || o) ? (e.preventDefault(), r.keys(n.imageKeys), R.push(a[0] ? URL.createObjectURL(a[0]) : ""), z()) : a.length && (e.preventDefault(), We(a).then((e) => {
				let t = B.selectionStart ?? B.value.length, n = e.map((e) => `${e} `).join("");
				B.setRangeText(n, t, B.selectionEnd ?? t, "end"), i(), B.focus();
			}, (e) => {
				t.toast("The picture was not pasted", e instanceof Error ? e.message : String(e), "error");
			}));
		}), B.addEventListener("keydown", (e) => {
			if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
				e.preventDefault();
				let t = V.querySelector(".on");
				if (!V.hidden && t) {
					B.value = `${t.dataset.cmd} `, V.hidden = !0, i();
					return;
				}
				a();
			} else if (e.key === "Tab" && !e.shiftKey && !V.hidden) {
				e.preventDefault();
				let t = V.querySelector(".on") ?? V.querySelector("button");
				t && (B.value = `${t.dataset.cmd} `, V.hidden = !0, i());
			} else if (e.key === "Escape") V.hidden ? P && (r.keys(n.stopKeys ?? "\x1B"), e.preventDefault()) : (V.hidden = !0, e.preventDefault());
			else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !V.hidden) {
				e.preventDefault();
				let t = [...V.querySelectorAll("button")], n = t.findIndex((e) => e.classList.contains("on"));
				t[n]?.classList.remove("on"), t[(n + (e.key === "ArrowDown" ? 1 : t.length - 1)) % t.length]?.classList.add("on");
			}
		}), Ve.addEventListener("click", a);
		function a() {
			let e = B.value.trim(), t = R.length;
			if (t) {
				for (let e of R) e && URL.revokeObjectURL(e);
				R.length = 0, z();
			}
			e ? (B.value = "", i(), V.hidden = !0, e.startsWith("/") ? P ? (L.push(e), H()) : r.submit(e) : P && !n.send && (!n.queues || !C.hidden) ? (L.push(e), H()) : He(e, P)) : t && r.keys("\r");
		}
	} else Ve.remove();
	function He(e, t) {
		n.send ? n.send(e, t).catch(() => !1).then((n) => {
			n || (t && P ? (L.push(e), H()) : r?.submit(e));
		}) : r?.submit(e);
	}
	function Ue() {
		let e = /^\/(\S*)$/.exec(B.value), t = n.commands ?? [];
		if (!e || !t.length) {
			V.hidden = !0;
			return;
		}
		let r = t.filter((t) => t.name.startsWith(e[1])).slice(0, 8);
		V.hidden = !r.length, V.replaceChildren(...r.map((e, t) => {
			let n = Z("button", t === 0 ? "on" : "");
			return n.dataset.cmd = `/${e.name}`, n.append(Z("b", "", `/${e.name}`), Z("span", "", e.hint ?? "")), n.addEventListener("mousedown", (e) => e.preventDefault()), n.addEventListener("click", () => {
				B.value = `/${e.name} `, V.hidden = !0, B.focus();
			}), n;
		}));
	}
	async function We(e) {
		let n = t.version >= 40 ? await t.vaultRoot() : "", r = [];
		for (let [i, a] of e.entries()) {
			let e = (a.type.split("/")[1] || "png").replace("jpeg", "jpg").replace("svg+xml", "svg"), o = `.atlas/cache/agent-pictures/${(/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-")}-${i}.${e}`;
			await t.writeBytes(o, a), r.push(n ? `${n}/${o}` : o);
		}
		return r;
	}
	function H() {
		Ie.replaceChildren(...L.map((e, t) => {
			let n = Z("div", "ac-queued");
			n.append(Z("span", "ac-queued-label", "Waiting to send"), Z("span", "ac-queued-text", e));
			let i = Z("button", "", "↑");
			i.title = "Send it now (into the turn that is running)", i.addEventListener("click", () => {
				L.splice(t, 1), H(), r?.submit(e);
			});
			let a = Z("button", "", "✕");
			return a.title = "Take it back into the box", a.addEventListener("click", () => {
				L.splice(t, 1), H(), B.value = B.value ? `${B.value}\n${e}` : e, B.focus();
			}), n.append(i, a), n;
		}));
	}
	let Ge = 0;
	function Ke() {
		P || !L.length || !r ? (clearTimeout(Ge), Ge = 0) : Ge ||= window.setTimeout(() => {
			Ge = 0, !P && L.length && r && (r.submit(L.splice(0, L.length).join("\n\n")), H());
		}, Qr);
	}
	let qe = "", U = null, Je = () => {
		U?.remove(), U = null;
	};
	function Ye(e) {
		let t = JSON.stringify(e.map((e) => [
			e.id,
			e.label,
			e.value,
			e.title,
			e.choices?.map((e) => e.value + e.hint)
		]));
		t !== qe && (qe = t, Je(), d.replaceChildren(...e.map((e) => {
			let t = Z("button", `ac-ctl${e.choices ? " menu" : ""}`, e.label);
			return t.title = e.title ?? "", t.dataset.id = e.id, t.addEventListener("click", (n) => {
				if (n.stopPropagation(), !e.choices) {
					t.disabled = !0, Promise.resolve(e.run()).finally(() => t.disabled = !1);
					return;
				}
				if (U) {
					Je();
					return;
				}
				let r = Z("div", "ac-menu");
				r.setAttribute("role", "menu");
				for (let n of e.choices) {
					let i = Z("button", n.value === (e.value ?? e.label) || n.label === e.label ? "on" : "");
					i.setAttribute("role", "menuitem"), i.append(Z("b", "", n.label), ...n.hint ? [Z("span", "", n.hint)] : []), i.addEventListener("click", () => {
						Je(), t.textContent = n.label, e.run(n.value);
					}), r.append(i);
				}
				let i = t.getBoundingClientRect(), o = a.getBoundingClientRect();
				r.style.top = `${i.bottom - o.top + 4}px`, a.append(r), r.style.left = `${Math.max(8, Math.min(i.left - o.left, o.width - r.offsetWidth - 8))}px`, U = r;
			}), t;
		})));
	}
	a.addEventListener("click", (e) => {
		U && !U.contains(e.target) && Je();
	}), a.addEventListener("keydown", (e) => {
		e.key === "Escape" && U && (Je(), e.stopPropagation());
	});
	let Xe = 0, Ze = () => _.scrollHeight - _.scrollTop - _.clientHeight < 80, Qe = () => {
		_.scrollTop = _.scrollHeight, Xe = 0, v.classList.remove("on");
	}, W = !0;
	_.addEventListener("scroll", () => {
		W = Ze(), W && (Xe = 0, v.classList.remove("on"));
	}, { passive: !0 }), v.addEventListener("click", Qe);
	let $e = new ResizeObserver(() => {
		W && (_.scrollTop = _.scrollHeight);
	});
	$e.observe(g);
	let et = 0, tt = !1, nt = !1, rt = "", G = () => a.isConnected && a.offsetParent !== null;
	function it() {
		et = 0, ge(), g.replaceChildren(), oe.clear(), j = null, ce = "", le = "", Oe = null, F = null;
	}
	async function at(e) {
		let t = et === 0, i = await n.read(et, t && !tt ? Yr : 0, t ? 0 : e);
		if (!nt) {
			if (rt && i.id && i.id !== rt) return rt = i.id, it(), at(0);
			if (rt = i.id || rt, i.restart && it(), t && i.skipped > 0) {
				let e = Z("button", "ac-btn ac-earlier", `Show the earlier part (${(i.skipped / 1048576).toFixed(1)} MB)`);
				e.addEventListener("click", () => {
					tt = !0, it();
				}), g.append(e);
			}
			if (i.entries.length) {
				let e = W;
				for (let e of i.entries) Te(e);
				t || (De = Date.now()), e || t ? requestAnimationFrame(Qe) : (Xe += i.entries.length, v.textContent = `↓ ${Xe} new`, v.classList.add("on"));
			} else t && (De = i.length ? Date.now() - Zr / 2 : 0);
			if (t && i.modified && (De = i.modified), t && g.querySelector(".ac-empty")?.remove(), g.querySelector(".ac-turn, .ac-compact") ? g.querySelector(".ac-empty")?.remove() : g.append(Z("div", "ac-empty", `Nothing said in this conversation yet.${r ? " Write below to start." : ""}`)), et = i.size, i.model && (c.textContent = i.model), i.title && (s.textContent = i.title, s.title = n.name), typeof i.cost == "number" && i.cost > 0 && (f.hidden = !1, f.textContent = pe(i.cost), f.title = `What this conversation has cost so far: ${pe(i.cost)}`), i.live && (F = i.live, K()), n.controls && Ye(n.controls(i)), i.turn && (Oe = i.turn), i.mode && Fe(i.mode), typeof i.context == "number") {
				u.hidden = !1;
				let e = Math.round(i.context * 100);
				u.replaceChildren(Z("span", "", `${e}%`), Object.assign(Z("i"), { style: `--w:${Math.min(100, e)}%` })), u.title = `Context used: ${e}% of the window${e >= 80 ? " — the agent will compact soon" : ""}`, u.classList.toggle("high", e >= 80);
			}
			if (!P && (F ? !F.working : !I(!1)) && (he(), me()), i.more) return at(0);
		}
	}
	async function ot() {
		for (; !nt;) if (!G()) await new Promise((e) => setTimeout(e, 500));
		else try {
			await at(Xr), c.classList.remove("error");
		} catch (e) {
			c.textContent = `Not read: ${e.message ?? e}`, c.classList.add("error"), await new Promise((e) => setTimeout(e, 2e3));
		}
	}
	let st = !1;
	function K() {
		if (nt || !G()) return;
		let e = r?.screen(40) ?? [];
		if (F) je(F.working, F.text ?? "", F.since);
		else {
			let t = ke(e.slice(-14));
			je(I(!!t, e.length > 0), t);
		}
		Pe(e), ze(e);
	}
	let ct = setInterval(() => {
		if (nt) return;
		let e = G();
		e && !st && W && requestAnimationFrame(Qe), st = e, e && K();
	}, 300);
	return ot(), queueMicrotask(() => (r ? B : a).focus({ preventScroll: !0 })), () => {
		nt = !0, clearInterval(ct), clearTimeout(Ge), $e.disconnect(), a.remove();
	};
}
// ui/src/lib/agent-chat/profiles.ts
function ti(e) {
	let t = e.indexOf("@");
	return t < 0 ? [e, ""] : [e.slice(0, t), e.slice(t + 1).trim()];
}
function ni(e, t, n) {
	let r = t ? e[t] : void 0, i = n && Array.isArray(r) ? r.find((e) => String(e?.name ?? "").trim() === n) : void 0;
	if (!i) return e;
	let a = { ...e };
	for (let [e, t] of Object.entries(i)) {
		let n = typeof t == "string" && !t.trim() || Array.isArray(t) && !t.length || t == null;
		e !== "name" && !n && (a[e] = t);
	}
	return a;
}
// plugins/beta/omp/ui/src/ask-form.ts
function ri(e) {
	if (typeof e != "string" || !/<(form|fieldset|input|select|textarea)\b/i.test(e)) return null;
	let t = new DOMParser().parseFromString(e, "text/html"), n = t.querySelector("form") ?? t.body;
	if (!n) return null;
	let r = [...n.querySelectorAll("fieldset")], i = r.length ? r : [n], a = [], o = 0;
	for (let e of i) {
		let t = e.querySelector("legend")?.textContent?.trim() ?? "", n = /* @__PURE__ */ new Map(), r = [], i = (e) => (r.push(e), e);
		for (let r of e.querySelectorAll("input, select, textarea")) {
			let e = r.tagName.toLowerCase(), a = r.getAttribute("name") || "";
			if (e === "input") {
				let e = (r.getAttribute("type") || "text").toLowerCase();
				if (e === "radio" || e === "checkbox") {
					let s = a || `q${o}`, c = n.get(s);
					c || (c = i({
						id: s,
						question: t,
						multi: e === "checkbox",
						recommended: 0,
						options: []
					}), n.set(s, c));
					let l = ii(r) || r.getAttribute("value") || `Option ${c.options.length + 1}`;
					r.hasAttribute("checked") && !c.multi && (c.recommended = c.options.length), c.options.push({
						label: l,
						value: r.getAttribute("value") ?? l
					});
					continue;
				}
				i({
					id: a || `q${o++}`,
					question: t || ii(r),
					multi: !1,
					recommended: 0,
					options: []
				});
			} else if (e === "select") {
				let e = i({
					id: a || `q${o++}`,
					question: t,
					multi: r.hasAttribute("multiple"),
					recommended: 0,
					options: []
				});
				for (let t of r.querySelectorAll("option")) t.hasAttribute("selected") && !e.multi && (e.recommended = e.options.length), e.options.push({
					label: (t.textContent || t.getAttribute("value") || "").trim(),
					value: t.getAttribute("value") ?? (t.textContent || "").trim()
				});
			} else i({
				id: a || `q${o++}`,
				question: t,
				multi: !1,
				recommended: 0,
				options: []
			});
		}
		a.push(...r);
	}
	let s = [...n.children].filter((e) => e.tagName.toLowerCase() === "p").map((e) => e.textContent?.trim()).filter(Boolean);
	return s.length && a.length && (a[0].question = [a[0].question, ...s].filter(Boolean).join("\n\n")), a.length ? a : null;
}
function ii(e) {
	let t = e.closest("label");
	if (t) {
		let e = t.cloneNode(!0);
		return e.querySelectorAll("input, select, textarea").forEach((e) => e.remove()), (e.textContent || "").replace(/\s+/g, " ").trim();
	}
	let n = e.getAttribute("id");
	return ((n ? e.ownerDocument?.querySelector(`label[for="${CSS.escape(n)}"]`) : null)?.textContent || "").replace(/\s+/g, " ").trim();
}
// plugins/beta/omp/ui/src/view.ts
function ai(e) {
	for (let t of e.entries ?? []) for (let e of t.blocks ?? []) if (e.kind === "tool" && e.name === "ask" && e.input && typeof e.input.html == "string" && !Array.isArray(e.input.questions)) {
		let t = ri(e.input.html);
		t && (e.input = {
			...e.input,
			questions: t
		});
	}
	return e;
}
var oi = [
	["new", "start a new conversation"],
	["resume", "go back to an earlier conversation"],
	["compact", "summarise the conversation to free context"],
	["model", "choose the model"],
	["settings", "omp's settings"],
	["tree", "the conversation's branches"],
	["fork", "branch from an earlier message"],
	["export", "save the conversation as HTML"],
	["share", "share the conversation by link"],
	["copy", "copy the last answer"],
	["session", "this session's file, tokens and cost"],
	["hotkeys", "omp's keys"],
	["login", "sign in to a provider"],
	["reload", "reload extensions and skills"]
];
async function si(e, t) {
	let n = t.pane?.terminal, r = {};
	try {
		r = JSON.parse(t.arg ?? "{}") ?? {};
	} catch {}
	let i = ni(t.plugin.settings, "profiles", ti(n?.agent ?? "")[1]), a = r.id ?? "", o = r.tab || "";
	!o && !a && (a = (await t.helper.call("conversations", { settings: i }).catch(() => null))?.list?.[0]?.id ?? "");
	let s = async (e, n = {}) => o ? !!(await t.helper.call("control", {
		tab: o,
		cmd: e,
		...n,
		settings: i
	}).catch(() => null))?.ok : !1, c = (e) => e.split("/").pop() ?? e;
	return ei(e, t, {
		name: "omp",
		stopKeys: "\x1B",
		commands: oi.map(([e, t]) => ({
			name: e,
			hint: t
		})),
		read: async (e, n, r) => !o && !a ? {
			id: "",
			size: 0,
			length: 0,
			skipped: 0,
			restart: !1,
			more: !1,
			entries: []
		} : ai(await t.helper.call("transcript", {
			...o ? { tab: o } : { id: a },
			settings: i,
			from: e,
			tail: n,
			wait: r
		}, { timeout: 30 })),
		send: n && o ? (e) => s("prompt", { text: e }) : void 0,
		controls: (e) => {
			let t = e.omp;
			if (!t?.bridge || !n) return [];
			let r = [];
			return t.models?.length && r.push({
				id: "model",
				label: c(t.model ?? "model"),
				value: t.model,
				title: `The model: ${t.model ?? "?"}\nClick: another of the models omp may use`,
				choices: t.models,
				run: (e) => void s("model", { value: e })
			}), t.levels?.length && r.push({
				id: "thinking",
				label: t.thinking || "thinking",
				value: t.thinking,
				title: "How hard the model thinks (omp's thinking level)",
				choices: t.levels.map((e) => ({
					value: e,
					label: e
				})),
				run: (e) => void s("thinking", { value: e })
			}), r.push({
				id: "compact",
				label: "Compact",
				title: "Compact the conversation now (omp's /compact): frees context, keeps the task",
				run: async () => {
					await s("compact");
				}
			}), r;
		}
	}, n);
}
export { si as default };
