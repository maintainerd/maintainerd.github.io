<script>
  import Art from "@/components/Art.svelte";
  import AuthScreens from "@/components/AuthScreens.svelte";
  import Icon from "@/components/Icon.svelte";
  import Mark from "@/components/Mark.svelte";
  import SetupCode from "@/components/SetupCode.svelte";
  import Status from "@/components/Status.svelte";
  import Tile from "@/components/Tile.svelte";
  import { auth, findProduct, homeDevelopers, homeOrganization, productHref } from "@/data/products.js";

  const layers = ["Your code", "Building it", "How it runs", "Operating system", "Creating the machine"];
  const ways = ["App platform", "Docker", "Kubernetes", "Virtual machines"];
  const hosts = [["on-premise", "Your own servers"], ["aws", "AWS"], ["azure", "Azure"], ["gcp", "Google Cloud"]];
  const values = [
    ["Free and open source", "Every product is under the Apache 2.0 license. Read the code, change it, run it at work."],
    ["Your data stays with you", "You hold the servers, the database and the keys. Nobody else has to be trusted with them."],
    ["Take one, or take all", "Each product works alone. Add the next one when you need it, and they share the same sign-in."]
  ];
  const today = [
    ["ready", "Ready to use", [["shield", "Auth"]]],
    ["building", "In development", [["lock", "Secret"], ["layers", "Core"]]],
    ["planned", "Next", [["container", "Docker"], ["rocket", "App platform"]]],
    ["planned", "Later", [["server", "Virtual machines"], ["folder", "Office apps"]]]
  ];
  const features = [
    "OAuth 2.0 and OpenID Connect for your apps", "Passkeys, authenticator apps and backup codes",
    "Sign-in with Google, Microsoft, GitHub or SAML", "Your own logo and colors on every page"
  ];
</script>

