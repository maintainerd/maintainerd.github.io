<script>
  import Mark from "@/components/Mark.svelte";
  const AUTH = "https://github.com/maintainerd/maintainerd-auth";
  const columns = [
    ["Products", [["Auth", "/services/auth/"], ["Secret", "/services/secret/"], ["App platform", "/services/app-platform/"], ["All products", "/services/"]]],
    ["Docs", [["Documentation", "/docs/"], ["Quick start", "/services/auth/docs/quickstart/"], ["API reference", "/services/auth/api/"], ["gRPC reference", "/services/auth/grpc/"], ["Docker Hub", "https://hub.docker.com/r/xreyc/maintainerd-auth"]]],
    ["Project", [["About", "/about/"], ["Roadmap", "/roadmap/"], ["Releases", `${AUTH}/releases`], ["Security", `${AUTH}/blob/main/SECURITY.md`]]],
    ["Community", [["Get involved", "/community/"], ["GitHub", "https://github.com/maintainerd"], ["Report a problem", `${AUTH}/issues`]]]
  ];
</script>

<footer class="footer">
  <div class="wrap cols">
    <div class="col">
      <a class="brand" href="/"><Mark size={32} />Maintainerd</a>
      <p class="about small">The open source cloud you own, for developers and for whole teams.</p>
    </div>
    {#each columns as [title, links]}
      <nav aria-label={title}>
        <h2>{title}</h2>
        <ul>{#each links as [label, href]}<li><a {href}>{label}</a></li>{/each}</ul>
      </nav>
    {/each}
  </div>
  <div class="wrap"><div class="end"><span>© 2026 Maintainerd</span><span>Apache 2.0 license</span></div></div>
</footer>
