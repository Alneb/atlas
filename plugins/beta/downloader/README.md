# Downloader

Hands the address of a captured thing — a YouTube Music song, a video, an album page — to a download service on your
server, which fetches it into a library. A preset says which service:

- **MeTube** — `POST <address>/add` with the address, best quality, `mp3` for a song.
- **TubeArchivist** — the video archive: the YouTube id goes to its download queue (`POST /api/download/`,
  `Authorization: Token …`), and the note links the archived copy (`tubearchivist: <address>/video/<id>/`).
- **tubekeep** — the video archive: the YouTube id goes to its queue (`POST /api/v1/queue`,
  `Authorization: Bearer tk_…`), kept as *Archive* or *Watch later*, and the note links the watch page
  (`tubekeep: <address>/watch/<id>`). A video already kept counts as sent; one tubekeep was told to ignore is
  reported and left unmarked. Give it a token made with **queue only** (tubekeep → Settings → API tokens, or
  `tubekeep token add <user> atlas --scope queue`): it can add to the queue and nothing else.
- **custom** — the request described in the settings (where, which method, and a body with the thing's values filled
  in), for a yt-dlp web interface or your own endpoint.

## What it adds

- `[contributes.catalog] links = [{ kind = "*", tool = "send" }]`: after the catalog files a thing of a kind listed in
  **Kinds to send**, `send` makes the request and the note gets the answer property (`downloaded: requested`, or
  TubeArchivist's link). A note that already has that property is not sent again, so a catalog **Update** does not
  queue the same thing twice.
- The tool `send` (`downloader_send` for agents).

## Settings

- **Service** (`custom`): `custom`, `MeTube` or `TubeArchivist`.
- **Address**: the service's address (`https://tube.example.org`); for custom, the request's address, where `{url}`,
  `{id}`… may appear (URL-escaped).
- *custom only*: **Method** (POST, GET or PUT); **Body (JSON)** (`{"url": "{url}"}`: `{url}`, `{kind}`, `{title}`,
  `{artist}`, `{id}` are filled in, JSON-escaped; a body that is not JSON is reported before anything is sent);
  **Token header** (the header the token goes in: `Authorization`, `X-Api-Key`).
- *tubekeep only*: **Address on the server's network** (optional, `http://tubekeep:8090`) and **Keep as**
  (Archive or Watch later).
- **Token** (optional, a secret): TubeArchivist's API token (Settings → Integrations), tubekeep's (a queue-only
  one), or custom's; put in by Atlas's core, never seen by the helper.
- **Kinds to send** (`song`): the catalog kinds handed over; others are left alone. TubeArchivist takes only things
  with a YouTube id (videos, YouTube Music songs).
- **Send every captured thing** (on): off, a thing is sent only when its kind's rule asks for it
  (`links: { downloader: { send: true } }`).
- **Property it writes** (*More*; empty: `downloaded`, TubeArchivist `tubearchivist`).

Behind a sign-in proxy (Authelia and the like), Atlas offers the sign-in, or sends the device's bypass key for that
host (Settings → Sign-ins).

## Two ways to tubekeep

With both addresses set, each send tries the **address on the server's network** first, with a 5-second wait, then
the **public address**:

- a vault served by Atlas on the same server as tubekeep reaches it directly: no gate in front, nothing to sign in;
- a phone or a laptop away from home cannot resolve that address and falls back to the public one, through the
  gate (the device's bypass key, or the sign-in Atlas offers). tubekeep then sees the request with its token.

A send that answered nowhere stays unmarked and goes out at the catalog's next Update; tubekeep never queues a video
twice, so trying again is safe.

On the tubekeep side: run it with `--auth proxy --trusted-proxy <the proxy's address>` behind a gate, so the user
header is believed only from the proxy, and let the bypass key reach it (an API bypass on its host). A token is
judged by tubekeep alone; a gate's own OpenID token is left to the gate.

## How it fits

No `requires`: the contribution is used while the catalog runs; videos and songs come from Catalog · YouTube. It
replaces the **TubeArchivist** plugin (`replaces`): installing it carries TubeArchivist's address, token and switch
over, with the TubeArchivist preset and `video` as the kind to send — unless this vault had Downloader set up already,
whose own settings win (TubeArchivist's settings file is then in `.atlas/trash/`). One service per vault.

## Platforms

Linux works; Android (the phone app) and the others are untested. The helper is JavaScript run inside Atlas's core.

## Status

Beta. Unit tests in `helper/helper.test.ts` (custom, MeTube, not sending twice), `helper/tubearchivist.test.ts` and
`helper/tubekeep.test.ts` (the two addresses, the answer read).
TubeArchivist's request was written from its REST API; check it against your server's version.
