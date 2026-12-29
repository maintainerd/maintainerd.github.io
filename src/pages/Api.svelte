<script>
  import Endpoint from "@/components/Endpoint.svelte";
  import ProductBar from "@/components/ProductBar.svelte";
  import SideNav from "@/components/SideNav.svelte";
  import { apiBaseUrls, apiEndpointCount, apiGroupNav } from "@/data/auth/index.js";
  let { group } = $props();
  const base = "/services/auth/api/";
  const groups = $derived([
    { title: "API reference", links: [{ label: "Overview", href: base, current: !group }] },
    { title: "Sections", links: apiGroupNav.map((item) => ({ label: item.label, count: item.endpointCount, href: `${base}${item.slug}/`, current: item.slug === group?.slug })) }
  ]);
</script>

<ProductBar slug="auth" current="API reference" />
<div class="wrap docs wide">
  <SideNav label="API sections" summary="All API sections" {groups} />
  <article class="article">
    {#if group}
      <p class="crumbs"><a href="/docs/">Docs</a> / <a href="/services/auth/docs/">Auth</a> / <a href={base}>API reference</a></p>
      <div class="prose top"><h1>{group.label}</h1><p>{group.description}</p></div>
      {#each group.endpoints as endpoint}<Endpoint group={group.slug} {endpoint} />{/each}
    {:else}
      <p class="crumbs"><a href="/docs/">Docs</a> / <a href="/services/auth/docs/">Auth</a></p>
      <div class="prose top">
        <h1>API reference</h1>
        <p>All {apiEndpointCount} endpoints of Auth, with parameters, examples and errors.</p>
        <h2 id="base-urls">Base URLs</h2>
        <p>Auth keeps the traffic of your users apart from the work of your admins. Choose the address that belongs to the endpoint, then add its path.</p>
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <div class="table-scroll" tabindex="0" role="region" aria-label="Base URLs">
          <table class="tbl"><thead><tr><th scope="col">API</th><th scope="col">Address</th><th scope="col">What it is for</th></tr></thead>
            <tbody>{#each apiBaseUrls as item}<tr><th scope="row">{item.label}</th><td><code>{item.url}</code></td><td>{item.description}</td></tr>{/each}</tbody></table>
        </div>
        <p>New to this API? Start with <a href="/services/auth/docs/protect-api/">Protect an API</a> or the <a href="/services/auth/docs/api-map/">API map</a>.</p>
        <h2 id="sections">Sections</h2>
      </div>
      <div>{#each apiGroupNav as item}<a class="row" href={`${base}${item.slug}/`}><div><b>{item.label}</b><div class="mute small">{item.description}</div></div><span class="mute small count">{item.endpointCount}</span></a>{/each}</div>
    {/if}
  </article>
</div>

<style>
  .crumbs { margin-bottom: 16px; }
  .top { margin-bottom: 24px; }
  .count { margin-left: auto; }
</style>
