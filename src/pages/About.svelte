<script>
  import Closing from "@/components/Closing.svelte";
  import Icon from "@/components/Icon.svelte";
  import PageHead from "@/components/PageHead.svelte";
  import Tile from "@/components/Tile.svelte";
  const values = [
    ["code", "Open, all of it", "Apache 2.0 for every product. You can read, change and run it."],
    ["building", "Yours", "The servers, the data and the keys belong to you."],
    ["plug", "No all or nothing", "Use one product alone, or connect them all."],
    ["check", "Honest", "We say what is ready, what was tested, and what is missing."]
  ];
</script>

<PageHead title="Own your cloud. Don't rent it." text="Maintainerd is an open source cloud that anyone can run: a platform for developers, and everyday apps for the people they work with." />

<section class="sec">
  <div class="wrap split top" style:--second="1.4fr">
    <h2 class="h2">Why we are building it.</h2>
    <div class="col story">
      <p>Most teams put their work together from a dozen paid services. Every service has its own bill, its own accounts and its own idea of where your data lives.</p>
      <p>Big companies solved this for themselves. They have one cloud for developers and one set of apps for everyone, behind the same sign-in. We want everybody to have that, on machines they own, for free.</p>
      <p>We start with sign-in, because every other product needs it.</p>
    </div>
  </div>
</section>

<section class="sec gray">
  <div class="wrap col" style:--gap="44px">
    <h2 class="h2">What we hold on to.</h2>
    <div class="g4" style:--gap="36px 32px">
      {#each values as [icon, title, text]}<div class="col" style:--gap="14px"><Tile {icon} large /><h3 class="h3">{title}</h3><p class="mute">{text}</p></div>{/each}
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap split top" style:--second="1.4fr">
    <h2 class="h2">Who is behind it.</h2>
    <figure class="card col">
      <figcaption><span class="face" aria-hidden="true">RS</span><span><b class="h3">Reyco Seguma</b><span class="mute block">Founder</span></span></figcaption>
      <blockquote>"I started Maintainerd because I wanted a complete cloud platform I could host anywhere and truly own, without the ballooning bills or the lock-in. It's early, open source, and built in the open."</blockquote>
      <a class="link" href="https://github.com/xreyc">@xreyc on GitHub <Icon name="arrow" size={18} /></a>
    </figure>
  </div>
</section>

<Closing title="Build it with us." text="Run Auth, tell us what breaks, or ask for the product you need." actions={[["Get involved", "/community/"], ["See the roadmap", "/roadmap/"]]} />

<style>
  .story { --gap: 20px; font-size: 20px; line-height: 1.6; }
  .card { --gap: 20px; padding: 36px; }
  figcaption { display: flex; align-items: center; gap: 18px; }
  .face { flex: none; display: grid; place-items: center; width: 76px; height: 76px; border-radius: 50%; background: var(--tint); color: var(--blue-text); font-size: 24px; font-weight: 600; }
  blockquote { margin: 0; font-size: 18px; line-height: 1.65; }
  @media (max-width: 640px) { .story { font-size: 18px; } .card { padding: 24px 22px; } }
</style>
