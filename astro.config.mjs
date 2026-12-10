// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// The public address comes from SITE_URL, or from the URL that Netlify sets
// during a build, so changing the domain never needs a code change.
export default defineConfig({
  site: process.env.SITE_URL ?? process.env.URL ?? "https://fundzheko-chauke.netlify.app",
  output: "static",
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (page) => !page.endsWith("/404/") })],
});
