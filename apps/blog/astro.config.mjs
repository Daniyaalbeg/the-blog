import { copyFile } from "node:fs/promises";
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://daniyaalbeg.com",
  integrations: [
    mdx(),
    sitemap(),
    react(),
    {
      name: "portfolio-sitemap-alias",
      hooks: {
        // Keep the conventional URL in sync with Astro's generated index.
        "astro:build:done": ({ dir }) =>
          copyFile(new URL("sitemap-index.xml", dir), new URL("sitemap.xml", dir)),
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