{#snippet product(slug)}
  {@const item = findProduct(slug)}
  <a class="prod" href={productHref(slug)}>
    <Tile icon={item.icon} />
    <div><h4 class="h3 s">{item.name}</h4><p class="mute small">{item.home}</p></div>
  </a>
{/snippet}

<section class="dark">
  <div class="wrap split intro">
    <div class="col" style:--gap="26px">
      <h1 class="h1">The open source cloud you own.</h1>
      <p class="lede">Run your apps, servers and databases. Give your team mail, chat, calls and documents behind one <span class="nb">sign-in</span>. All of it on machines you control, and free.</p>
      <div class="acts"><a class="btn p" href="/services/auth/">Start with Auth</a><a class="btn" href="/services/">See all products</a></div>
      <p class="mute small">Maintainerd Auth is ready to use today. The other products are being built in the open. <a class="link" href="/roadmap/">See the roadmap</a></p>
    </div>
    <Art shape="cloud" connected label="The Maintainerd cloud, connected to apps, containers, servers and databases on one side, and to mail, chat, calls and documents on the other" />
  </div>
</section>

<section class="sec">
  <div class="wrap col" style:--gap="48px">
    <div class="col narrow">
      <h2 class="h2">One platform for your developers, and for your whole team.</h2>
      <p class="lede">Cloud providers sell you servers. Office suites sell you apps. Maintainerd brings both together, behind one sign-in and on your own infrastructure.</p>
    </div>
    <div class="card half col">
      <div class="top"><div><h3 class="h3 l">For developers</h3><p class="mute">Push code and let the platform run it, or take the wheel yourself.</p></div><Status status="planned" /></div>
      <div class="g3" style:--gap="28px">{#each homeDevelopers as slug}{@render product(slug)}{/each}</div>
      <a class="link" href="/services/">All developer products <Icon name="arrow" size={18} /></a>
    </div>
    <div class="card half col soft">
      <div class="top"><div><h3 class="h3 l">For your organization</h3><p class="mute">The apps a team opens every day: mail, meetings, documents and more.</p></div><Status status="planned" /></div>
      <div class="g4" style:--gap="28px">{#each homeOrganization as slug}{@render product(slug)}{/each}</div>
      <a class="door" href="/services/auth/">
        <Mark shape="shield" size={28} />
        <span><b>One sign-in opens them all.</b> <span class="mute">Auth already does this for your apps today.</span></span>
        <Status status="ready" />
      </a>
      <a class="link" href="/services/#organization">All apps for your organization <Icon name="arrow" size={18} /></a>
    </div>
  </div>
</section>

<section class="sec" style:padding-top="0">
  <div class="wrap col" style:--gap="40px">
    <div class="col narrow">
      <h2 class="h2">You decide how much to manage.</h2>
      <p class="lede">Hand over everything but your code, or keep the whole server to yourself. You can mix all four in one project.</p>
    </div>
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <div class="table-scroll" tabindex="0" role="region" aria-label="Who takes care of what">
      <table class="how">
        <thead><tr><td></td>{#each ways as way}<th scope="col">{way}</th>{/each}</tr></thead>
        <tbody>
          {#each layers as layer, i}
            <tr><th scope="row">{layer}</th>{#each ways as _, j}<td class:you={i <= j}>{i <= j ? "You" : "Maintainerd"}</td>{/each}</tr>
          {/each}
        </tbody>
      </table>
    </div>
    <p class="mute small">This is the plan for the platform. None of the four is released yet. <a class="link" href="/roadmap/">See what comes first</a></p>
  </div>
</section>

<section class="dark">
  <div class="wrap sec split" style:--second="1.35fr">
    <div class="col" style:--gap="24px">
      <div class="prod mid"><Mark shape="shield" size={42} /><Status status="ready">Ready to use, v{auth.version}</Status></div>
      <h2 class="h2">Start with Auth.</h2>
      <p class="lede">Sign-in, users and permissions for all your apps, in one container. It works on its own, so you can use it today.</p>
      <ul class="col" style:--gap="12px">{#each features as feature}<li class="tick"><Icon name="check" size={20} />{feature}</li>{/each}</ul>
      <div class="acts"><a class="btn p" href="/services/auth/">Explore Auth</a><a class="btn" href="/services/auth/docs/">Read the docs</a></div>
    </div>
    <AuthScreens />
  </div>
</section>

<section class="sec">
  <div class="wrap col" style:--gap="56px">
    <div class="split">
      <div class="col">
        <h2 class="h2">Your machines, wherever they are.</h2>
        <p class="lede">A server under the desk, a rack in your office, or an account at a big cloud. Learn Maintainerd once and take it with you when you move.</p>
      </div>
      <ul class="g2" style:--gap="14px">
        {#each hosts as [logo, name]}<li class="card host"><img src={`/assets/logos/${logo}.svg`} alt="" width="34" height="34" />{name}</li>{/each}
      </ul>
    </div>
    <div class="g3 values" style:--gap="40px">
      {#each values as [title, text]}<div class="col" style:--gap="8px"><h3 class="h3">{title}</h3><p class="mute">{text}</p></div>{/each}
    </div>
  </div>
</section>

<section class="sec gray">
  <div class="wrap col" style:--gap="40px">
    <div class="top end"><h2 class="h2">Where we are today.</h2><a class="link" href="/roadmap/">Full roadmap <Icon name="arrow" size={18} /></a></div>
    <div class="g4">
      {#each today as [status, label, items]}
        <div class="card col">
          <Status {status}>{label}</Status>
          {#each items as [icon, name]}<div class="prod mid"><Tile {icon} /><h3 class="h3">{name}</h3></div>{/each}
        </div>
      {/each}
    </div>
  </div>
</section>

<section class="dark">
  <div class="wrap sec split" style:--second="1.15fr">
    <div class="col" style:--gap="20px">
      <h2 class="h2">Try it on your computer.</h2>
      <p class="lede">You need Docker and a few minutes. The script sets up Auth, its database and a local address for you.</p>
      <div class="acts"><a class="btn p" href="/services/auth/docs/quickstart/">Open the quick start</a><a class="btn" href="https://github.com/maintainerd">GitHub</a></div>
    </div>
    <SetupCode />
  </div>
</section>

<style>
  .intro { --second: 1.08fr; gap: 40px; padding-block: 72px 88px; }
  .half { --gap: 32px; padding: 36px; }
  .half + .half { margin-top: -24px; }
  .soft { background: var(--page); }
  .top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 16px; }
  .top.end { align-items: flex-end; }
  .top > div { flex: 1 1 260px; display: grid; gap: 6px; }
  .door { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; padding: 16px 18px; background: #fff; border: 1px solid var(--line); border-radius: 10px; }
  .door:hover { border-color: #b3bdca; }
  .door > span:not(:global(.tag)) { flex: 1 1 260px; }
  .how { width: 100%; min-width: 820px; border-collapse: separate; border-spacing: 0 6px; font-size: 15px; text-align: left; }
  .how :is(th, td) { padding: 15px 18px; }
  .how th[scope="col"] { font-size: 17px; font-weight: 600; }
  .how th[scope="row"] { width: 21%; font-weight: 600; }
  .how tbody td { border-left: 6px solid #fff; background: #1e40af; color: #fff; font-weight: 500; }
  .how tbody td.you { background: var(--tint); color: var(--blue-text); font-weight: 600; }
  .host { display: flex; align-items: center; gap: 16px; padding: 20px 22px; font-weight: 600; }
  .host img { width: 34px; height: 34px; object-fit: contain; }
  .values { padding-top: 48px; border-top: 1px solid var(--line); }
  @media (max-width: 640px) { .half { padding: 24px 22px; } .intro { padding-block: 48px 40px; } }
</style>
