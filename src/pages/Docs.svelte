<script>
  import Icon from "@/components/Icon.svelte";
  import Mark from "@/components/Mark.svelte";
  import Status from "@/components/Status.svelte";
  import Tile from "@/components/Tile.svelte";
  import { apiEndpointCount } from "@/data/auth/index.js";
  import { auth } from "@/data/products.js";
  import { collections } from "@/lib/docs.js";
  let { onsearch } = $props();

  const icons = {
    "Start": "rocket", "Production configuration": "terminal", "Tenants and users": "users", "Applications and federation": "plug",
    "Authorization": "key", "Developer integration": "code", "Operations": "activity", "Reference": "book"
  };
  const start = [
    ["rocket", "Quick start", "Run Auth on your computer with one script.", "/services/auth/docs/quickstart/"],
    ["plug", "Connect your app", "Register an app and sign in your first user.", "/services/auth/docs/external-app-setup/"],
    ["terminal", "Go to production", "Addresses, certificates, database and keys.", "/services/auth/docs/deployment/"],
    ["code", "API reference", `All ${apiEndpointCount} endpoints with examples.`, "/services/auth/api/"]
  ];
</script>

<section class="dark">
  <div class="wrap col ask">
    <h1 class="h1">How can we help?</h1>
    <button type="button" onclick={onsearch}><Icon name="search" size={22} />Search guides, settings and API<kbd>Ctrl K</kbd></button>
  </div>
</section>

<section class="wrap" style:padding-block="64px 24px">
  <h2 class="h2 m">Start here</h2>
  <div class="g4">
    {#each start as [icon, title, text, href]}<a class="card col" style:--gap="14px" {href}><Tile {icon} large /><h3 class="h3">{title}</h3><p class="mute small">{text}</p></a>{/each}
  </div>
</section>

<section class="wrap" style:padding-block="56px 72px">
  <div class="title"><Mark shape="shield" size={32} /><h2 class="h2 m">Auth</h2><Status status="ready">v{auth.version}</Status></div>
  <div class="g4">
    {#each collections.auth.groups as group}
      <section class="card col" style:--gap="18px">
        <div class="prod mid"><Tile icon={icons[group.label]} /><h3 class="h3">{group.label}</h3></div>
        <ul>{#each group.sections as [slug, name]}<li><a href={`${collections.auth.base}${slug}/`}>{name}</a></li>{/each}</ul>
      </section>
    {/each}
  </div>
  <div class="acts more"><a class="btn s" href="/services/auth/api/">API reference</a><a class="btn s" href="/services/auth/grpc/">gRPC reference</a></div>
</section>

<section class="gray">
  <div class="wrap" style:padding-block="56px 64px">
    <div class="title"><Mark shape="lock" size={32} /><h2 class="h2 m">Secret</h2><Status status="building" /></div>
    <div class="acts">{#each collections.secret.guides as guide}<a class="btn s" href={guide.href}>{guide.title}</a>{/each}</div>
  </div>
</section>

<style>
  .ask { --gap: 22px; align-items: center; padding-block: 72px; text-align: center; }
  .ask .h1 { font-size: 52px; }
  .ask button { display: flex; align-items: center; gap: 14px; width: 100%; max-width: 640px; height: 58px; padding: 0 18px; border: 1px solid var(--navy-4); border-radius: 10px; background: var(--navy-2); color: var(--on-dark-mute); font-size: 17px; text-align: left; }
  .ask button:hover { border-color: #64748b; color: #fff; }
  .ask kbd { margin-left: auto; padding: 3px 8px; border: 1px solid var(--navy-4); border-radius: 6px; font: 500 12px var(--sans); }
  .m { margin-bottom: 24px; }
  .title { display: flex; align-items: center; gap: 14px; margin-bottom: 24px; }
  .title .m { margin: 0; }
  .more { margin-top: 24px; }
  li a { display: block; padding: 6px 0; color: var(--blue); font-size: 15.5px; }
  li a:hover { text-decoration: underline; text-underline-offset: 3px; }
  @media (max-width: 640px) { .ask { padding-block: 48px; } .ask .h1 { font-size: 38px; } .ask kbd { display: none; } .ask button { font-size: 16px; } }
</style>
