// The catalog's blocks (docs/design/DESIGN-collections.md), drawn from the vault's files:
//   catalog.library      a collection's index page: its base on the library page, shelves at the side (drag to move)
//   catalog.item         the top of a catalogued note: cover, key fields, shelf chips, rating, the services holding it
//   catalog.collections  every collection as a tile, and a box to capture into them (preview first, then add)
// Rows come from Atlas's Bases engine (atlas.query over the collection's .base), so the files stay Obsidian's.
// @ts-check
/** @typedef {import("../../../ui/src/lib/plugin-api").PluginApi} Atlas */
/** A Bases cell (loosely typed: it comes from the query engine's own types). @typedef {any} Cell */

/** @param {string} tag @param {string} [cls] @param {string} [text] */
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
/** @param {unknown} s @returns {string} */
const linkText = (s) => String(s ?? "").replace(/^\[\[|\]\]$/g, "").split("|").pop() ?? "";
/** @param {unknown} s */
const human = (s) => { const t = linkText(s).replace(/[-_]+/g, " ").trim(); return t ? t[0].toUpperCase() + t.slice(1) : ""; };
/** @param {unknown} s */
const isUrl = (s) => /^https?:\/\//i.test(String(s ?? ""));
// A block is an app inside the note: a press on its cards, rows or headers is its own, not the editor's (which would
// put the caret there and show the block's source).
/** @template {HTMLElement} T @param {T} root @returns {T} */
const own = (root) => { root.addEventListener("mousedown", (e) => e.stopPropagation()); return root; };

// What a cell says, as text (lists joined, links by their name).
/** @param {Cell | null | undefined} c @returns {string} */
function cellText(c) {
  if (!c) return "";
  switch (c.t) {
    case "text": case "date": return c.value ?? c.text ?? "";
    case "num": return String(c.value);
    case "bool": return c.value ? "yes" : "";
    case "link": return c.text ?? "";
    case "list": return (c.items ?? []).map(cellText).filter(Boolean).join(", ");
    default: return "";
  }
}

// An <img> address for a cover: a vault file through the core's thumbnails, an address as it is.
/** @param {Atlas} atlas @param {Cell | null | undefined} c */
async function coverUrl(atlas, c) {
  if (!c) return null;
  if (c.t === "link" && c.path) return atlas.thumbUrl(c.path, 360);
  const t = cellText(c).trim();
  if (!t) return null;
  if (isUrl(t)) return t;
  return atlas.thumbUrl(linkText(t), 360);
}

// The services a note's properties point at: any address is a button (shape-based), and known IDs become addresses.
/** @type {Record<string, (v: string, p: any) => string>} */
const ID_LINKS = {
  imdb: (v) => `https://www.imdb.com/title/${v}/`,
  letterboxd: (v) => `https://letterboxd.com/film/${v}/`,
  tmdb: (v, p) => `https://www.themoviedb.org/${p.type === "show" ? "tv" : "movie"}/${v}`,
  doi: (v) => `https://doi.org/${v}`,
  arxiv: (v) => `https://arxiv.org/abs/${v}`,
  youtube: (v) => `https://www.youtube.com/watch?v=${v}`,
  musicbrainz: (v, p) => `https://musicbrainz.org/${p.type === "artist" ? "artist" : "release-group"}/${v}`,
  discogs: (v, p) => `https://www.discogs.com/${p.type === "artist" ? "artist" : "master"}/${v}`,
  anilist: (v, p) => `https://anilist.co/${p.type === "anime" ? "anime" : "manga"}/${v}`,
  openlibrary: (v) => `https://openlibrary.org/works/${v}`,
};
/** @type {Record<string, string>} */
const NAMES = { linkwarden: "Linkwarden", jellyfin: "Jellyfin", wikipedia: "Wikipedia", wikidata: "Wikidata", source: "Source", pdf: "PDF", imdb: "IMDb", tmdb: "TMDB", letterboxd: "Letterboxd", doi: "DOI", arxiv: "arXiv", youtube: "YouTube", musicbrainz: "MusicBrainz", discogs: "Discogs", anilist: "AniList", openlibrary: "Open Library", openalex: "OpenAlex" };
/** The service an address is of, by the name its ID goes by; else its host. @param {string} url */
function siteOf(url) {
  /** @param {string} u */
  const host = (u) => new URL(u).hostname.replace(/^www\./, "");
  try {
    const at = host(url);
    const known = Object.keys(ID_LINKS).find((k) => host(ID_LINKS[k]("x", {})) === at);
    return known ? NAMES[known] : at;
  } catch { return null; }
}
/** @param {Record<string, any>} props */
function services(props) {
  /** @type {{ label: string; url: string }[]} */
  const out = [];
  /** @type {Set<string>} */
  const seen = new Set();
  // one link a service: its ID and its address among the sources say the same page
  /** @param {string} label @param {string} url */
  const add = (label, url) => { if (!seen.has(label)) { seen.add(label); out.push({ label, url }); } };
  for (const [k, v] of Object.entries(props)) {
    if (COVER_KEYS.includes(k)) continue; // a picture's address, not a page about it
    const vals = Array.isArray(v) ? v : [v];
    for (const x of vals) {
      if (typeof x !== "string" && typeof x !== "number") continue;
      const s = String(x).trim();
      if (isUrl(s)) add(NAMES[k] ?? siteOf(s) ?? k, s);
      else if (ID_LINKS[k] && s) add(NAMES[k] ?? human(k), ID_LINKS[k](s, props));
    }
  }
  return out;
}

// The kinds the catalog knows (their library look), asked once per page and again when a kind file changes.
/** @type {Promise<any[]> | null} */
let kindsAsk = null;
/** @param {Atlas} atlas */
function kinds(atlas) {
  kindsAsk ??= /** @type {Promise<any>} */ (atlas.helper.call("kinds")).then((r) => (r?.kinds ?? []).map((/** @type {any} */ k) => k.kind)).catch((e) => { kindsAsk = null; throw e; });
  return kindsAsk;
}
/** @param {any} k */
const titleOf = (k) => k.library?.title ?? String(k.folder).replace(/\/+$/, "").split("/").pop();
/** @param {any} k */
const indexOf = (k) => `${String(k.folder).replace(/\/+$/, "")}/${titleOf(k)}.md`;
/** @param {any[]} list @param {string} type */
const kindFor = (list, type) => list.find((k) => (k.type ?? k.name) === type);

