<script>
  import { onMount } from "svelte";
  import Icon from "@/components/Icon.svelte";
  import { loadIndex, search } from "@/lib/search.js";

  let { onclose } = $props();
  let dialog = $state();
  let list = $state();
  let query = $state("");
  let index = $state.raw(null);
  let failed = $state(false);
  let chosen = $state(0);

  const suggestions = [
    { t: "Quick start", w: "Auth guide", u: "/services/auth/docs/quickstart/" },
    { t: "Connect your app", w: "Auth guide", u: "/services/auth/docs/external-app-setup/" },
    { t: "Environment variables", w: "Auth guide", u: "/services/auth/docs/environment/" },
    { t: "API reference", w: "Auth", u: "/services/auth/api/" }
  ];
  const results = $derived(query.trim() ? (index ? search(index, query) : []) : suggestions);

  onMount(() => {
    dialog.showModal();
    loadIndex().then((entries) => (index = entries), () => (failed = true));
  });

  function keys(event) {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step && results.length) {
      event.preventDefault();
      chosen = (chosen + step + results.length) % results.length;
      list.children[chosen]?.scrollIntoView({ block: "nearest" });
    } else if (event.key === "Enter" && results[chosen]) {
      event.preventDefault();
      list.children[chosen].querySelector("a").click();
    }
  }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog bind:this={dialog} {onclose} aria-label="Search the documentation" onclick={(event) => event.target === dialog && dialog.close()}>
  <div class="field">
    <Icon name="search" size={20} />
    <!-- svelte-ignore a11y_autofocus -->
    <input type="text" role="combobox" aria-expanded="true" aria-controls="results" aria-activedescendant={results.length ? `result-${chosen}` : undefined} aria-label="Search" placeholder="Search guides, settings and API" autocomplete="off" spellcheck="false" autofocus bind:value={query} oninput={() => (chosen = 0)} onkeydown={keys} />
    <button type="button" aria-label="Close the search" onclick={() => dialog.close()}><Icon name="close" size={20} /></button>
  </div>
  <ul id="results" role="listbox" aria-label="Results" bind:this={list}>
    {#each results as result, i (result.u)}
      <li id={`result-${i}`} role="option" aria-selected={i === chosen} onpointermove={() => (chosen = i)}>
        <a href={result.u} tabindex="-1" onclick={() => dialog.close()}><b>{result.t}</b><span>{result.w}</span></a>
      </li>
    {/each}
  </ul>
  <p class="state" role="status">
    {#if query.trim() && failed}The search could not be loaded. Please check your connection and try again.
    {:else if query.trim() && !index}Loading…
    {:else if query.trim() && !results.length}Nothing found for "{query.trim()}". Try one word, like "passkey".{/if}
  </p>
</dialog>

<style>
  dialog { width: min(640px, calc(100vw - 32px)); max-height: min(640px, calc(100dvh - 64px)); margin: 10vh auto auto; padding: 0; border: 1px solid var(--line); border-radius: 14px; background: #fff; color: var(--ink); box-shadow: 0 32px 80px rgba(2, 6, 23, 0.4); overflow: hidden; }
  dialog[open] { display: flex; flex-direction: column; }
  dialog::backdrop { background: rgba(15, 23, 42, 0.6); }
  .field { flex: none; display: flex; align-items: center; gap: 12px; padding: 0 10px 0 18px; border-bottom: 1px solid var(--line); color: var(--mute); }
  input { flex: 1; min-width: 0; height: 58px; border: 0; outline: 0; background: none; color: var(--ink); font: 400 17px var(--sans); }
  input::placeholder { color: var(--mute); opacity: 1; }
  button { display: grid; place-items: center; width: 40px; height: 40px; border: 0; border-radius: 8px; background: none; }
  button:hover { background: var(--page); }
  ul { overflow-y: auto; padding: 8px; }
  li a { display: grid; gap: 1px; padding: 10px 12px; border-radius: 8px; }
  li b { overflow-wrap: anywhere; line-height: 1.4; }
  li span { font-size: 14px; color: var(--mute); }
  li[aria-selected="true"] a { background: var(--tint); }
  li[aria-selected="true"] b { color: var(--blue-text); }
  .state { padding: 0 20px; color: var(--mute); }
  .state:not(:empty) { padding-block: 8px 20px; }
</style>
