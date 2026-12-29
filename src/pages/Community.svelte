<script>
  import Icon from "@/components/Icon.svelte";
  import PageHead from "@/components/PageHead.svelte";
  import Tile from "@/components/Tile.svelte";
  const AUTH = "https://github.com/maintainerd/maintainerd-auth";
  const ways = [
    ["star", "Star it on GitHub", "It helps other people find the project, and shows us that somebody is watching.", "Open GitHub", "https://github.com/maintainerd"],
    ["rocket", "Run Auth", "Set it up on your computer and tell us where you got stuck. That helps the most.", "Quick start", "/services/auth/docs/quickstart/"],
    ["bug", "Report a problem", "Say what you did, what you expected and what happened.", "New issue", `${AUTH}/issues`],
    ["git", "Send a change", "The guide covers the local set-up, the tests and how we review.", "Contributing guide", `${AUTH}/blob/main/CONTRIBUTING.md`],
    ["plus", "Ask for a product", "Tell us what you pay for today and would rather run yourself.", "Suggest it", `${AUTH}/issues`],
    ["shield", "Found a security hole?", "Please keep it private and use the security form, so we can fix it before others read about it.", "Report privately", `${AUTH}/blob/main/SECURITY.md`]
  ];
</script>

<PageHead title="Help us build it." text="Maintainerd is young, and the people who try it now decide what it becomes. You don't have to write code to help." />

<section class="sec">
  <div class="wrap g3">
    {#each ways as [icon, title, text, label, href]}
      <article class="card col"><Tile {icon} large /><h2 class="h3">{title}</h2><p class="mute">{text}</p><a class="link" {href}>{label} <Icon name="arrow" size={18} /></a></article>
    {/each}
  </div>
</section>

<style>.link { margin-top: auto; }</style>
