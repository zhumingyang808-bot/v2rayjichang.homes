import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const faqSchema = z.object({
  q: z.string(),
  a: z.string(),
});

const relatedSchema = z.object({
  title: z.string(),
  href: z.string(),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    category: z.string(),
    tier: z.enum(['pillar', 'hub', 'wiki']),
    updatedAt: z.string(),
    readingTime: z.string(),
    keywords: z.array(z.string()),
    relatedLinks: z.array(relatedSchema).optional(),
    faqs: z.array(faqSchema).optional(),
  }),
});

const wiki = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/wiki' }),
  schema: z.object({
    archiveCode: z.string(),
    hub: z.enum(['airports', 'v2ray', 'clients', 'tutorials', 'nodes', 'troubleshooting']),
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    answerFirst: z.string(),
    targetAudience: z.string().default('希望系统掌握 V2Ray 协议、客户端配置与网络排障的中文用户'),
    category: z.string(),
    updatedAt: z.string(),
    readingTime: z.string(),
    keywords: z.array(z.string()),
    sourceNote: z.string().default('Project V / Xray-core / sing-box 官方文档及工程资料整理'),
    relatedLinks: z.array(relatedSchema).optional(),
    faqs: z.array(faqSchema).optional(),
  }),
});

export const collections = { guides, wiki };
