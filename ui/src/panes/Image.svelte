<script lang="ts">
  // Image viewer: fetched through the API (header-guarded) as a blob URL. Fit by default — a picture much taller than
  // the frame (a long screenshot, a scanned page strip) fits its width instead, from its top, and the wheel scrolls
  // down it like a page; Ctrl+wheel (a touchpad pinch arrives as one: atlas-app pinch_to_wheel) zooms around the
  // pointer, the wheel or a drag pans, a double-click goes fit ⇄ 100 %. A pan never takes the picture out of the frame:
  // a side smaller than the frame stays centred, a bigger one keeps its edges at the frame's (`clamped`).
  import { onMount } from "svelte";
  import { blobUrl } from "../lib/raw";
  import { wheelPixels, wheelXY } from "../lib/wheel";
  import { attachTouchPinch } from "../lib/touch-pinch";
  import type { PaneProps } from "../lib/pane-host";

  let { spec }: PaneProps<"image"> = $props();
  let src = $state("");
  let error = $state("");
  let frame = $state<HTMLDivElement>();
  let natural = $state({ w: 0, h: 0 });
  /** The view: scale and offset of the picture's top-left corner in the frame. `fit`: follows the frame's size. */
  let view = $state({ s: 1, x: 0, y: 0, fit: true });
  const MIN = 0.05, MAX = 40, PAD = 24;
  /** How much taller than the frame (in shape) a picture must be to fit its width rather than its height: fitted
   *  whole, a long screenshot would be a sliver too thin to read. */
  const TALL = 2.5;

  /** One axis of the view kept in the frame: centred when the picture is smaller than the frame along it, else its
   *  edges no further in than the frame's padding. */
  function axis(at: number, size: number, frameSize: number): number {
    if (size <= frameSize - 2 * PAD) return (frameSize - size) / 2;
    return Math.min(PAD, Math.max(frameSize - PAD - size, at));
  }
  function clamped(v: { s: number; x: number; y: number; fit: boolean }) {
    if (!frame || !natural.w) return v;
    return { ...v, x: axis(v.x, natural.w * v.s, frame.clientWidth), y: axis(v.y, natural.h * v.s, frame.clientHeight) };
  }

  function fitView(): void {
    if (!frame || !natural.w) return;
    const W = frame.clientWidth, H = frame.clientHeight;
    const byWidth = (W - 2 * PAD) / natural.w, whole = Math.min(byWidth, (H - 2 * PAD) / natural.h);
    // a tall picture: its width, at most its own size (a narrow strip is not blown up), read from the top
    const tall = natural.h / natural.w > TALL * (H / W);
    const s = tall ? Math.min(byWidth, 1) : whole;
    view = clamped({ s, x: (W - natural.w * s) / 2, y: tall ? PAD : (H - natural.h * s) / 2, fit: true });
  }

  /** Zoom to scale `s` keeping the picture's point under (px, py) where it is (as far as the frame allows). */
  function zoomAt(s: number, px: number, py: number): void {
    const to = Math.min(MAX, Math.max(MIN, s)), k = to / view.s;
    view = clamped({ s: to, x: px - (px - view.x) * k, y: py - (py - view.y) * k, fit: false });
  }

  function onWheel(e: WheelEvent): void {
    const r = frame!.getBoundingClientRect();
    if (e.ctrlKey) { e.preventDefault(); return zoomAt(view.s * Math.exp(-wheelPixels(e) * 0.0025), e.clientX - r.left, e.clientY - r.top); }
    // a shift+wheel goes sideways (a mouse has one wheel); the view stays "fit" while nothing can move
    const d = wheelXY(e), sideways = e.shiftKey && !d.x;
    const dx = sideways ? d.y : d.x, dy = sideways ? 0 : d.y;
    const next = clamped({ ...view, x: view.x - dx, y: view.y - dy });
    if (next.x !== view.x || next.y !== view.y) { e.preventDefault(); view = { ...next, fit: false }; return; }
    // nothing moved: a sideways swipe is the app's Back / Forward (lib/nav-input.ts); anything else stays the picture's
    if (Math.abs(e.deltaX) <= 2 * Math.abs(e.deltaY)) e.preventDefault();
  }

  let drag = $state<{ x: number; y: number } | null>(null);
  function onDown(e: PointerEvent): void {
    if (e.button !== 0 || !e.isPrimary) return; // a second finger pinches (attachTouchPinch), it does not drag
    drag = { x: e.clientX - view.x, y: e.clientY - view.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }
  function onMove(e: PointerEvent): void {
    if (drag) view = clamped({ ...view, x: e.clientX - drag.x, y: e.clientY - drag.y, fit: false });
  }
  function onDouble(e: MouseEvent): void {
    if (!view.fit) return fitView();
    const r = frame!.getBoundingClientRect();
    zoomAt(1, e.clientX - r.left, e.clientY - r.top);
  }

  /** Drawn, or drawn again after the file changed on disk (lib/raw.ts gives the <img> the new file): the same
   *  picture size keeps the view where it was, a new one is fitted. */
  function loaded(i: HTMLImageElement): void {
    const same = i.naturalWidth === natural.w && i.naturalHeight === natural.h;
    natural = { w: i.naturalWidth, h: i.naturalHeight };
    if (!same || view.fit) fitView();
  }

  onMount(() => {
    blobUrl(spec.path).then((u) => (src = u), (err) => (error = String(err)));
  });
  $effect(() => {
    const f = frame;
    if (!f) return;
    // a non-passive listener: the wheel is the picture's, never the page's scroll; a sideways swipe with nothing to pan
    // that way is left to the app's Back
    f.addEventListener("wheel", onWheel, { passive: false });
    const ro = new ResizeObserver(() => { if (view.fit) fitView(); });
    ro.observe(f);
    // two fingers on a touchscreen zoom as a touchpad pinch does; the finger that was dragging stops
    const offPinch = attachTouchPinch(f, (k, at) => {
      drag = null;
      const r = f.getBoundingClientRect();
      zoomAt(view.s * k, at.x - r.left, at.y - r.top);
    });
    return () => { f.removeEventListener("wheel", onWheel); ro.disconnect(); offPinch(); };
  });
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="image-pane checker" bind:this={frame} onpointerdown={onDown} onpointermove={onMove} onpointerup={() => (drag = null)} onpointercancel={() => (drag = null)} ondblclick={onDouble}>
  {#if error}
    <div class="pane-empty"><p class="muted">Could not load image.</p><p class="faint small">{error}</p></div>
  {:else if src}
    <img {src} alt={spec.path} draggable="false" class:grab={!!drag}
      style:transform="translate({view.x}px, {view.y}px) scale({view.s})"
      onload={(e) => loaded(e.currentTarget as HTMLImageElement)} />
  {/if}
  {#if natural.w}<div class="dims">{natural.w} × {natural.h} · {Math.round(view.s * 100)} % · Ctrl+wheel zooms · double-click: {view.fit ? "100 %" : "fit"}</div>{/if}
</div>

<style>
  .image-pane { height: 100%; overflow: hidden; position: relative; box-sizing: border-box; cursor: grab; touch-action: none; user-select: none; }
  .checker { background-color: var(--bg); background-image: linear-gradient(45deg, var(--bg-alt) 25%, transparent 25%), linear-gradient(-45deg, var(--bg-alt) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--bg-alt) 75%), linear-gradient(-45deg, transparent 75%, var(--bg-alt) 75%);
    background-size: 20px 20px; background-position: 0 0, 0 10px, 10px -10px, -10px 0; }
  img { position: absolute; left: 0; top: 0; transform-origin: 0 0; max-width: none; image-rendering: auto; box-shadow: var(--shadow-sm); }
  img.grab { cursor: grabbing; }
  .dims { position: absolute; bottom: 10px; right: 14px; font-size: calc(11.5px * var(--ui-scale, 1)); color: var(--text-faint); background: var(--bg-elev); padding: 2px 8px; border-radius: 99px; border: 1px solid var(--border); pointer-events: none; }
</style>
