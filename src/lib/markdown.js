import { Marked } from "marked";

// The heading ids that GitHub makes, so links written for GitHub work here too.
export const slugify = (text) =>
  text.trim().toLowerCase().replace(/[^\w\- ]+/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");

const plain = (html) => html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const COPY = '<button class="copy" type="button" data-copy>Copy</button>';

// Turns a guide into HTML. `guides` are the slugs of the same collection and `base` its
// address: a guide links to another one with #slug, which becomes a page of its own here.
// Returns the title, the first paragraph and the headings beside the HTML.
export function renderGuide(markdown, { guides = new Set(), base = "" } = {}) {
  // "app" is the id of the page root, so a heading may not take it.
  const seen = new Map([["app", 1]]);
  const headings = [];
  let title = "";
  const own = new Set();
  for (const line of markdown.replace(/```[\s\S]*?```/g, "").split("\n")) {
    const match = line.match(/^#{1,6}\s+(.*)/);
    if (match) own.add(slugify(match[1].replace(/[`*]/g, "")));
  }

  const renderer = {
    heading({ tokens, depth }) {
      const inner = this.parser.parseInline(tokens);
      const text = plain(inner);
      let id = slugify(text);
      const count = seen.get(id) || 0;
      seen.set(id, count + 1);
      if (count) id = `${id}-${count}`;
      if (depth === 1 && !title) title = text;
      else headings.push({ depth, id, text });
      const link = depth > 1 ? `<a class="anchor" href="#${id}" aria-label="Link to this section">#</a>` : "";
      return `<h${depth} id="${id}">${inner}${link}</h${depth}>\n`;
    },
    link({ href, tokens }) {
      const inner = this.parser.parseInline(tokens);
      const slug = href.startsWith("#") ? href.slice(1) : "";
      if (slug && guides.has(slug) && !own.has(slug)) href = `${base}${slug}/`;
      const outside = /^https?:/.test(href) && !href.startsWith("https://maintainerd.github.io/");
      href = href.replace("https://maintainerd.github.io/", "/");
      return `<a href="${escape(href)}"${outside ? ' target="_blank" rel="noopener noreferrer"' : ""}>${inner}</a>`;
    },
    code({ text, lang }) {
      return `<div class="codebox">${COPY}<pre class="code" tabindex="0"><code${lang ? ` class="language-${escape(lang)}"` : ""}>${escape(text)}</code></pre></div>\n`;
    },
    table(token) {
      const cell = (item, tag) => `<${tag}${tag === "th" ? ' scope="col"' : ""}>${this.parser.parseInline(item.tokens)}</${tag}>`;
      const head = token.header.map((item) => cell(item, "th")).join("");
      const rows = token.rows.map((row) => `<tr>${row.map((item) => cell(item, "td")).join("")}</tr>`).join("");
      return `<div class="table-scroll" tabindex="0" role="region" aria-label="Table"><table class="tbl"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
    }
  };

  const html = new Marked({ gfm: true, renderer }).parse(markdown);
  const first = markdown.split(/\n\s*\n/).find((block) => /^[A-Za-z`*]/.test(block.trim())) || "";
  const summary = plain(new Marked().parse(first)).replace(/\s+/g, " ").trim();
  return { html, title, summary, headings };
}
