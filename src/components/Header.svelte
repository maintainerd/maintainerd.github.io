<script>
  import Icon from "@/components/Icon.svelte";
  import Mark from "@/components/Mark.svelte";

  let { path, onsearch } = $props();
  let open = $state(false);
  let menu = $state();
  let button = $state();

  const links = [
    ["Products", "/services/"], ["Auth", "/services/auth/"], ["Docs", "/docs/"],
    ["Roadmap", "/roadmap/"], ["Community", "/community/"], ["About", "/about/"]
  ];
  const current = $derived(
    path === "/docs/" || /^\/services\/[^/]+\/(docs|api|grpc)\//.test(path) ? "/docs/"
      : path.startsWith("/services/auth/") ? "/services/auth/"
      : path.startsWith("/services/") ? "/services/" : path
  );

  $effect(() => {
    path;
    open = false;
  });

  // The icon that was tapped may be gone already, so ask for the way the click took.
  function close(event) {
    if (!open) return;
    if (event.type === "keydown") {
      if (event.key !== "Escape") return;
      button.focus();
    } else if (event.composedPath().some((node) => node === menu || node === button)) return;
    open = false;
  }
</script>

<svelte:window onkeydown={close} onclick={close} />

{#snippet items()}
  {#each links as [label, href]}
    <a {href} aria-current={current === href ? (path === href ? "page" : "true") : undefined}>{label}</a>
  {/each}
{/snippet}

<header class="header">
  <div class="wrap">
    <a class="brand" href="/"><Mark size={32} />Maintainerd</a>
    <nav class="nav" aria-label="Main">{@render items()}</nav>
    <button class="find" type="button" onclick={onsearch}>
      <Icon name="search" size={16} />Search docs<kbd>Ctrl K</kbd>
    </button>
    <a class="btn p s" href="/services/auth/docs/quickstart/">Get started</a>
    <button class="round" type="button" aria-label="Search the documentation" onclick={onsearch}><Icon name="search" size={20} /></button>
    <button class="round" type="button" aria-label={open ? "Close the menu" : "Open the menu"} aria-expanded={open} aria-controls="menu" bind:this={button} onclick={() => (open = !open)}>
      <Icon name={open ? "close" : "menu"} size={22} />
    </button>
  </div>
  {#if open}<nav class="menu" id="menu" aria-label="Menu" bind:this={menu}>{@render items()}</nav>{/if}
</header>
