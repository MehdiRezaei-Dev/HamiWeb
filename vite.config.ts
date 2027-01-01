
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";

const pkg = JSON.parse(
  readFileSync(new URL("./package.json", import.meta.url), "utf8")
);

// GitHub Pages serves the site under /HamiWeb/, so the build there needs
// that base. Locally the site lives at the root, where localhost:1819 is.
// The Pages workflow sets GITHUB_ACTIONS; GITHUB_BASE=1 forces it by hand.
const pagesBase =
  process.env.GITHUB_ACTIONS === "true" || process.env.GITHUB_BASE === "1";

export default defineConfig({
  plugins: [react()],

  base: pagesBase ? "/HamiWeb/" : "/",

  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __PAGES_BASE__: JSON.stringify(pagesBase ? "/HamiWeb" : ""),
  },

  server: {
    port: 1819,
    host: true,
  },

  preview: {
    port: 1819,
    host: true,
  },
});
