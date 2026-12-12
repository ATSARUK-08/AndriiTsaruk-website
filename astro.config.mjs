// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // TODO: set to the production domain once Vercel is configured.
  // site: 'https://example.com',
  vite: {
    plugins: [tailwindcss()],
  },
});
