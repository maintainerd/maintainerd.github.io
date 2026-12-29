<script>
  // The menu beside a guide or a reference page. On a phone it folds into one line.
  let { label, summary, groups } = $props();
</script>

{#snippet list()}
  {#each groups as group}
    {#if group.title}<h2>{group.title}</h2>{/if}
    {#each group.links as link}
      <a href={link.href} aria-current={link.current ? "page" : undefined}><span>{link.label}</span>{#if link.count}<span>{link.count}</span>{/if}</a>
    {/each}
  {/each}
{/snippet}

<details class="pick"><summary>{summary}</summary><nav class="side" aria-label={label}>{@render list()}</nav></details>
<nav class="side" aria-label={label}>{@render list()}</nav>
