// AniList for the catalog: `lookup` finds a manga or an anime by its AniList or MyAnimeList id (a MangaDex title by the
// links MangaDex keeps) and answers the catalog's fields. Requests go through Atlas's core. Tests: anime.test.ts.
import type { Params } from "atlas-helper";

const ANILIST = "https://graphql.anilist.co";
const MANGADEX = "https://api.mangadex.org";

const QUERY = `query ($id: Int, $mal: Int, $type: MediaType) {
  Media(id: $id, idMal: $mal, type: $type) {
    id idMal siteUrl status chapters volumes episodes genres description(asHtml: false)
    title { romaji english native } startDate { year } coverImage { extraLarge large }
    staff(perPage: 6, sort: RELEVANCE) { edges { role node { name { full } } } }
    studios(isMain: true) { nodes { name } }
  }
}`;

const STATUS: Record<string, string> = { FINISHED: "finished", RELEASING: "ongoing", NOT_YET_RELEASED: "not yet out", CANCELLED: "cancelled", HIATUS: "on hiatus" };

interface Media {
  id: number; idMal?: number | null; status?: string; chapters?: number | null; volumes?: number | null; episodes?: number | null;
  genres?: string[]; description?: string | null; title?: { romaji?: string; english?: string | null; native?: string | null };
  startDate?: { year?: number | null }; coverImage?: { extraLarge?: string; large?: string };
  staff?: { edges?: { role?: string; node: { name: { full: string } } }[] }; studios?: { nodes?: { name?: string }[] };
}

const HEADERS = { "Content-Type": "application/json", "User-Agent": "Atlas/0.1 (personal notes app; catalog-anime)" };

/** AniList's description without its markup (`<br>`, `<i>`, "(Source: …)"). */
export function plain(text: string | null | undefined): string | undefined {
  const t = (text ?? "").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").trim().replace(/\n*\(Source:[^)]*\)\s*$/, "");
  return t.replace(/\n{3,}/g, "\n\n").trim() || undefined;
}

/** One name as text, several as a list, none as nothing. */
function oneOrList(names: (string | undefined)[]): string | string[] | undefined {
  const all = [...new Set(names.filter((n): n is string => !!n))];
  return all.length === 1 ? all[0] : all.length ? all : undefined;
}

/** The plugin's settings (Settings → Catalog · Anime & manga), read leniently. */
function prefs(params: Params) {
  const st = (params.settings ?? {}) as Record<string, unknown>;
  const g = Number(st.genres);
  return {
    title: st.title === "romaji" || st.title === "native" ? st.title : "english",
    genres: st.genres === undefined || st.genres === "" || !Number.isFinite(g) ? 5 : Math.max(0, Math.min(20, Math.round(g))),
    description: st.description !== false,
  } as const;
}

function fieldsOf(kind: string, m: Media, want: ReturnType<typeof prefs>): Record<string, unknown> {
  const title = m.title ?? {};
  // the title the vault reads them by: English (else the romanised one), the romanised, or the original script
  const shown = want.title === "native" ? title.native || title.romaji : want.title === "romaji" ? title.romaji || title.english : title.english || title.romaji;
  const authors = (m.staff?.edges ?? []).filter((e) => /story|art|original/i.test(e.role ?? "")).map((e) => e.node.name.full);
  const f: Record<string, unknown> = {
    title: shown,
    original_title: want.title === "native" ? title.romaji : title.native,
    language: title.native ? "ja" : undefined,
    year: m.startDate?.year,
    publication: STATUS[m.status ?? ""],
    genres: (m.genres ?? []).slice(0, want.genres),
    description: want.description ? plain(m.description) : undefined,
    cover: m.coverImage?.extraLarge || m.coverImage?.large,
  };
  if (kind === "manga") Object.assign(f, { author: oneOrList(authors), chapters: m.chapters, volumes: m.volumes });
  else Object.assign(f, { studio: oneOrList((m.studios?.nodes ?? []).map((n) => n.name)), episodes: m.episodes });
  if (f.original_title === f.title) f.original_title = undefined;
  return Object.fromEntries(Object.entries(f).filter(([, v]) => v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && !v.length)));
}

export async function lookup(params: Params) {
  const kind = String(params.kind || "manga");
  const ids: Record<string, string> = { ...((params.ids ?? {}) as Record<string, string>) };
  if (ids.mangadex && !ids.anilist && !ids.myanimelist) {
    const links = (await atlas.fetchJson(`${MANGADEX}/manga/${ids.mangadex}`, { headers: HEADERS }))?.data?.attributes?.links ?? {};
    if (links.al) ids.anilist = links.al;
    if (links.mal) ids.myanimelist = links.mal;
  }
  const variables: Record<string, unknown> = { type: kind === "manga" ? "MANGA" : "ANIME" };
  if (ids.anilist) variables.id = parseInt(ids.anilist, 10);
  else if (ids.myanimelist) variables.mal = parseInt(ids.myanimelist, 10);
  else return { fields: {}, skipped: "no AniList or MyAnimeList id (MangaDex names none for this title)" };
  const m: Media | undefined = (await atlas.fetchJson(ANILIST, { method: "POST", headers: HEADERS, body: { query: QUERY, variables } }))?.data?.Media;
  if (!m) return { fields: {}, skipped: "AniList does not know it" };
  const outIds: Record<string, string> = { anilist: String(m.id) };
  if (m.idMal) outIds.myanimelist = String(m.idMal);
  return { ids: outIds, fields: fieldsOf(kind, m, prefs(params)) };
}

atlas.methods({ lookup });
