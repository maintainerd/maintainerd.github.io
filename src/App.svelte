<script>
  import Footer from "@/components/Footer.svelte";
  import Header from "@/components/Header.svelte";
  import SearchDialog from "@/components/SearchDialog.svelte";
  import { views } from "@/pages/index.js";

  let { page } = $props();
  const View = $derived(views[page.view]);
  let searchOpen = $state(false);

  // Buttons that copy the code beside them: the guides are plain HTML, so one listener serves all.
  async function copy(event) {
    const button = event.target.closest?.("[data-copy]");
    if (!button) return;
    const code = button.parentElement.querySelector("pre")?.textContent.trim() ?? "";
    let label = "Copied";
    try { await navigator.clipboard.writeText(code); } catch { label = "Press Ctrl C"; }
    button.textContent = label;
    setTimeout(() => (button.textContent = "Copy"), 1600);
  }

  function shortcut(event) {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName) || event.target.isContentEditable;
    if ((event.key === "k" && (event.ctrlKey || event.metaKey)) || (event.key === "/" && !typing)) {
      event.preventDefault();
      searchOpen = true;
    }
  }
</script>

<svelte:window onkeydown={shortcut} />

<div class="site" onclickcapture={copy} role="presentation">
  <a class="skip" href="#main">Skip to the content</a>
  <Header path={page.path} onsearch={() => (searchOpen = true)} />
  <main id="main" tabindex="-1">
    {#key page.path}
      <View {...page.props} onsearch={() => (searchOpen = true)} />
    {/key}
  </main>
  <Footer />
  {#if searchOpen}<SearchDialog onclose={() => (searchOpen = false)} />{/if}
</div>
