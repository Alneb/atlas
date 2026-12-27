<script lang="ts">
  // Graph of notes, drawn as Obsidian draws it: grey dots sized by their links, thin links, the hovered note and its
  // neighbours lit in the accent, the rest faded; names fade in with zoom. Obsidian's settings card (Filters, Groups,
  // Display, Forces — components/GraphControls.svelte) is read from `.atlas/graph.json`, or the first time from the
  // vault's `.obsidian/graph.json` (lib/graph/settings.ts); its search and colour groups speak Obsidian's search
  // language (lib/graph/query.ts); the layout is a Barnes–Hut force simulation with Obsidian's four forces
  // (lib/graph/sim.ts). The notes come from one Bases query (lib/graph/data.ts). Hover lights a note; click opens it
  // (Ctrl/Cmd+click beside); drag moves a note; wheel zooms; dragging the background pans; the header's tag and folder
  // pickers keep only the notes with that tag / in that folder (before Local and the search); "Local" shows the active
  // note's neighbourhood; the highlight filter dims what does not match and Enter opens the best match.
  import { onMount } from "svelte";
  import Icon from "../components/Icon.svelte";
  import GraphControls from "../components/GraphControls.svelte";
  import { errText } from "../lib/text";
  import { shownName, shownPath } from "../lib/paths";
  import { reloadOnChange } from "../lib/reload-on-change";
  import { getDock } from "../lib/dock-instance";
  import { open, openPath } from "../lib/nav";
  import { editors, lastEditorId } from "../lib/registry";
  import type { PaneProps } from "../lib/pane-host";
  import { Sim, type SimNode } from "../lib/graph/sim";
  import { compile, propertiesIn, type Subject } from "../lib/graph/query";
  import { DEFAULTS, clean, hexOf, loadGraphSettings, saveGraphSettings, type GraphSettings, type GraphSettingsSource } from "../lib/graph/settings";
  import { loadNotes, type NoteData } from "../lib/graph/data";

  let { panel: _panel }: PaneProps<"graph"> = $props();
  let canvas: HTMLCanvasElement;
  let wrap: HTMLDivElement;

  let s = $state<GraphSettings>(clean({}));
  let from = $state<GraphSettingsSource>("defaults");
  let ready = $state(false); // the settings are read: loading, building and saving may start
  let notes = $state.raw<NoteData[] | null>(null);
  let filter = $state(""); // the highlight: dims what does not match, keeps it drawn
  let failed = $state("");
  let local = $state(false);
  let depth = $state(1);
  let tagPick = $state(""); // the header's quick filters: only notes with this tag / in this folder ("" = all)
  let folderPick = $state("");
  let noActive = $state(false); // Local is on but no note is open: the whole graph is shown, and the header says why
  let count = $state({ nodes: 0, edges: 0 });
  let tip = $state("");
  let zoomShown = $state("1.0000");

  type Kind = "note" | "tag" | "attachment";
  type GNode = SimNode & { key: string; kind: Kind; name: string; path: string; deg: number; /** a colour group's, else null */ colour: string | null };
  let nodes: GNode[] = [];
  let edges: [number, number][] = [];
  let adj: Set<number>[] = [];
  let hover: number | null = null;
  const sim = new Sim({ centerStrength: DEFAULTS.centerStrength, repelStrength: DEFAULTS.repelStrength, linkStrength: DEFAULTS.linkStrength, linkDistance: DEFAULTS.linkDistance });
  let view = { x: 0, y: 0, k: 1 };
  let moved = false; // the reader panned or zoomed: the camera is theirs, no longer fitted
  let raf = 0;
  let centre: string | undefined; // the note Local was last drawn around

  const activePath = () => { const id = lastEditorId(); return id ? editors.get(id)?.path : undefined; };
  const isNote = (p: string) => /\.md$/i.test(p);
  const clampDepth = (d: number) => Math.max(1, Math.min(4, Math.round(d) || 1)); // the field's min/max bind only its arrows
  const subjectOf = (n: NoteData): Subject => ({ path: n.path, name: n.path.split("/").pop() ?? n.path, tags: n.tags, props: n.props });
  const fileSubject = (p: string): Subject => ({ path: p, name: p.split("/").pop() ?? p, tags: [], props: {} });

  /** The quick filters' choices: the tags most used first, the top folders by name (each with its count of notes). */
  const tagChoices = $derived.by(() => {
    const n = new Map<string, number>();
    for (const x of notes ?? []) for (const t of new Set(x.tags)) n.set(t, (n.get(t) ?? 0) + 1);
    return [...n].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 80);
  });
  const folderChoices = $derived.by(() => {
    const n = new Map<string, number>();
    for (const x of notes ?? []) { const i = x.path.indexOf("/"); if (i > 0) { const f = x.path.slice(0, i); n.set(f, (n.get(f) ?? 0) + 1); } }
    return [...n].sort((a, b) => a[0].localeCompare(b[0]));
  });
  /** A note the quick filters let through (a tag counts with its nested tags: `physics` takes `physics/qft`). */
  const picked = (n: NoteData) =>
    (!tagPick || n.tags.some((t) => t === tagPick || t.startsWith(tagPick + "/"))) && (!folderPick || n.path.startsWith(folderPick + "/"));

  /** The properties the search and the groups read: asked for in the notes' query. */
  const wanted = $derived([...new Set([s.search, ...s.colorGroups.map((g) => g.query)].flatMap(propertiesIn))].sort().join("\n"));

  async function load() {
    try { notes = await loadNotes(wanted ? wanted.split("\n") : []); failed = ""; }
    catch (e) { failed = errText(e); }
  }

  /** What to draw, from the notes and the settings; nodes already drawn keep their place. */
  function build() {
    if (!notes) return;
    const keepIt = compile(s.search);
    const groups = s.colorGroups.filter((g) => g.query.trim()).map((g) => ({ test: compile(g.query), colour: hexOf(g.color.rgb) }));
    const shown = notes.filter((n) => picked(n) && keepIt(subjectOf(n)));
    const list: { key: string; kind: Kind; path: string; subject: Subject }[] = shown.map((n) => ({ key: n.path, kind: "note", path: n.path, subject: subjectOf(n) }));
    const index = new Map(list.map((n, i) => [n.key, i]));
    const add = (key: string, kind: Kind, path: string, subject: Subject) => {
      let i = index.get(key);
      if (i === undefined) { i = list.length; list.push({ key, kind, path, subject }); index.set(key, i); }
      return i;
    };
    const pairs = new Set<string>(), es: [number, number][] = [];
    const link = (a: number, b: number) => { const k = a < b ? `${a},${b}` : `${b},${a}`; if (a !== b && !pairs.has(k)) { pairs.add(k); es.push([a, b]); } };
    shown.forEach((n, i) => {
      for (const t of n.links) {
        if (isNote(t)) { const j = index.get(t); if (j !== undefined) link(i, j); }
        else if (s.showAttachments && keepIt(fileSubject(t))) link(i, add(t, "attachment", t, fileSubject(t)));
      }
      if (s.showTags) for (const t of new Set(n.tags)) link(i, add(`#${t}`, "tag", t, { path: "", name: `#${t}`, tags: [t], props: {} }));
    });
    // Local: the active note and what lies within `depth` links of it
    let keep = list.map((_, i) => i);
    noActive = false;
    if (local) {
      const path = activePath();
      centre = path;
      const start = index.get(path ?? "");
      if (start !== undefined) {
        const nb: number[][] = list.map(() => []);
        for (const [a, b] of es) { nb[a].push(b); nb[b].push(a); }
        const seen = new Set([start]);
        let edge = [start];
        for (let d = 0; d < clampDepth(depth); d++) edge = edge.flatMap((i) => nb[i].filter((j) => !seen.has(j) && seen.add(j)));
        keep = [...seen];
      } else noActive = true;
    }
    if (!s.showOrphans) { const linked = new Set(es.flat()); keep = keep.filter((i) => linked.has(i)); }
    const remap = new Map(keep.map((g, i) => [g, i]));
    const old = new Map(nodes.map((n) => [n.key, n]));
    nodes = keep.map((g, i) => {
      const it = list[g], prev = old.get(it.key);
      const colour = it.kind === "tag" ? null : groups.find((gr) => gr.test(it.subject))?.colour ?? null;
      const name = it.kind === "tag" ? `#${it.path}` : shownName(it.path.split("/").pop() ?? it.path);
      const at = prev ?? { ...Sim.seed(i), vx: 0, vy: 0 };
      return { x: at.x, y: at.y, vx: at.vx, vy: at.vy, fx: null, fy: null, key: it.key, kind: it.kind, name, path: it.path, deg: 0, colour };
    });
    edges = es.filter(([a, b]) => remap.has(a) && remap.has(b)).map(([a, b]) => [remap.get(a)!, remap.get(b)!]);
    adj = nodes.map(() => new Set());
    for (const [a, b] of edges) { adj[a].add(b); adj[b].add(a); nodes[a].deg++; nodes[b].deg++; }
    sim.setGraph(nodes, edges);
    sim.reheat(old.size ? 0.6 : 1);
    count = { nodes: nodes.length, edges: edges.length };
    hover = null; tip = ""; // indices changed: a hovered index would point at another note
    kick();
  }

  // ---- drawing (Obsidian's look, in the theme's colours)
  /** The theme's colours, read once a frame (getComputedStyle per node would be most of a frame's cost). */
  function theme() {
    const st = getComputedStyle(document.documentElement), css = (v: string, d: string) => st.getPropertyValue(v).trim() || d;
    return {
      node: css("--text-muted", "#8a8a8a"), tag: css("--green", "#6a6"), file: css("--yellow", "#cc6"),
      accent: css("--accent", "#7b6cd9"), line: css("--border-strong", "#555"), text: css("--text", "#ddd"), bg: css("--bg", "#1e1e1e"),
      font: css("--font-ui", "sans-serif"),
    };
  }
  const radius = (n: GNode) => s.nodeSizeMultiplier * (3 + Math.sqrt(Math.min(n.deg, 100)) * 1.4);

  function draw() {
    const dpr = window.devicePixelRatio || 1, w = wrap.clientWidth, h = wrap.clientHeight;
    if (w <= 0 || h <= 0) return;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    const c = canvas.getContext("2d");
    if (!c) return;
    const col = theme(), k = view.k;
    const z = k.toFixed(4);
    if (z !== zoomShown) zoomShown = z; // the scale as drawn, on the canvas (`data-zoom`): what a test can read
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    const ox = w / 2 + view.x, oy = h / 2 + view.y;
    const X = (n: GNode) => ox + n.x * k, Y = (n: GNode) => oy + n.y * k;
    const q = filter.trim().toLowerCase();
    const match = (n: GNode) => !q || n.path.toLowerCase().includes(q) || n.name.toLowerCase().includes(q);
    const lit = (i: number) => hover === null || i === hover || Boolean(adj[hover]?.has(i));
    const fill = (n: GNode) => n.colour ?? (n.kind === "tag" ? col.tag : n.kind === "attachment" ? col.file : col.node);

    // links: thin lines, the hovered note's in the accent
    const lw = Math.max(0.4, s.lineSizeMultiplier * Math.min(1.5, Math.max(0.5, k)));
    c.lineWidth = lw;
    const edgePath = (want: boolean) => {
      c.beginPath();
      for (const [a, b] of edges) {
        if ((hover !== null && (a === hover || b === hover)) !== want) continue;
        c.moveTo(X(nodes[a]), Y(nodes[a])); c.lineTo(X(nodes[b]), Y(nodes[b]));
      }
    };
    edgePath(false);
    c.strokeStyle = col.line; c.globalAlpha = hover === null ? 0.55 : 0.12; c.stroke();
    if (hover !== null) { edgePath(true); c.strokeStyle = col.accent; c.globalAlpha = 0.9; c.stroke(); }
    if (s.showArrow) {
      for (const [a, b] of edges) {
        const A = nodes[a], B = nodes[b], dx = X(B) - X(A), dy = Y(B) - Y(A), d = Math.hypot(dx, dy);
        if (d < 1) continue;
        const near = hover !== null && (a === hover || b === hover);
        const ux = dx / d, uy = dy / d, tip0 = Math.max(2, radius(B) * k), size = 3 + 2 * lw;
        const px = X(B) - ux * tip0, py = Y(B) - uy * tip0;
        c.fillStyle = near ? col.accent : col.line;
        c.globalAlpha = hover === null ? 0.6 : near ? 0.9 : 0.12;
        c.beginPath(); c.moveTo(px, py);
        c.lineTo(px - ux * size - uy * size * 0.5, py - uy * size + ux * size * 0.5);
        c.lineTo(px - ux * size + uy * size * 0.5, py - uy * size - ux * size * 0.5);
        c.fill();
      }
    }

    // nodes: the faded first, the hovered on top
    const order = nodes.map((_, i) => i).filter((i) => i !== hover);
    if (hover !== null) order.push(hover);
    for (const i of order) {
      const n = nodes[i], x = X(n), y = Y(n), r = Math.max(1.5, radius(n) * k);
      if (x < -r || x > w + r || y < -r || y > h + r) continue;
      c.globalAlpha = (lit(i) ? 1 : 0.2) * (match(n) ? 1 : 0.2);
      c.fillStyle = i === hover ? col.accent : fill(n);
      c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    }

    // names: fading in with zoom (Obsidian's text fade threshold); the hovered neighbourhood and filter hits always
    const fade = Math.min(1, Math.max(0, 1 + Math.log2(k) - s.textFadeMultiplier));
    const size = Math.min(15, Math.max(9.5, 12 * Math.sqrt(k)));
    c.font = `${size}px ${col.font}`;
    c.textAlign = "center"; c.textBaseline = "top"; c.lineJoin = "round"; c.lineWidth = 3;
    c.strokeStyle = col.bg; c.fillStyle = col.text;
    for (const i of order) {
      const n = nodes[i];
      const a = hover !== null ? (lit(i) ? 1 : fade * 0.15) : q && match(n) ? 1 : fade * (match(n) ? 1 : 0.3);
      if (a <= 0.02) continue;
      const x = X(n), y = Y(n);
      if (x < -150 || x > w + 150 || y < -40 || y > h + 40) continue;
      const off = Math.max(1.5, radius(n) * k) + 3;
      c.globalAlpha = a * 0.8; c.strokeText(n.name, x, y + off);
      c.globalAlpha = a; c.fillText(n.name, x, y + off);
    }
    c.globalAlpha = 1;
  }

  /** Out of the page (a background tab) nothing runs: the resize observer kicks again when it is back. */
  const shown = () => wrap?.isConnected && wrap.clientWidth > 0;
  function frame() {
    raf = 0;
    if (!shown()) return;
    // the camera follows the layout as it spreads, until the reader takes over
    if (sim.hot) {
      for (let t = sim.alpha > 0.3 ? 3 : 1; t > 0 && sim.hot; t--) sim.tick();
      if (!moved && !drag) fit();
      kick();
    }
    draw();
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }
  /** The whole drawing in the pane. */
  function fit() {
    if (!nodes.length || !wrap) return;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const n of nodes) { x0 = Math.min(x0, n.x); y0 = Math.min(y0, n.y); x1 = Math.max(x1, n.x); y1 = Math.max(y1, n.y); }
    const k = Math.min(2, Math.max(0.05, Math.min(wrap.clientWidth / (x1 - x0 + 120), wrap.clientHeight / (y1 - y0 + 120))));
    view = { x: -((x0 + x1) / 2) * k, y: -((y0 + y1) / 2) * k, k };
  }

  // ---- pointer
  function world(e: PointerEvent | WheelEvent) {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left - r.width / 2 - view.x) / view.k, y: (e.clientY - r.top - r.height / 2 - view.y) / view.k };
  }
  function at(e: PointerEvent): number | null {
    const p = world(e);
    let best: number | null = null, bd = Infinity;
    nodes.forEach((n, i) => {
      const reach = Math.max(radius(n), 8 / view.k), d = (n.x - p.x) ** 2 + (n.y - p.y) ** 2;
      if (d < reach * reach && d < bd) { bd = d; best = i; }
    });
    return best;
  }
  let drag: { node: number | null; x: number; y: number; moved: boolean } | null = null;
  function down(e: PointerEvent) {
    if (e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    drag = { node: at(e), x: e.clientX, y: e.clientY, moved: false };
  }
  function move(e: PointerEvent) {
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 3) return;
      drag.moved = true;
      if (drag.node !== null) {
        const n = nodes[drag.node], p = world(e);
        n.fx = p.x; n.fy = p.y;
        sim.alphaTarget = 0.3; sim.reheat(0.3);
      } else { view.x += dx; view.y += dy; moved = true; }
      drag.x = e.clientX; drag.y = e.clientY;
      kick();
      return;
    }
    const h = at(e);
    if (h !== hover) {
      hover = h;
      const n = h === null ? null : nodes[h];
      tip = !n ? "" : n.kind === "tag" ? `${n.name} · ${n.deg} note${n.deg === 1 ? "" : "s"} — click to search`
        : `${shownPath(n.path)} · ${n.deg} link${n.deg === 1 ? "" : "s"} — click to open`;
      kick();
    }
  }
  function up(e: PointerEvent) {
    if (!drag) return;
    const d = drag; drag = null;
    if (d.node !== null) { const n = nodes[d.node]; if (n) { n.fx = null; n.fy = null; } sim.alphaTarget = 0; }
    if (!d.moved && d.node !== null) {
      const n = nodes[d.node];
      if (n.kind === "tag") open({ kind: "search", q: `#${n.path}` });
      else openPath(n.path, undefined, { beside: e.ctrlKey || e.metaKey });
    }
    kick();
  }
  // Zoom in proportion to the wheel's distance, under the pointer: a mouse notch (~100 px) is about 16 %, and a
  // touchpad's pinch (Ctrl+wheel, many small steps) zooms smoothly. Ctrl+wheel is the graph's own zoom, never the
  // pane's text size.
  const WHEEL_ZOOM = 0.0015;
  function wheel(e: WheelEvent) {
    e.preventDefault();
    const px = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY; // lines, pages → px
    const k = Math.min(8, Math.max(0.03, view.k * Math.exp(-px * WHEEL_ZOOM)));
    const r = canvas.getBoundingClientRect(), mx = e.clientX - r.left - r.width / 2, my = e.clientY - r.top - r.height / 2;
    view.x = mx - ((mx - view.x) / view.k) * k; view.y = my - ((my - view.y) / view.k) * k; view.k = k; moved = true;
    kick();
  }
  /** "Animate": every note from the middle again, as Obsidian's button replays the layout. */
  function animate() {
    nodes.forEach((n, i) => { const p = Sim.seed(i, 6); n.x = p.x; n.y = p.y; n.vx = 0; n.vy = 0; });
    moved = false; sim.alpha = 1; kick();
  }
  /** Enter in the filter opens the best match: the name itself, else the first note it highlights. */
  function openMatch() {
    const q = filter.trim().toLowerCase();
    if (!q) return;
    const notesOnly = nodes.filter((n) => n.kind === "note");
    const hit = notesOnly.find((n) => n.name.toLowerCase() === q) ?? notesOnly.find((n) => n.path.toLowerCase().includes(q));
    if (hit) openPath(hit.path);
  }

  // ---- what follows what
  $effect(() => { if (ready) { void wanted; void load(); } });
  $effect(() => {
    void notes; void s.search; void s.showTags; void s.showAttachments; void s.showOrphans; void local; void depth; void tagPick; void folderPick;
    void JSON.stringify(s.colorGroups);
    if (ready) build();
  });
  $effect(() => {
    sim.forces = { centerStrength: s.centerStrength, repelStrength: s.repelStrength, linkStrength: s.linkStrength, linkDistance: s.linkDistance };
    sim.reheat(0.3); kick();
  });
  $effect(() => { void filter; void s.showArrow; void s.textFadeMultiplier; void s.nodeSizeMultiplier; void s.lineSizeMultiplier; kick(); });
  let saved = "";
  $effect(() => {
    const text = JSON.stringify(s);
    if (!ready) return;
    if (!saved) { saved = text; return; } // as read: nothing to save yet
    if (text !== saved) { saved = text; saveGraphSettings($state.snapshot(s)); }
  });

  onMount(() => {
    void loadGraphSettings().then((r) => { s = r.settings; from = r.from; ready = true; });
    const ro = new ResizeObserver(() => kick());
    ro.observe(wrap);
    // the theme changed: the colours are read again on the next frame
    const mo = new MutationObserver(() => kick());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "style", "class"] });
    // a note changed: reload now if shown, else once the tab is back
    const off = reloadOnChange(() => void load(), { wait: 800, wants: (p) => /\.md$/i.test(p), host: () => wrap });
    // Local follows the note in front of the reader
    const sub = getDock()?.onDidActivePanelChange(() => { if (local) setTimeout(() => { if (activePath() !== centre) build(); }, 50); });
    return () => { ro.disconnect(); mo.disconnect(); off(); sub?.dispose(); if (raf) cancelAnimationFrame(raf); };
  });
