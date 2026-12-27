<script module lang="ts">
  // The menus open now, the last on top (a submenu over its menu): only the top one takes the keys.
  const stack: HTMLElement[] = [];
</script>

<script lang="ts">
  import { closable } from "../lib/back";
  import { superOf } from "../lib/keys";
  // The one right-click menu (tabs, files, pins, blocks, tables). Rows may carry an icon and a shortcut hint, and a
  // faint second line (`detail`) that says what the row does; a row with `items` opens a submenu (hover, click, → or
  // Enter; ← or Esc closes it). `head` names what the menu is about (a file: its name, its folder). Keys: arrows /
  // Home / End move, typing filters the rows (a submenu's rows too, as "Parent › row") and Enter runs the first match,
  // Backspace takes a letter back, Esc clears the filter then closes. Placed from its measured size, so it never
  // leaves the window (it flips above / left of the pointer when there is no room).
  import Icon from "./Icon.svelte";
  import Self from "./ContextMenu.svelte";
  import type { MenuHead, MenuItem } from "../lib/menu";
  let { x, y, items, head, onclose, onchosen = onclose, xAlt, nested = false }: {
    x: number; y: number; items: MenuItem[]; head?: MenuHead; onclose: () => void;
    /** A row was chosen: every menu of the chain closes, not only the submenu it was in. */
    onchosen?: () => void;
    /** A submenu: where it goes when there is no room at `x` (left of its row). */
    xAlt?: number;
    nested?: boolean;
  } = $props();
  let menu = $state<HTMLDivElement>();
  let at = $state<{ left: number; top: number } | null>(null); // null until measured: no flash at the wrong place
  const EDGE = 6;
  type Cmd = Exclude<MenuItem, "sep" | { info: string }>;
  const isCmd = (it: MenuItem): it is Cmd => it !== "sep" && !("info" in it);
  const hasSub = (it: Cmd): it is Cmd & { items: MenuItem[] } => "items" in it && Array.isArray(it.items);

  // --- typing filters -------------------------------------------------------------------------------------------
  let q = $state("");
  /** While filtering: every command row whose words match, a submenu's own rows flattened in ("Copy › Copy path"). */
  const shown = $derived.by((): MenuItem[] => {
    if (!q) return items;
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const hit = (s: string) => words.every((w) => s.toLowerCase().includes(w));
    const out: MenuItem[] = [];
    for (const it of items) {
      if (!isCmd(it)) continue;
      if (hasSub(it)) {
        for (const c of it.items) if (isCmd(c) && !hasSub(c) && hit(`${it.label} ${c.label} ${c.detail ?? ""}`)) out.push({ ...c, label: `${it.label} › ${c.label}` });
      } else if (hit(`${it.label} ${it.detail ?? ""}`)) out.push(it);
    }
    return out;
  });
  const icons = $derived(shown.some((it) => it !== "sep" && "icon" in it && it.icon));

  // --- the submenu ----------------------------------------------------------------------------------------------
  let sub = $state<{ x: number; xAlt: number; y: number; items: MenuItem[]; row: HTMLElement } | null>(null);
  let subTimer: ReturnType<typeof setTimeout> | undefined;
  function openSub(row: HTMLElement, it: Cmd & { items: MenuItem[] }, focusIt = false): void {
    clearTimeout(subTimer);
    const r = row.getBoundingClientRect();
    sub = { x: r.right - 2, xAlt: r.left + 2, y: r.top - 5, items: it.items, row };
    if (focusIt) requestAnimationFrame(() => document.querySelector<HTMLButtonElement>(".menu.nested button:not(:disabled)")?.focus());
  }
  function closeSub(refocus = false): void {
    clearTimeout(subTimer);
    const row = sub?.row;
    sub = null;
    if (refocus) row?.focus();
  }
  /** The pointer on a row: a submenu row opens its menu after a moment, any other row closes an open one. */
  function hover(e: MouseEvent, it: Cmd): void {
    const row = e.currentTarget as HTMLButtonElement;
    row.focus();
    clearTimeout(subTimer);
    if (hasSub(it)) { if (sub?.row !== row) subTimer = setTimeout(() => openSub(row, it), 120); }
    else if (sub) subTimer = setTimeout(() => closeSub(), 200);
  }
  function choose(e: MouseEvent | KeyboardEvent, it: Cmd): void {
    if (hasSub(it)) { openSub(e.currentTarget as HTMLElement, it, e instanceof KeyboardEvent); return; }
    onchosen();
    it.run();
  }

  $effect(() => closable(onclose)); // a phone's Back closes it (lib/back.ts)
  const rows = () => Array.from(menu?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)") ?? []);
  function move(to: (i: number, n: number) => number): void {
    const r = rows();
    if (r.length) r[to(r.indexOf(document.activeElement as HTMLButtonElement), r.length)]?.focus();
  }
  // a new filter: the first match takes the focus (Enter runs it)
  $effect(() => { void shown; if (q) { closeSub(); requestAnimationFrame(() => rows()[0]?.focus()); } });
  $effect(() => {
    if (!menu) return;
    const me = menu;
    const w = menu.offsetWidth, h = menu.offsetHeight;
    const room = x + w + EDGE <= innerWidth;
    at = {
      left: Math.max(EDGE, room ? x : xAlt !== undefined ? xAlt - w : x - w),
      top: Math.max(EDGE, y + h + EDGE > innerHeight ? Math.min(nested ? innerHeight - h - EDGE : y - h, innerHeight - h - EDGE) : y),
    };
    if (!nested) rows()[0]?.focus();
    stack.push(me);
    // a press outside every menu closes it, and so does one in a menu under it (another row was chosen there); one in
    // its own submenu, or that one's, leaves it: closed, the row pressed would be gone before its click
    const close = (e: Event) => {
      const pressed = (e.target as Element).closest?.<HTMLElement>(".menu");
      if (!pressed || stack.indexOf(pressed) < stack.indexOf(me)) onclose();
    };
    const key = (e: KeyboardEvent) => {
      // the keys are the menu's that holds the focus (a submenu hovered open has not got it yet), else the top one's
      const inMenu = (document.activeElement as Element | null)?.closest?.(".menu");
      if (inMenu ? inMenu !== menu : stack.at(-1) !== me) return;
      const steps: Record<string, (i: number, n: number) => number> = { ArrowDown: (i, n) => (i + 1) % n, ArrowUp: (i, n) => (i - 1 + n) % n, Home: () => 0, End: (_, n) => n - 1 };
      const focused = document.activeElement as HTMLButtonElement | null;
      if (e.key === "Escape" && q) q = "";
      else if (e.key === "Escape" || e.key === "Tab") onclose();
      else if (e.key === "ArrowLeft" && nested) onclose();
      else if (e.key === "ArrowRight" && focused?.dataset.sub !== undefined) focused.click();
      else if (steps[e.key]) move(steps[e.key]);
      else if (e.key === "Backspace" && q) q = q.slice(0, -1);
      else if (e.key.length === 1 && !e.ctrlKey && !superOf(e) && !e.altKey && (e.key !== " " || q)) q += e.key;
      else return; // Enter and Space reach the focused row
      e.preventDefault();
      e.stopPropagation();
    };
    window.addEventListener("mousedown", close, true);
    window.addEventListener("keydown", key, true);
    if (!nested) window.addEventListener("blur", onclose);
    return () => {
      stack.splice(stack.indexOf(me), 1);
      clearTimeout(subTimer);
      window.removeEventListener("mousedown", close, true);
      window.removeEventListener("keydown", key, true);
      window.removeEventListener("blur", onclose);
    };
  });
