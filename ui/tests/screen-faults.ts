/** What is wrong with the screen as it stands, one line a fault: the window scrolling sideways, a control outside the
 *  window or lying under something else, words cut with nothing to say so, a button with no name. Runs in the page. */
export function screenFaults(): string[] {
  const out = new Set<string>();
  const W = innerWidth, H = innerHeight;
  const name = (e: Element) => {
    const label = (e.getAttribute("aria-label") || e.textContent || e.getAttribute("title") || "").trim().replace(/\s+/g, " ").slice(0, 40);
    return `${e.tagName.toLowerCase()}.${[...e.classList].filter((c) => !c.startsWith("svelte-")).slice(0, 2).join(".")}${label ? ` “${label}”` : ""}`;
  };
  const seen = (e: Element) => (e as HTMLElement).checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) ?? true;
  /** the part of `e` its scrolling or clipping ancestors leave in sight */
  const inSight = (e: Element) => {
    const r = e.getBoundingClientRect();
    let [l, t, x, b] = [r.left, r.top, r.right, r.bottom], scrolls = false;
    for (let p = e.parentElement; p; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (s.overflowX === "visible" && s.overflowY === "visible") continue;
      const q = p.getBoundingClientRect();
      if (/auto|scroll/.test(s.overflowX)) scrolls = true;
      if (s.overflowX !== "visible") { l = Math.max(l, q.left); x = Math.min(x, q.right); }
      if (s.overflowY !== "visible") { t = Math.max(t, q.top); b = Math.min(b, q.bottom); }
    }
    return { l, t, x, b, r, scrolls };
  };
  for (const e of [document.documentElement, document.body, ...document.querySelectorAll(".main, .dock-wrap, .dock, .dv-dockview, .dv-grid-view, .dv-view")])
    if (e.scrollWidth > e.clientWidth + 1 && e.clientWidth) out.add(`sideways: ${name(e).slice(0, 40)} ${e.scrollWidth} in ${e.clientWidth}`);
  for (const e of document.querySelectorAll("button, a[href], input, select, textarea, [role=button], [role=tab]")) {
    if (!seen(e)) continue;
    const { l, t, x, b, r, scrolls } = inSight(e);
    if (r.width < 2 || r.height < 2) continue;
    if (e.tagName === "BUTTON" && !(e.textContent?.trim() || e.getAttribute("aria-label") || e.getAttribute("title") || e.getAttribute("aria-labelledby"))) out.add(`no name: ${name(e)}`);
    if (!scrolls && (r.right > W + 2 || r.left < -2) && b > 0 && t < H) { out.add(`outside the window: ${name(e)}`); continue; }
    // cut across by a box that does not scroll: what is missing cannot be reached
    if (!scrolls && x - l > 0 && r.width - (x - l) > 4 && b - t > 4) out.add(`cut off: ${name(e)}`);
    if (x - l < 6 || b - t < 6) continue; // scrolled out of sight
    const top = document.elementFromPoint((l + x) / 2, (t + b) / 2);
    if (top?.closest(".toast")) continue; // a notice passes by
    if (top?.closest(".scrim, [role=dialog], [role=menu]") && !e.closest(".scrim, [role=dialog], [role=menu]")) continue; // a box open over the page: meant
    if (top && top !== e && !e.contains(top) && !top.contains(e) && getComputedStyle(e).pointerEvents !== "none") out.add(`covered: ${name(e)} by ${name(top)}`);
  }
  for (const e of document.querySelectorAll<HTMLElement>("body *")) {
    if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim()) || e.closest("svg, .xterm, .cm-editor, .katex, mjx-container, option, select")) continue;
    const s = getComputedStyle(e);
    if (s.overflowX === "visible" && s.overflowY === "visible") continue;
    const wide = /hidden|clip/.test(s.overflowX) && e.scrollWidth > e.clientWidth + 1 && s.textOverflow !== "ellipsis";
    const tall = /hidden|clip/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 4 && s.webkitLineClamp === "none" && !s.maskImage.includes("gradient");
    if ((wide || tall) && e.clientWidth > 4 && seen(e)) out.add(`words cut: ${name(e)}`);
  }
  return [...out];
}