let styled = false;
function style() {
  if (styled) return;
  styled = true;
  const s = document.createElement("style");
  s.textContent = `
.cat { font: inherit; color: var(--text); }
/* a press on a card, a header or a field must not put the text caret in the block (the editor would show its source) */
.cat, .cat-item { user-select: none; -webkit-user-select: none; }
.cat input, .cat-capture input { user-select: text; -webkit-user-select: text; }
.cat-cover { aspect-ratio: 2 / 3; width: 100%; border-radius: var(--radius-sm, 6px); background: var(--bg-alt); border: 1px solid var(--border); object-fit: cover; display: grid; place-items: center; color: var(--text-faint); font-size: 1.6em; overflow: hidden; transition: transform .12s var(--ease, ease), box-shadow .12s; }
.cat-initial { font-size: 2.4em; font-weight: 650; border-color: transparent; }
.cat-empty, .cat-err { color: var(--text-faint); margin: 6px 0; }
.cat-err { color: var(--red); }
.cat-item { display: grid; grid-template-columns: 150px 1fr; gap: 18px; padding: 12px; border: 1px solid var(--border); border-radius: var(--radius-sm, 8px); background: var(--bg-alt); }
.cat-item .cat-cover { aspect-ratio: auto; max-height: 230px; }
.cat-item h2 { margin: 0 0 4px; font-size: 1.35em; color: var(--heading, var(--text)); }
.cat-item h2 small { color: var(--text-faint); font-weight: normal; margin-left: 6px; }
.cat-item dl { display: grid; grid-template-columns: max-content 1fr; gap: 2px 12px; margin: 8px 0; font-size: .9em; }
.cat-item dt { color: var(--text-faint); }
.cat-item dd { margin: 0; }
.cat-line { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin: 6px 0; }
.cat-tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 12px; }
.cat-tile { border: 1px solid var(--border); border-radius: var(--radius-sm, 8px); padding: 10px; background: var(--bg-alt); cursor: pointer; }
.cat-tile:hover { border-color: var(--accent); }
.cat-tile h4 { margin: 0 0 8px; display: flex; justify-content: space-between; }
.cat-tile h4 span { color: var(--text-faint); font-weight: normal; }
.cat-strip { display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px; }
.cat-strip .cat-cover { font-size: 1em; }
.cat-capture { display: flex; gap: 6px; margin: 0 0 14px; }
.cat-capture input { flex: 1; padding: 7px 10px; border: 1px solid var(--border); border-radius: var(--radius-sm, 6px); background: var(--bg); color: var(--text); font: inherit; }
.cat-preview { border: 1px solid var(--accent); border-radius: var(--radius-sm, 8px); padding: 10px; margin: 0 0 14px; display: grid; grid-template-columns: 90px 1fr; gap: 12px; }
.cat-preview .steps { color: var(--text-faint); font-size: .8em; margin: 8px 0 0; }
.cat-preview .steps summary { cursor: pointer; }
.cat-preview .steps ul { margin: 4px 0 0; padding-left: 16px; }
.cat-info { min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.cat-info .cat-empty { margin: 0; }
.cat-title { font-size: 1.1em; line-height: 1.3; color: var(--heading, var(--text)); }
.cat-meta { color: var(--text-muted); font-size: .92em; }
.cat-abstract { margin: 2px 0; font-size: .88em; color: var(--text-muted); display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
.cat-path { font-size: .85em; overflow-wrap: anywhere; }
.cat-busy::before { content: ""; display: inline-block; width: .8em; height: .8em; margin-right: 6px; vertical-align: -1px; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: cat-spin .8s linear infinite; }
@keyframes cat-spin { to { transform: rotate(360deg); } }
.cat-item .atlas-seg { margin: 6px 0; }
.cat-links { gap: 4px 14px; font-size: .9em; }
@media (max-width: 560px) { .cat-item { grid-template-columns: 96px 1fr; gap: 14px; } .cat-item h2 { font-size: 1.15em; } }
`;
  document.head.append(s);
}

