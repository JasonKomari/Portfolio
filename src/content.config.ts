import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(['Work Project', 'Personal Project']),
    role: z.string(),
    year: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    thumbnail: z.string(),
    portrait: z.boolean().default(false),
    tech: z.array(z.string()),
    liveUrl: z.string().url().optional(),
    repoUrl: z.string().url().optional(),
    confidentialNote: z.string().optional(),
    highlights: z.array(z.string()).default([]),
    gallery: z
      .array(
        z.object({
          section: z.string(),
          description: z.string().optional(),
          images: z.array(
            z.object({
              src: z.string(),
              caption: z.string(),
            })
          ),
        })
      )
      .default([]),
  }),
});

export const collections = { projects };
