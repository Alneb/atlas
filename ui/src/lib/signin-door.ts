// The one way to a sign-in in front of a service or a server's vault (docs/design/SERVICE-SIGNIN.md). An Authelia is
// answered in Atlas's own dialog (components/GateLogin.svelte), the core carrying it out (gate_login.rs); any other gate
// is shown as its own page in a window (`/signin/door`), which only the desktop and phone apps can hand over.
// It imports nothing of api.ts, which calls it when a server's gate asks for a sign-in.
import { mount, unmount } from "svelte";
import { nativeSignInDoor } from "./native-bridge";

/** What a step left to do, or why it did not work (gate_login.rs `After`). */
export type After =
  | { kind: "open" }
  | { kind: "more"; key: boolean; code: boolean; password: boolean; prefers_key: boolean }
  | { kind: "wrong"; why: Wrong; seconds: number | null };
export type More = Extract<After, { kind: "more" }>;
export type Wrong = "refused" | "too_many" | "unreachable" | "needs_page" | "cancelled" | "no_touch" | "other_key" | "key_wants_pin" | "key_failed" | "elsewhere" | "unexpected" | "gone";
export type AtKey = "looking" | "touch";
export type Step =
  | { step: "password"; user: string; password: string; remember: boolean }
  | { step: "second_password"; password: string }
  | { step: "code"; code: string }
  | { step: "key" };

/** One login under way: its id and the login page's host, shown before a password is typed. */
export type Login = { id: string; host: string };

const REFUSED: Record<Step["step"], string> = {
  password: "Wrong name or password.", second_password: "Wrong password.", code: "Wrong code.", key: "The key was not accepted.",
};

/** What went wrong, in words; empty when the person called it off. */
export function wrongWords(w: Extract<After, { kind: "wrong" }>, step: Step["step"], host: string): string {
  switch (w.why) {
    case "refused": return REFUSED[step];
    case "too_many": return `Too many tries. Wait ${w.seconds === null ? "a little" : `${Math.max(1, Math.ceil(w.seconds / 60))} min`}.`;
    case "unreachable": return `${host} doesn't answer.`;
    case "needs_page": return "Your password must be changed first, on the login's web page.";
    case "cancelled": return "";
    case "no_touch": return "No key was touched. Plug it in and try again.";
    case "other_key": return "This key isn't registered for you.";
    case "key_wants_pin": return "This key wants its PIN, which can only be typed on the web page.";
    case "key_failed": return "The key didn't answer. Plug it in again.";
    case "elsewhere": return "This login doesn't open that address.";
    case "unexpected": return `Atlas doesn't understand ${host}. Use the web page.`;
    case "gone": return "The login waited too long. Close this and start again.";
  }
}

async function ask<T>(core: string, method: string, path = "", body?: unknown): Promise<T> {
  const headers: Record<string, string> = { "x-atlas": "1" };
  if (body !== undefined) headers["content-type"] = "application/json";
  const r = await fetch(`${core}/api/signin/gate${path}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  if (!r.ok) throw new Error(`the sign-in: ${r.status}`);
  return (method === "DELETE" ? undefined : await r.json()) as T;
}
export const gate = {
  step: (core: string, id: string, step: Step) => ask<After>(core, "POST", `/${id}`, step),
  atKey: (core: string, id: string) => ask<AtKey>(core, "GET", `/${id}`),
  cancel: (core: string, id: string) => void ask<void>(core, "DELETE", `/${id}`).catch(() => { /* it ends by itself */ }),
};

/** The gate's own page, in a window of the app. A browser tab lands on a page saying why it cannot. */
export function openDoorPage(page: string): void {
  // by a direct command: a `window.open` the shell had to intercept leaked to the system browser. The popup is for an
  // older desktop without the command, and for a plain browser tab
  const tauri = (globalThis as { __TAURI_INTERNALS__?: { invoke(cmd: string, args?: unknown): Promise<unknown> } }).__TAURI_INTERNALS__;
  const popup = () => void window.open(`/signin/door?url=${encodeURIComponent(page)}`, "_blank");
  if (tauri?.invoke) void tauri.invoke("open_signin_door", { url: page }).catch(popup);
  else popup();
}

const open = new Set<string>();
const ownDevice = () => ["127.0.0.1", "localhost"].includes(location.hostname);

/** Sign in at whatever stands in front of `page`. The session is kept by the core at `core`: this device's own (""), or
 *  the one whose plugins need it. */
export async function openDoor(page: string, core = ""): Promise<void> {
  // the phone app has its own screen for its own core; a server's page signs in through the server's
  if (core === "" && ownDevice() && nativeSignInDoor(page)) return;
  if (open.has(page)) return;
  open.add(page);
  try {
    const login = await ask<Login | null>(core, "POST", "", { url: page }).catch(() => null);
    if (!login) return openDoorPage(page);
    const { default: GateLogin } = await import("../components/GateLogin.svelte");
    await new Promise<void>((done) => {
      const app = mount(GateLogin, { target: document.body, props: {
        login, core, site: new URL(page).host,
        onpage: () => openDoorPage(page),
        onclose: () => { void unmount(app); done(); },
      } });
    });
  } finally { open.delete(page); }
}
