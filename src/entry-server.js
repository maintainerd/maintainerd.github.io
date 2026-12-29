// Used by the build only: writes each page as finished HTML.
import { render } from "svelte/server";
import App from "./App.svelte";
import { allPaths, load, SITE } from "./lib/routes.js";
import { buildIndex } from "./lib/searchIndex.js";

export { allPaths, buildIndex, load, SITE };
export const renderPage = (page) => render(App, { props: { page } }).body;
