import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  publicDir: "static",
  plugins: [
    svelte({
      // Code that scrolls sideways has to be reachable with the keyboard.
      onwarn: (warning, handle) => warning.code !== "a11y_no_noninteractive_tabindex" && handle(warning)
    })
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url))
    }
  }
});
