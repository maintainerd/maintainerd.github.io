// Writes every page of the site as finished HTML, so it opens at once, works without
// JavaScript, and search engines and shared links see the right words.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const dist = "dist";
const server = "dist-ssr";
const { allPaths, buildIndex, load, renderPage, SITE } = await import(pathToFileURL(resolve(server, "entry-server.js")));

const template = await readFile(join(dist, "index.html"), "utf8");
const escape = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const picture = (path) =>
  path.startsWith("/services/auth/") ? "auth" : path.startsWith("/services/secret/") ? "secret" : "maintainerd";

function html(page, { found = true } = {}) {
  const address = SITE + (page.canonical || page.movedTo || page.path);
  const { title, description } = page.meta;
  const values = {
    title, description, address, path: found ? page.path : "",
    image: `${SITE}/assets/og/${picture(page.path)}.png`, robots: found ? "index, follow" : "noindex"
  };
  const filled = template.replace(/%(\w+)%/g, (all, name) => (name in values ? escape(values[name]) : all));
  return filled.replace("<!--page-->", () => renderPage(page));
}

const paths = await allPaths();
const listed = [];
for (const path of paths) {
  const page = await load(path);
  if (page.missing) throw new Error(`${path} has no page`);
  const file = join(dist, path, "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html(page));
  if (!page.movedTo && (!page.canonical || page.canonical === path)) listed.push(path);
}
await writeFile(join(dist, "404.html"), html(await load("/404/"), { found: false }));
await writeFile(join(dist, "search.json"), JSON.stringify(await buildIndex()));
await writeFile(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${listed.map((path) => `  <url><loc>${SITE}${path}</loc></url>`).join("\n")}
</urlset>
`);
await rm(server, { recursive: true });
console.log(`${paths.length} pages, ${listed.length} in the sitemap`);
