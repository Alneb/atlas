// Diagnostics → server (.atlas/cache/ui.log): uncaught errors, failed promises, and a layout
// self-check, so problems that only happen in the desktop webview (WebKitGTK) are visible.
import { api } from "./api";
import { toast } from "./state.svelte";
import { errReason, errText } from "./text";

const sent = new Set<string>();
export function report(level: "error" | "warn" | "info", message: string): void {
  if (sent.has(message) || sent.size > 200) return; // once per distinct message
  sent.add(message);
  api.uiLog(level, message).catch(() => {});
}

/** The message and the stack: WebKit's `stack` holds only the places, so alone it says where and not what. */
const inFull = (e: unknown): string => {
  if (!(e instanceof Error)) return String(e);
  const stack = e.stack ?? "";
  return stack.includes(e.message) && e.message ? stack : `${e.name}: ${e.message}\n${stack}`;
};

const said = new Set<string>();
/** A failure nothing handled, right after a click or a key: what was asked for did not happen, so it is said (once per
 *  reason). One that nobody asked for only goes to the log, and so does a lost connection, which has its own sign. */
function say(e: unknown): void {
  const why = errReason(e).trim();
  if (!navigator.userActivation?.isActive || !why || said.has(why)) return;
  if (e instanceof DOMException && e.name === "AbortError") return;
  if (e instanceof TypeError && /fetch|load failed|network/i.test(errText(e))) return;
  said.add(why);
  toast("That did not work", why, "error");
}

/** Pixels a clipping container may cut without being reported (dockview's gap between groups). */
const CLIP_SLACK = 8;

/** Elements that show scrollbars around the shell (they should never scroll; panes scroll inside). */
function overflowCheck(): void {
  if (document.hidden) return; // it forces a layout: none for a window nobody sees
  const shell = document.querySelector(".shell");
  if (!shell) return;
  const bad: string[] = [];
  for (const el of [document.documentElement, document.body, ...Array.from(shell.querySelectorAll<HTMLElement>(".main, .dock-wrap, .dock, .dv-dockview, .dv-grid-view, .dv-branch-node, .dv-split-view-container, .dv-view-container, .dv-view"))]) {
    const dx = el.scrollWidth - el.clientWidth, dy = el.scrollHeight - el.clientHeight;
    if (dx <= 1 && dy <= 1) continue;
    // only what can show: a collapsed view (0 px) hides everything anyway, and a clipping container cutting a few
    // pixels is dockview's own margin (ui.log was full of both: "scroll 1740x1085 client 1740x1080 overflow clip/clip")
    if (el.clientWidth === 0 || el.clientHeight === 0) continue;
    const cs = getComputedStyle(el);
    const clips = (o: string) => o === "clip" || o === "hidden";
    if (clips(cs.overflowX) && clips(cs.overflowY) && dx <= CLIP_SLACK && dy <= CLIP_SLACK) continue;
    bad.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ").slice(0, 3).join(".")} scroll ${el.scrollWidth}x${el.scrollHeight} client ${el.clientWidth}x${el.clientHeight} overflow ${cs.overflowX}/${cs.overflowY}`);
  }
  for (const el of [document.documentElement, document.body, ...Array.from(document.querySelectorAll<HTMLElement>(".shell, .main, .dock-wrap, .dv-dockview, .dv-view"))]) {
    if (el.scrollLeft || el.scrollTop) bad.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ").slice(0, 3).join(".")} scrolled by ${el.scrollLeft},${el.scrollTop}`);
  }
  if (bad.length) report("warn", `layout overflow (dpr ${devicePixelRatio}, window ${innerWidth}x${innerHeight}):\n${bad.slice(0, 12).join("\n")}`);
}

export function installDiagnostics(): void {
  window.addEventListener("error", (e) => report("error", `${e.message} @ ${e.filename}:${e.lineno}${e.error instanceof Error && e.error.stack ? `\n${e.error.stack}` : ""}`));
  window.addEventListener("unhandledrejection", (e) => { report("error", `unhandled rejection: ${inFull(e.reason)}`); say(e.reason); });
  report("info", `ui start: ${navigator.userAgent} dpr ${devicePixelRatio} ${innerWidth}x${innerHeight}`);
  let t: ReturnType<typeof setTimeout> | undefined;
  const later = () => { clearTimeout(t); t = setTimeout(overflowCheck, 800); };
  window.addEventListener("resize", later);
  later();
  setInterval(overflowCheck, 15000);
}
