// Local files as blob: URLs. /api/raw requires the x-atlas header, which <img src> cannot send,
// so images are fetched once with the header and cached as object URLs.
import { api } from "./api";
import { keepCapped } from "./capped";

const cache = new Map<string, Promise<string>>();
/** Files and thumbnails kept as blob: URLs: a session of browsing full-size pictures would otherwise hold them all. */
const KEPT = 400;

/** The cached URL of `key` (made the newest), else `make`'s, remembered; a failure is not remembered. */
function cached(key: string, make: () => Promise<string>): Promise<string> {
  let p = cache.get(key);
  if (!p) {
    p = make();
    p.catch(() => { if (cache.get(key) === p) cache.delete(key); });
  }
  keepCapped(cache, key, p, KEPT, forget);
  return p;
}
/** A URL no longer cached is freed later, not now: an <img> handed it a moment ago may still be loading it. */
function forget(p: Promise<string>): void {
  p.then((u) => {
    for (const [path, v] of ready) if (v === u) ready.delete(path);
    setTimeout(() => URL.revokeObjectURL(u), 30_000);
  }, () => {});
}

/** A picture's file as a blob: URL — a JPEG XL as the core's decoding of it (see `JXL_WIDTH`). */
export function blobUrl(path: string): Promise<string> {
  return cached(path, () => (isJxl(path) ? api.thumb(path, JXL_WIDTH) : api.raw(path)).then((b) => URL.createObjectURL(b)));
}

/** JPEG XL is decoded by the core (jxl-oxide, thumbs.rs), never by the page's engine: Chrome's and Firefox's read none,
 *  WebKit's can stall the page on a large one, Android's WebView has none. The core's PNG at this width (its largest,
 *  kept in its cache) stands for the file wherever a picture is shown. */
const JXL_WIDTH = 2048;
const isJxl = (path: string) => /\.jxl$/i.test(path);

/** A small version of an image (`/api/thumb`, downscaled + cached by the core) as a blob: URL.
 *  Galleries use this: full-size figures (10+ megapixels each) stall the WebView when decoded. */
export function thumbUrl(path: string, width = 320): Promise<string> {
  return cached(`${path}\u0000${width}`, () => api.thumb(path, width).then((b) => URL.createObjectURL(b)));
}

let pdfQueue: Promise<unknown> = Promise.resolve();

/** A PDF's first page as a picture (a blob: URL, `width` CSS px wide): a library's cover for a paper or a book that has
 *  only its PDF. The core's, kept in its cache; else drawn here (PDFium or pdf.js, loaded on first use), one PDF at a
 *  time so a shelf of them never opens dozens of documents at once; only the first page's bytes are read (by ranges). */
export function pdfThumbUrl(path: string, width = 260): Promise<string> {
  return cached(`${path}\u0000pdf${width}`, () => {
    const draw = async () => {
      const blob = await (await import("./pdf-pages")).pageBlob(path, 1, width, "image/jpeg");
      if (!blob) throw new Error("the page did not draw");
      return URL.createObjectURL(blob);
    };
    // the core's cover, drawn as the PDF arrived (thumbs.rs `pdf_cover`); drawn here (lib/pdf-pages.ts) only where
    // it has no PDF renderer (a phone's core), one at a time
    return api.thumb(path, width).then((b) => URL.createObjectURL(b), () => {
      const mine = pdfQueue.then(draw, draw);
      pdfQueue = mine.catch(() => {});
      return mine;
    });
  });
}

/** Synchronous peek for the live-preview resolver (null until the fetch has landed). */
const ready = new Map<string, string>();
export function blobUrlNow(path: string): string | null {
  return ready.get(path) ?? null;
}
export function warm(path: string): Promise<string> {
  return blobUrl(path).then((u) => (ready.set(path, u), u));
}

/** Drop every cached file (the page may have missed changes). */
export function invalidateAll(): void {
  for (const path of new Set([...ready.keys(), ...[...cache.keys()].map((k) => k.split("\u0000")[0])])) invalidate(path);
}

