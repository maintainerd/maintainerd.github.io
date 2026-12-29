<script>
  import Status from "@/components/Status.svelte";
  import Tile from "@/components/Tile.svelte";
  import { findProduct, productHref } from "@/data/products.js";
  let { slug, text = "" } = $props();
  const product = $derived(findProduct(slug));
</script>

<a class="row" href={productHref(slug)}>
  <Tile icon={product.icon} />
  <span><b>{product.name}</b><span class="mute small block">{text || product.short}</span></span>
  <Status status={product.status} />
</a>
