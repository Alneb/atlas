<script lang="ts">
  // A `.base` file opened on its own: the table full-size, plus its YAML in the editor.
  import BaseTable from "../components/BaseTable.svelte";
  import Icon from "../components/Icon.svelte";
  import PathCrumbs from "../components/PathCrumbs.svelte";
  import { open } from "../lib/nav";
  import type { PaneProps } from "../lib/pane-host";

  let { spec, panel }: PaneProps<"base"> = $props();
</script>

<div class="base-pane">
  <!-- the same header as a note's (PathCrumbs): its path, then what a base adds -->
  <PathCrumbs path={spec.path} tab={panel.id} kind="base">
    <button class="btn" onclick={() => open({ kind: "editor", path: spec.path })} title="Edit the base's filters, formulas and views (YAML)"><Icon name="file-code" size={13} /> Edit YAML</button>
  </PathCrumbs>
  <BaseTable path={spec.path} view={spec.view} />
</div>

<style>
  .base-pane { height: 100%; display: flex; flex-direction: column; background: var(--bg); }
  .base-pane > :global(.base) { flex: 1; }
  .btn { display: inline-flex; gap: 6px; align-items: center; border: 1px solid var(--border-strong); padding: 1px 8px; font-size: inherit; }
  .btn:hover { background: var(--bg-hover); }
</style>
