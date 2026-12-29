<script>
  import Icon from "@/components/Icon.svelte";
  let { icon, large = false } = $props();
</script>

<span class="tile" class:l={large}><Icon name={icon} size={large ? 28 : 24} /></span>
