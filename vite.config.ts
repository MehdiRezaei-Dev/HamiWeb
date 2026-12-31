
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  // GitHub Pages repository path
  base: "/HamiWeb/",

  server: {
    host: true,
    port: 1819,
    strictPort: true,
  },

  preview: {
    host: true,
    port: 1819,
    strictPort: true,
  },

  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});

