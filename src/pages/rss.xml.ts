import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { buildFeed } from '../feed';

// Published posts only: drafts stay out of the feed.
export const GET: APIRoute = async ({ site }) => {
  const home = new URL(import.meta.env.BASE_URL, site);
  const entries = await getCollection('posts', ({ data }) => !data.draft);
  const xml = buildFeed({
    title: 'Sonni · random posts',
    description: 'Everyday life by Sonni Nielsen: holidays, food, walks and things I notice along the way.',
    home: home.href,
    self: new URL('rss.xml', home).href,
    items: entries.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      url: new URL(`posts/${id}/`, home).href,
      date: data.date,
    })),
  });
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
