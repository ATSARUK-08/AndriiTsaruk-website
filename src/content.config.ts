import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Content collections. Each entry is a Markdown file in src/content/<name>/.
 * The frontmatter is validated against the schema below at build time, so a
 * typo in a field name fails loudly instead of silently disappearing.
 */

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    role: z.string().optional(),
    tags: z.array(z.string()).default([]),
    links: z
      .object({
        repo: z.url().optional(),
        live: z.url().optional(),
      })
      .default({}),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const papers = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/papers' }),
  schema: z.object({
    title: z.string(),
    abstract: z.string(),
    date: z.coerce.date(),
    // e.g. "Equity research", "Mini pitch", "Academic paper"
    type: z.string().default('Paper'),
    // Optional ticker for equity research, e.g. "WFC"
    ticker: z.string().optional(),
    // Optional PDF. Put the file in public/papers/ and reference it as
    // "/papers/<file>.pdf". Enables the View / Download links.
    pdf: z.string().optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/experience' }),
  schema: z.object({
    organization: z.string(),
    role: z.string(),
    location: z.string().optional(),
    start: z.coerce.date(),
    // Leave out for a current role.
    end: z.coerce.date().optional(),
    url: z.url().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, papers, experience };
