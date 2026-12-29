<script>
  import Art from "@/components/Art.svelte";
  import Closing from "@/components/Closing.svelte";
  import ProductBar from "@/components/ProductBar.svelte";
  import ProductRow from "@/components/ProductRow.svelte";
  import Tile from "@/components/Tile.svelte";
  import { findProduct } from "@/data/products.js";
  const product = findProduct("app-platform");
  const steps = [
    ["git", "Connect", "Choose a Git repository and a branch."], ["package", "Build", "Maintainerd turns it into an image for you."],
    ["container", "Run", "It starts on your Docker host or your cluster."], ["globe", "Open", "Your app gets an address and a certificate."]
  ];
</script>

<ProductBar slug="app-platform" />
<section class="dark hero">
  <div class="wrap split">
    <div class="col" style:--gap="26px">
      <h1 class="h1">{product.headline}</h1>
      <p class="lede">{product.lede}</p>
      <div class="acts"><a class="btn p" href="https://github.com/maintainerd">Follow on GitHub</a><a class="btn" href="/roadmap/">See the roadmap</a></div>
      <p class="mute small">Planned. This page shows what we are going to build, not something you can install yet.</p>
    </div>
    <Art shape="tile" icon={product.icon} />
  </div>
</section>

<section class="sec">
  <div class="wrap col" style:--gap="40px">
    <h2 class="h2">From a push to a live app.</h2>
    <ol class="g4">
      {#each steps as [icon, title, text], i}
        <li class="card col"><div class="step"><Tile {icon} /><span class="mute">{i + 1}</span></div><div><h3 class="h3">{title}</h3><p class="mute small">{text}</p></div></li>
      {/each}
    </ol>
  </div>
</section>

<section class="sec gray">
  <div class="wrap split top" style:--second="1.35fr">
    <div class="col"><h2 class="h2">And when you need more control, take it.</h2><p class="lede">Other platforms stop where their buttons stop. Here the layers below stay open to you.</p></div>
    <div>
      <ProductRow slug="docker" text="Change how the container runs" />
      <ProductRow slug="kubernetes" text="Move the same app to a cluster" />
      <ProductRow slug="virtual-machines" text="Sign in to the server itself" />
      <ProductRow slug="database" text="Add one and connect it to the app" />
    </div>
  </div>
</section>

<Closing title="What would you deploy first?" text="Tell us what you run now and what bothers you about it. It decides what we build first." actions={[["Tell us", "/community/"], ["All products", "/services/"]]} />

<style>
  .step { display: flex; justify-content: space-between; align-items: center; font-weight: 600; }
  h3 + p { margin-top: 4px; }
</style>
