// The Libraries page's start: what the person is in the middle of, what to take next and why, and what they thought of
// the last ones. All of it from the items themselves (their ratings, shelves and makers): nothing is asked of a service.
import type { LibraryItem } from "../../../../../ui/src/lib/plugin-api";

/** What an item shares with others counts for this much: its maker says more than its genre. */
const WEIGHT: Record<string, number> = { maker: 1, cast: 0.5, genre: 0.4 };
/** A single rating says little: each average is drawn towards the person's own by this many ratings of it. */
const DOUBT = 2;

export interface Next { item: LibraryItem; reason: string; score: number }

/** A genre is a reason when its average is this much over the person's own. */
const STANDS_OUT = 0.25;

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const stars = (n: number) => `★ ${Math.round(n * 10) / 10}`;
const bare = (title: string) => title.replace(/ \(\d{4}\)$/, "");
const key = (t: { as: string; name: string }) => `${t.as}\n${t.name.toLowerCase()}`;
const name = (i: LibraryItem) => bare(i.title).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

/** What waits (the person's own list first, then what their servers hold and they have not had), the likeliest to be
 *  liked first, each with its reason. A server's thing with no reason is left out: it is no suggestion. */
export function next(items: LibraryItem[], max = 8): Next[] {
  const rated = items.filter((i) => (i.rating ?? 0) > 0);
  const usual = rated.length ? mean(rated.map((i) => i.rating!)) : 0;
  const by = new Map<string, LibraryItem[]>();
  for (const i of rated) for (const t of i.traits ?? []) by.set(key(t), [...(by.get(key(t)) ?? []), i]);

  const judge = (item: LibraryItem): Next => {
    let score = 0;
    const why: { says: number; text: string }[] = [];
    for (const t of item.traits ?? []) {
      const like = by.get(key(t));
      if (!like) continue;
      const avg = mean(like.map((i) => i.rating!));
      score += ((avg * like.length + DOUBT * usual) / (like.length + DOUBT) - usual) * (WEIGHT[t.as] ?? 0.2);
      const top = like.reduce((a, b) => (b.rating! > a.rating! ? b : a));
      // a person in common is a reason once one of theirs was liked; a genre only when it stands out from the usual
      if (t.as !== "genre" && top.rating! >= usual) why.push({ says: WEIGHT[t.as], text: `${t.as === "cast" ? "With" : "By"} ${t.name}: you gave ${bare(top.title)} ${stars(top.rating!)}` });
      else if (t.as === "genre" && like.length >= 3 && avg >= usual + STANDS_OUT) why.push({ says: WEIGHT.genre, text: `${t.name}: you give it ${stars(avg)} on average` });
    }
    return { item, score, reason: why.sort((a, b) => b.says - a.says)[0]?.text ?? "" };
  };
  const had = new Set(items.filter((i) => !i.from).map(name));
  // what is begun is "Go on with" (by name: a series' note and its reader's entry are two items)
  const going = new Set(begun(items, Infinity).map(name));
  const mine = items.filter((i) => !i.from && i.stage === "waiting" && !going.has(name(i))).map(judge);
  const theirs = items.filter((i) => i.from && !i.lastUsed && !had.has(name(i))).map(judge).filter((n) => n.reason && n.score > 0);
  // one with a reason is put before one that is only on the list
  const worth = (n: Next) => n.score + (n.reason ? 0.2 : 0);
  const order = (a: Next, b: Next) => worth(b) - worth(a) || name(a.item).localeCompare(name(b.item));
  // a server's best has a place even beside a long list of one's own
  const kept = theirs.sort(order).slice(0, Math.max(max - mine.length, Math.min(2, theirs.length)));
  return [...mine.sort(order).slice(0, max - kept.length), ...kept];
}

/** What is begun and not finished, the last used first; what is only on a "watching" shelf after those. */
export function begun(items: LibraryItem[], max = 12): LibraryItem[] {
  return items.filter((i) => (i.progress ?? 0) < 1 && ((i.lastUsed && i.stage !== "done") || i.stage === "begun"))
    .sort((a, b) => (b.lastUsed ?? 0) - (a.lastUsed ?? 0) || a.title.localeCompare(b.title)).slice(0, max);
}

/** What the person rated, the last had first. */
export function thoughts(items: LibraryItem[], max = 6): LibraryItem[] {
  return items.filter((i) => !i.from && (i.rating ?? 0) > 0).sort((a, b) => (b.doneAt ?? 0) - (a.doneAt ?? 0) || b.rating! - a.rating!).slice(0, max);
}
