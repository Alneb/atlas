// The tubekeep preset: the queue request with a scoped token, the server's own address tried first and the public one
// when it cannot be reached, the note's link to the watch page, and tubekeep's answer read.
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { harness, Status } from "atlas-helper/testing";
import { tubekeepRefusal } from "./helper";

const secrets: Record<string, string> = {};
const TK = { preset: "tubekeep", address: "https://tube.example.org/", internal: "http://tubekeep:8090", kinds: ["video"] };
const VIDEO = { kind: "video", ids: { youtube: "bkMKtf2V6Js", url: "https://www.youtube.com/watch?v=bkMKtf2V6Js" } };
const QUEUED = JSON.stringify({ queued: ["bkMKtf2V6Js"], skipped: [], run_refused: null });
beforeEach(() => {
  harness.reset();
  secrets.token = "tk_x";
  harness.api = (verb, path) => {
    const name = /\/secrets?\/([\w-]+)/.exec(path)?.[1] ?? "";
    if (verb === "GET" && name) return { value: secrets[name] ?? null };
    throw new Status(404, `${verb} ${path}`);
  };
});

test("the server's own address first: queued with the token the core fills in, the note links the watch page", async () => {
  harness.web = () => QUEUED;
  const r = await harness.call("send", { ...VIDEO, settings: { ...TK, keep: "Watch later" } });
  assert.deepEqual(r, { fields: { tubekeep: "https://tube.example.org/watch/bkMKtf2V6Js" } });
  assert.equal(harness.asked.length, 1);
  const sent = harness.asked[0];
  assert.deepEqual([sent.url, sent.method, sent.timeout_secs], ["http://tubekeep:8090/api/v1/queue", "POST", 5]);
  assert.deepEqual(JSON.parse(String(sent.body)), { targets: ["bkMKtf2V6Js"], keep: "watch-later" });
  assert.deepEqual(sent.headers?.Authorization, { secret: "token", prefix: "Bearer " });
});

test("unreachable on the server's network (a phone away from home): the public address", async () => {
  harness.web = (url) => {
    if (url.startsWith("http://tubekeep")) throw new Error("error sending request: dns error");
    return QUEUED;
  };
  const r = await harness.call("send", { ...VIDEO, settings: TK });
  assert.deepEqual(r, { fields: { tubekeep: "https://tube.example.org/watch/bkMKtf2V6Js" } });
  assert.deepEqual(harness.asked.map((a) => a.url), ["http://tubekeep:8090/api/v1/queue", "https://tube.example.org/api/v1/queue"]);
  assert.equal(harness.asked[1].timeout_secs, undefined, "the last try keeps the usual wait");
  assert.equal(JSON.parse(String(harness.asked[1].body)).keep, "archive");
});

test("only one address set: that one, and its failure is said", async () => {
  harness.web = () => QUEUED;
  await harness.call("send", { ...VIDEO, settings: { ...TK, internal: "" } });
  assert.deepEqual(harness.asked.map((a) => a.url), ["https://tube.example.org/api/v1/queue"]);
  harness.reset();
  harness.web = () => { throw new Error("error sending request"); };
  await assert.rejects(harness.call("send", { ...VIDEO, settings: { ...TK, address: "" } }));
});

test("tubekeep's answer: already kept is done, ignored is said and not marked", async () => {
  assert.equal(tubekeepRefusal(QUEUED), null);
  assert.equal(tubekeepRefusal(JSON.stringify({ queued: [], skipped: [{ target: "x", reason: "already in the library" }] })), null);
  const ignored = JSON.stringify({ queued: [], skipped: [{ target: "x", reason: "deleted and ignored; retry it in the queue to download it again" }] });
  assert.match(String(tubekeepRefusal(ignored)), /ignored/);
  harness.web = () => ignored;
  const r = await harness.call("send", { ...VIDEO, settings: TK });
  assert.deepEqual(r.fields, {});
  assert.match(String(r.skipped), /ignored/);
});

test("not a YouTube video, or a note that already links its copy: nothing is sent", async () => {
  harness.web = () => QUEUED;
  assert.ok((await harness.call("send", { kind: "video", settings: TK, ids: { url: "https://example.org/v" } })).skipped);
  assert.deepEqual(await harness.call("send", { ...VIDEO, settings: TK, note: { tubekeep: "https://tube.example.org/watch/bkMKtf2V6Js" } }), {});
  assert.equal(harness.asked.length, 0);
});
