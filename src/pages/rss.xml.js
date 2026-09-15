import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_URL } from '../consts.ts';

export async function GET(context) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft && data.date <= new Date()))
    .sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: 'avinash.dev',
    description: 'Perf, systems, hardware, and occasional DIY.',
    site: context.site?.toString() ?? SITE_URL,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/blog/${p.id}/`,
    })),
  });
}
