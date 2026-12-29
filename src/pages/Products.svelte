<script>
  import Closing from "@/components/Closing.svelte";
  import Mark from "@/components/Mark.svelte";
  import PageHead from "@/components/PageHead.svelte";
  import ProductRow from "@/components/ProductRow.svelte";
  import Screen from "@/components/Screen.svelte";
  import Status from "@/components/Status.svelte";
  import { groups, openSourceApps, productsIn } from "@/data/products.js";

  const audiences = [
    ["developers", "For developers", "Everything below your app, managed for you or by you."],
    ["organization", "For your organization", "The office suite your team needs, on your own server and behind the same sign-in."]
  ];
</script>

<PageHead title="Everything your company runs on, in one cloud." text="Each product works alone and shares the same sign-in. The label beside each one tells you if you can use it today." />

<div class="wrap promo">
  <a class="dark" href="/services/auth/">
    <span class="col" style:--gap="18px">
      <Mark shape="shield" size={46} />
      <Status status="ready" />
      <b class="h2">Auth is ready today.</b>
      <span class="lede">Sign-in, users and permissions for all your apps.</span>
      <span class="link">Explore Auth</span>
    </span>
    <Screen name="dashboard" alt="The dashboard of the Auth console" />
  </a>
</div>

{#each audiences as [audience, title, text]}
  <section class:gray={audience === "organization"} id={audience}>
    <div class="wrap list">
      <div class="col narrow" style:--gap="10px"><h2 class="h2">{title}</h2><p class="lede">{text}</p></div>
      {#each groups.filter((group) => group.audience === audience) as group}
        <div class="group">
          <div class="col" style:--gap="6px"><h3 class="h3 l">{group.title}</h3><p class="mute">{group.text}</p></div>
          <div>{#each productsIn(group.slug) as product}<ProductRow slug={product.slug} />{/each}</div>
        </div>
      {/each}
    </div>
  </section>
{/each}

<section class="sec">
  <div class="wrap col" style:--gap="40px">
    <div class="col narrow">
      <Status status="planned" />
      <h2 class="h2">And the open source apps you already like.</h2>
      <p class="lede">Docker and Kubernetes will run any image. These get a one-click start.</p>
    </div>
    <div class="g4">
      {#each openSourceApps as [title, apps]}
        <div class="card col apps">
          <h3 class="h3 s">{title}</h3>
          <ul class="col" style:--gap="14px">{#each apps as [logo, name]}<li><img src={`/assets/logos/${logo}.svg`} alt="" width="26" height="26" loading="lazy" />{name}</li>{/each}</ul>
        </div>
      {/each}
    </div>
  </div>
</section>

<Closing title="Something missing?" text="Tell us what you pay for today and would rather run yourself." actions={[["Suggest a product", "/community/"], ["See the roadmap", "/roadmap/"]]} />

<style>
  .promo { padding-top: 72px; }
  .promo a { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); gap: 48px; align-items: center; padding: 44px 0 0 44px; border-radius: 16px; overflow: hidden; }
  .promo .col { align-items: flex-start; padding: 0 24px 44px 0; }
  .promo .h2 { font-size: 34px; }
  .promo .lede { font-size: 18px; }
  .promo a:hover .link { text-decoration: underline; }
  .promo :global(img) { align-self: end; width: 100%; height: 340px; border-radius: 12px 0 0 0; object-fit: cover; object-position: left top; }
  .list { padding-block: 88px 40px; }
  .group { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: 24px 64px; padding: 48px 0; border-top: 1px solid var(--line); }
  .group:nth-child(2) { border-top: 0; }
  .apps { padding: 22px; }
  .apps li { display: flex; align-items: center; gap: 12px; }
  .apps img { width: 26px; height: 26px; object-fit: contain; }
  @media (max-width: 1020px) {
    .promo a { grid-template-columns: minmax(0, 1fr); gap: 0; }
    .group { grid-template-columns: minmax(0, 1fr); }
    .promo :global(img) { height: 240px; }
  }
  @media (max-width: 640px) { .promo { padding-top: 40px; } .promo a { padding: 28px 0 0 24px; } .list { padding-block: 64px 24px; } .group { padding: 32px 0; } }
</style>
