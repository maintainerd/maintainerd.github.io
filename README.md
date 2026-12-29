# The Maintainerd website

The source of [maintainerd.github.io](https://maintainerd.github.io/): the pages about every product, the guides, and the API reference.

It is built with [Svelte](https://svelte.dev) and [Vite](https://vite.dev). Every page is written as finished HTML when the site is built, so it opens at once, works without JavaScript, and can be found by search engines.

## Run it

You need Node.js 22 or newer.

```bash
npm install
npm run dev       # work on it, with live updates
npm run build     # build the site into dist/
npm run preview   # look at the built site
```

A push to `main` publishes the site with GitHub Actions.

## Where to find things

| Folder | What is in it |
|---|---|
| `src/pages` | One file for each kind of page |
| `src/components` | Parts that pages share, such as the header, cards and artwork |
| `src/data/products.js` | Every product with its state, texts and place on the roadmap |
| `src/data/auth`, `src/data/authGrpc.js` | The API and gRPC reference of Auth |
| `src/data/authDocs.js`, `src/data/secretDocs.js` | The menus of the guides |
| `src/content` | The guides, in Markdown |
| `src/lib` | Addresses, Markdown, search |
| `scripts/prerender.js` | Writes the finished pages, the sitemap and the search index |
| `static` | Pictures, icons and other files that are copied as they are |

## Change a guide

1. Edit the file in `src/content/auth-docs`. The first line is the title, and the first paragraph is the description that search engines show.
2. Link to another guide with `[text](#its-file-name)`.
3. For a new guide, add it to the menu in `src/data/authDocs.js`.

Write short sentences and plain words. Say what to do first, and why afterwards.

## Add a product

Add it to `src/data/products.js`. Its page, its card, its place on the roadmap and its address follow from there.

## The look

Colors, spacing and type are in `src/app.css` and match the Auth console. Icons come from [Lucide](https://lucide.dev), and all of them are listed in `src/components/Icon.svelte`.

## Help

See the [community page](https://maintainerd.github.io/community/), or open an issue here when something on the site is wrong.
