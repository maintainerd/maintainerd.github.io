<script>
  // A picture of the console, in the size that the screen needs.
  let { name, alt, eager = false, sizes = "(max-width: 1020px) 100vw, 640px" } = $props();
</script>

<img
  src={`/assets/screens/${name}-1600.webp`}
  srcset={`/assets/screens/${name}-800.webp 800w, /assets/screens/${name}-1600.webp 1600w`}
  {sizes} {alt} width="1600" height="1000" loading={eager ? "eager" : "lazy"} decoding="async"
/>
