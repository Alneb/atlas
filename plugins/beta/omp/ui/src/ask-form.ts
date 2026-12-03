// omp's `ask` tool carries its question as an HTML form in `arguments.html`, not the `questions` array the shared chat
// (ui/src/lib/agent-chat) renders. This turns that form into that array so the question and its options draw as cards,
// and the person's choice is marked once omp reports it. The answer itself is given in omp's own ask dialog (an
// animated multi-card picker in its TUI), not typed in by the view. omp-specific, so it lives in omp's plugin.
//
// The form omp writes: one `<fieldset>` per question, its `<legend>` the question; each option a
// `<label><input type="radio|checkbox" name="<id>" value="<v>" [checked]> <text></label>`; a `<select>` is one too; a
// `<textarea>`/`<input type=text|number>` is a free answer (no cards: answered in the terminal). omp answers with
// `User answers:\n{ "<id>": "<value>" }` (an array for several), the `<id>` an input's `name`.

/** One question as the shared chat's `askCards` reads it. */
export interface AskQuestion {
  id: string;
  question: string;
  multi: boolean;
  /** the option the dialog opens on (its `checked` radio), else 0 */
  recommended: number;
  options: { label: string; value: string; description?: string }[];
}

/** Parse omp's ask form into questions, document order kept; null when it holds no answerable field (then the raw html
 *  is left as it came). A free-text field becomes a question with no options (shown, answered in the terminal). */
export function parseAskForm(html: string): AskQuestion[] | null {
  if (typeof html !== "string" || !/<(form|fieldset|input|select|textarea)\b/i.test(html)) return null;
  const doc = new DOMParser().parseFromString(html, "text/html");
  const root = doc.querySelector("form") ?? doc.body;
  if (!root) return null;
  const groups = [...root.querySelectorAll("fieldset")];
  const scopes: Element[] = groups.length ? groups : [root];
  const out: AskQuestion[] = [];
  let auto = 0;
  for (const scope of scopes) {
    const legend = scope.querySelector("legend")?.textContent?.trim() ?? "";
    // every radio/checkbox grouped by its `name`, in first-seen order; a select; a free input — each a question
    const byName = new Map<string, AskQuestion>();
    const order: AskQuestion[] = [];
    const add = (q: AskQuestion) => { order.push(q); return q; };
    for (const node of scope.querySelectorAll("input, select, textarea")) {
      const tag = node.tagName.toLowerCase();
      const name = node.getAttribute("name") || "";
      if (tag === "input") {
        const type = (node.getAttribute("type") || "text").toLowerCase();
        if (type === "radio" || type === "checkbox") {
          const key = name || `q${auto}`;
          let q = byName.get(key);
          if (!q) { q = add({ id: key, question: legend, multi: type === "checkbox", recommended: 0, options: [] }); byName.set(key, q); }
          const label = labelOf(node) || node.getAttribute("value") || `Option ${q.options.length + 1}`;
          if (node.hasAttribute("checked") && !q.multi) q.recommended = q.options.length;
          q.options.push({ label, value: node.getAttribute("value") ?? label });
          continue;
        }
        // a free text/number field: a question with no options (answered in the terminal)
        add({ id: name || `q${auto++}`, question: legend || labelOf(node), multi: false, recommended: 0, options: [] });
      } else if (tag === "select") {
        const q = add({ id: name || `q${auto++}`, question: legend, multi: node.hasAttribute("multiple"), recommended: 0, options: [] });
        for (const o of node.querySelectorAll("option")) {
          if (o.hasAttribute("selected") && !q.multi) q.recommended = q.options.length;
          q.options.push({ label: (o.textContent || o.getAttribute("value") || "").trim(), value: o.getAttribute("value") ?? (o.textContent || "").trim() });
        }
      } else { // textarea
        add({ id: name || `q${auto++}`, question: legend, multi: false, recommended: 0, options: [] });
      }
    }
    out.push(...order);
  }
  // a stray <p> under the form (omp's context note) joins the first question, so nothing is lost. The legend is the
  // whole question (omp has no separate short topic as Claude's `header` does), so `header` is left unset — the card
  // shows the legend once, and the step line ellipsizes it.
  const notes = [...root.children].filter((c) => c.tagName.toLowerCase() === "p").map((p) => p.textContent?.trim()).filter(Boolean);
  if (notes.length && out.length) out[0].question = [out[0].question, ...notes].filter(Boolean).join("\n\n");
  return out.length ? out : null;
}

/** An option's label: the text of its `<label>` with the input itself removed (`Buy used UB420, keep it`). */
function labelOf(input: Element): string {
  const label = input.closest("label");
  if (label) { const c = label.cloneNode(true) as Element; c.querySelectorAll("input, select, textarea").forEach((n) => n.remove()); return (c.textContent || "").replace(/\s+/g, " ").trim(); }
  const id = input.getAttribute("id");
  const forLabel = id ? input.ownerDocument?.querySelector(`label[for="${CSS.escape(id)}"]`) : null;
  return (forLabel?.textContent || "").replace(/\s+/g, " ").trim();
}
