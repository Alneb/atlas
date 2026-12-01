// plugins/beta/mermaid/ui/src/main.ts
var e = null, t = "", n = 0;
async function r() {
	let n = await (e ??= import("./ui-lib/mermaid.core.js").then((e) => e.default)), r = document.documentElement.dataset.theme === "light" ? "default" : "dark";
	return r !== t && (n.initialize({
		startOnLoad: !1,
		securityLevel: "strict",
		theme: r,
		fontFamily: "var(--font-ui, sans-serif)"
	}), t = r), n;
}
function i(e, t, n = !1) {
	e.replaceChildren();
	let r = document.createElement(n ? "pre" : "p");
	r.textContent = t, r.style.cssText = n ? "margin:0;padding:8px 10px;white-space:pre-wrap;color:var(--red);font:12px var(--font-mono);border:1px solid var(--border);border-radius:var(--radius-sm)" : "margin:0;color:var(--text-faint);font-size:.9em", e.append(r);
}
function a(e) {
	e.editor.registerFence("mermaid", (e, t) => {
		let a = !1;
		return e.classList.add("atlas-mermaid"), e.style.cssText = "overflow-x:auto;text-align:center", i(e, "Drawing the diagram…"), (async () => {
			try {
				let i = await r();
				await i.parse(t.source);
				let { svg: o } = await i.render(`atlas-mermaid-${++n}`, t.source);
				if (a) return;
				e.innerHTML = o;
				let s = e.querySelector("svg");
				s && (s.style.maxWidth = "100%");
			} catch (t) {
				a || i(e, `Mermaid: ${t?.message ?? String(t)}`, !0);
			}
		})(), () => {
			a = !0;
		};
	});
}
export { a as register };
