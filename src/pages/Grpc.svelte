<script>
  import ProductBar from "@/components/ProductBar.svelte";
  import Rpc from "@/components/Rpc.svelte";
  import SideNav from "@/components/SideNav.svelte";
  import { grpcOverview } from "@/data/authGrpcOverview.js";
  let { groups: services, group } = $props();
  const base = "/services/auth/grpc/";
  const folder = "maintainerd/maintainerd-auth/main/proto/maintainerd/auth/v1";
  const total = $derived(services.reduce((sum, item) => sum + item.rpcCount, 0));
  const proto = $derived(!group?.proto ? "" : group.protoExternal ? group.proto.replace("/blob/", "/raw/") : `https://raw.githubusercontent.com/${folder}/${group.proto}`);
  const groups = $derived([
    { title: "gRPC reference", links: [{ label: "Overview", href: base, current: !group }] },
    { title: "Services", links: services.map((item) => ({ label: item.label, count: item.rpcCount, href: `${base}${item.slug}/`, current: item.slug === group?.slug })) }
  ]);
</script>

<ProductBar slug="auth" current="gRPC reference" />
<div class="wrap docs wide">
  <SideNav label="gRPC services" summary="All gRPC services" {groups} />
  <article class="article">
    {#if group}
      <p class="crumbs"><a href="/docs/">Docs</a> / <a href="/services/auth/docs/">Auth</a> / <a href={base}>gRPC reference</a></p>
      <div class="prose top"><h1>{group.label}</h1><p>{group.description}</p></div>
      {#if proto}<p class="top"><a class="btn s" href={proto} target="_blank" rel="noopener noreferrer">Download the .proto file</a></p>{/if}
      {#each group.rpcs as rpc}<Rpc group={group.slug} {rpc} />{/each}
    {:else}
      <p class="crumbs"><a href="/docs/">Docs</a> / <a href="/services/auth/docs/">Auth</a></p>
      <div class="prose top">
        <h1>gRPC reference</h1>
        <p>The {total} calls that Maintainerd Core and other trusted software use to set up tenants, users, clients, permissions and federation.</p>
        <p>All {services.length} services live in the package <code>maintainerd.auth.v1</code>. The gRPC API is off until you turn it on; the <a href="/services/auth/docs/grpc/">gRPC guide</a> shows how.</p>
        {#each grpcOverview as section}
          <h2 id={section.id}>{section.title}</h2>
          <p>{section.text}</p>
          <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
          <div class="table-scroll" tabindex="0" role="region" aria-label={section.title}>
            <table class="tbl"><tbody>{#each section.rows as [name, value, text]}<tr><th scope="row">{name}</th><td><code>{value}</code></td><td>{text}</td></tr>{/each}</tbody></table>
          </div>
        {/each}
        <h2 id="services">Services</h2>
      </div>
      <div>{#each services as item}<a class="row" href={`${base}${item.slug}/`}><div><b>{item.label}</b><div class="mute small">{item.description}</div></div><span class="mute small count">{item.rpcCount}</span></a>{/each}</div>
    {/if}
  </article>
</div>

<style>
  .crumbs { margin-bottom: 16px; }
  .top { margin-bottom: 24px; }
  .count { margin-left: auto; }
</style>
