import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../site.config';

export const GET: APIRoute = async () => {
  const posts = await getCollection('posts');
  const urls = [
    { loc: new URL('/', SITE.url).toString(), lastmod: new Date().toISOString().slice(0, 10) },
    { loc: new URL('/about/', SITE.url).toString(), lastmod: new Date().toISOString().slice(0, 10) },
    ...posts.map((p) => ({
      loc: new URL(`/posts/${p.id}/`, SITE.url).toString(),
      lastmod: p.data.updated || p.data.date,
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
