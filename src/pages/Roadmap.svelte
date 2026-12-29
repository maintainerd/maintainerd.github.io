<script>
  import Closing from "@/components/Closing.svelte";
  import PageHead from "@/components/PageHead.svelte";
  import Status from "@/components/Status.svelte";
  import Tile from "@/components/Tile.svelte";
  import { findProduct, productHref, roadmap } from "@/data/products.js";
</script>

<PageHead title="One finished product after another." text="This is the order we work in. We give no dates, because we would rather finish something well than announce it early." />

<div class="wrap steps">
  {#each roadmap as step}
    <section>
      <div class="col" style:--gap="12px"><Status status={step.status}>{step.label}</Status><h2 class="h2 m">{step.title}</h2><p class="mute">{step.text}</p></div>
      <div class="g2" style:--gap="28px 32px">
        {#each step.items as [slug, text]}
          {@const product = findProduct(slug)}
          <a class="prod" href={productHref(slug)}>
            <Tile icon={product.icon} />
            <div><h3 class="h3 s">{product.name}</h3><p class="mute small">{text || `${product.short}.`}</p></div>
          </a>
        {/each}
      </div>
    </section>
  {/each}
</div>

<Closing title="Need something sooner?" text="Say so. The order changes when enough people ask for the same thing." actions={[["Ask for it", "/community/"], ["All products", "/services/"]]} />

<style>
  .steps { padding-block: 16px 40px; }
  section { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: 24px 64px; padding: 52px 0; }
  section + section { border-top: 1px solid var(--line); }
  .g2 { align-content: start; }
  @media (max-width: 1020px) { section { grid-template-columns: minmax(0, 1fr); padding: 40px 0; } }
</style>
