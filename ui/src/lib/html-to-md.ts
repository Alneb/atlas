// Pasted HTML as Markdown (Obsidian converts a rich paste the same way): what a web page, Google Docs or Word put on
// the clipboard becomes headings, lists, links, emphasis, quotes, code and tables in Markdown, instead of the plain
// text that dropped all of it. Pure: a DOMParser over the clipboard's HTML, one walk, no library.
//
// Google Docs wraps everything in `<b id="docs-internal-guid-…" style="font-weight:normal">` and marks bold and italic
// with inline styles on spans; Word marks list items as `<p class="MsoListParagraph">` with the bullet in a span styled
// `mso-list:Ignore`. Both are read here. Code copied from an editor (VS Code, a terminal: `white-space: pre`) is not
// converted: its plain text is the code.

/** Whether the clipboard's HTML is worth converting: it has structure or emphasis, and is not code from an editor. */
export function convertible(html: string): boolean {
  if (!html.trim()) return false;
  if (/white-space:\s*pre\b/i.test(html) && !/<(h[1-6]|ul|ol|table|blockquote)\b/i.test(html)) return false;
  // Word's lists are plain <p>s, known only by their class (`MsoListParagraph…`)
  return /<(h[1-6]|ul|ol|li|table|blockquote|pre|code|strong|b|em|i|a|img|hr|s|del|strike)\b/i.test(html) || /MsoListParagraph/.test(html) || /font-weight:\s*(700|bold)|font-style:\s*italic/i.test(html);
}

/** Whether the HTML has any text (a picture alone, copied from a page, comes with its file: that is pasted as one). */
export function hasText(html: string): boolean {
  return !!new DOMParser().parseFromString(html, "text/html").body.textContent?.trim();
}

/** The Markdown for an HTML fragment. */
export function htmlToMarkdown(html: string): string {
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.querySelectorAll("script, style, meta, link, title, head, o\\:p, xml").forEach((e) => e.remove());
  const out = blocks(doc.body, { indent: "" }).join("\n\n");
  return out
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]+$/gm, "")
    // list items that came as separate blocks (Word's list paragraphs) stay one tight list
    .replace(/^([ \t]*(?:[-*+]|\d+\.) .*)\n\n(?=[ \t]*(?:[-*+]|\d+\.) )/gm, "$1\n")
    .trim();
}