// The properties a cover goes by in notes from anywhere (the catalog's `cover`, an Obsidian film's `poster`…).
const COVER_KEYS = ["cover", "poster", "image", "thumbnail", "artwork"];
const EMBEDDED = /!\[\[([^\]|#]+?\.(?:png|jpe?g|gif|webp|avif|bmp))(?:[|#][^\]]*)?\]\]|!\[[^\]]*\]\((\S+?\.(?:png|jpe?g|gif|webp|avif|bmp)(?:\?\S*)?)\)/i;
// A note's cover when its kind's property is empty: another of the usual properties, else the first picture shown in
// it
/** @param {Atlas} atlas @param {string} path @returns {Promise<Cell | null>} */
async function noteCover(atlas, path) {
  /** @type {Record<string, any>} */
  const props = await atlas.noteProps(path).catch(() => ({}));
  for (const k of COVER_KEYS) {
    const v = Array.isArray(props[k]) ? props[k][0] : props[k];
    if (v !== null && v !== undefined && String(v).trim() && String(v) !== "null") return { t: "text", value: String(v) };
  }
  const text = await atlas.readText(path).catch(() => "");
  const m = EMBEDDED.exec(text);
  if (m) return { t: "text", value: m[1] ?? m[2] };
  // only its PDF (a paper, a scanned book): the page draws the PDF's first page
  for (const v of Object.values(props).flat()) if (typeof v === "string" && /\.pdf(\]\])?$/i.test(v.trim())) return { t: "text", value: v.trim() };
  const pdf = /!?\[\[([^\]|#]+?\.pdf)(?:[|#][^\]]*)?\]\]/i.exec(text);
  return pdf ? { t: "text", value: pdf[1] } : null;
}

// A cover: the picture when it loads, else a tile tinted by the title with its initial (no empty frame for the many
// items without a picture, or one that does not load). `path`: the note, asked when `cell` holds nothing.
/** @param {Atlas} atlas @param {Cell | null | undefined} cell @param {string} title @param {string} [path] */
function coverBox(atlas, cell, title, path) {
  const t = String(title ?? "").trim();
  const box = el("div", "cat-cover cat-initial", t[0]?.toUpperCase() ?? "·");
  const hue = [...t].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
  box.style.background = `hsl(${hue} 32% 50% / .22)`;
  box.style.color = `hsl(${hue} 40% 42%)`;
  box.setAttribute("aria-hidden", "true");
  const empty = !cell || !cellText(cell).trim() || cellText(cell).trim() === "null";
  void (empty && path ? noteCover(atlas, path) : Promise.resolve(cell)).then((c) => coverUrl(atlas, c)).then((src) => {
    if (!src) return;
    const img = /** @type {HTMLImageElement} */ (el("img", "cat-cover"));
    img.alt = t;
    // not lazy: it stays out of the page until it loads, and a lazy picture out of the page never loads (the covers
    // stayed initials); the address is a thumbnail already fetched anyway
    img.onload = () => box.replaceWith(img);
    img.src = src;
  }, () => {});
  return box;
}

// ---- catalog.library ----------------------------------------------------------------------------------------------
// A collection's index page: the library page (view.js `mountLibrary`) over the rows of the collection's base, so
// it reads the same files Obsidian does and needs no helper. The block's options say which property is the shelf
// (`group`, in the order of `shelves`), the cover and the key fields; a card dragged onto a shelf at the side, or
// the shelf chosen in its card, is written to the note as a link.
/** @param {Atlas} atlas */
function libraryBlock(atlas) {
  /** @param {HTMLElement} host @param {any} block */
  return (host, block) => {
    const o = block.options ?? {};
    const base = String(o.base ?? "").trim();
    if (!base) { style(); host.replaceChildren(el("p", "cat-err", "This library has no base: add `base: Films/Films.base` to its options.")); return; }
    return libraryPage(host, baseSource(atlas, base, block.note, o), atlas);
  };
}

/** The library page (this plugin's view.js, built from ui/: the one every library of the vault is drawn with) over
 *  `source` in `host`, loaded when first drawn; returns the cleanup. */
/** @param {HTMLElement} host @param {any} source @param {Atlas} atlas */
function libraryPage(host, source, atlas) {
  /** @type {null | (() => void)} */
  let off = null;
  let gone = false;
  import("./view.js").then((m) => { if (!gone) off = m.mountLibrary(host, source, atlas); }, (e) => { style(); host.replaceChildren(el("p", "cat-err", `The library page did not load: ${e?.message ?? e}`)); });
  return () => { gone = true; off?.(); };
}

/** @param {Atlas} atlas @param {string} base @param {string} note @param {any} o */
function baseSource(atlas, base, note, o) {
  const group = o.group ? String(o.group) : null;
  /** @type {string[]} */
  const shelves = (Array.isArray(o.shelves) ? o.shelves : []).map(String);
  /** @type {string[]} */
  const keys = (Array.isArray(o.key) ? o.key : []).map(String);
  const cover = o.cover ? String(o.cover) : null;
  const name = (base.split("/").pop() ?? "").replace(/\.base$/, "");
  /** @type {any} */
  let view = null; // the base's first view, from the last load
  /** @param {string} key */
  const at = (key) => view.columns.findIndex((/** @type {any} */ c) => c.key === key || c.id === key || c.id === `note.${key}`);
  /** @param {any} row @param {string} [key] */
  const cell = (row, key) => { const i = key ? at(key) : -1; return i >= 0 ? cellText(row.cells[i]) : ""; };
  /** @type {Map<string, any>} */
  const rows = new Map(); // a note's path → its row
  /** @param {string} shelf */
  const raw = (shelf) => shelves.find((sh) => human(sh) === shelf) ?? shelf;
  /** @param {string} path @param {string} shelf */
  const move = (path, shelf) => atlas.writeProperty(path, group ?? "", `[[${raw(shelf)}]]`);
  return {
    id: `catalog.base.${slug(base)}`, title: name, icon: "library", noun: "items",
    async load() {
      view = (await atlas.query(await atlas.readText(base), note)).views[0];
      rows.clear();
      return view.rows.map((/** @type {any} */ row) => {
        rows.set(row.path, row);
        const title = cellText(row.cells[0]) || (row.path.split("/").pop() ?? "").replace(/\.md$/, "");
        const shelf = group ? linkText(row.group ?? cell(row, group)) : "";
        const c = cover ? row.cells[at(cover)] : null;
        const set = c && cellText(c).trim() && cellText(c).trim() !== "null";
        const rating = Number(cell(row, "rating"));
        return {
          id: row.path, note: row.path, title,
          sub: keys.slice(0, 2).map((k) => cell(row, k)).filter(Boolean).join(" · "),
          cover: async () => { const x = set ? c : await noteCover(atlas, row.path); return !x ? null : x.t === "link" && x.path ? x.path : cellText(x).trim() || null; },
          flags: rating > 0 ? [{ label: `★ ${rating}` }] : [],
          groups: shelf ? [human(shelf)] : [],
          text: [row.path, ...row.cells.map(cellText)].join(" "),
          sort: { title, ...Object.fromEntries(keys.map((k) => [k, Number(cell(row, k)) || cell(row, k)])) },
        };
      });
    },
    groupsTitle: "Shelves",
    // the kind's shelves in its order, an empty one kept as a place to drop onto
    groupOrder: shelves.map(human),
    // a kind declaring `layout = "table"` leads with the sortable/resizable column table (Zotero/Calibre-style);
    // the others keep covers but can switch to it. The columns are the kind's title + its declared `key`s, each
    // reading its cell from the base's row (set by load()); numbers right-aligned.
    layouts: o.layout === "table" ? ["table", "covers", "list"] : ["covers", "list", "table"],
    columns: [
      { key: "title", label: "Title", value: (/** @type {any} */ i) => i.title },
      ...keys.map((k) => ({
        key: k, label: human(k), value: (/** @type {any} */ i) => cell(rows.get(i.id), k), sort: k,
        width: k === "year" ? 64 : k === "rating" ? 80 : 160,
        align: (k === "year" || k === "rating" ? "right" : "left"),
      })),
    ],
    sorts: [{ id: "title", label: "title" }, ...keys.map((k) => ({ id: k, label: human(k), desc: k === "year" || k === "rating" }))],
    search: `Search ${name.toLowerCase()}…`,
    empty: "Nothing here yet: capture something of this kind and it lands here.",
    /** @param {any} item */
    detail(item) {
      const row = rows.get(item.id);
      const now = group ? linkText(cell(row, group)) : "";
      return {
        title: item.title,
        lines: item.sub ? [{ text: item.sub }] : [],
        fields: view.columns.map((/** @type {any} */ c, /** @type {number} */ i) => [c, cellText(row.cells[i])]).slice(1).filter((/** @type {[any, string]} */ [c, v]) => v && ![cover, group].includes(c.key) && !keys.slice(0, 2).includes(c.key)).map((/** @type {[any, string]} */ [c, v]) => [c.label, v]),
        actions: [{ label: "Open note", icon: "edit", primary: true, run: () => atlas.open(item.id) }],
        choice: group && shelves.length ? { label: "Shelf", options: shelves.map((sh) => ({ label: human(sh), on: sh === now, run: () => move(item.id, human(sh)) })) } : undefined,
      };
    },
    regroup: group ? async (/** @type {any[]} */ items, /** @type {string} */ shelf) => { for (const i of items) await move(i.id, shelf); } : undefined,
    // the collection's folder changed (a capture, an edit, another program)
    /** @param {() => void} reload */
    watch: (reload) => {
      const folder = base.split("/").slice(0, -1).join("/");
      return atlas.onFilesChanged((paths) => { if (!paths.length || paths.some((p) => p === base || p.startsWith(`${folder}/`))) reload(); });
    },
    open: (/** @type {any} */ item) => atlas.open(item.id),
  };
}

// ---- catalog.item -------------------------------------------------------------------------------------------------
/** @param {Atlas} atlas */
function itemBlock(atlas) {
  /** @param {HTMLElement} host @param {any} block */
  return (host, block) => {
    style();
    let gone = false;
    const draw = async () => {
      const props = (await block.props()) ?? {};
      const list = await kinds(atlas).catch(() => []);
      const kind = kindFor(list, String(props.type ?? ""));
      const lib = kind?.library ?? {};
      const root = own(el("div", "cat-item"));
      const title = String(props.title ?? block.note.split("/").pop().replace(/\.md$/, ""));
      const cover = lib.cover ? props[lib.cover] : null;
      root.append(coverBox(atlas, cover ? { t: "text", value: String(Array.isArray(cover) ? cover[0] : cover) } : null, title, block.note));

      const main = el("div");
      const h = el("h2", "", title);
      if (props.year && !title.includes(String(props.year))) h.append(el("small", "", String(props.year)));
      main.append(h);

      // the shelves, one click each
      if (lib.group && lib.shelves?.length) {
        const now = linkText(props[lib.group]);
        const line = el("div", "atlas-seg");
        for (const s of lib.shelves) {
          const chip = el("button", now === s ? "on" : "", human(s));
          chip.setAttribute("aria-pressed", String(now === s));
          chip.onclick = () => void atlas.writeProperty(block.note, lib.group, `[[${s}]]`).then(draw);
          line.append(chip);
        }
        main.append(line);
      }
      // the rating, as on the library page
      const stars = el("div", "cat-line"), was = Number(props.rating ?? 0) || 0, scale = was > 0 ? outOf(was) : 5;
      void import("./view.js").then((m) => m.mountStars(stars, (was / scale) * 5, (/** @type {number} */ n) => void atlas.writeProperty(block.note, "rating", n ? String((n / 5) * scale) : "").then(draw)));
      main.append(stars);

      const keys = (lib.key?.length ? lib.key : ["author", "authors", "director", "artists", "journal", "site", "published"]).filter((/** @type {string} */ k) => k !== "year" && k !== "rating" && props[k] !== undefined && props[k] !== null && props[k] !== "");
      if (keys.length) {
        const dl = el("dl");
        for (const k of keys) dl.append(el("dt", "", human(k)), el("dd", "", (Array.isArray(props[k]) ? props[k] : [props[k]]).map(linkText).join(", ")));
        main.append(dl);
      }
      const svc = services(props);
      if (svc.length) {
        const line = el("div", "cat-line cat-links");
        for (const s of svc) { const a = /** @type {HTMLAnchorElement} */ (el("a", "link", s.label)); a.href = s.url; a.target = "_blank"; a.rel = "noopener"; line.append(a); }
        main.append(line);
      }
      const actions = el("div", "cat-line");
      const refresh = /** @type {HTMLButtonElement} */ (el("button", "atlas-btn", "Refresh"));
      refresh.title = "Ask the sources again; only the catalog's own properties change, never your text";
      refresh.onclick = async () => {
        refresh.disabled = true;
        refresh.textContent = "Refreshing…";
        try {
          const r = /** @type {any} */ (await atlas.helper.call("refresh", { path: block.note }, { timeout: 120 }));
          atlas.toast("Refreshed", r?.result?.outcome ? `${title}: ${r.result.outcome}` : title, "success");
        } catch (e) { atlas.toast("Not refreshed", e instanceof Error ? e.message : String(e), "error"); }
        if (!gone) void draw();
      };
      actions.append(refresh);
      if (kind) { const open = el("button", "atlas-btn", `Open ${titleOf(kind)}`); open.onclick = () => atlas.open(indexOf(kind)); actions.append(open); }
      main.append(actions);
      root.append(main);
      if (!gone) host.replaceChildren(root);
    };
    void draw().catch((e) => { if (!gone) host.replaceChildren(el("p", "cat-err", String(e?.message ?? e))); });
    return () => { gone = true; };
  };
}

// ---- catalog.collections ------------------------------------------------------------------------------------------
/** The look-up-and-add form: what is pasted or typed recognised, its card (cover, collection, the sources asked),
 *  several matches offered as chips, then Add (or Open, when it is already in). The collections block and the Add
 *  dialog (add.js) are this one form. `ondone(path)`: the note added, or the one already there. */
/** @param {Atlas} atlas @param {{ ondone: (path: string) => void; text?: string }} opts */
export function addBox(atlas, { ondone, text = "" }) {
  style();
  const box = el("div", "cat-add");
  const capture = /** @type {HTMLFormElement} */ (el("form", "cat-capture"));
  const input = /** @type {HTMLInputElement} */ (el("input"));
  input.placeholder = "Paste a link, a DOI, an arXiv id, an ISBN… to file it in its collection";
  const go = /** @type {HTMLButtonElement} */ (el("button", "atlas-btn", "Look up"));
  go.type = "submit";
  capture.append(input, go);
  const preview = el("div");
  box.append(capture, preview);

  // words several things match: the card lists them, and the one picked is looked up and added by its IDs
  /** @param {string} text @param {any} p */
  const choices = (text, p) => {
    const list = el("div", "cat-line");
    list.append(el("small", "cat-empty", p.searched ? "Several things match — which one?" : "Or is it:"));
    for (const c of [p.candidate, ...(p.others ?? [])]) {
      const chosen = c === p.candidate;
      const b = el("button", `atlas-btn${chosen ? " primary" : ""}`, c.label ?? `${human(c.kind)} ${Object.values(c.ids ?? {}).join(" ")}`);
      b.onclick = () => { if (!chosen) void look(text, { kind: c.kind, ids: c.ids }); };
      list.append(b);
    }
    return list;
  };

  // the card says what would be filed (title, who, when, where, whether a PDF comes), Add (or Enter) files it; while
  // it works the card says so and Escape still closes; the sources' log is folded away
  /** @type {HTMLButtonElement | null} */
  let adding = null; // the card's Add while one is shown, for Enter
  /** @param {string} text @param {any} [pick] */
  const look = async (text, pick = {}) => {
    adding = null;
    preview.replaceChildren(el("p", "cat-empty cat-busy", "Recognising and asking the sources…"));
    try {
      const r = /** @type {any} */ (await atlas.helper.call("preview", { text, ...pick }, { timeout: 120 }));
      const p = r.result ?? r;
      const f = p.merged?.fields ?? {};
      const card = el("div", "cat-preview");
      card.append(coverBox(atlas, f.cover || f.poster ? { t: "text", value: String(f.cover || f.poster) } : null, f.title));
      const info = el("div", "cat-info");
      info.append(el("small", "cat-empty", `${p.exists ? "Already in the library" : "New"} · ${p.label}`), el("b", "cat-title", String(f.title ?? text)));
      const who = [].concat(f.authors ?? f.author ?? []).map(String);
      const meta = [who.length > 3 ? `${who.slice(0, 3).join("; ")} et al.` : who.join("; "), f.year, f.journal ?? f.publisher].filter(Boolean).join(" · ");
      if (meta) info.append(el("div", "cat-meta", meta));
      if (f.abstract) info.append(el("p", "cat-abstract", String(f.abstract).replace(/\$[^$]*\$/g, (m) => m.slice(1, -1))));
      const facts = [p.path];
      if (p.label === "Paper" && !p.exists) facts.push(f.pdf ? "an open-access PDF will be downloaded" : "no open-access PDF found");
      info.append(el("div", "cat-empty cat-path", facts.join(" · ")));
      const add = /** @type {HTMLButtonElement} */ (el("button", "atlas-btn primary", p.exists ? "Open" : "Add"));
      add.title = p.exists ? "Open its note (Enter)" : "File it and open its note (Enter)";
      add.onclick = async () => {
        if (p.exists) return ondone(p.path);
        if (add.disabled) return;
        add.disabled = true;
        add.textContent = "Adding…";
        const busy = el("span", "cat-empty cat-busy", p.label === "Paper" ? "writing the note, fetching the PDF…" : "writing the note…");
        actions.append(busy);
        try {
          const done = /** @type {any} */ (await atlas.helper.call("add", { text, kind: p.candidate?.kind, ids: p.searched ? p.candidate?.ids : undefined }, { timeout: 120 }));
          preview.replaceChildren();
          input.value = "";
          adding = null;
          ondone(done.result?.path ?? p.path);
        } catch (err) { atlas.toast("Not added", err instanceof Error ? err.message : String(err), "error"); add.disabled = false; add.textContent = "Add"; busy.remove(); }
      };
      const actions = el("div", "cat-line");
      actions.append(add);
      info.append(actions);
      if (p.others?.length) info.append(choices(text, p));
      const log = (r.steps ?? []).filter((/** @type {any} */ s) => s.stage !== "load");
      if (log.length) {
        const more = el("details", "steps");
        more.append(el("summary", "", `How it was found (${log.length})`));
        const ul = el("ul");
        log.forEach((/** @type {any} */ s) => ul.append(el("li", s.problem ? "cat-err" : "", s.explanation ?? String(s))));
        more.append(ul);
        info.append(more);
      }
      card.append(info);
      preview.replaceChildren(card);
      adding = add;
      add.focus();
    } catch (err) { preview.replaceChildren(el("p", "cat-err", err instanceof Error ? err.message : String(err))); }
  };
  // Enter outside the field adds what the card shows (in the field it looks up what was typed)
  box.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target !== input && /** @type {HTMLElement} */ (e.target)?.tagName !== "BUTTON" && adding && !adding.disabled) { e.preventDefault(); adding.click(); }
  });

  capture.onsubmit = (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (text) void look(text);
  };

  if (text) { input.value = text; void look(text); }
  /** @type {any} */ (box).input = input;
  return box;
}

/** @param {Atlas} atlas */
function collectionsBlock(atlas) {
  /** @param {HTMLElement} host @param {any} block */
  return (host, block) => {
    style();
    let gone = false;
    const root = own(el("div", "cat"));
    const box = addBox(atlas, { ondone: (path) => { atlas.open(path); void tilesDraw(); } });
    const tiles = el("div", "cat-tiles");
    root.append(box, tiles);
    host.replaceChildren(root);

    const tilesDraw = async () => {
      /** @type {any[]} */
      let list;
      try { list = await kinds(atlas); } catch (e) { tiles.replaceChildren(el("p", "cat-err", `The catalog is not running: ${e instanceof Error ? e.message : e}`)); return; }
      const made = [];
      for (const k of list) {
        const folder = String(k.folder).replace(/\/+$/, "");
        const cover = k.library?.cover;
        const yaml = `filters:\n  and:\n    - file.inFolder(${JSON.stringify(folder)})\n    - type == ${JSON.stringify(k.type ?? k.name)}\nviews:\n  - type: table\n    name: Latest\n    order: [file.name${cover ? `, ${cover}` : ""}]\n    sort:\n      - property: file.ctime\n        direction: DESC\n    limit: 5\n`;
        const r = await atlas.query(yaml, block.note).catch(() => null);
        const view = r?.views?.[0];
        if (!view?.count) continue;
        const tile = el("div", "cat-tile");
        const h = el("h4", "", titleOf(k));
        h.append(el("span", "", String(view.count)));
        const strip = el("div", "cat-strip");
        view.rows.forEach((row) => strip.append(coverBox(atlas, cover ? row.cells[1] : null, cellText(row.cells[0]), row.path)));
        tile.append(h, strip);
        tile.onclick = () => atlas.open(indexOf(k));
        made.push(tile);
      }
      if (!gone) tiles.replaceChildren(...(made.length ? made : [el("p", "cat-empty", "No collections yet: capture something above.")]));
    };
    void tilesDraw();
    return () => { gone = true; };
  };
}

// ---- catalog.app: the Library app --------------------------------------------------------------------------------
// One app over every kind the catalog knows,
// drawn by the library page, the one References is (view.js `mountLibrary`; docs/refactor/REFACTOR-libraries.md).
// Nothing about a kind is written here: its tab, cover, key fields and shelves come from its kind file.

/** A kind's property under the vault's own name (`rename: { cover: poster }`). @param {any} k @param {string} p */
const vaultName = (k, p) => k.rename?.[p] ?? p;
/** Every property a kind's library shows, by the vault's names: title, cover, key fields, shelves, its properties. @param {any} k */
const propsOf = (k) => [...new Set(["title", k.library?.cover, ...(k.library?.key ?? []), k.library?.group, ...(k.properties ?? [])].filter(Boolean).map((/** @type {string} */ p) => vaultName(k, p)))];
/** @param {any} k */
const typeOf = (k) => String(k.type ?? k.name).toLowerCase();
/** @param {any} k */
const kindTitle = (k) => k.library?.title ?? k.label ?? human(k.name);

// Which library a kind is a tab of: its kind file's `library.in` ("Music"), else where the catalog's own kinds go (a
// vault's kind files were copied before `in` existed), else a library of its own. Libraries stay separate, each with
// its tabs; papers are a tab of References.
/** @type {Record<string, string>} */
const IN = {
  movie: "Films & Series", show: "Films & Series", series: "Films & Series",
  album: "Music", artist: "Music", song: "Music",
  anime: "Films & Series", manga: "Comics", // anime is television, manga are comics
  book: "Books", science_book: "Books", audiobook: "Books",
  video: "Videos", article: "Web pages", webpage: "Web pages", clip: "Web pages",
  paper: "References",
};
/** @param {any} k */
const libraryOf = (k) => k.library?.in ?? IN[k.name] ?? kindTitle(k);
/** A kind References writes itself (papers: refs.bib, their folders): never a catalog library's. A kind a vault puts in
 *  References (`library.in: References`, its books with its papers) is the catalog's, its tab merged into References'. @param {any} k */
const isPaper = (k) => !k.library?.in && IN[k.name] === "References";
/** @param {string} t */
const slug = (t) => t.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
/** The properties whose values are an item's filters beside its shelf (names, as the side's tags). */
const FACETS = ["genres", "topics", "tags"];
/** What a row's badges and sorts read beside a kind's own properties (absent ones are blank). */
const EXTRA = ["year", "rating", "liked"];
/** @param {any} c */
const names = (c) => (c?.t === "list" ? c.items ?? [] : c ? [c] : []).map((/** @type {any} */ x) => linkText(cellText(x)).replace(/^#/, "").trim()).filter((/** @type {string} */ x) => x && x !== "null");

/** Where a shelf stands between "on the list" and "had it", by its name in the kind file (`to-watch`, `reading`). @param {string} s
 *  @returns {"waiting" | "begun" | "done" | undefined} */
const stageOf = (s) => (/^(to-(watch|read|listen|play|see)|watchlist|wishlist)$/.test(s) ? "waiting" : /^(watching|reading|listening|playing)$/.test(s) ? "begun" : /^(watched|read|listened|played|to-write)$/.test(s) ? "done" : undefined);
/** The properties that make two things alike. @type {[string, "maker" | "cast" | "genre"][]} */
const TRAITS = [["director", "maker"], ["author", "maker"], ["authors", "maker"], ["artists", "maker"], ["cast", "cast"], ["genres", "genre"]];
/** What a written rating is out of: people rate out of 5, 10, 20 or 100, and the number says which. @param {number} n */
const outOf = (n) => [5, 10, 20, 100].find((max) => n <= max) ?? n;

/** Details a source can look up, asked for when a note has none. */
const LOOKED_UP = ["director", "author", "artists", "cast", "genres"];

/** The library of the catalog's kinds whose `libraryOf` is `title`; every kind when `title` is null (the Library
 *  app block). Each kind with notes is a tab; genres, topics and tags are the filters beside the shelves. */
/** @param {Atlas} atlas @param {string | null} [title] */
function librarySource(atlas, title = null) {
  /** @type {any} */
  let data = null; // { at, kinds: [{ k, rows }] }, from the last load
  /** @type {Map<string, any>} */
  const found = new Map(); // a note's path → { k, row }
  /** @param {any} row @param {string} prop */
  const value = (row, prop) => { const i = data.at(prop); return i >= 0 ? row.cells[i] : null; };
  /** @param {any} row */
  const titleOfRow = (row) => cellText(value(row, "title")) || (row.path.split("/").pop() ?? "").replace(/\.md$/, "");
  // References' kinds (papers) are written by References only (refs.bib, their folders): never in a catalog library
  /** @param {any} k */
  const mine = (k) => !isPaper(k) && (title === null || libraryOf(k) === title);
  // the kind's cover property, else the usual ones or the note's first picture (noteCover)
  /** @param {any} k @param {any} row */
  const coverOf = (k, row) => async () => {
    const cell = k.library?.cover ? value(row, vaultName(k, k.library.cover)) : null;
    const set = cell && cellText(cell).trim() && cellText(cell).trim() !== "null";
    const c = set ? cell : await noteCover(atlas, row.path);
    if (!c) return null;
    return c.t === "link" && c.path ? c.path : cellText(c).trim() || null;
  };
  const first = (title ?? "Library").split(/\s*&\s*/)[0];
  return {
    id: title === null ? "catalog" : `catalog.${slug(title)}`, title: title ?? "Library", icon: "library", noun: "items",
    // one query for every note with a type; each kind takes the notes of its type (a kind's `type`, else its name)
    async load() {
      const list = (await kinds(atlas)).filter(mine);
      const props = [...new Set(["type", ...FACETS, ...EXTRA, ...list.flatMap(propsOf), ...list.map((/** @type {any} */ k) => vaultName(k, "watched")), "reading_chapter", "last_read"])];
      const yaml = `filters:\n  and:\n    - file.hasProperty("type")\nviews:\n  - type: table\n    name: all\n    order:\n${["file.name", "file.ctime", ...props].map((p) => `      - ${JSON.stringify(p)}`).join("\n")}\n`;
      const view = (await atlas.query(yaml)).views[0];
      /** @param {string} key */
      const at = (key) => view.columns.findIndex((/** @type {any} */ c) => c.key === key || c.id === key || c.id === `note.${key}`);
      /** @type {Map<string, any[]>} */
      const byType = new Map();
      for (const row of view.rows) {
        const t = linkText(cellText(row.cells[at("type")])).toLowerCase();
        if (!byType.has(t)) byType.set(t, []);
        byType.get(t)?.push(row);
      }
      data = { at, kinds: list.map((/** @type {any} */ k) => ({ k, rows: byType.get(typeOf(k)) ?? [] })) };
      found.clear();
      /** @type {any[]} */
      const items = [];
      for (const { k, rows } of data.kinds) {
        const g = k.library?.group;
        for (const row of rows) {
          found.set(row.path, { k, row });
          const shelf = g ? linkText(cellText(value(row, vaultName(k, g)))) : "";
          const tags = [...new Set(FACETS.flatMap((f) => names(value(row, vaultName(k, f)))))];
          const rating = Number(cellText(value(row, vaultName(k, "rating"))));
          const stage = shelf ? stageOf(shelf.toLowerCase()) : undefined;
          const has = (/** @type {string} */ p) => (k.properties ?? []).includes(p);
          const read = Date.parse(cellText(value(row, "last_read")));
          const liked = /^(true|yes)$/i.test(cellText(value(row, "liked")));
          items.push({
            id: row.path, note: row.path, title: titleOfRow(row),
            // as References shows PDF / notes: what is known of it at a glance
            flags: [...(rating > 0 ? [{ label: outOf(rating) === 5 ? `★ ${rating}` : `★ ${rating}/${outOf(rating)}` }] : []), ...(liked ? [{ label: "♥", tone: "red" }] : [])],
            sub: (k.library?.key ?? []).map((/** @type {string} */ p) => cellText(value(row, vaultName(k, p)))).filter(Boolean).join(" · "),
            rating: rating > 0 ? (rating / outOf(rating)) * 5 : undefined, scale: rating > 0 ? outOf(rating) : 5, stage,
            traits: TRAITS.flatMap(([p, as]) => names(value(row, vaultName(k, p))).map((/** @type {string} */ name) => ({ as, name }))),
            doneAt: Date.parse(cellText(value(row, vaultName(k, "watched")))) || undefined,
            // a series' own place, written by its reader (Suwayomi)
            lastUsed: read || undefined, place: cellText(value(row, "reading_chapter")) || undefined,
            review: () => atlas.readText(row.path).then((t) => parted(t).review, () => ""),
            missing: LOOKED_UP.filter((p) => has(p) && !names(value(row, vaultName(k, p))).length),
            cover: coverOf(k, row), tab: k.name, groups: shelf ? [human(shelf)] : [], tags,
            text: [row.path, ...tags, ...propsOf(k).map((p) => cellText(value(row, p)))].join(" "),
            sort: { title: titleOfRow(row), added: cellText(value(row, "file.ctime")), year: Number(cellText(value(row, vaultName(k, "year")))) || 0, rating: rating || 0 },
          });
        }
      }
      return items;
    },
    // its kinds with notes, the biggest first (an empty kind is no filter; adding by a link finds its kind itself)
    tabs: () => (data?.kinds ?? []).filter((/** @type {any} */ x) => x.rows.length).sort((/** @type {any} */ a, /** @type {any} */ b) => b.rows.length - a.rows.length || kindTitle(a.k).localeCompare(kindTitle(b.k))).map((/** @type {any} */ x) => ({ id: x.k.name, title: kindTitle(x.k) })),
    groupsTitle: "Shelves",
    // a card dragged onto a shelf: written to its kind's shelf property, as a link (a kind with no shelves is left)
    /** @param {any[]} items @param {string} shelf */
    async regroup(items, shelf) {
      for (const i of items) {
        const { k } = found.get(i.id) ?? {};
        const g = k?.library?.group;
        if (g) await atlas.writeProperty(i.id, vaultName(k, g), `[[${(k.library.shelves ?? []).find((/** @type {any} */ sh) => human(sh) === shelf) ?? shelf}]]`);
      }
    },
    layouts: ["covers", "list"],
    sorts: [{ id: "added", label: "date added", desc: true }, { id: "title", label: "title" }, { id: "year", label: "year", desc: true }, { id: "rating", label: "rating", desc: true }],
    search: `Search ${title ? title.toLowerCase() : "the library"}…`,
    empty: `Nothing here yet: add a link above, or capture one — the catalog files it in its kind's folder.`,
    /** @param {any} item */
    async detail(item) {
      const { k, row } = found.get(item.id);
      // the services it is in, from all its properties (the note's own, not only the shown ones)
      /** @type {Record<string, any>} */
      const props = await atlas.noteProps(item.id).catch(() => ({}));
      const cover = vaultName(k, k.library?.cover ?? "");
      const g = k.library?.group;
      const now = g ? linkText(props[vaultName(k, g)]) : "";
      // what it is about: the note's text after its blocks (the kind's `body`, a film's description)
      const { about, review } = await atlas.readText(item.id).then(parted, () => ({ about: "", review: "" }));
      const name = (item.id.split("/").pop() ?? "").replace(/\.md$/, "");
      // the fields Edit offers: the kind's own, as the note names them
      // (single values only: a list of links — genres, cast — is edited in the note, where its links stay links)
      const editable = ["title", ...propsOf(k).filter((/** @type {string} */ p) => p !== "title" && p !== cover)].filter((/** @type {string} */ p) => !Array.isArray(props[p]) && !/^\[\[/.test(String(props[p] ?? "")));
      // the services it is in; a picture's address (its poster) is no place to go, the named services first
      const links = services(props).filter((l) => !/\.(jpe?g|png|webp|gif|avif)(\?|$)/i.test(l.url)).sort((a, b) => Number(a.label.includes(".")) - Number(b.label.includes(".")));
      return {
        kind: kindTitle(k), title: item.title,
        // what the person made of it, before what the services say
        rating: { value: item.rating ?? 0, set: (/** @type {number} */ n) => atlas.writeProperty(item.id, vaultName(k, "rating"), n ? String((n / 5) * (item.scale ?? 5)) : "") }, // in the scale the note already uses
        notes: review ? { title: "Your review", text: review, open: () => atlas.open(item.id) } : undefined,
        lines: (k.library?.key ?? []).map((/** @type {string} */ p) => cellText(value(row, vaultName(k, p)))).filter(Boolean).length ? [{ text: item.sub ?? "" }] : [],
        // the kind's own fields first, then whatever else the note says (authors, ISBN, edition, subjects…): every
        // property with a value, but the title, the picture, the line under the title, the shelf and what is shown
        // elsewhere (tags, links to services, the note's own bookkeeping)
        fields: (() => {
          const key = (k.library?.key ?? []).map((/** @type {string} */ x) => vaultName(k, x));
          const skip = new Set(["title", cover, ...key, g && vaultName(k, g), "tags", "aliases", "cssclasses", "cover", "image", "poster", "kind", "type", "created", "updated", "modified",
            // how Atlas files and draws the note, not something about the thing
            "date", "icon", "topics", "sources", "source", "url", "up", "related", "cover-image", "banner", ...Object.keys(ID_LINKS), ...Object.keys(NAMES)].filter(Boolean));
          const own = propsOf(k).filter((/** @type {string} */ p) => !skip.has(p));
          // a service's id (IMDb's tt0002023, Wikidata's Q42, Open Library's OL7353617M) is what its link below is
          // made of, not something to read: left out by its shape whatever the property is called
          const idLike = (/** @type {string} */ v) => /^[a-z]{0,3}\d{4,}[a-z]?$/i.test(v.trim());
          const rest = Object.keys(props).filter((p) => !skip.has(p) && !own.includes(p) && !/^https?:/i.test(fieldText(props[p])) && !/(^|_)(url|id|ids)$/i.test(p) && !idLike(fieldText(props[p])));
          return [...own.map((/** @type {string} */ p) => [human(p), said(cellText(value(row, p)) || fieldText(props[p]))]), ...rest.map((/** @type {string} */ p) => [human(p), said(fieldText(props[p]))])].filter((e) => e[1] && e[1].length < 400);
        })(),
        actions: [
          { label: "Open note", icon: "edit", primary: true, run: () => atlas.open(item.id) },
          ...links.slice(0, 1).map((l) => ({ label: `Open on ${l.label}`, icon: "link", run: () => (atlas.openLink ? atlas.openLink(l.url) : window.open(l.url, "_blank", "noopener")) })), // as Atlas opens any link
          { label: "Copy link", icon: "copy", title: `[[${name}]]: to link it from a note`, run: () => navigator.clipboard.writeText(`[[${name}]]`).then(() => atlas.toast("Copied", `[[${name}]]`)) },
          { label: "Update", icon: "refresh", more: true, title: "Fetch its details again from the services it is in (your own text is kept)", run: () => atlas.helper.call("refresh", { path: item.id }, { timeout: 120 }) },
          // as References' Edit: its fields in place, each written to the note's property
          { label: "Edit", edit: { fields: editable.map((/** @type {string} */ p) => ({ key: p, label: human(p), value: fieldText(props[p]), half: editable.length > 3 })), save: async (/** @type {Record<string, any>} */ v) => { for (const p of editable) if (v[p] !== fieldText(props[p])) await atlas.writeProperty(item.id, p, v[p]); } } },
          ...(atlas.trash ? [{ label: "Delete…", danger: true, more: true, confirm: { title: `Move ${item.title} to the Trash?`, hint: "Its note goes to .atlas/trash/, where it can be taken back.", button: "Delete" }, run: () => atlas.trash(item.id) }] : []),
        ],
        links: links.slice(1), // the first is the button above
        // its shelf, changed in place (the kind's `group` property, as a link like the catalog writes it)
        choice: g && (k.library?.shelves ?? []).length
          ? { label: "Shelf", options: k.library.shelves.map((/** @type {string} */ sh) => ({ label: human(sh), on: sh === now, run: () => atlas.writeProperty(item.id, vaultName(k, g), `[[${sh}]]`) })) }
          : undefined,
        body: about ? { title: "About", text: about.length > 1200 ? `${about.slice(0, 1200)}…` : about } : undefined,
      };
    },
    /** Asks the services again for what a note lacks; only the catalog's own properties change. @param {any} item */
    complete: (item) => atlas.helper.call("refresh", { path: item.id }, { timeout: 120 }),
    add: {
      placeholder: `Add ${first === "Library" ? "a" : `to ${first.toLowerCase()}:`} link, ISBN or title`, busy: "Adding…",
      /** @param {string} text */
      async run(text) {
        const path = await addChoosing(atlas, text);
        if (path) atlas.toast("Added", path, "success");
        return path;
      },
    },
    /** @param {() => void} reload */
    watch: (reload) => atlas.onFilesChanged((paths) => {
      if (!paths.length || paths.some((p) => p.startsWith(".atlas/kinds/"))) kindsAsk = null;
      if (!paths.length || paths.some((p) => p.endsWith(".md") || p.startsWith(".atlas/kinds/"))) reload();
    }),
    open: (/** @type {any} */ item) => atlas.open(item.id),
  };
}

/** A value as a person reads it: a machine's moment (`2026-11-20T11:51:07Z`) as its day. @param {string} v */
const said = (v) => v.replace(/^(\d{4}-\d{2}-\d{2})T\d{2}:\d{2}\S*$/, "$1");

/** A property's value as one line to edit (a list joined by commas, a link by its words). @param {any} v */
const fieldText = (v) => (Array.isArray(v) ? v.map((x) => linkText(String(x))).join(", ") : v == null ? "" : linkText(String(v)));

/** Adds what `text` names. Words several things match are offered to choose from first (the collections box's
 *  choice, as a picker), then the one picked is added by its IDs. The added note's path; null: nothing chosen. */
/** @param {Atlas} atlas @param {string} text @returns {Promise<string | null>} */
async function addChoosing(atlas, text) {
  const r = /** @type {any} */ (await atlas.helper.call("preview", { text }, { timeout: 120 }));
  const p = r.result ?? r;
  /** @type {any} */
  let pick = {};
  if (p.searched && (p.others ?? []).length) {
    const all = [p.candidate, ...p.others];
    const at = await /** @type {Promise<any>} */ (new Promise((done) => atlas.pick({
      placeholder: `Several things match “${text}” — which one?`, tag: "Catalog", icon: "library",
      items: all.map((/** @type {any} */ c, /** @type {number} */ i) => ({ value: String(i), title: c.label ?? human(c.kind), detail: `${human(c.kind)} · ${Object.entries(c.ids ?? {}).map(([k, v]) => `${k} ${v}`).join(", ")}` })),
      onpick: (v) => done(v == null ? null : all[Number(v)]),
      oncancel: () => done(null),
    })));
    if (!at) return null;
    pick = { kind: at.kind, ids: at.ids };
  }
  const done = /** @type {any} */ (await atlas.helper.call("add", { text, ...pick }, { timeout: 120 }));
  if (!done.result?.path) throw new Error("nothing was recognised in it");
  return done.result.path;
}

/** A note's two voices: what it is about (a service's text), and what the person wrote under a "Review" heading.
 *  @param {string} text */
function parted(text) {
  const at = /^#{1,6}\s*(reviews?|my review|reseña|crítica|opinión|thoughts)\s*$/im.exec(text);
  if (!at) return { about: plainAbout(text), review: "" };
  const after = text.slice(at.index + at[0].length), end = /^#{1,2}\s/m.exec(after)?.index ?? after.length;
  return { about: plainAbout(text.slice(0, at.index) + after.slice(end)), review: plainAbout(after.slice(0, end)) };
}

/** What a note is about, as plain text: its text without frontmatter, blocks, embeds and headings, links by their
 *  words (a film's description, an album's own lines). @param {string} text */
function plainAbout(text) {
  return text.replace(/^---[\s\S]*?\n---\n?/, "").replace(/```[\s\S]*?```/g, "").replace(/!\[\[[^\]]*\]\]/g, "").replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .split("\n").filter((/** @type {string} */ l) => !/^\s*(#|>|\||%%)/.test(l)).join("\n")
    .replace(/\[\[([^\]|]*\|)?([^\]]*)\]\]/g, "$2").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\n{3,}/g, "\n\n").trim();
}

/** One library per group of kinds (`libraryOf`) that the vault has notes of — a research vault shows no empty Anime
 *  or Music tab; the first one of a kind is added with the catalog's Add command, and its library appears then.
 *  Registered as the kinds are known, again when a kind file changes, and (settled) when notes change. References'
 *  kinds (papers) are left to References. */
/** @param {Atlas} atlas */
function registerLibraries(atlas) {
  /** @type {(() => void)[]} */
  let gone = [];
  let shown = "", timer = 0;
  const make = () => kinds(atlas).then(async (list) => {
    const titles = /** @type {string[]} */ ([...new Set(list.filter((/** @type {any} */ k) => !isPaper(k)).map(libraryOf))]);
    const sources = titles.map((t) => ({ t, src: librarySource(atlas, t) }));
    const held = await Promise.all(sources.map(({ src }) => src.load().then((items) => items.length > 0, () => false)));
    const keep = sources.filter((_, i) => held[i]);
    const key = keep.map((x) => x.t).join("\n");
    if (key === shown) return; // the same libraries: nothing redrawn
    shown = key;
    gone.forEach((f) => f());
    gone = keep.map(({ t, src }) => atlas.registerLibrary(/** @type {any} */ ({ ...src, icon: list.find((/** @type {any} */ k) => libraryOf(k) === t)?.library?.icon ?? "library" })));
  }, () => {});
  void make();
  atlas.onFilesChanged((paths) => {
    if (!paths.length || paths.some((p) => p.startsWith(".atlas/kinds/"))) { kindsAsk = null; void make(); return; }
    if (paths.some((p) => p.endsWith(".md"))) { clearTimeout(timer); timer = setTimeout(() => void make(), 3000); } // a note of a new kind
  });
}

/** @param {Atlas} atlas */
function appBlock(atlas) {
  /** @param {HTMLElement} host */
  return (host) => {
    return libraryPage(own(host), librarySource(atlas), atlas);
  };
}

/** @param {Atlas} atlas */
export function register(atlas) {
  atlas.registerBlock("catalog.library", libraryBlock(atlas), {
    title: "Catalog: a collection",
    options: [
      { key: "base", label: "Base file", kind: "text" },
      { key: "layout", label: "Layout", kind: "choice", choices: ["shelves", "grid", "table"] },
      { key: "group", label: "Shelves from", kind: "text" },
      { key: "cover", label: "Cover property", kind: "text" },
    ],
  });
  atlas.registerBlock("catalog.item", itemBlock(atlas), { title: "Catalog: this item" });
  atlas.registerBlock("catalog.collections", collectionsBlock(atlas), { title: "Catalog: all collections" });
  atlas.registerBlock("catalog.app", appBlock(atlas), { title: "Catalog: the Library app (every kind)" });
  // the vault's libraries: a tab of the Libraries page (this plugin's pane; the phone's Library) per group of kinds,
  // known from the helper (none without one: a vault that only shows the page)
  if (atlas.plugin.has_helper) registerLibraries(atlas);
  // from anywhere: a link, DOI, arXiv id or ISBN into its library (what Clip's "Clip a web page…" did, for every kind)
  atlas.registerCommand({
    id: "add", title: "Add to the catalog…",
    run: () => void ((atlas.version ?? 0) >= 23 ? atlas.openDialog(undefined, { title: "Add to the catalog", width: 640, height: 460, view: "add.js" }) : atlas.pick({
      placeholder: "A link, DOI, arXiv id, ISBN or title…", tag: "Catalog", icon: "library", items: [], typed: (t) => `Add ${t}`,
      onpick: async (text) => {
        if (!text?.trim()) return;
        try {
          const path = await addChoosing(atlas, text.trim());
          if (path) { atlas.open(path); atlas.toast("Added", path, "success"); }
        } catch (err) { atlas.toast("Not added", err instanceof Error ? err.message : String(err), "error"); }
      },
    })),
  });
}
