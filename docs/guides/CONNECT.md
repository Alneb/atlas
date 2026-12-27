# Connecting another app to Atlas

For an app or a script that is not a plugin and wants to read, add to, or react to what is in a vault. A few calls do most of it.

**The simplest connection is a file.** A vault is a folder: write a Markdown note into it with any program, and Atlas shows it at once. Use the calls below when the app is on another device, or wants search, tasks, or to be told of changes. From a shell, `atlas capture "…"` and `atlas open notes/x.md` need nothing else.

## Getting in

Every request carries `x-atlas: 1` and a key: `Authorization: Bearer <key>`.

| Where Atlas runs | Address | Key |
|---|---|---|
| your server | `https://atlas.example.org`, with several vaults `…/v/<name>` | a **device token**, from Settings → Server → Device tokens (or `atlas server token <name>`). With `--scope capture` it can only add captures |
| this computer | `http://127.0.0.1:<port>`; the port is in the vault's `.atlas/cache/server.json` | the file `$XDG_RUNTIME_DIR/atlas/server-<port>.key` on Linux. Both change each time Atlas starts: read them again after a 401 |

Behind a sign-in such as Authelia, a program cannot use the sign-in page: see [SERVER.md](SERVER.md), "Behind a gate with a bypass key".

## Read, add, react

| To | Call | Answer |
|---|---|---|
| add a line to today's log | `POST /api/capture` `{ text }` (a `- [ ] …` line is a task) | `{ path, line }` |
| read a file | `GET /api/file?path=notes/x.md` | `{ text, mtime }` |
| write a file | `PUT /api/file` `{ path, text, base_mtime }` | `{ mtime }`, or 409 |
| list one folder | `GET /api/tree?path=notes` | its folders and files |
| list every file | `GET /api/files` | the paths |
| search | `GET /api/search?q=words` | `{ files, lines: [{ path, line, text }], counts }` |
| find what a link means | `GET /api/resolve?target=Name&from=notes/x.md` | `{ path }`, `null` when nothing has that name |
| offer links while typing | `GET /api/link-targets?q=nam&from=notes/x.md` | `[{ path, link, kind, title }]`, best first |
| list the tasks | `GET /api/tasks` | `{ tasks: [{ path, line, title, due, done }] }` |
| what links to a note | `GET /api/backlinks?path=notes/x.md` | `{ links }` |
| be told of changes | WebSocket `/api/events` | `{ "type": "fs", "paths": ["notes/x.md"] }` for each change |

- **Send `base_mtime`**, the `mtime` you read. If the note changed since, you get a 409 and nothing is overwritten: read it again and redo your change. For a new note send `only_new: true` instead.
- **Search** takes `kind=` (`note`, `mail`, `page`, `pdf`, `image`, `base`, `canvas`, `drawing`), `limit=` (files), `names=true`
  (names only, much faster), `case=true`, `word=true`, `regex=true`. `files` are matches by name, `lines` by content.
- **Links**: `target` is what stands between the brackets of `[[…]]`; an `|alias` or a `#heading` is ignored. For a link
  written `[text](address)`, send the address and `markdown=true`.
- An `fs` event with no paths means "anything may have changed": look again. After a lost connection, do the same.
- An answer other than 2xx is `{ error }`, in words.

## An example

It adds a task, then adds a line to a note each time someone else changes it. Run it with Node 22 or later: `node watch.mjs <address> <key>`.

```js
const [base, key] = process.argv.slice(2);
const headers = { "x-atlas": "1", authorization: `Bearer ${key}`, "content-type": "application/json" };
async function call(method, path, body) {
  const r = await fetch(base + path, { method, headers, body: body && JSON.stringify(body) });
  const answer = await r.json();
  if (!r.ok) throw Object.assign(new Error(answer.error), { status: r.status });
  return answer;
}

console.log("added to", (await call("POST", "/api/capture", { text: "- [ ] read the report" })).path);

const note = "notes/Watched.md";
await call("PUT", "/api/file", { path: note, text: "# Watched\n", only_new: true });
let mine = 0; // our own write comes back as an event too
const events = new WebSocket(base.replace(/^http/, "ws") + "/api/events", { headers });
events.onopen = () => console.log("watching", note);
events.onmessage = async (e) => {
  const event = JSON.parse(e.data);
  if (event.type !== "fs" || (event.paths.length && !event.paths.includes(note))) return;
  const { text, mtime } = await call("GET", `/api/file?path=${encodeURIComponent(note)}`);
  if (mtime === mine) return;
  try { mine = (await call("PUT", "/api/file", { path: note, text: `${text}- seen\n`, base_mtime: mtime })).mtime; }
  catch (err) { if (err.status !== 409) throw err; } // changed again meanwhile: its own event is on its way
};
```

`ui/tests/connect-guide.spec.ts` runs this example as it is written here.

## Opening a note in the Android app

From another app on the same device, an intent with the action `org.atlas.action.OPEN`, sent to the package
`org.atlas.app` (or `org.atlas.phone`, the new app):

| Extra | |
|---|---|
| `org.atlas.open` | the file's path inside the vault, `notes/x.md` |
| `org.atlas.vault` | the vault's name on that device, its folder or its address; without it, the vault in use |
| `org.atlas.line` | optional, a line number (`org.atlas.app` only) |

Add the flags `NEW_TASK`, `CLEAR_TOP` and `SINGLE_TOP`, so an open Atlas is brought to the front. A vault the device does
not have is said on the screen, and nothing opens.

## Something else to connect

- **A service that calls you** (a webhook, a button in a notification) with no Atlas key: a plugin's hook, [PLUGIN-API.md](PLUGIN-API.md) `on = "hook"`.
- **An AI agent**: `atlas mcp`, the same vault as tools.
- **Something with its own screen, settings or commands inside Atlas**: a plugin, [PLUGIN-API.md](PLUGIN-API.md).
- **A place of your own in the vault**: put your files in one folder, metadata as properties at the top of each note, and link with `[[name]]`. They are then searched, linked and listed like any other note.

These calls stay as they are within a major version; the others under `/api/` are the app's own and may change.
