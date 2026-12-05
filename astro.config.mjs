import { defineConfig } from 'astro/config';
import sitemap from "@astrojs/sitemap";
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';
export default defineConfig({
  // Canonical URL of the live site: used for the sitemap, canonical links and social sharing tags.
  site: 'https://www.aimaralab.com',
  // URLs without a trailing slash (/about, not /about/), like the site's own links.
  trailingSlash: 'never',
  redirects: {
    // Older page for the translator project, replaced by /projects/neural-machine-translation.
    '/projects/proyecto-aimara-translate': '/projects/neural-machine-translation',
  },
  // Keep the whitespace rules Astro used before v7 (the new 'jsx' default drops the
  // spaces between inline elements written on separate lines, e.g. links inside paragraphs).
  compressHTML: true,
  // Tailwind is loaded through PostCSS (see postcss.config.mjs), not an Astro integration.
  integrations: [sitemap(), react()],
  // Pages are prerendered to static HTML at build time and served from Vercel's CDN.
  // Only routes with `export const prerender = false` (the contact API) run as a serverless function.
  output: 'static',
  adapter: vercel(),
});
