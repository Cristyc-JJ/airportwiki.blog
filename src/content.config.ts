import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      'pillar',
      'annual-ranking',
      'brand-review',
      'comparison',
      'pricing',
      'client-guide',
      'network-tech',
      'ai-streaming',
      'troubleshooting',
      'risk-selection',
    ]),
    categoryLabel: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    sourceNote: z.string().default('机场百科编辑部基于公开技术资料与参考档案整理'),
    relatedAirports: z.array(z.string()).default([]),
    relatedWiki: z.array(z.string()).default([]),
    isFlagship: z.boolean().default(false),
    reviewStatus: z.enum(['published', 'pending-expansion']).default('pending-expansion'),
    toc: z.array(z.object({ id: z.string(), text: z.string(), depth: z.number().optional() })).default([]),
  }),
});

const wiki = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/wiki' }),
  schema: z.object({
    title: z.string(),
    term: z.string(),
    description: z.string(),
    group: z.enum(['line', 'protocol', 'client', 'usage']),
    groupLabel: z.string(),
    updatedAt: z.string(),
    relatedTerms: z.array(z.string()).default([]),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    platform: z.string(),
    updatedAt: z.string(),
    supportedProtocols: z.array(z.string()).default([]),
  }),
});

export const collections = { articles, wiki, guides };
