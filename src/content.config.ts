import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/_*.md'], base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    // 40-80字直接答案摘要：既展示在卡片与文章开头快答区，也写入 llms.txt 与 SEO meta
    summary: z.string(),
    category: z.enum(['qa', 'principle', 'tools', 'cases']),
    tags: z.array(z.string()).default([]),
    date: z.string(), // YYYY-MM-DD
    updated: z.string().optional(),
    // 标注原本首发于哪个平台，方便把零散发布的内容统一收拢
    sourcePlatform: z.string().optional(),
    featured: z.boolean().default(false),
    // 可选：是否在正文顶部展示交互式 16:9 演示前后对比画布
    demoComponent: z.enum(['before-after-slide']).optional(),
    // 可选：文末常见问题，自动生成可见 FAQ 与 JSON-LD FAQPage
    faq: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { posts };
