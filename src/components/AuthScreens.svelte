<script>
  import Screen from "@/components/Screen.svelte";
  let { eager = false } = $props();
</script>

<div class="screens">
  <div class="shot"><Screen name="user" {eager} alt="The Auth console: a user's page with an ID card, the ways to sign in and the signed-in devices" /></div>
  <div class="shot phone"><img src="/assets/screens/sign-in-phone-390.webp" alt="The sign-in page on a phone" width="390" height="800" loading={eager ? "eager" : "lazy"} /></div>
</div>
