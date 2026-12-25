import { defineConfig } from "vite";
import { miniappManifest } from "@heybox/hb-sdk/vite";

export default defineConfig({
  root: process.cwd(),
  base: "./",
  plugins: [miniappManifest()],
  build: {
    rollupOptions: {
      input: "index.html",
    },
  },
});
