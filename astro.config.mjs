// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

const SITE_URL = "https://chilliwackjiujitsu.ca";

export default defineConfig({
  site: SITE_URL,
  output: "static",
  integrations: [
    sitemap({
      // Noindex pages: Terms and Privacy (until the owner's lawyer reviews
      // them) and Private Training (coming soon).
      filter: (page) =>
        !["/terms/", "/privacy/", "/programs/private-training/"].some((path) =>
          page.endsWith(path),
        ),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
