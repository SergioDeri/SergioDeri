import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import { site } from "./src/data/site";

import vercel from "@astrojs/vercel";

export default defineConfig({
  site: site.url,
  vite: { plugins: [tailwindcss()] },
  adapter: vercel(),
});