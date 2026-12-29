<script>
  // The page of a product that is planned or in development.
  import Art from "@/components/Art.svelte";
  import Closing from "@/components/Closing.svelte";
  import ProductBar from "@/components/ProductBar.svelte";
  import ProductRow from "@/components/ProductRow.svelte";
  import Tile from "@/components/Tile.svelte";
  import { findProduct } from "@/data/products.js";
  let { slug } = $props();
  const product = $derived(findProduct(slug));
  const building = $derived(product.status === "building");
</script>

<ProductBar {slug} />
<section class="dark hero">
  <div class="wrap split">
    <div class="col" style:--gap="26px">
      <h1 class="h1">{product.headline}</h1>
      <p class="lede">{product.lede}</p>
      <div class="acts"><a class="btn p" href={product.github || "https://github.com/maintainerd"}>{building ? "Follow the work" : "Follow on GitHub"}</a><a class="btn" href="/roadmap/">See the roadmap</a></div>
      <p class="mute small">{building ? "In development. The code is public, but it is not ready for real use yet." : "Planned. This page shows what we are going to build, not something you can install yet."}</p>
    </div>
    <Art shape="tile" icon={product.icon} />
  </div>
</section>

<section class="sec">
  <div class="wrap col" style:--gap="48px">
    <h2 class="h2">What it will do.</h2>
    <div class="g2" style:--gap="44px 64px">
      {#each product.features as [icon, title, text]}
        <div class="prod" style:gap="20px"><Tile {icon} large /><div class="col" style:--gap="6px"><h3 class="h3">{title}</h3><p class="mute">{text}</p></div></div>
      {/each}
    </div>
  </div>
</section>

<section class="sec gray">
  <div class="wrap split top" style:--second="1.35fr">
    <div class="col"><h2 class="h2">Better together.</h2><p class="lede">{slug === "core" ? "Core is the place where the other products meet, behind one sign-in." : `${product.name} will work on its own. These products fit well beside it, behind the same sign-in.`}</p></div>
    <div>{#each product.related as related}<ProductRow slug={related} />{/each}</div>
  </div>
</section>

{#if product.related.includes("auth")}
  <Closing title="What should it do for you?" text="Tell us what you use today and what bothers you about it." actions={[["Tell us", "/community/"], ["All products", "/services/"]]} />
{:else}
  <Closing title="Start with Auth today." text={`${product.name} will use the same sign-in, so your users and roles are ready when it is.`} actions={[["Explore Auth", "/services/auth/"], ["Tell us what you need", "/community/"]]} />
{/if}
