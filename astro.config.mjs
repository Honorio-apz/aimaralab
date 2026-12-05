import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import react from '@astrojs/react';
//import vercel from '@astrojs/vercel/serverless';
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
  integrations: [tailwind(), sitemap(), react()],
  // Pages are prerendered to static HTML at build time and served from Vercel's CDN.
  // Only routes with `export const prerender = false` (the contact API) run as a serverless function.
  output: 'static',
  adapter: vercel(),
});


