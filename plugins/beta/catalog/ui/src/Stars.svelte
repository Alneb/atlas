<script lang="ts">
  // The rating: five stars, halves by the side of the star pressed; the same rating pressed again takes it away.
  let { value, set }: { value: number; set?: (n: number) => unknown } = $props();
  let over = $state(0);
  const shown = $derived(over || value);
  const at = (e: MouseEvent, n: number) => { const r = (e.currentTarget as HTMLElement).getBoundingClientRect(); return e.detail && e.clientX - r.left < r.width / 2 ? n - 0.5 : n; };
  const fill = (n: number) => `${Math.max(0, Math.min(1, shown - n + 1)) * 100}%`;
</script>

{#if set}
  <span class="stars" role="group" aria-label={value ? `Your rating: ${value} of 5` : "Not rated"}>
    {#each [1, 2, 3, 4, 5] as n (n)}
      <button type="button" style:--fill={fill(n)} aria-label="{n} of 5" title={over ? `${over} of 5${over === value ? " (press to take it away)" : ""}` : `${n} of 5`}
        onmousemove={(e) => (over = e.clientX - e.currentTarget.getBoundingClientRect().left < e.currentTarget.clientWidth / 2 ? n - 0.5 : n)} onmouseleave={() => (over = 0)}
        onclick={(e) => { const to = at(e, n); over = 0; void set(to === value ? 0 : to); }}>★</button>
    {/each}
  </span>
{:else}
  <span class="stars" role="img" aria-label="{value} of 5">{#each [1, 2, 3, 4, 5] as n (n)}<span class="s" style:--fill={fill(n)}>★</span>{/each}</span>
{/if}

<style>
  .stars { display: inline-flex; line-height: 1; }
  button, .s { padding: 0; border: 0; font: inherit; color: transparent; background: linear-gradient(to right, var(--accent) var(--fill), var(--border) var(--fill)); background-clip: text; -webkit-background-clip: text; }
  button { padding: 4px 1px; font-size: calc(19px * var(--ui-scale, 1)); cursor: pointer; }
</style>
