import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE_META } from '../data/navigation';

export async function GET(context: APIContext) {
  const guides = await getCollection('guides');
  const wiki = await getCollection('wiki');

  const items = [
    ...guides.map((g) => ({
      title: g.data.title,
      description: g.data.description,
      pubDate: new Date(g.data.updatedAt),
      link: `/guides/${g.id}/`,
    })),
    ...wiki.map((w) => ({
      title: w.data.title,
      description: w.data.description,
      pubDate: new Date(w.data.updatedAt),
      link: `/wiki/${w.id}/`,
    })),
  ];

  return rss({
    title: SITE_META.name,
    description: SITE_META.tagline,
    site: context.site ?? SITE_META.domain,
    items,
  });
}
