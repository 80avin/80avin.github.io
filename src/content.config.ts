import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().min(1),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    year: z.number().int(),
    status: z.enum(['ongoing', 'finished']),
    description: z.string().min(1),
    tags: z.array(z.string()).default([]),
    thumb: z.string().optional(),
    github: z.url().optional(),
    demo: z.url().optional(),
    writeup: z.string().refine((s) => /^(https?:\/\/|\/[^ ]*)$/.test(s), { message: 'writeup must be an absolute URL or site-relative path' }).optional(),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

const reading = defineCollection({
  loader: glob({ base: './src/content/reading', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    author: z.string(),
    dateFinished: z.coerce.date(),
    kind: z.enum(['book', 'paper', 'blog', 'manual', 'video']),
    topics: z.array(z.string()).default([]),
    takeaway: z.string().min(1),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, notes, projects, reading };
