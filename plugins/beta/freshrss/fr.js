// @ts-check
// FreshRSS's two APIs as this plugin uses them, without a page or a helper around them (fr.test.mjs runs these on
// cut-down copies of their answers): the Google Reader API (`/api/greader.php`, what FreshRSS recommends and its apps
// use: feeds, unread counts, streams with continuations, read and starred marks) and, as the fallback, the Fever API
// (`/api/fever.php`, one key, fewer features). Both are turned into one article shape:
//   { id, title, url, feed, feedId, author, published (ms), crawled (ms), html, read, starred }
// so the helper, the reader pane and the tools never see which one answered (`crawled`, ms: when FreshRSS fetched it,
// Google Reader's only; 0 from Fever).

/** Google Reader's states, as stream ids and tags. */
export const READ = "user/-/state/com.google/read";
export const STARRED = "user/-/state/com.google/starred";
export const ALL = "user/-/state/com.google/reading-list";

/** How many articles one page of a stream asks for. */
export const PAGE = 50;

// ---------------------------------------------------------------------------------------------- Google Reader API

/** The `Auth` token of a ClientLogin answer (`SID=…\nLSID=…\nAuth=…`), or null when the login was refused. @param {any} text */
export function loginToken(text) {
  const m = String(text ?? "").match(/^Auth=(.+)$/m);
  return m ? m[1].trim() : null;
}

/** The header every Google Reader call carries once signed in. @param {string} token */
export const authHeader = (token) => ({ Authorization: `GoogleLogin auth=${token}` });

/** The address of one page of a stream: `feed/12`, ALL, STARRED; only the unread with `unread`; `c` a continuation.
 *  @param {{ stream?: string; unread?: boolean; n?: number; c?: string }} [opts] */
export function streamPath({ stream = ALL, unread = false, n = PAGE, c = "" } = {}) {
  const q = [`n=${n}`, ...(unread ? [`xt=${encodeURIComponent(READ)}`] : []), ...(c ? [`c=${encodeURIComponent(c)}`] : [])];
  return `/reader/api/0/stream/contents/${encodeURIComponent(stream)}?output=json&${q.join("&")}`;
}

/** An item of a Google Reader stream → an article. */
/** @param {any} it */
export function articleOf(it) {
  const tags = (it.categories ?? []).map(String);
  const has = (/** @type {string} */ state) => tags.some((/** @type {string} */ t) => t.endsWith(state.replace("user/-", "")));
  const link = (it.canonical ?? it.alternate ?? [])[0]?.href ?? null;
  return {
    id: String(it.id), title: String(it.title ?? "").trim() || "(untitled)", url: link, feed: String(it.origin?.title ?? ""),
    feedId: String(it.origin?.streamId ?? ""), author: String(it.author ?? ""),
    published: Number(it.published) ? Number(it.published) * 1000 : Number(it.crawlTimeMsec) || 0, crawled: Number(it.crawlTimeMsec) || 0,
    html: String(it.content?.content ?? it.summary?.content ?? ""), read: has(READ), starred: has(STARRED),
  };
}

/** A stream's answer → its articles and the continuation of the next page ("" when it was the last). */
export const streamOf = (/** @type {any} */ answer) => ({ articles: (answer?.items ?? []).map(articleOf), more: String(answer?.continuation ?? "") });

/** The subscriptions and the unread counts → the feeds, each with its folder and how many are unread, by name.
 *  @param {any} subs @param {any} counts */
export function feedsOf(subs, counts) {
  /** @type {Map<string, number>} */
  const unread = new Map((counts?.unreadcounts ?? []).map((/** @type {any} */ u) => [String(u.id), Number(u.count) || 0]));
  return (subs?.subscriptions ?? [])
    .map((/** @type {any} */ s) => ({ id: String(s.id), title: String(s.title ?? s.id), folder: String(s.categories?.[0]?.label ?? ""), site: s.htmlUrl ?? null, unread: unread.get(String(s.id)) ?? 0 }))
    .sort((/** @type {any} */ a, /** @type {any} */ b) => a.folder.localeCompare(b.folder) || a.title.localeCompare(b.title));
}

/** The body of an `edit-tag` (marking articles read, unread, starred…): one `i` per article — a repeated field, which
 *  is why the helper writes this body itself instead of the core's form map — the tag to add or remove, and `T`, the
 *  write token Google Reader asks of every change. */
/** @param {string[]} ids @param {{ add?: string; remove?: string }} opts @param {string} token */
export function editTagBody(ids, { add = "", remove = "" }, token) {
  const f = (/** @type {string} */ k, /** @type {string} */ v) => `${k}=${encodeURIComponent(v)}`;
  return [...ids.map((i) => f("i", i)), ...(add ? [f("a", add)] : []), ...(remove ? [f("r", remove)] : []), f("T", token)].join("&");
}