</script>

<div class="menu" class:nested role="menu" bind:this={menu} class:placed={at} style:left="{at?.left ?? x}px" style:top="{at?.top ?? y}px">
  {#if head && !q}
    <div class="head">
      {#if head.icon}<span class="head-ic"><Icon name={head.icon} size={16} /></span>{/if}
      <span class="head-t"><b title={head.title}>{head.title}</b>{#if head.detail}<small title={head.detail}>{head.detail}</small>{/if}</span>
    </div>
    <div class="sep" role="separator"></div>
  {/if}
  {#if q}
    <div class="filter" aria-live="polite"><Icon name="search" size={12} /><span class="typed">{q}</span><span class="count">{shown.length || "nothing matches"}</span></div>
  {/if}
  {#each shown as it, i (i)}
    {#if it === "sep"}{#if i > 0 && shown[i - 1] !== "sep" && i < shown.length - 1}<div class="sep" role="separator"></div>{/if}
    {:else if "info" in it}
      <!-- a line that explains (what a chip means, a state), not a choice: readable, wrapping, never focused -->
      <div class="info">{#if icons}<span class="ic">{#if it.icon}<Icon name={it.icon} size={14} />{/if}</span>{/if}<span><b>{it.info}</b>{#if it.detail}<small>{it.detail}</small>{/if}</span></div>
    {:else}
      <button role="menuitem" class:danger={it.danger} class:open={sub && hasSub(it) && sub.items === it.items} disabled={it.disabled} data-label={it.label}
        data-sub={hasSub(it) ? "" : undefined} aria-haspopup={hasSub(it) ? "menu" : undefined}
        onmouseenter={(e) => hover(e, it)} onclick={(e) => choose(e, it)}>
        {#if icons}<span class="ic">{#if it.icon}<Icon name={it.icon} size={14} />{/if}</span>{/if}
        <span class="label">{it.label}{#if it.detail}<small>{it.detail}</small>{/if}</span>
        {#if hasSub(it)}<span class="more"><Icon name="chevron" size={12} /></span>{:else if it.hint}<kbd>{it.hint}</kbd>{/if}
      </button>
    {/if}
  {/each}
</div>
<!-- beside the menu, not in it: a fixed child of a scrolled or animated box would be placed by that box -->
{#if sub}<Self x={sub.x} xAlt={sub.xAlt} y={sub.y} items={sub.items} nested onclose={() => closeSub(true)} {onchosen} />{/if}

<style>
  .menu { position: fixed; z-index: 90; min-width: 220px; max-width: min(380px, calc(100vw - 12px)); max-height: calc(100vh - 12px); overflow-y: auto; padding: 5px;
    background: var(--bg-elev); border: 1px solid var(--border-strong); border-radius: 10px; box-shadow: var(--shadow-pop); opacity: 0; }
  .menu.nested { z-index: 91; }
  .menu.placed { opacity: 1; animation: pop .09s ease-out; } /* opacity, not visibility: a hidden row cannot take the focus */
  @keyframes pop { from { opacity: 0; translate: 0 -3px; } }
  @media (prefers-reduced-motion: reduce) { .menu.placed { animation: none; } }
  :global(html[data-motion="off"]) .menu.placed { animation: none; }
  .head { display: flex; align-items: center; gap: 9px; padding: 6px 10px 5px; min-width: 0; }
  .head-ic { flex: none; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 7px; background: var(--accent-soft, var(--bg-hover)); color: var(--accent); }
  .head-t { min-width: 0; display: flex; flex-direction: column; }
  .head-t b { font-weight: 600; color: var(--heading, var(--text)); font-size: calc(13px * var(--ui-scale, 1)); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .head-t small { color: var(--text-faint); font-size: calc(11.5px * var(--ui-scale, 1)); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; direction: rtl; text-align: left; } /* a long folder keeps its end */
  .filter { display: flex; align-items: center; gap: 7px; padding: 4px 10px 6px; color: var(--text-muted); font-size: calc(12px * var(--ui-scale, 1)); border-bottom: 1px solid var(--border); margin-bottom: 4px; }
  .filter .typed { color: var(--text); font-weight: 600; }
  .filter .count { margin-left: auto; color: var(--text-faint); }
  button { display: flex; align-items: center; gap: 10px; width: 100%; min-height: calc(28px * var(--ui-scale, 1)); padding: 4px 10px; border-radius: 6px; text-align: left; color: var(--text); font-size: calc(13px * var(--ui-scale, 1)); }
  button:focus, button:focus-visible, button.open { background: var(--accent-soft, var(--bg-hover)); outline: none; }
  button:focus .ic, button.open .ic { color: var(--accent); }
  button:disabled { color: var(--text-faint); opacity: .7; }
  button:disabled .ic { opacity: .6; }
  .ic { width: 16px; height: 16px; flex: none; display: grid; place-items: center; color: var(--text-muted); }
  .label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  small { display: block; overflow: hidden; text-overflow: ellipsis; color: var(--text-faint); font-size: .86em; }
  .danger, .danger .ic { color: var(--red); }
  .danger:focus { background: color-mix(in srgb, var(--red) 13%, transparent); }
  .danger:focus .ic { color: var(--red); }
  .more { flex: none; display: grid; place-items: center; color: var(--text-faint); margin-left: 8px; }
  kbd { flex: none; color: var(--text-faint); font-family: var(--font-mono); font-size: .8em; margin-left: 14px; padding: 0 5px; border: 1px solid var(--border); border-radius: 4px; background: var(--bg-app, transparent); line-height: 1.6; }
  .info { display: flex; align-items: flex-start; gap: 10px; padding: 5px 10px; color: var(--text); font-size: calc(13px * var(--ui-scale, 1)); }
  .info b { font-weight: 600; }
  .info small { white-space: normal; color: var(--text-muted); line-height: 1.35; margin-top: 1px; }
  .info .ic { margin-top: 2px; }
  .sep { height: 1px; background: var(--border); margin: 4px 8px; }
  /* a finger, not a pointer */
  :global(html.phone) button { min-height: 44px; font-size: 15px; padding: 8px 12px; }
  :global(html.phone) .ic { width: 18px; height: 18px; }
</style>
