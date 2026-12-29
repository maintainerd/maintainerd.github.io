<script>
  import { DARK, LIGHT, marks } from "@/lib/marks.js";
  let { shape = "cloud", size = 32 } = $props();
  const mark = $derived(marks[shape]);
</script>

<svg class="mark" viewBox={mark.viewBox} width={size} height={size} aria-hidden="true" focusable="false">
  <path d={mark.left} fill={DARK} />
  <path d={mark.right} fill={LIGHT} />
</svg>
