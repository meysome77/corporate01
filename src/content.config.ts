import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// お知らせ（Markdown で記事を管理する Content Collection）。
// src/content/news/*.md を読み込み、frontmatter を schema で型チェックする。
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.date(),
    category: z.string().default('お知らせ'),
  }),
});

export const collections = { news };
