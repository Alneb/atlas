// Downloader: the `send` tool, the catalog's link. One request per captured thing, shaped by a preset — `custom` (the
// address, method, body and token header set by hand), `MeTube`, `TubeArchivist` or `tubekeep` — through Atlas's
// core, which adds the token and, behind a gate, the kept sign-in or bypass key: the helper never holds either. The
// answer is one property on the note; a note that has it already is not sent again (a catalog Update must not queue
// the same thing twice). A preset may name two addresses, tried in order: tubekeep's address on the server's own
// network (no gate: what a server's core reaches), then its public one (a phone, a laptop away from home).
// Tests: helper.test.ts, tubearchivist.test.ts, tubekeep.test.ts.
import type { Params } from "atlas-helper";

type Headers = Record<string, string | { secret: string; prefix?: string }>;
interface Request { url: string; method: string; headers: Headers; body?: string }
type Preset = "custom" | "MeTube" | "TubeArchivist" | "tubekeep";
const PRESETS: Preset[] = ["MeTube", "TubeArchivist", "tubekeep"];

/** `{name}` in a template replaced by each value, put through `quote` (JSON-escaped in a body, URL-escaped in an address). */
function fill(template: string, values: Record<string, unknown>, quote: (v: string) => string): string {
  return Object.entries(values).reduce((out, [k, v]) => out.replaceAll(`{${k}}`, quote(String(v ?? ""))), template);
}

/** A value inside a JSON string: its escapes, without the quotes. */
const jsonInner = (v: string) => JSON.stringify(v).slice(1, -1);
/** Every reserved character escaped (an address's query part). */
const urlPart = (v: string) => atlas.url.quote(v, "");
const JSON_HEADERS = { "Content-Type": "application/json", Accept: "application/json" };

export function presetOf(s: Record<string, unknown>): Preset {
  return PRESETS.find((p) => p === s.preset) ?? "custom";
}

/** The note property the answer goes in: the setting, else the preset's own. */
export function answerOf(s: Record<string, unknown>): string {
  const own: Partial<Record<Preset, string>> = { TubeArchivist: "tubearchivist", tubekeep: "tubekeep" };
  return String(s.answer ?? "").trim() || own[presetOf(s)] || "downloaded";
}

interface Thing { url: string; kind: string; title?: string; artist?: string; youtube: string }

/** A request to try, and the value the note keeps when it is taken. */
interface Try { req: Request; value: string; check?: (text: string) => string | null }
const baseOf = (v: unknown) => String(v ?? "").trim().replace(/\/+$/, "");

/** tubekeep's answer to `POST /api/v1/queue`: null when the video is queued or already kept, else why not. */
export function tubekeepRefusal(text: string): string | null {
  const a = JSON.parse(text || "{}") as { queued?: string[]; skipped?: { reason?: string }[] };
  if ((a.queued ?? []).length) return null;
  const reason = a.skipped?.[0]?.reason ?? "nothing queued";
  return reason === "already in the library" ? null : reason;
}

/** The requests a preset makes for `t`, in the order to try them (the next one only when the first is unreachable). */
async function requestsFor(s: Record<string, unknown>, t: Thing): Promise<Try[] | { skipped: string }> {
  const address = String(s.address ?? "").trim(), base = baseOf(address);
  const hasToken = Boolean(await atlas.secret("token"));
  switch (presetOf(s)) {
    case "tubekeep": {
      if (!t.youtube) return { skipped: "tubekeep takes only YouTube videos" };
      const headers: Headers = { ...JSON_HEADERS, ...(hasToken ? { Authorization: { secret: "token", prefix: "Bearer " } } : {}) };
      const body = JSON.stringify({ targets: [t.youtube], keep: s.keep === "Watch later" ? "watch-later" : "archive" });
      const page = `${base || baseOf(s.internal)}/watch/${t.youtube}`; // the note links what a person opens: the public address
      const at = (b: string) => ({ req: { url: `${b}/api/v1/queue`, method: "POST", headers, body }, value: page, check: tubekeepRefusal });
      return [baseOf(s.internal), base].filter(Boolean).map(at);
    }
    case "TubeArchivist": {
      if (!t.youtube) return { skipped: "TubeArchivist takes only YouTube videos" };
      const headers: Headers = { ...JSON_HEADERS, ...(hasToken ? { Authorization: { secret: "token", prefix: "Token " } } : {}) };
      const body = JSON.stringify({ data: [{ youtube_id: t.youtube, status: "pending" }] });
      return [{ req: { url: `${base}/api/download/`, method: "POST", headers, body }, value: `${base}/video/${t.youtube}/` }];
    }
    case "MeTube": {
      const body = JSON.stringify({ url: t.url, quality: "best", format: t.kind === "song" ? "mp3" : "any" });
      return [{ req: { url: `${base}/add`, method: "POST", headers: { ...JSON_HEADERS }, body }, value: "requested" }];
    }
    case "custom": {
      const values = { url: t.url, kind: t.kind, title: t.title, artist: t.artist, id: t.youtube };
      const method = String(s.method || "POST").toUpperCase();
      const headers: Headers = { ...JSON_HEADERS };
      const header = String(s.header ?? "").trim();
      if (header && hasToken) headers[header] = { secret: "token" };
      const req: Request = { url: fill(address, values, urlPart), method, headers };
      if (method !== "GET") {
        req.body = fill(String(s.body || '{"url": "{url}"}'), values, jsonInner);
        JSON.parse(req.body); // a body that is not JSON is a settings mistake, said before anything is sent
      }
      return [{ req, value: "requested" }];
    }
  }
}

async function send(params: Params) {
  const s = params.settings ?? {};
  const kind = String(params.kind ?? "");
  const answer = answerOf(s);
  const note = (params.note ?? {}) as Record<string, unknown>;
  if (String(note[answer] ?? "").trim()) return {}; // sent before: the note says so
  if (!((s.kinds as string[] | undefined) ?? ["song"]).includes(kind)) {
    return { fields: {}, skipped: `${kind} is not sent (Settings → Downloader → Kinds to send)` };
  }
  const options = (params.options ?? {}) as Record<string, unknown>;
  if (s.auto === false && !options.send && !options.archive) return { fields: {}, skipped: "sending is switched off (Settings → Downloader)" };
  const ids = (params.ids ?? {}) as Record<string, string>, props = (params.props ?? {}) as Record<string, string>;
  const url = ids.url || props.source;
  const where = String(s.address ?? "").trim() || (presetOf(s) === "tubekeep" ? String(s.internal ?? "").trim() : "");
  if (!url || !where) return { fields: {}, skipped: "no address to send, or no download service set" };
  const made = await requestsFor(s, { url, kind, title: props.title, artist: props.artist, youtube: ids.youtube ?? "" });
  if ("skipped" in made) return { fields: {}, skipped: made.skipped };
  for (const [i, t] of made.entries()) {
    const last = i === made.length - 1;
    let res;
    try {
      // an address that may not be reachable from here (the server's own network) gets a short wait
      res = await atlas.fetchResponse(last ? t.req : { ...t.req, timeout_secs: 5 });
    } catch (e) {
      if (last) throw e;
      continue; // unreachable from this machine: the next address
    }
    if (res.signin) return { signin: res.signin };
    if (!res.ok) throw new Error(`the download service answered ${res.status}: ${String(res.text ?? "").slice(0, 200)}`);
    const refused = t.check?.(String(res.text ?? ""));
    if (refused) return { fields: {}, skipped: refused };
    return { fields: { [answer]: t.value } };
  }
  return { fields: {}, skipped: "no address to send to" };
}

atlas.methods({ send });
