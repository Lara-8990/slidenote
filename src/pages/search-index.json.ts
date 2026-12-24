import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getCategoryLabel } from '../site.config';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('posts')).sort((a, b) =>
    b.data.date.localeCompare(a.data.date)
  );

  const index = posts.map((p) => ({
    id: p.id,
    title: p.data.title,
    summary: p.data.summary,
    category: p.data.category,
    categoryLabel: getCategoryLabel(p.data.category),
    tags: p.data.tags,
    date: p.data.date,
    faqText: p.data.faq.map((f) => `${f.q} ${f.a}`).join(' '),
  }));

  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
