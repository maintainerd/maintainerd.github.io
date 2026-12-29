// Every page of the site: which view shows it, what it needs, and what search engines and
// shared links say about it. The same list builds the finished pages and the sitemap.
import { apiEndpointCount, apiGroupNav, loadApiGroup } from "@/data/auth/index.js";
import { findProduct, movedServices, products } from "@/data/products.js";
import { collections, DEFAULT_GUIDE, loadGuide } from "@/lib/docs.js";
import { renderGuide } from "@/lib/markdown.js";

// The gRPC reference is large, so it only loads with its own pages.
const loadGrpc = () => import("@/data/authGrpc.js");

export const SITE = "https://maintainerd.github.io";
export const normalize = (path) => (path.endsWith("/") ? path : `${path}/`).replace(/\/+/g, "/");

const short = (text, limit = 158) => (text.length <= limit ? text : `${text.slice(0, limit - 1).replace(/\s+\S*$/, "")}…`);

const fixed = {
  "/": ["Home", "Maintainerd: the open source cloud you own", "Run your apps, servers and databases, and give your team mail, chat, calls and documents behind one sign-in. Open source, on machines you control."],
  "/services/": ["Products", "All products | Maintainerd", "Every product of the open source cloud: for developers and for organizations, with a label that says what you can use today."],
  "/docs/": ["Docs", "Documentation | Maintainerd", "Guides, settings and the API reference of Maintainerd. Start with Auth in a few minutes."],
  "/roadmap/": ["Roadmap", "Roadmap | Maintainerd", "What is ready, what we are building, and what comes next in the open source cloud."],
  "/community/": ["Community", "Community | Maintainerd", "Run it, report what breaks, send a change, or ask for the product you need next."],
  "/about/": ["About", "About | Maintainerd", "Why we are building an open source cloud that anyone can run, for developers and for the people they work with."],
  "/services/auth/": ["Auth", "Maintainerd Auth: secure sign-in on your own servers", "Users, sign-in and permissions for all your apps: OAuth 2.0, OpenID Connect, passkeys, SAML sign-in and your own branding, in one container."],
  "/services/secret/": ["Secret", "Maintainerd Secret: a vault for keys and passwords", "An encrypted, versioned vault with a log of every reveal, on your own server. In development."],
  "/services/app-platform/": ["AppPlatform", "App platform | Maintainerd", "From a repository to a live app, on servers that belong to you. Planned."]
};


// Returns what a path shows, or the "not found" page.
export async function load(rawPath) {
  const path = normalize(rawPath);
  const page = (view, title, description, props = {}) => ({ path, view, props, meta: { title, description: short(description) } });

  if (fixed[path]) return page(...fixed[path]);

  const parts = path.split("/").filter(Boolean);
  if (parts[0] === "services" && parts.length === 2) {
    const product = findProduct(parts[1]);
    if (product) {
      const state = product.status === "building" ? "In development." : "Planned.";
      return page("Product", `${product.name} | Maintainerd`, `${product.lede} ${state}`, { slug: product.slug });
    }
    if (movedServices[parts[1]]) return { ...(await load(`/services/${movedServices[parts[1]]}/`)), movedTo: `/services/${movedServices[parts[1]]}/` };
  }

  const guides = parts[0] === "services" && parts[2] === "docs" && collections[parts[1]];
  if (guides && parts.length <= 4) {
    const slug = parts[3] || DEFAULT_GUIDE;
    const markdown = guides.slugs.has(slug) ? await loadGuide(parts[1], slug) : null;
    if (markdown) {
      const guide = renderGuide(markdown, { guides: guides.slugs, base: guides.base });
      return {
        ...page("Guide", `${guide.title} | ${guides.title} documentation`, guide.summary, { product: parts[1], slug, guide }),
        canonical: `${guides.base}${slug}/`
      };
    }
  }

  if (path === "/services/auth/api/")
    return page("Api", "API reference | Maintainerd Auth", `All ${apiEndpointCount} endpoints of Maintainerd Auth, with parameters, examples and errors.`, { group: null });
  const section = path.startsWith("/services/auth/api/") && parts.length === 4 && apiGroupNav.find((group) => group.slug === parts[3]);
  if (section)
    return page("Api", `${section.label} API | Maintainerd Auth`, section.description, { group: await loadApiGroup(section.slug) });

  if (path.startsWith("/services/auth/grpc/") && parts.length <= 4) {
    const { grpcGroupNav, grpcRpcCount } = await loadGrpc();
    const groups = grpcGroupNav.map(({ slug, label, rpcCount, description }) => ({ slug, label, rpcCount, description }));
    if (parts.length === 3)
      return page("Grpc", "gRPC reference | Maintainerd Auth", `The ${grpcRpcCount} calls that platform software uses to set up and manage Maintainerd Auth.`, { groups, group: null });
    const group = grpcGroupNav.find((item) => item.slug === parts[3]);
    if (group) return page("Grpc", `${group.label} gRPC | Maintainerd Auth`, group.description, { groups, group });
  }

  return { ...page("NotFound", "Page not found | Maintainerd", "This page does not exist."), missing: true };
}

export const allPaths = async () => [
  ...Object.keys(fixed),
  ...products.map((product) => `/services/${product.slug}/`).filter((path) => !fixed[path]),
  ...Object.keys(movedServices).map((slug) => `/services/${slug}/`),
  ...Object.values(collections).flatMap(({ base, guides }) => [base, ...guides.map((guide) => guide.href)]),
  "/services/auth/api/", ...apiGroupNav.map((group) => `/services/auth/api/${group.slug}/`),
  "/services/auth/grpc/", ...(await loadGrpc()).grpcGroupNav.map((group) => `/services/auth/grpc/${group.slug}/`)
];

// The old site kept every guide and API section on one page, behind a #. Those links are in
// search results and in other people's notes, so they lead to the page of today.
export async function movedHash(path, hash) {
  const slug = decodeURIComponent(hash.replace(/^#/, ""));
  if (!slug) return null;
  for (const { base, slugs } of Object.values(collections))
    if (normalize(path) === base && slugs.has(slug)) return `${base}${slug}/`;
  for (const base of ["/services/auth/api/", "/services/auth/grpc/"]) {
    if (normalize(path) !== base) continue;
    const groups = base.endsWith("/api/") ? apiGroupNav : (await loadGrpc()).grpcGroupNav;
    if (groups.some((group) => group.slug === slug)) return `${base}${slug}/`;
    const group = groups.filter((item) => slug.startsWith(`${item.slug}-`)).sort((a, b) => b.slug.length - a.slug.length)[0];
    if (group) return `${base}${group.slug}/#${slug}`;
  }
  return null;
}

