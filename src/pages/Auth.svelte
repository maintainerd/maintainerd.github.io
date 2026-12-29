<script>
  import Art from "@/components/Art.svelte";
  import AuthScreens from "@/components/AuthScreens.svelte";
  import Closing from "@/components/Closing.svelte";
  import Icon from "@/components/Icon.svelte";
  import ProductBar from "@/components/ProductBar.svelte";
  import Screen from "@/components/Screen.svelte";
  import Tile from "@/components/Tile.svelte";
  import { auth } from "@/data/products.js";

  const repo = `${auth.github}/blob`;
  const tag = `v${auth.version}`;
  const facts = [
    ["container", "One container", "Server, console and sign-in"], ["database", "PostgreSQL and Redis", "Bring your own"],
    ["code", "Apache 2.0", "Free, also at work"], ["building", "Many companies", "Each with its own look"]
  ];
  const screens = [
    ["Users", "user", "Who somebody is, how they sign in and where. End a session or reset a second step from the same page.", "A user's page with an ID card, the ways to sign in and the signed-in devices"],
    ["Apps", "new-application", "Pick what you are building. Auth fills in the safe settings and ends with the lines to paste into your code.", "The first step of a new application: single page app, website, mobile app or service"],
    ["Sign-in providers", "new-provider", "Let people use an account they already have. A new provider stays off until you have tested it.", "The first step of a new identity provider with Google, Microsoft, GitHub, SAML and others"],
    ["Security", "security", "Passwords, second steps, lockout, sessions and blocked addresses, each on its own tab.", "The security settings with the password policy open"],
    ["Branding", "branding", "Change a color or the logo and see your sign-in page change beside it, on desktop and phone.", "The theme form with another main color and the live preview beside it"],
    ["Roles", "role", "One table shows what a role can read, create, update and delete.", "A role with a table of its permissions"],
    ["Audit log", "audit-log", "Who changed what, when, from where, and whether it worked.", "The audit log"],
    ["Dashboard", "dashboard", "Users, apps and sign-ins of the last day, with a shortcut to what you do most.", "The dashboard with counts of users, applications and sign-ins"]
  ];
  let shown = $state(0);

  const features = [
    ["Sign-in", "key", ["Passwords, magic links and email or SMS codes", "Passkeys, authenticator apps and backup codes", "Google, Microsoft, GitHub, GitLab, LinkedIn, Facebook, X, Auth0, Cognito and any SAML or OpenID provider", "Sign-up pages and invitations", "Pages where people manage their own account"]],
    ["For your apps", "code", ["OAuth 2.0 and OpenID Connect, with PKCE", "Device sign-in, token exchange and client credentials", "DPoP, PAR and CIBA", "Signed tokens with key rotation", "Webhooks with signatures and retries"]],
    ["Access", "users", ["Roles, permissions and policies", "Your own APIs with their own permissions", "Many companies in one installation, kept apart", "Closing an account ends its sessions everywhere", "A step-up check before sensitive actions"]],
    ["Running it", "terminal", ["One container with everything inside", "PostgreSQL and Redis, nothing else", "Secrets from AWS, Azure, Google Cloud or Vault", "Metrics, traces and health checks", "Updates that keep your data"]]
  ];
  const reports = [
    ["check", "Test report", "213 scenarios by hand passed, 0 failed, 6 not tested, all listed", `${repo}/${tag}/docs/releases/${tag}/test-report.md`],
    ["shield", "Security report", `What was found in ${tag}, and what was done about it`, `${repo}/${tag}/docs/releases/${tag}/security-report.md`],
    ["refresh", "OpenID conformance", "The official test suite runs every night, exceptions explained", `${repo}/main/docs/operations/conformance.md`]
  ];
</script>

<ProductBar slug="auth" />
<section class="dark hero">
  <div class="wrap split top-of-page">
    <div class="col words" style:--gap="26px">
      <h1 class="h1">Secure <span class="nb">sign-in,</span><br />on your own servers.</h1>
      <p class="lede">{auth.lede}</p>
      <div class="acts"><a class="btn p" href="/services/auth/docs/quickstart/">Get started</a><a class="btn" href="/services/auth/docs/">Read the docs</a></div>
      <div class="codebox line">
        <button class="copy" type="button" data-copy>Copy</button>
        <pre class="code" tabindex="0">docker pull <i>xreyc/maintainerd-auth:{auth.version}</i></pre>
      </div>
    </div>
    <div class="picture"><Art shape="shield" /><AuthScreens eager /></div>
  </div>
</section>

