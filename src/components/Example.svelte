<script>
  import { example } from "@/lib/reference.js";
  let { value } = $props();
</script>

<div class="codebox"><button class="copy" type="button" data-copy>Copy</button><pre class="code" tabindex="0">{example(value)}</pre></div>
