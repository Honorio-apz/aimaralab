import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import react from '@astrojs/react';
//import vercel from '@astrojs/vercel/serverless';
import vercel from '@astrojs/vercel';
export default defineConfig({
  integrations: [tailwind(), sitemap(), react()],
  // Pages are prerendered to static HTML at build time and served from Vercel's CDN.
  // Only routes with `export const prerender = false` (the contact API) run as a serverless function.
  output: 'static',
  adapter: vercel(),
});


