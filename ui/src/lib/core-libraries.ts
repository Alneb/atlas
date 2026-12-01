// The core's own libraries, registered as a plugin's are (`registerLibrary`, the call behind `atlas.registerLibrary`):
// every drawing (library-drawings.ts), and References (library-references.ts, the papers of catalog-papers) while the
// built-in Library is on. The page that shows them is a plugin's (libraries.svelte.ts); each source loads when first shown.
import { registerLibrary } from "./libraries.svelte";
import { builtinOn } from "./builtin-plugins";
import { addSettingsSection } from "./settings-sections.svelte";
import { api } from "./api";
import { toast } from "./state.svelte";
import { errText } from "./text";

registerLibrary({ id: "drawings", title: "Drawings", icon: "edit", by: "core", source: () => import("./library-drawings").then((m) => m.drawingsSource()) });
registerLibrary({ id: "references", title: "References", icon: "library", by: "library", when: () => builtinOn("library"), source: () => import("./library-references").then((m) => m.referencesSource()) });

// "Sync from Zotero" lives in Settings → Catalog · Science (it used to crowd the References header; it is an occasional
// action). It runs the vault's Zotero import command (`refs.*zotero`, written by the user), so it only shows there is
// something to do when the vault has one; the import reads Zotero and writes plain files (metadata, PDFs, refs.bib).
addSettingsSection("catalog-papers", {
  id: "zotero-import",
  title: "Import from Zotero",
  hint: "Bring your Zotero library in as plain files. Zotero is only read; run it again and only what changed comes in.",
  place: "after",
  mount(host) {
    const btn = document.createElement("button");
    btn.className = "btn";
    btn.type = "button";
    btn.textContent = "Sync from Zotero";
    const note = document.createElement("p");
    note.style.cssText = "margin:8px 0 0;color:var(--text-faint);font-size:.85em;";
    host.append(btn, note);
    let busy = false;
    btn.onclick = async () => {
      if (busy) return;
      busy = true; btn.disabled = true; const was = btn.textContent; btn.textContent = "Syncing…"; note.textContent = "";
      try {
        const cmds = (await api.commands()).filter((c) => /^refs\.[\w-]*zotero$/.test(c.id));
        const z = cmds.find((c) => c.id.includes("sync")) ?? cmds[0];
        if (!z) { note.textContent = "No Zotero import command in this vault yet (.atlas/commands/refs.*zotero.toml)."; return; }
        const before = (await api.refs()).length;
        const r = await api.cmd(z.id);
        if (!r.ok) { note.textContent = `${r.error ?? "it failed"} — the command is .atlas/commands/${z.id}.toml`; toast("Zotero: failed", r.error, "error"); return; }
        const now = (await api.refs()).length;
        note.textContent = `Done — ${now - before} new · ${now} papers in the library.`;
        toast("Zotero: done", `${now - before} new · ${now} papers`, "success");
      } catch (e) { note.textContent = errText(e); toast("Zotero: failed", errText(e), "error"); }
      finally { busy = false; btn.disabled = false; btn.textContent = was; }
    };
  },
});