/** Drop a cached file (it changed on disk); the pictures on screen showing it are drawn again from the new file. */
export function invalidate(path: string): void {
  ready.delete(path);
  if (/\.pdf$/i.test(path)) void import("./pdf-pages").then((m) => m.forgetPdf(path));
  for (const [k, p] of cache) {
    if (k !== path && !k.startsWith(`${path}\u0000`)) continue; // the file and its thumbnails
    cache.delete(k);
    forget(p); // a pasted picture's own write: its <img> was handed the URL just before
    redrawLater(k, p);
  }
}

/** The URL a cache key stands for, made again (the key's shape says which: the file, a thumbnail, a PDF's cover). */
function remake(key: string): Promise<string> {
  const [path, size] = key.split("\u0000");
  if (size === undefined) return warm(path);
  return size.startsWith("pdf") ? pdfThumbUrl(path, Number(size.slice(3))) : thumbUrl(path, Number(size));
}

/** A file being written sends several changes: it is read again once they have stopped. */
const REDRAW_WAIT = 300;
const redraws = new Map<string, { t: ReturnType<typeof setTimeout>; olds: Promise<string>[] }>();

/** Every <img> still showing one of the key's old URLs is given its new one, once the file has settled. One place for
 *  every view — an Image tab, a note's embed, a Base's cards, a plugin's picture: none of them follows the file itself.
 *  Pictures nobody shows are not read again. */
function redrawLater(key: string, old: Promise<string>): void {
  const was = redraws.get(key);
  clearTimeout(was?.t);
  const olds = [...(was?.olds ?? []), old];
  redraws.set(key, { olds, t: setTimeout(() => {
    redraws.delete(key);
    void Promise.allSettled(olds).then((rs) => {
      for (const r of rs) if (r.status === "fulfilled") supersede(r.value, key);
      swapIn(document);
    });
  }, REDRAW_WAIT) });
}

/** Old URL → the key it showed, for pictures out of the page when their file changed: a hidden tab's content is taken
 *  out of the page (dock.ts `onlyWhenVisible`) and put back as it was, its <img> still on the old picture. Kept a
 *  while, then forgotten; watched only while there is one. */
const superseded = new Map<string, { key: string; at: number }>();
const SUPERSEDED_MS = 30 * 60_000;
let returning: MutationObserver | null = null;

function supersede(url: string, key: string): void {
  const now = Date.now();
  for (const [u, v] of superseded) if (now - v.at > SUPERSEDED_MS) superseded.delete(u);
  superseded.set(url, { key, at: now });
  if (!returning && typeof MutationObserver !== "undefined") {
    returning = new MutationObserver((ms) => {
      if (!superseded.size) { returning?.disconnect(); returning = null; return; }
      for (const m of ms) for (const n of m.addedNodes) if (n instanceof Element) swapIn(n);
    });
    returning.observe(document.body, { childList: true, subtree: true });
  }
}

/** The pictures under `root` showing a superseded URL, each given its key's current one. */
function swapIn(root: ParentNode): void {
  const byKey = new Map<string, HTMLImageElement[]>();
  const imgs = root instanceof HTMLImageElement ? [root] : [...root.querySelectorAll<HTMLImageElement>("img[src^='blob:']")];
  for (const i of imgs) {
    const key = superseded.get(i.src)?.key;
    if (key) byKey.set(key, [...(byKey.get(key) ?? []), i]);
  }
  for (const [key, shown] of byKey) {
    void remake(key).then((u) => shown.forEach((i) => { if (superseded.get(i.src)?.key === key) i.src = u; }), () => {});
  }
}

const TRANSPARENT = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
export const PLACEHOLDER = TRANSPARENT;

/** Fill every `img[data-src]` under `root` from the blob cache. */
export function hydrateImages(root: HTMLElement): Promise<unknown> {
  const imgs = Array.from(root.querySelectorAll<HTMLImageElement>("img[data-src]"));
  return Promise.all(
    imgs.map((img) =>
      warm(img.dataset.src!).then(
        (u) => { img.src = u; },
        () => { img.classList.add("is-missing"); img.alt = `missing: ${img.dataset.src}`; },
      ),
    ),
  );
}
