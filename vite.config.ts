import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The ship target is http://localhost:1819 for both dev and preview.
export default defineConfig({
  plugins: [react()],
  server: { port: 1819, host: true },
  preview: { port: 1819, host: true },
});
