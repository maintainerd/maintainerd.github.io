<script>
  import { statusLabels } from "@/data/products.js";
  let { status, children } = $props();
</script>

<span class={`tag ${status}`}>{#if children}{@render children()}{:else}{statusLabels[status]}{/if}</span>
