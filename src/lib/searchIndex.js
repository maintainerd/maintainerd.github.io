// Used by the build only: everything that the search can find. See search.js for the fields.
import { apiGroupNav, loadApiGroup } from "@/data/auth/index.js";
import { grpcGroupNav } from "@/data/authGrpc.js";
import { products, productHref, statusLabels } from "@/data/products.js";
import { collections, loadGuide } from "@/lib/docs.js";
import { slugify } from "@/lib/markdown.js";
import { endpointId, rpcId } from "@/lib/reference.js";

const words = (markdown) => markdown
  .replace(/```\w*/g, " ").replace(/\]\([^)]*\)/g, " ").replace(/[`*|>#[\]]+/g, " ").replace(/:?-{3,}:?/g, " ")
  .replace(/\s+/g, " ").trim();

// One entry for the guide and one for each of its headings, with the text below it.
function sections(markdown) {
  const found = [{ title: "", text: "" }];
  let code = false;
  for (const line of markdown.split("\n")) {
    if (line.startsWith("```")) code = !code;
    const heading = !code && line.match(/^(#{1,3})\s+(.*)/);
    if (heading && heading[1].length > 1) found.push({ title: heading[2].replace(/[`*]/g, ""), text: "" });
    else if (!heading) found.at(-1).text += `${line}\n`;
  }
  return found;
}

export async function buildIndex() {
  const index = [];
  const add = (t, w, u, x = "", p = 0) => index.push({ t, w, u, x, ...(p && { p }) });

  for (const { product, title, guides } of Object.values(collections)) {
    for (const guide of guides) {
      const seen = new Map();
      for (const section of sections(await loadGuide(product, guide.slug))) {
        const text = words(section.text).slice(0, 700);
        if (!section.title) {
          add(guide.title, `${title} guide`, guide.href, text, 6);
          continue;
        }
        let id = slugify(section.title);
        const count = seen.get(id) || 0;
        seen.set(id, count + 1);
        if (count) id = `${id}-${count}`;
        add(section.title, `${title} guide: ${guide.title}`, `${guide.href}#${id}`, text, 2);
      }
    }
  }
  for (const product of products)
    add(product.name, `Product, ${statusLabels[product.status].toLowerCase()}`, productHref(product.slug), `${product.short} ${product.lede}`, 3);
  add("Roadmap", "Maintainerd", "/roadmap/", "plans order next later future", 3);
  add("Community", "Maintainerd", "/community/", "help contribute report bug issue security", 3);
  for (const nav of apiGroupNav) {
    const base = `/services/auth/api/${nav.slug}/`;
    add(nav.label, "API reference", base, nav.description, 3);
    for (const endpoint of (await loadApiGroup(nav.slug)).endpoints)
      add(`${endpoint.method} ${endpoint.path}`, `API: ${nav.label}`, `${base}#${endpointId(nav.slug, endpoint)}`, endpoint.summary);
  }
  for (const group of grpcGroupNav) {
    const base = `/services/auth/grpc/${group.slug}/`;
    add(group.label, "gRPC reference", base, group.description);
    for (const rpc of group.rpcs) add(rpc.name, `gRPC: ${group.label}`, `${base}#${rpcId(group.slug, rpc)}`, rpc.details.overview);
  }
  return index;
}
