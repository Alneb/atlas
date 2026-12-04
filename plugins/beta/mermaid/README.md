# Mermaid

Draws ```` ```mermaid ```` fences in notes as diagrams — flowcharts, sequence and class diagrams, Gantt charts, state
and entity–relationship diagrams, pies, mind maps — as Obsidian draws them natively, so a vault's diagrams look the
same in both.

## What it adds

- **A diagram in place of the fence**, in live preview and in the reading view. Put the caret in it to edit the
  source; it is drawn again as you leave.
- **Mistakes are shown, not hidden**: Mermaid's own message under the fence, in red, instead of a diagram.
- **The app's theme**: Mermaid's dark theme in a dark Atlas, its default one in a light Atlas.
- **Nothing leaves the page**: no helper, no network. Mermaid runs with `securityLevel: "strict"` (no scripts, no HTML
  in labels).

## Size

The Mermaid library is most of this plugin (a few MB, in `ui-lib/`). It is loaded the first time a note shows a
diagram, never at start.

`ui-lib/` is **not committed** (it is git-ignored): it is a build of the Mermaid library from the app's
`node_modules`, so it is produced at build time (`scripts/dev/build-bundled-libs.mjs`, run by every packaging job)
rather than kept in the repository. The gate builds and type-checks it without requiring it to be committed.

## Built from

`ui/src/main.ts` → `main.js` and `ui-lib/` with `node scripts/dev/plugin-ui.mjs plugins/beta/mermaid` (the app's own
`ui/node_modules`, where Mermaid already is: Excalidraw's Mermaid import brings it).
