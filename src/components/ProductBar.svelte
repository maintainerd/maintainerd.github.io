<script>
  // The second bar of a product: its name, its pages and its status.
  import Mark from "@/components/Mark.svelte";
  import Status from "@/components/Status.svelte";
  import { findProduct } from "@/data/products.js";
  let { slug, current = "Overview" } = $props();
  const product = $derived(findProduct(slug));
  const links = $derived.by(() => {
    const base = `/services/${slug}/`;
    const list = [["Overview", base]];
    if (slug === "auth") list.push(["Docs", `${base}docs/`], ["Quick start", `${base}docs/quickstart/`], ["API reference", `${base}api/`], ["gRPC reference", `${base}grpc/`]);
    if (slug === "secret") list.push(["Docs", `${base}docs/`]);
    if (product.github) list.push(["Source code", product.github]);
    if (product.status !== "ready") list.push(["Roadmap", "/roadmap/"]);
    return list;
  });

  // On a phone the bar is wider than the screen: show the page that is open.
  let bar = $state();
  $effect(() => {
    const open = bar.querySelector("[aria-current]");
    bar.scrollLeft = open ? open.offsetLeft - bar.offsetLeft - (bar.clientWidth - open.offsetWidth) / 2 : 0;
  });
</script>

<nav class="bar" aria-label={product.name}>
  <div class="wrap" bind:this={bar}>
    <span class="name"><Mark shape={product.mark || "cloud"} size={24} />{product.name}</span>
    {#each links as [label, href]}<a {href} aria-current={label === current ? "page" : undefined}>{label}</a>{/each}
    <Status status={product.status}>{#if product.version}v{product.version}{:else if product.status === "building"}In development{:else}Planned{/if}</Status>
  </div>
</nav>
