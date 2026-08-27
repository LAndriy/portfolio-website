// @ts-check
import { defineConfig } from 'astro/config';
import sanity from '@sanity/astro';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://anastasiialutynets.vercel.app',
  integrations: [
    sanity({
      projectId: 'al70sttb',
      dataset: 'production',
      apiVersion: '2024-01-01',
      useCdn: true, // Enable CDN for better performance
    }),
    sitemap(),
  ],
});

