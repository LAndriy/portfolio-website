// @ts-check
import { defineConfig } from 'astro/config';
import sanity from '@sanity/astro';

// https://astro.build/config
export default defineConfig({
  integrations: [
    sanity({
      projectId: 'al70sttb',
      dataset: 'production',
      apiVersion: '2024-01-01',
      useCdn: false,
    }),
  ],
});
