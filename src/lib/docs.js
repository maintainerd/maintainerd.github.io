// The guides. Each product has a folder of Markdown files under src/content and a menu
// under src/data. To add the guides of a product, add both and one entry here.
import { docsGroups as authGroups } from "@/data/authDocs.js";
import { docsGroups as secretGroups } from "@/data/secretDocs.js";

const files = {
  auth: import.meta.glob("../content/auth-docs/*.md", { query: "?raw", import: "default" }),
  secret: import.meta.glob("../content/secret-docs/*.md", { query: "?raw", import: "default" })
};

const collection = (product, title, groups) => {
  const base = `/services/${product}/docs/`;
  const guides = groups.flatMap((group) =>
    group.sections.map(([slug, name]) => ({ slug, title: name, group: group.label, href: `${base}${slug}/` }))
  );
  return { product, title, base, groups, guides, slugs: new Set(guides.map((guide) => guide.slug)) };
};

export const collections = {
  auth: collection("auth", "Auth", authGroups),
  secret: collection("secret", "Secret", secretGroups)
};

export const DEFAULT_GUIDE = "introduction";

export async function loadGuide(product, slug) {
  const load = files[product]?.[`../content/${product}-docs/${slug}.md`];
  return load ? load() : null;
}