<section class="gray" style:border-top="0">
  <div class="wrap g4 facts">
    {#each facts as [icon, title, text]}<div class="prod mid"><Tile {icon} /><div><b>{title}</b><div class="mute small">{text}</div></div></div>{/each}
  </div>
</section>

<section class="sec">
  <div class="wrap col" style:--gap="32px">
    <h2 class="h2">See it before you install it.</h2>
    <div class="tabs">
      {#each screens as [title], i}<button type="button" aria-pressed={shown === i} onclick={() => (shown = i)}>{title}</button>{/each}
    </div>
    <div class="col" style:--gap="22px" aria-live="polite">
      <p class="lede narrow">{screens[shown][2]}</p>
      <div class="shot"><Screen name={screens[shown][1]} alt={screens[shown][3]} sizes="(max-width: 1200px) 100vw, 1136px" /></div>
    </div>
  </div>
</section>

<section class="sec gray">
  <div class="wrap col" style:--gap="52px">
    <h2 class="h2" style:max-width="720px">Everything <span class="nb">sign-in</span> needs, already built.</h2>
    <div class="g4" style:--gap="40px 32px">
      {#each features as [title, icon, list]}
        <div class="col" style:--gap="18px">
          <div class="prod mid"><Tile {icon} /><h3 class="h3">{title}</h3></div>
          <ul class="col" style:--gap="11px">{#each list as item}<li class="tick small"><Icon name="check" size={18} /><span>{item}</span></li>{/each}</ul>
        </div>
      {/each}
    </div>
    <a class="link" href="/services/auth/docs/feature-inventory/">The full list of features <Icon name="arrow" size={18} /></a>
  </div>
</section>

<section class="sec">
  <div class="wrap split" style:--second="1.1fr">
    <div class="col" style:--gap="20px">
      <h2 class="h2">Two lines, and your app can sign people in.</h2>
      <p class="lede">Create the app in the console and copy what it shows you. Any library that speaks OpenID Connect finds the rest by itself.</p>
      <a class="link" href="/services/auth/docs/external-app-setup/">Connect your app <Icon name="arrow" size={18} /></a>
    </div>
    <pre class="code" tabindex="0"><u># your app's settings</u>
AUTH_ISSUER=<i>https://identity-api.auth.example.com</i>
AUTH_CLIENT_ID=<i>the ID that the console shows</i>

<u># everything else is published here</u>
<i>https://identity-api.auth.example.com</i>
/.well-known/openid-configuration</pre>
  </div>
</section>

<section class="sec gray">
  <div class="wrap split top" style:--second="1.5fr">
    <div class="col"><h2 class="h2">Check our work.</h2><p class="lede">You trust this with your users. So every release shows how it was tested and what the scanners found.</p></div>
    <div class="reports">
      {#each reports as [icon, title, text, href]}<a class="row" {href}><Tile {icon} /><div><b>{title}</b><div class="mute small">{text}</div></div></a>{/each}
      <p class="mute small">Not there yet: SCIM, LDAP, being the SAML provider of other apps, FAPI 2.0, and an audit by an independent company.</p>
    </div>
  </div>
</section>

<Closing title="Set it up this afternoon." text="One script, nothing to build. Remove it again with one command if it is not for you." actions={[["Open the quick start", "/services/auth/docs/quickstart/"], ["Ask a question", "/community/"]]} />

<style>
  .top-of-page { --second: 1.22fr; padding-block: 72px 80px; }
  .words { position: relative; z-index: 1; }
  .line .code { padding: 15px 18px; }
  .picture { position: relative; padding-top: 40px; }
  .picture > :global(svg) { position: absolute; left: 50%; top: 50%; width: 760px; max-width: none; transform: translate(-50%, -56%); }
  .picture :global(.phone) { right: -8px; }
  .facts { padding-block: 30px; }
  .tabs { display: flex; flex-wrap: wrap; gap: 8px; }
  .tabs button { height: 44px; padding: 0 16px; border: 1px solid var(--line); border-radius: 8px; background: #fff; font-size: 15px; font-weight: 600; }
  .tabs button:hover { background: var(--page); }
  .tabs button[aria-pressed="true"] { background: var(--tint); border-color: #b7c7f3; color: var(--blue-text); }
  .reports > .row:first-child { padding-top: 0; }
  .reports p { padding: 20px 4px 0; }
  @media (max-width: 640px) {
    .top-of-page { padding-block: 56px; }
    .picture > :global(svg) { width: 420px; transform: translate(-50%, -50%); }
    .picture :global(.phone) { right: 8px; }
  }
</style>
