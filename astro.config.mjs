import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const lastmodConfig = JSON.parse(
  fs.readFileSync(new URL('./src/data/sitemap-lastmod.json', import.meta.url), 'utf8')
);

export default defineConfig({
  site: 'https://v2rayjichang.homes',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/404') &&
        !page.includes('/search') &&
        !page.includes('2e57f56ff7e045e69a995acbddbfbb9f'),
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        let dateStr = lastmodConfig.urls[pathname];
        if (!dateStr && pathname.startsWith('/brands/')) {
          dateStr = lastmodConfig.urls['/brands/'];
        }
        item.lastmod = `${dateStr || lastmodConfig.default}T00:00:00.000Z`;
        return item;
      },
    }),
  ],
  build: {
    format: 'directory',
  },
});
