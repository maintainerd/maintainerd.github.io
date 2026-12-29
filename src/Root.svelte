<script>
  import App from "./App.svelte";
  import { site } from "./lib/state.svelte.js";
</script>

<App page={site.page} />
