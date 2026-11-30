import "@fontsource/inter/400.css";
import "@fontsource/inter/400-italic.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/400-italic.css";
import "@fontsource/jetbrains-mono/600.css";
// serif fonts for notes (editor.prose_font), carried so they look the same on every device; fetched only when used
import "@fontsource/literata/400.css";
import "@fontsource/literata/400-italic.css";
import "@fontsource/literata/600.css";
import "@fontsource/literata/700.css";
import "@fontsource/source-serif-4/400.css";
import "@fontsource/source-serif-4/400-italic.css";
import "@fontsource/source-serif-4/600.css";
import "@fontsource/source-serif-4/700.css";
import "katex/dist/katex.min.css";
import "@xterm/xterm/css/xterm.css";
import "./vendor/dockview/dockview.css";
import "./styles/tokens.css";
import "./styles/palettes.css";
import "./styles/contrast.css";
import "./styles/base.css";
import "./styles/dockview-theme.css";
import "./styles/chrome.css";
import "./styles/markdown.css";
import "./styles/editor.css";
import "./styles/syntax.css";
import "./styles/touch.css";
import "./styles/shape-paper.css";
import { attachPenBridge } from "./lib/pen-bridge";
import { guardResizing } from "./lib/resize-guard";
import { startTips } from "./lib/tips";
// first, before any pointer listener: a Wacom pen in the Linux app arrives as a mouse (pen-bridge.ts)
attachPenBridge();
startTips(); // the buttons' delayed tooltips, drawn above every panel (tips.ts)
guardResizing(); // a divider drag whose end was lost never leaves terminals without the pointer (resize-guard.ts)
import { mount, unmount } from "svelte";
import App from "./App.svelte";
import CaptureWindow from "./CaptureWindow.svelte";

// `/#capture` is the quick-capture window: one box, none of the app is mounted. Every screen is imported
// up front on purpose: mounting the app after an awaited import made its first keys arrive before
// its listeners (a key pressed right after the page loads was lost).
import WelcomeScreen from "./components/WelcomeScreen.svelte";
import { api } from "./lib/api";

/** The desktop's first-run placeholder folder (`.atlas/welcome-screen`, written by the desktop app before any vault is
 *  known) gets the welcome screen, not a workspace over a folder nobody works in. The desktop opens its window at
 *  `#welcome`, read here synchronously; any other way in (the tray's window, a reload) mounts the app at once as always
 *  — keys pressed right after the load must reach it — and, at the placeholder's address (`/v/Welcome/`), swaps it for
 *  the welcome screen when the core says so. */
async function placeholder(): Promise<boolean> {
  try { return await api.exists(".atlas/welcome-screen" as Parameters<typeof api.exists>[0]); } catch { return false; }
}

const target = document.getElementById("app")!;
let mounted: ReturnType<typeof mount>;
if (location.hash === "#capture") {
  mounted = mount(CaptureWindow, { target });
} else if (location.hash === "#welcome") {
  mounted = mount(WelcomeScreen, { target });
} else {
  mounted = mount(App, { target });
  void import("./lib/ui-reload").then((m) => m.watchUiBuild()); // a new UI reloads in place
  // only at the placeholder's own address (the desktop serves it as /v/Welcome/): no other start pays the request
  if (/^\/v\/Welcome\//.test(location.pathname)) void placeholder().then((first) => {
    if (!first) return;
    void unmount(mounted);
    target.replaceChildren();
    mounted = mount(WelcomeScreen, { target });
  });
}
export default mounted;

// A page from before an update asks for a chunk the new build has not ("error loading dynamically imported module …
// Base-oAVxpisc.js"): the new page instead, once a minute at most (never a reload loop)
window.addEventListener("vite:preloadError", (e) => {
  try {
    const last = Number(sessionStorage.getItem("atlas.chunkReload") ?? 0);
    if (Date.now() - last < 60_000) return;
    sessionStorage.setItem("atlas.chunkReload", String(Date.now()));
  } catch { /* no storage: reload all the same */ }
  e.preventDefault();
  location.reload();
});

// a link to a web page anywhere in the app (a note, a property, a plugin's page): a tab when the site allows it
// (lib/web-links.ts); Shift+click, or a link marked `data-outside` (a meeting's Join): the system's browser; Ctrl / Alt /
// middle click keep their meaning
document.addEventListener("click", (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.altKey) return;
  const a = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!a || !/^https?:/i.test(a.href) || a.origin === location.origin || a.hasAttribute("download")) return;
  e.preventDefault();
  const outside = e.shiftKey || a.hasAttribute("data-outside");
  void import("./lib/web-links").then((m) => (outside ? m.openOutside(a.href) : m.openWeb(a.href)));
}, true);

// the desktop app's hand-off: a page a plugin, a mail or a PDF opened with window.open (or a link that would have
// replaced the app) comes back here as a Web tab when `[web] open_links = "tab"` (crates/atlas-app main.rs `web_link`)
(window as unknown as { __atlasOpenWeb?: (url: string) => void }).__atlasOpenWeb = (url) =>
  void import("./lib/dock").then((m) => m.open({ kind: "web", url }));
