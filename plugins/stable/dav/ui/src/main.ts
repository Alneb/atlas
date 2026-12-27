// The Calendar plugin's page side, loaded with Atlas (not only with the pane): its commands, the Home card, the
// notices of dates the important-notes sync added, the account and subscription cards' Test, the 0.1 settings moved
// into an account card, and the engine's background sync.
import { mount, unmount } from "svelte";
import Upcoming from "./Upcoming.svelte";
import EventBlock from "./EventBlock.svelte";
import CalendarsSection from "./CalendarsSection.svelte";
import { NEW_EVENT_DIALOG, addDays, call, newEventDialog, span, hourCycle, ymd, type Ev, type NewEventSeed, type PluginApi, type TaskRow } from "./api";
import { localDay } from "../../../../../ui/src/lib/local-day"; // today where the user is, not UTC's

type Show = { date?: string; view?: string; quick?: boolean; create?: boolean; place?: TaskRow };

export function register(atlas: PluginApi) {
  type Card = { name?: string; url?: string; user?: string; server?: string };
  const cards = () => (atlas.plugin.settings.accounts as Card[] | undefined) ?? [];
  // an Exchange card has no address: its mailbox is enough
  const ready = () => cards().some((c) => c.name && c.user && (c.url || c.server === "exchange")) || Boolean(atlas.plugin.settings.url && atlas.plugin.settings.user);
  const show = (detail: Show = {}) => {
    (window as unknown as { __atlasCalendarShow?: unknown }).__atlasCalendarShow = detail;
    atlas.openView(undefined, { title: "Calendar", icon: "calendar" });
    // a pane already open hears it now; a new one reads __atlasCalendarShow when it mounts
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent("atlas-calendar:show", { detail }));
      (window as unknown as { __atlasCalendarShow?: unknown }).__atlasCalendarShow = undefined;
    }, 300);
  };

  atlas.registerCommand({ id: "open", title: "Calendar: open", run: () => show() });
  atlas.registerCommand({ id: "today", title: "Calendar: today", run: () => show({ date: localDay(), view: "day" }) });
  // a moment, not the place: the editor in a dialog (API 20); the pane with its editor open on an older app
  atlas.registerCommand({ id: "new", title: "Calendar: new event", run: () => (typeof atlas.openDialog === "function"
    ? void atlas.openDialog(NEW_EVENT_DIALOG, { title: "New event", width: 640, height: 560 })
    : show({ create: true })) });
  // another plugin's "make it a meeting" (Email: a conversation's subject and people): the editor in a dialog, seeded
  window.addEventListener("atlas-calendar:new", (ev) => {
    const { ack, ...seed } = ((ev as CustomEvent).detail ?? {}) as NewEventSeed & { ack?: boolean };
    if (ack) window.dispatchEvent(new CustomEvent("atlas-calendar:heard"));
    if (typeof atlas.openDialog === "function") void atlas.openDialog(newEventDialog(seed), { title: seed.guests?.length ? "New meeting" : "New event", width: 640, height: 600 });
    else show({ create: true });
  });
  atlas.registerCommand({ id: "quick", title: "Calendar: quick add (in words)…", run: () => show({ quick: true }) });
  atlas.registerCommand({
    id: "sync",
    title: "Calendar: put important notes on the server",
    run: async () => {
      if (!ready()) { atlas.toast("Calendar", "Add a calendar account first.", "error"); atlas.plugin.openSettings(); return; }
      atlas.toast("Calendar", "Looking for important notes…");
      try {
        const r = await call<{ summary: string; events?: { outcome: string; title: string; why?: string }[] }>(atlas, "sync", {}, 300);
        const failed = (r.events ?? []).filter((e) => e.outcome === "failed").map((e) => `${e.title}: ${e.why}`);
        atlas.toast("Calendar", [r.summary, ...failed.slice(0, 3)].join("\n"), failed.length ? "error" : undefined);
      } catch (e) { atlas.toast("Calendar", (e as Error).message, "error"); }
    },
  });
  atlas.registerCommand({
    id: "calendars",
    title: "Calendar: test the accounts",
    run: async () => {
      try {
        await call(atlas, "refresh", { force: true }, 300);
        type Listed = { accounts: { account: string; status?: { state: string; text: string }; calendars: { id: string; name: string; writable: boolean }[] }[]; default: string | null };
        const r = await call<Listed>(atlas, "calendars");
        if (!r.accounts.length) { atlas.toast("Calendar", "No account yet.", "error"); atlas.plugin.openSettings(); return; }
        const lines = r.accounts.map((a) => `${a.account}: ${a.status?.state === "ok" ? a.calendars.map((c) => `${c.name}${c.id === r.default ? " (new events)" : ""}${c.writable ? "" : " (read-only)"}`).join(", ") || "no calendar" : a.status?.text ?? "?"}`);
        atlas.toast("Calendar", lines.join("\n"), r.accounts.some((a) => a.status?.state === "error") ? "error" : undefined);
      } catch (e) { atlas.toast("Calendar", (e as Error).message, "error"); }
    },
  });
  // an account card's "Test" (Settings saves the form first, then calls this with the card)
  atlas.registerCommand({
    id: "test-account",
    title: "Calendar: test an account",
    run: async (arg?: unknown) => {
      const record = (arg as { record?: Record<string, unknown> } | undefined)?.record;
      if (!record) { atlas.plugin.openSettings(); return; }
      try {
        const r = await call<{ ok: boolean; text: string }>(atlas, "test_account", { record }, 60);
        atlas.toast(String(record.name ?? "Account"), r.text, r.ok ? "success" : "error");
        if (r.ok) void call(atlas, "refresh", { force: true }, 300).catch(() => {});
      } catch (e) { atlas.toast("Calendar", (e as Error).message, "error"); }
    },
  });
  // under the account cards: every account and subscription read again now, each one's problem said
  atlas.registerCommand({
    id: "sync-now",
    title: "Calendar: sync now",
    run: async () => {
      try {
        const r = await call<{ errors: string[] }>(atlas, "refresh", { force: true }, 300);
        atlas.toast("Calendar", r.errors.length ? r.errors.join("\n") : "Every account and subscription is up to date.", r.errors.length ? "error" : "success");
      } catch (e) { atlas.toast("Calendar", (e as Error).message, "error"); }
    },
  });
  // the Subscriptions card's "Test" (Settings saves the form first, then calls this with the card)
  atlas.registerCommand({
    id: "test-subscription",
    title: "Calendar: test a subscription",
    run: async (arg?: unknown) => {
      const record = (arg as { record?: Record<string, unknown> } | undefined)?.record;
      if (!record) { atlas.plugin.openSettings(); return; }
      try {
        const r = await call<{ summary: string }>(atlas, "test_subscription", { record }, 60);
        atlas.toast("Subscription", r.summary, "success");
        void call(atlas, "refresh", { force: true }, 120).catch(() => {});
      } catch (e) { atlas.toast("Subscription", (e as Error).message, "error"); }
    },
  });

  // the automatic sync (on changed files) runs in the core; it tells the page what it added
  atlas.helper.on("added", (d) => {
    const a = d as { title: string; start: string; outcome: string };
    atlas.toast(a.outcome === "updated" ? "Updated in your calendar" : "Added to your calendar", `${a.title} — ${a.start}`, "info", { run: () => show({ date: a.start.slice(0, 10), view: "day" }) });
  });

  // ----- links (DESIGN-calendar-tasks-nudges §2.3): a note to an event, a task into the calendar

  /** "Link to event…": the events of the weeks around today in the palette; the one picked gets `link` in its note's
   *  `links:` (the note made on demand). */
  const linkToEvent = (link: string) => {
    const today = new Date();
    atlas.pick({
      placeholder: "Link to which event? (type to filter)", tag: "Link to event", icon: "calendar",
      items: async () => {
        const r = await call<{ events: Ev[] }>(atlas, "range", { from: ymd(addDays(today, -14)), to: ymd(addDays(today, 60)) }, 60);
        const soon = (e: Ev) => Math.abs(new Date(e.start.length === 10 ? `${e.start}T12:00` : e.start).getTime() - today.getTime());
        return r.events.filter((e) => e.calendar !== "notes").sort((a, b) => soon(a) - soon(b)).slice(0, 200)
          .map((e) => ({ value: JSON.stringify({ uid: e.uid, rid: e.rid, start: e.start }), title: e.summary || "(no title)", detail: `${span(e, hourCycle(atlas.plugin.settings.time_format))} · ${e.calendar_name}` }));
      },
      onpick: async (v) => {
        try {
          const r = await call<{ note: string; made: boolean }>(atlas, "link_event", { ...JSON.parse(v), link }, 60);
          atlas.toast("Linked to the event", `${link.replace(/\.md$/, "")} → ${r.note.replace(/\.md$/, "").split("/").pop()}`, "success", { label: "Open", run: () => atlas.open(r.note) });
        } catch (e) { atlas.toast("Not linked", (e as Error).message, "error"); }
      },
    });
  };
  const activeNote = () => {
    const a = atlas.context().active;
    return a?.path && /\.md$/i.test(a.path) ? a.path : null;
  };

  // `[[` and two letters or more: the calendar's events of the weeks around today among the notes; a pick makes the
  // event's note (once, as the card's "Make a note") and writes the link to it — the event note's backlinks then list
  // the note it was written in
  let known: { at: number; events: Ev[] } | null = null;
  const eventsAround = async () => {
    if (known && Date.now() - known.at < 60_000) return known.events;
    const today = new Date();
    const r = await call<{ events: Ev[] }>(atlas, "range", { from: ymd(addDays(today, -30)), to: ymd(addDays(today, 60)) }, 30);
    known = { at: Date.now(), events: r.events.filter((e) => e.uid && !e.task && e.calendar !== "notes") };
    return known.events;
  };
  const LINKING = /\[\[([^\]\n|#]{2,})$/;
  atlas.editor.registerCompletion({
    where: "note",
    trigger: LINKING,
    async complete({ before }) {
      if (!ready()) return null;
      const q = LINKING.exec(before)?.[1].trim().toLowerCase() ?? "";
      if (q.length < 2) return null;
      const today = Date.now();
      const near = (e: Ev) => Math.abs(new Date(e.start.length === 10 ? `${e.start}T12:00` : e.start).getTime() - today);
      const hits = (await eventsAround().catch(() => [] as Ev[])).filter((e) => (e.summary ?? "").toLowerCase().includes(q)).sort((a, b) => near(a) - near(b)).slice(0, 5);
      return hits.map((e) => ({
        label: e.summary, kind: "event",
        detail: `event · ${span(e, hourCycle(atlas.plugin.settings.time_format))}`,
        apply(view, from, to) {
          const typed = view.state.sliceDoc(from, to);
          void call<{ note: string }>(atlas, "event_note", { uid: e.uid, rid: e.rid, start: e.start }, 60).then((r) => {
            // the text may have changed while the note was made: then nothing is written over it
            if (view.state.sliceDoc(from, to) !== typed) return;
            const closing = view.state.sliceDoc(to, to + 2) === "]]" ? "" : "]]";
            const insert = `[[${r.note.replace(/\.md$/, "").split("/").pop()}${closing}`;
            view.dispatch({ changes: { from, to, insert }, selection: { anchor: from + insert.length + (closing ? 0 : 2) } });
          }, (err) => atlas.toast("No event note", (err as Error).message, "error"));
        },
      }));
    },
  });
  atlas.registerCommand({
    id: "link",
    title: "Calendar: link this note to an event…",
    run: () => { const n = activeNote(); if (n) linkToEvent(n); else atlas.toast("Calendar", "Open the note to link first.", "error"); },
  });
  // another plugin's "Link to event…" (Email: the conversation, saved as a note first)
  window.addEventListener("atlas-calendar:link", (ev) => {
    const { link, ack } = ((ev as CustomEvent).detail ?? {}) as { link?: string; ack?: boolean };
    if (ack) window.dispatchEvent(new CustomEvent("atlas-calendar:heard"));
    if (link) linkToEvent(link);
  });
  // a task row's right-click (Home, Deadlines, a task block): Time-block… — the pane waits for the slot, as below
  // the "task" place is API 35's: an older Atlas refuses an unknown place, so it is asked only where it exists
  if ((atlas.version ?? 0) >= 35) atlas.shell.menu?.("task", (t) => {
    if (!t.path || !t.line || t.done || !t.selection) return [];
    const title = t.selection.replace(/\s+\^[\w-]+\s*$/, "");
    return [{ label: "Time-block…", icon: "calendar", hint: "Pick the slot on the calendar's hours", run: () => show({ view: "week", place: { path: t.path!, line: t.line!, title, date: "", done: false, props: { from: "task" } } }) }];
  });
  // the task under the caret into the calendar: the pane waits for the slot dragged on its hours
  atlas.registerCommand({
    id: "time-block",
    title: "Calendar: time-block the task at the caret…",
    run: async () => {
      const sel = atlas.context().selection;
      const line = sel ? (await atlas.readText(sel.path)).split("\n")[sel.from_line - 1] ?? "" : "";
      const m = /^\s*(?:[-*+]|\d+[.)])\s+\[ \]\s+(.*)$/.exec(line);
      if (!sel || !m) { atlas.toast("Calendar", "Put the caret on an open task (- [ ] …) first.", "error"); return; }
      const title = m[1].replace(/\s+\^[\w-]+\s*$/, "").replace(/\s+(?:[⏫🔺🔼🔽⏬]|[📅⏳🛫➕✅]\s*\d{4}-\d{2}-\d{2}|🔁.*).*$/u, "").trim();
      show({ view: "week", place: { path: sel.path, line: sel.from_line, title, date: "", done: false, props: { from: "task" } } });
    },
  });

  // ```calendar.event``` in an event's note: the live event its uid names
  atlas.registerBlock("calendar.event", (host, b) => {
    const v = mount(EventBlock, { target: host, props: { atlas, props: b.props, onopen: (date: string) => show({ date, view: "day" }) } });
    return () => unmount(v);
  }, { title: "Calendar: the event of this note" });

  // ```view\ntype: dav.upcoming\ndays: 7\n``` — today, tomorrow, the week
  atlas.registerBlock("dav.upcoming", (host, b) => {
    const v = mount(Upcoming, { target: host, props: { atlas, options: b.options ?? {}, onopen: (date: string) => show({ date, view: "day" }) } });
    return () => unmount(v);
  }, { title: "Calendar: upcoming", options: [{ key: "days", label: "Days", kind: "number" }] });

  // 0.1 kept one account as flat settings (url, user, the `password` secret): moved into a card once, its secret
  // copied by the helper — nothing to retype. Not awaited here (saveSettings reloads the plugin).
  if (atlas.plugin.settings.url && atlas.plugin.settings.user && !cards().length) {
    void (async () => {
      const plan = await call<{ values?: Record<string, unknown>; name?: string }>(atlas, "migrate", {}, 60);
      if (!plan.values) return;
      await atlas.plugin.saveSettings(plan.values);
      atlas.toast("Calendar", `Your calendar account is now the card “${plan.name}” (Settings → Calendar → Accounts); add more there.`, "success");
    })().catch((e) => atlas.toast("Calendar: account not moved", String((e as Error).message ?? e), "error"));
  }

  // a renamed account card: its calendars' ids (`<account>/<calendar>`) change with it, so do the settings holding them
  atlas.helper.on("settings:renamed", (d) => {
    const { key, from, to } = d as { key: string; from: string; to: string };
    if (key !== "accounts") return;
    const move = (v: unknown) => (typeof v === "string" && v.startsWith(`${from}/`) ? `${to}/${v.slice(from.length + 1)}` : v);
    const s = atlas.plugin.settings;
    void atlas.plugin.saveSettings({
      calendar: move(s.calendar) || null,
      hidden: ((s.hidden as string[] | undefined) ?? []).map(move),
      colors: ((s.colors as string[] | undefined) ?? []).map(move),
    }).catch((e) => atlas.toast("Calendar", `The renamed account's calendars kept their old ids: ${(e as Error).message}`, "error"));
  });

  // Settings v2 (API 12): the calendars of every account with their visibility and colour, under the account cards
  const offSection = atlas.plugin.registerSettingsSection?.({
    id: "calendars", title: "Your calendars", hint: "Where your calendars come from — the vault, each account, each subscription — with its calendars inside: shown or not, its colour, where new events go, which hold deadlines. Add any kind with “Add a calendar”.", place: "before",
    mount(host, ctx) { const v = mount(CalendarsSection, { target: host, props: { ctx, secrets: atlas.secrets, ask: (q, o) => atlas.confirm(q, o) } }); return () => unmount(v); },
  });

  // the engine keeps the cache fresh (CalDAV every few minutes, subscriptions when due) once Atlas is up
  const first = setTimeout(() => { void call(atlas, "watch", {}, 60).catch(() => {}); }, 5000);
  return () => { clearTimeout(first); offSection?.(); };
}
