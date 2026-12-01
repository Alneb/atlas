// Mermaid diagrams in notes: every ```mermaid fence drawn by the Mermaid library, as Obsidian draws them natively. The
// library is large (most of this plugin's size), so it is imported the first time a note shows a diagram, in chunks
// of its own (ui-lib/). The source is checked first (`parse`): a mistake shows Mermaid's message under the source
// instead of a diagram, and leaves nothing behind in the page. `securityLevel: "strict"`: no scripts, no HTML labels.

type Fence = { source: string; path: string };
type Atlas = { editor: { registerFence(name: string, render: (host: HTMLElement, fence: Fence) => void | (() => void)): void } };
type Mermaid = typeof import("mermaid").default;

let library: Promise<Mermaid> | null = null;
let themed = "";
let seq = 0;

/** The library, set to the app's theme (again when the theme changed since the last diagram). */
async function mermaid(): Promise<Mermaid> {
  const m = await (library ??= import("mermaid").then((x) => x.default));
  const theme = document.documentElement.dataset.theme === "light" ? "default" : "dark";
  if (theme !== themed) {
    m.initialize({ startOnLoad: false, securityLevel: "strict", theme, fontFamily: "var(--font-ui, sans-serif)" });
    themed = theme;
  }
  return m;
}

function say(host: HTMLElement, text: string, error = false): void {
  host.replaceChildren();
  const p = document.createElement(error ? "pre" : "p");
  p.textContent = text;
  p.style.cssText = error
    ? "margin:0;padding:8px 10px;white-space:pre-wrap;color:var(--red);font:12px var(--font-mono);border:1px solid var(--border);border-radius:var(--radius-sm)"
    : "margin:0;color:var(--text-faint);font-size:.9em";
  host.append(p);
}

export function register(atlas: Atlas): void {
  atlas.editor.registerFence("mermaid", (host, fence) => {
    let gone = false;
    host.classList.add("atlas-mermaid");
    host.style.cssText = "overflow-x:auto;text-align:center";
    say(host, "Drawing the diagram…");
    void (async () => {
      try {
        const m = await mermaid();
        await m.parse(fence.source); // throws with Mermaid's own words on a mistake, before anything is drawn
        const { svg } = await m.render(`atlas-mermaid-${++seq}`, fence.source);
        if (gone) return;
        host.innerHTML = svg; // sanitised by Mermaid (strict)
        const drawn = host.querySelector("svg");
        if (drawn) drawn.style.maxWidth = "100%";
      } catch (e) {
        if (!gone) say(host, `Mermaid: ${(e as Error)?.message ?? String(e)}`, true);
      }
    })();
    return () => { gone = true; };
  });
}
