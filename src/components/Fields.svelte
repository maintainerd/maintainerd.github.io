<script>
  // A table of fields. `columns` are [title, key] pairs.
  let { label, rows, columns } = $props();
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div class="table-scroll" tabindex="0" role="region" aria-label={label}>
  <table class="tbl">
    <thead><tr>{#each columns as [title]}<th scope="col">{title}</th>{/each}</tr></thead>
    <tbody>
      {#each rows as row}
        <tr>{#each columns as [, key], i}<td>{#if i === 0 || key === "value"}<code>{row[key]}</code>{:else if key === "required"}{row.required ? "Yes" : "No"}{:else}{row[key]}{/if}</td>{/each}</tr>
      {/each}
    </tbody>
  </table>
</div>