/** A mark asked of the reader (`read`, `unread`, `star`, `unstar`) → the tag change. @param {string} mark */
export function changeOf(mark) {
  const change = /** @type {Record<string, { add?: string; remove?: string }>} */ ({ read: { add: READ }, unread: { remove: READ }, star: { add: STARRED }, unstar: { remove: STARRED } })[mark];
  if (!change) throw new Error(`no mark ${JSON.stringify(mark)} (read, unread, star, unstar)`);
  return change;
}

// ---------------------------------------------------------------------------------------------- Fever API

/** A Fever item → an article (`feeds`: Fever's feed list, for the feed's name). Fever's ids are numbers. */
/** @param {any} it @param {Map<number, string>} [feeds] */
export function feverArticle(it, feeds = new Map()) {
  return {
    id: String(it.id), title: String(it.title ?? "").trim() || "(untitled)", url: it.url ?? null, feed: feeds.get(Number(it.feed_id)) ?? "",
    feedId: it.feed_id != null ? `feed/${it.feed_id}` : "", author: String(it.author ?? ""), published: (Number(it.created_on_time) || 0) * 1000, crawled: 0,
    html: String(it.html ?? ""), read: !!Number(it.is_read), starred: !!Number(it.is_saved),
  };
}

/** Fever's `feeds` answer → feed names by id, and the feeds with their unread counts (from `unread_item_ids` and the
 *  items' feeds, when known). */
/** @param {any} answer @param {Map<number, number>} [unreadByFeed] */
export function feverFeeds(answer, unreadByFeed = new Map()) {
  const feeds = answer?.feeds ?? [];
  return {
    names: new Map(feeds.map((/** @type {any} */ f) => [Number(f.id), String(f.title ?? f.id)])),
    list: feeds.map((/** @type {any} */ f) => ({ id: `feed/${f.id}`, title: String(f.title ?? f.id), folder: "", site: f.site_url ?? null, unread: unreadByFeed.get(Number(f.id)) ?? 0 })).sort((/** @type {any} */ a, /** @type {any} */ b) => a.title.localeCompare(b.title)),
  };
}

/** A mark → Fever's `mark=item&as=…` query, or null when Fever cannot (it has no "unread" for an item before 1.0).
 *  @param {string} mark @param {string|number} id */
export function feverMark(mark, id) {
  const as = /** @type {Record<string, string>} */ ({ read: "read", unread: "unread", star: "saved", unstar: "unsaved" })[mark];
  if (!as) throw new Error(`no mark ${JSON.stringify(mark)} (read, unread, star, unstar)`);
  return `mark=item&as=${as}&id=${encodeURIComponent(id)}`;
}

// ---------------------------------------------------------------------------------------------- both

/** An article as an agent reads it: no HTML, its text (cut to `chars`), when, which feed, the marks. */
/** @param {any} a @param {string} [text] @param {number} [chars] */
export function forAgent(a, text = "", chars = 0) {
  return {
    id: a.id, title: a.title, url: a.url, feed: a.feed, published: a.published ? new Date(a.published).toISOString() : null, read: a.read, starred: a.starred,
    ...(text ? { text: chars ? text.slice(0, chars) : text } : {}),
  };
}

/** The unread articles a round has not told yet: newer than the last round (`since`, ms; by FreshRSS's crawl time
 *  where it gives one, else the publication time) and not among the ids it told (`told`), newest first. */
/** @param {any[]} articles @param {number} since @param {any[]} [told] */
export function newSince(articles, since, told = []) {
  const seen = new Set(told);
  return articles.filter((a) => !a.read && (a.crawled || a.published) > since && !seen.has(a.id)).sort((a, b) => (b.crawled || b.published) - (a.crawled || a.published));
}

/** The one notice of a round: how many, from which feeds, the newest titles; opening it opens the reader. Replaces
 *  the last round's (one id), so a day of rounds is one notice, not a pile. */
/** @param {any[]} fresh @param {number} [shown] */
export function noticeOf(fresh, shown = 3) {
  if (!fresh.length) return null;
  const feeds = [...new Set(fresh.map((a) => a.feed).filter(Boolean))];
  const titles = fresh.slice(0, shown).map((a) => `• ${a.title}${a.feed ? ` (${a.feed})` : ""}`);
  const rest = fresh.length > shown ? [`and ${fresh.length - shown} more`] : [];
  return {
    id: "freshrss-new", title: `${fresh.length} new article${fresh.length === 1 ? "" : "s"} in FreshRSS${feeds.length === 1 ? `: ${feeds[0]}` : ""}`,
    body: [...titles, ...rest].join("\n"),
  };
}

/** A note's file name from an article's title (what Obsidian and every OS accept). */
export const fileName = (/** @type {any} */ t) => String(t).replace(/[\\/:*?"<>|#^[\]]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) || "Article";
