import "@fontsource-variable/inter/wght.css";
import "./app.css";
import { hydrate, mount, tick } from "svelte";
import Root from "./Root.svelte";
import { load, movedHash, normalize, SITE } from "./lib/routes.js";
import { site } from "./lib/state.svelte.js";

const target = document.getElementById("app");

function describe(page) {
  document.title = page.meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", page.meta.description);
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE + (page.canonical || page.path));
}

async function show(path, hash, { scroll = true } = {}) {
  site.page = await load(path);
  describe(site.page);
  await tick();
  const section = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
  if (section) {
    if (section.tagName === "DETAILS") section.open = true;
    section.scrollIntoView();
  } else if (scroll) {
    window.scrollTo(0, 0);
    document.getElementById("main").focus({ preventScroll: true });
  }
}

// Links inside the site change the page without loading everything again.
document.addEventListener("click", async (event) => {
  const link = event.target.closest?.("a[href]");
  if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const url = new URL(link.href);
  if (link.target || link.hasAttribute("download") || url.origin !== location.origin || /\.[a-z0-9]+$/i.test(url.pathname)) return;
  if (normalize(url.pathname) === normalize(location.pathname) && url.hash) {
    const section = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (section?.tagName === "DETAILS") section.open = true;
    return;
  }
  event.preventDefault();
  history.pushState(null, "", normalize(url.pathname) + url.hash);
  try {
    await show(url.pathname, url.hash);
  } catch {
    location.reload(); // a new version of the site is out, and the old files are gone
  }
});

window.addEventListener("popstate", () => {
  const next = normalize(location.pathname);
  if (next !== normalize(site.page.path)) show(next, location.hash, { scroll: !location.hash });
});

async function start() {
  const moved = await movedHash(location.pathname, location.hash);
  if (moved) {
    location.replace(moved);
    return;
  }
  site.page = await load(location.pathname);
  if (site.page.movedTo) {
    location.replace(site.page.movedTo);
    return;
  }
  // The finished page is already there, except for addresses that do not exist and in development.
  const ready = target.dataset.path === site.page.path;
  if (!ready) target.replaceChildren();
  (ready ? hydrate : mount)(Root, { target });
  describe(site.page);
  const section = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (section?.tagName === "DETAILS") {
    section.open = true;
    section.scrollIntoView();
  }
}

start();