type Ctx = { indent: string };
const BLOCK = new Set(["P", "DIV", "SECTION", "ARTICLE", "MAIN", "HEADER", "FOOTER", "ASIDE", "NAV", "FIGURE", "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "LI", "PRE", "BLOCKQUOTE", "TABLE", "HR", "DL", "DT", "DD", "FIGCAPTION"]);
const isBlock = (n: Node) => n instanceof Element && BLOCK.has(n.tagName);
/** An inline element holding blocks (Google Docs' `<b id="docs-internal-guid-…">` around the whole document): read
 *  as a container of blocks, or its headings and lists would be folded into one paragraph. */
const holdsBlocks = (n: Node) => n instanceof Element && !isBlock(n) && [...n.querySelectorAll("*")].some(isBlock);

/** The blocks of an element's children, each a Markdown string (runs of inline content make paragraphs). */
function blocks(el: Element, ctx: Ctx): string[] {
  const out: string[] = [];
  let run: Node[] = [];
  const flush = () => {
    const text = inline(run).trim();
    if (text) out.push(text);
    run = [];
  };
  for (const n of [...el.childNodes]) {
    if (isBlock(n)) { flush(); const b = block(n as Element, ctx); if (b.trim()) out.push(b); }
    else if (holdsBlocks(n)) { flush(); out.push(...blocks(n as Element, ctx)); }
    else run.push(n);
  }
  flush();
  return out;
}

function block(el: Element, ctx: Ctx): string {
  const tag = el.tagName;
  if (/^H[1-6]$/.test(tag)) return `${"#".repeat(+tag[1])} ${inline([...el.childNodes]).trim()}`;
  if (tag === "HR") return "---";
  if (tag === "PRE") {
    const lang = /language-([\w-]+)/.exec(el.querySelector("code")?.className ?? el.className)?.[1] ?? "";
    return "```" + lang + "\n" + (el.textContent ?? "").replace(/\n$/, "") + "\n```";
  }
  if (tag === "BLOCKQUOTE") return blocks(el, ctx).join("\n\n").split("\n").map((l) => (l ? `> ${l}` : ">")).join("\n");
  if (tag === "UL" || tag === "OL") return list(el, ctx);
  if (tag === "TABLE") return table(el);
  if (tag === "P" && /MsoListParagraph/.test(el.className)) return wordItem(el);
  return blocks(el, ctx).join("\n\n");
}

function list(el: Element, ctx: Ctx): string {
  const ordered = el.tagName === "OL";
  let n = Number(el.getAttribute("start") ?? 1) || 1;
  const items: string[] = [];
  for (const li of [...el.children].filter((c) => c.tagName === "LI")) {
    const mark = ordered ? `${n++}. ` : "- ";
    const pad = " ".repeat(mark.length);
    // a Google Docs / web to-do: a checkbox first in the item
    const box = li.querySelector(":scope > input[type=checkbox]") as HTMLInputElement | null;
    const body = blocks(li, ctx).join("\n").split("\n").map((l, i) => (i === 0 ? l : l ? pad + l : l)).join("\n");
    items.push(mark + (box ? `[${box.checked ? "x" : " "}] ` : "") + body);
  }
  return items.join("\n");
}

/** Word's list paragraph: its bullet or number is a span marked `mso-list:Ignore`. */
function wordItem(p: Element): string {
  const ignore = p.querySelector('[style*="mso-list:Ignore"], [style*="mso-list: Ignore"]');
  const mark = (ignore?.textContent ?? "").trim();
  ignore?.remove();
  const level = Number(/level(\d+)/.exec(p.getAttribute("style") ?? "")?.[1] ?? 1);
  const pad = "  ".repeat(Math.max(0, level - 1));
  return pad + (/^\d+[.)]?$/.test(mark) ? `${parseInt(mark, 10)}. ` : "- ") + inline([...p.childNodes]).trim();
}

function table(el: Element): string {
  const rows = [...el.querySelectorAll("tr")].map((tr) => [...tr.children].map((c) => inline([...c.childNodes]).replace(/\n+/g, " ").replace(/\|/g, "\\|").trim()));
  if (!rows.length) return "";
  const width = Math.max(...rows.map((r) => r.length));
  const line = (r: string[]) => `| ${Array.from({ length: width }, (_, i) => r[i] ?? "").join(" | ")} |`;
  return [line(rows[0]), `| ${Array(width).fill("---").join(" | ")} |`, ...rows.slice(1).map(line)].join("\n");
}

/** Inline content as Markdown: emphasis, links, code, pictures, line breaks; whitespace folded as HTML folds it
 *  (a `<br>` travels as U+2028 through the folding, then becomes a line break). */
function inline(nodes: Node[]): string {
  return nodes.map(inlineOf).join("").replace(/[ \t\r\n]+/g, " ").replace(/ ?\u2028 ?/g, "\n");
}

function inlineOf(n: Node): string {
  if (n.nodeType === Node.TEXT_NODE) return n.textContent ?? "";
  if (!(n instanceof Element)) return "";
  const tag = n.tagName, kids = () => inline([...n.childNodes]);
  const style = n.getAttribute("style") ?? "";
  const wrap = (m: string, t: string) => { const s = t.trim(); return s ? `${t.match(/^\s*/)![0]}${m}${s}${m}${t.match(/\s*$/)![0]}` : t; };
  switch (tag) {
    case "BR": return "\u2028"; // a line break, kept through the whitespace folding
    case "STRONG": return wrap("**", kids());
    case "B": return /font-weight:\s*(normal|400)/i.test(style) ? kids() : wrap("**", kids()); // Google Docs' wrapper is not bold
    case "EM": case "I": return wrap("*", kids());
    case "S": case "DEL": case "STRIKE": return wrap("~~", kids());
    case "MARK": return wrap("==", kids());
    case "CODE": return "`" + (n.textContent ?? "") + "`";
    case "IMG": {
      const src = n.getAttribute("src") ?? "";
      return src && !src.startsWith("data:") ? `![${n.getAttribute("alt") ?? ""}](${src})` : "";
    }
    case "A": {
      const href = n.getAttribute("href") ?? "", text = kids().trim();
      if (!href || href.startsWith("#") || href.startsWith("javascript:")) return kids();
      return text && text !== href ? `[${text}](${href})` : `<${href}>`;
    }
    case "SPAN": {
      // Google Docs and Word: emphasis as inline styles
      let t = kids();
      if (/font-weight:\s*(700|bold)/i.test(style)) t = wrap("**", t);
      if (/font-style:\s*italic/i.test(style)) t = wrap("*", t);
      if (/text-decoration[^;]*line-through/i.test(style)) t = wrap("~~", t);
      return t;
    }
    // a block inside inline content (rare: blocks() takes those apart first): its own lines, kept through the folding
    default: return isBlock(n) ? `\u2028${block(n, { indent: "" }).replace(/\n/g, "\u2028")}\u2028` : kids();
  }
}
