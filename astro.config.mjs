import { defineConfig } from "astro/config";

// The defaults target GitHub Pages (askovbot.github.io/Askov-website).
// For a root-hosted deploy (e.g. Vercel), build with:
//   ASTRO_SITE=https://askov-website.vercel.app ASTRO_BASE=/ npm run build
export default defineConfig({
  site: process.env.ASTRO_SITE ?? "https://askov-website.vercel.app",
  base: process.env.ASTRO_BASE ?? "/Askov-website",
});
