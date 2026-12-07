import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://v2rayjichang.homes',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/search'),
    }),
  ],
  build: {
    format: 'directory',
  },
});