</script>

<div class="graph-pane">
  <header>
    <span class="title">Graph</span>
    <span class="meta">{count.nodes} note{count.nodes === 1 ? "" : "s"} · {count.edges} link{count.edges === 1 ? "" : "s"}</span>
    <input class="filter" placeholder="Highlight notes by name or folder… (Enter opens)" bind:value={filter} spellcheck="false" aria-label="Filter notes"
      onkeydown={(e) => { if (e.key === "Enter") { e.preventDefault(); openMatch(); } else if (e.key === "Escape" && filter) { e.preventDefault(); e.stopPropagation(); filter = ""; } }} />
    <select class="pick" bind:value={tagPick} aria-label="Only notes with this tag" title="Only notes with this tag" data-testid="graph-tag-filter">
      <option value="">All tags</option>
      {#each tagChoices as [t, n] (t)}<option value={t}>#{t} ({n})</option>{/each}
    </select>
    <select class="pick" bind:value={folderPick} aria-label="Only notes in this folder" title="Only notes in this folder" data-testid="graph-folder-filter">
      <option value="">All folders</option>
      {#each folderChoices as [f, n] (f)}<option value={f}>{f}/ ({n})</option>{/each}
    </select>
    <label class="toggle" title="Notes that link nowhere and that nothing links to"><input type="checkbox" bind:checked={s.showOrphans} /> Orphans</label>
    <label class="toggle"><input type="checkbox" bind:checked={local} /> Local (active note)</label>
    {#if local && noActive}<span class="hint">no note open: showing all</span>{/if}
    {#if local}<label class="toggle">depth <input type="number" min="1" max="4" bind:value={depth} aria-label="Depth" onchange={() => (depth = clampDepth(depth))} /></label>{/if}
    <button class="btn" onclick={() => { moved = false; fit(); kick(); }} title="The whole graph in view">Fit</button>
    <button class="btn icon" class:on={!s.close} onclick={() => (s.close = !s.close)} title="Graph settings: filters, groups, display, forces (Obsidian's)" aria-label="Graph settings" aria-pressed={!s.close}><Icon name="settings" size={14} /></button>
  </header>
  <div class="canvas-wrap" bind:this={wrap}>
    <canvas bind:this={canvas} onpointerdown={down} onpointermove={move} onpointerup={up} onpointercancel={() => { drag = null; sim.alphaTarget = 0; }}
      onpointerleave={() => { if (!drag) { hover = null; tip = ""; kick(); } }} onwheel={wheel}
      aria-label="Graph of {count.nodes} notes" data-testid="graph-canvas" data-zoom={zoomShown}></canvas>
    {#if ready && !s.close}<GraphControls bind:s {from} onanimate={animate} onclose={() => (s.close = true)} />{/if}
    {#if tip}<div class="tip">{tip}</div>{/if}
    {#if failed}<p class="empty">The graph could not be read: {failed}</p>
    {:else if notes && !count.nodes}<p class="empty">{notes.length ? "Nothing to show here: choose all tags and folders, turn on Orphans, clear the search in the graph settings, or open a note with links for Local." : "No notes yet: write a note, and link it to another with [[its name]]."}</p>{/if}
  </div>
</div>

<style>
  .graph-pane { height: 100%; display: flex; flex-direction: column; background: var(--bg); }
  header { display: flex; align-items: center; gap: 12px; padding: 8px 12px; border-bottom: 1px solid var(--border); flex-wrap: wrap; font-size: calc(12.5px * var(--ui-scale, 1)); }
  .title { color: var(--heading); font-weight: 600; }
  .meta, .hint { color: var(--text-muted); }
  .filter { flex: 1; min-width: 180px; font: inherit; color: var(--text); background: var(--bg-elev); border: 1px solid var(--border-strong); border-radius: var(--radius-sm); padding: 4px 8px; }
  .filter:focus { outline: none; border-color: var(--accent); }
  .pick { font: inherit; color: var(--text); background: var(--bg-elev); border: 1px solid var(--border-strong); border-radius: var(--radius-sm); height: 26px; padding: 0 4px; max-width: 12em; }
  .pick:focus { outline: none; border-color: var(--accent); }
  .toggle { display: inline-flex; gap: 5px; align-items: center; color: var(--text-muted); }
  .toggle input[type="number"] { width: 46px; font: inherit; color: var(--text); background: var(--bg-elev); border: 1px solid var(--border-strong); border-radius: 4px; padding: 1px 4px; }
  .btn { border: 1px solid var(--border-strong); padding: 3px 10px; border-radius: var(--radius-sm); }
  .btn.icon { display: inline-grid; place-items: center; padding: 3px 6px; }
  .btn:hover, .btn.on { background: var(--bg-hover); }
  .canvas-wrap { position: relative; flex: 1; min-height: 0; }
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; cursor: grab; touch-action: none; }
  canvas:active { cursor: grabbing; }
  .empty { position: absolute; inset: 0; display: grid; place-items: center; margin: 0; padding: 24px; text-align: center; color: var(--text-muted); font-size: calc(13px * var(--ui-scale, 1)); pointer-events: none; }
  .tip { position: absolute; left: 12px; bottom: 10px; font-size: calc(12px * var(--ui-scale, 1)); color: var(--text-muted); background: var(--bg-elev); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 3px 8px; pointer-events: none; }
</style>
