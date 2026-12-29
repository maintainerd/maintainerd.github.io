<script>
  import Art from "@/components/Art.svelte";
  import Closing from "@/components/Closing.svelte";
  import Icon from "@/components/Icon.svelte";
  import ProductBar from "@/components/ProductBar.svelte";
  import Tile from "@/components/Tile.svelte";
  import { findProduct } from "@/data/products.js";
  const secret = findProduct("secret");
  const features = [
    ["key", "A key for every version", "Each saved value is encrypted with its own key. A root key, which only you hold, protects those keys."],
    ["eye", "Seeing the name is not seeing the value", "Listing secrets and revealing one are separate permissions. Every reveal is written down, and so is every refusal."],
    ["refresh", "Nothing is overwritten", "A change adds a version. Deleted secrets can be brought back for a while, and rotation can run on a schedule."],
    ["shield", "Works with Auth alone", "Auth plus Secret is a complete set-up. You do not need the rest of the platform."]
  ];
  const tree = [["building", "Company"], ["folder", "Project"], ["layers", "Environment, such as production"], ["archive", "Folder"], ["lock", "Secret, with every earlier version"]];
</script>

<ProductBar slug="secret" />
<section class="dark hero">
  <div class="wrap split">
    <div class="col" style:--gap="26px">
      <h1 class="h1">{secret.headline}</h1>
      <p class="lede">{secret.lede}</p>
      <div class="acts"><a class="btn p" href={secret.github}>Follow the work</a><a class="btn" href="/services/secret/docs/">Read the docs</a></div>
      <p class="mute small">In development. The code and the docs are public, but please don't use it for real secrets yet.</p>
    </div>
    <Art shape="lock" />
  </div>
</section>

<section class="sec">
  <div class="wrap col" style:--gap="48px">
    <h2 class="h2" style:max-width="680px">Built so a leak stays small.</h2>
    <div class="g2" style:--gap="44px 64px">
      {#each features as [icon, title, text]}<div class="prod" style:gap="20px"><Tile {icon} large /><div class="col" style:--gap="6px"><h3 class="h3">{title}</h3><p class="mute">{text}</p></div></div>{/each}
    </div>
  </div>
</section>

<section class="sec gray">
  <div class="wrap split" style:--second="1.2fr">
    <div class="col"><h2 class="h2">A place for every secret.</h2><p class="lede">The same key can exist in development and in production, with different values and different people allowed to see it.</p></div>
    <ol class="col" style:--gap="10px">
      {#each tree as [icon, name], depth}<li style:--depth={depth}><Icon name={icon} size={22} /><b>{name}</b></li>{/each}
    </ol>
  </div>
</section>

<Closing title="Start with Auth today." text="Secret signs people in through Auth, so your users and roles are ready when it is." actions={[["Explore Auth", "/services/auth/"], ["See the roadmap", "/roadmap/"]]} />

<style>
  li { display: flex; align-items: center; gap: 14px; margin-left: calc(var(--depth) * 34px); padding: 13px 16px; border: 1px solid var(--line); border-radius: 10px; background: #fff; }
  li :global(svg) { flex: none; color: var(--blue); }
  @media (max-width: 640px) { li { margin-left: calc(var(--depth) * 14px); } }
</style>
