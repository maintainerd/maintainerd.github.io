<script>
  import ProductBar from "@/components/ProductBar.svelte";
  import SideNav from "@/components/SideNav.svelte";
  import { collections } from "@/lib/docs.js";
  let { product, slug, guide } = $props();

  const docs = $derived(collections[product]);
  const at = $derived(docs.guides.findIndex((item) => item.slug === slug));
  const here = $derived(docs.guides[at]);
  const before = $derived(docs.guides[at - 1]);
  const next = $derived(docs.guides[at + 1]);
  const sections = $derived(guide.headings.filter((heading) => heading.depth === 2 || heading.depth === 3));
  const shortList = $derived(sections.length > 22 ? sections.filter((heading) => heading.depth === 2) : sections);
  const groups = $derived(docs.groups.map((group) => ({
    title: group.label,
    links: group.sections.map(([target, label]) => ({ label, href: `${docs.base}${target}/`, current: target === slug }))
  })));
  const edit = $derived(`https://github.com/maintainerd/maintainerd.github.io/edit/main/src/content/${product}-docs/${slug}.md`);
</script>

<ProductBar slug={product} current={slug === "quickstart" ? "Quick start" : "Docs"} />
<div class="wrap docs">
  <SideNav label={`${docs.title} documentation`} summary="All guides" {groups} />
  <article class="article">
    <p class="crumbs"><a href="/docs/">Docs</a> / <a href={docs.base}>{docs.title}</a> / {here.group}</p>
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- our own Markdown files -->
    <div class="prose">{@html guide.html}</div>
    <nav class="pager" aria-label="Other guides">
      {#if before}<a class="card" href={before.href} rel="prev"><span class="mute small block">Before</span><b>{before.title}</b></a>{/if}
      {#if next}<a class="card next" href={next.href} rel="next"><span class="mute small block">Next</span><b>{next.title}</b></a>{/if}
    </nav>
  </article>
  <aside class="side toc" aria-label="About this page">
    {#if shortList.length}
      <h2>On this page</h2>
      {#each shortList as heading}<a class:deep={heading.depth === 3} href={`#${heading.id}`}>{heading.text}</a>{/each}
    {/if}
    <h2>Help</h2>
    <a href={edit}>Edit this page</a>
    <a href={`https://github.com/maintainerd/maintainerd-${product}/issues`}>Report a problem</a>
  </aside>
</div>

<style>
  .crumbs { margin-bottom: 16px; }
</style>
