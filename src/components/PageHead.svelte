<script>
  // The dark top of a page that is not about one product, with the cloud beside it.
  import Art from "@/components/Art.svelte";
  let { title, text } = $props();
</script>

<section class="dark head">
  <Art shape="cloud" />
  <div class="wrap col">
    <h1 class="h1">{title}</h1>
    <p class="lede">{text}</p>
  </div>
</section>
