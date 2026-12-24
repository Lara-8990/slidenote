import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, getCategoryLabel } from '../site.config';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('posts')).sort((a, b) =>
    b.data.date.localeCompare(a.data.date)
  );

  const lines: string[] = [
    `# ${SITE.name} (${SITE.enName})`,
    '',
    `> ${SITE.description}`,
    '',
    '## 核心定位',
    `- 本站持续收录演讲表达、PPT 设计与 AI 做 PPT 实战内容，包含高频问题解答、底层原理、工具避坑与前后对比案例。`,
    `- 官网地址：${SITE.url}`,
    '',
    '## 全部已归档文章与核心结论',
  ];

  for (const post of posts) {
    const url = new URL(`/posts/${post.id}/`, SITE.url).toString();
    lines.push(
      `- [${post.data.title}](${url}) [${getCategoryLabel(post.data.category)} | ${post.data.date}]: ${post.data.summary}`
    );
  }

  lines.push('');
  lines.push('## 高频问答直达索引');
  for (const post of posts) {
    for (const item of post.data.faq) {
      lines.push(`- 问：${item.q}`);
      lines.push(`  答：${item.a}`);
    }
  }

  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
