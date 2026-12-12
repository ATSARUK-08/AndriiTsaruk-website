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
    // Eyebrow above the title, e.g. "Equity research"
    category: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    role: z.string().optional(),
    // Optional single outcome or metric callout on the text card.
    metric: z
      .object({
        value: z.string(),
        label: z.string(),
      })
      .optional(),
    // Optional ticker mark for company-focused projects, e.g. "AZO" / "NYSE"
    ticker: z.string().optional(),
    exchange: z.string().optional(),
    // Tech stack / tool tags shown at the bottom of the card.
    tags: z.array(z.string()).default([]),
    // Optional 16:9 cover. Path under public/, e.g. "/projects/acme.svg".
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    links: z
      .object({
        repo: z.url().optional(),
        live: z.url().optional(),
        // Slug of a related paper in src/content/papers
        paper: z.string().optional(),
      })
      .default({}),
    featured: z.boolean().default(false),
    // Lower numbers sort first among featured items.
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

const papers = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/papers' }),
  schema: z.object({
    title: z.string(),
    abstract: z.string(),
    date: z.coerce.date(),
    // Category tag, e.g. "Equity research", "Mini pitch"
    category: z.string().default('Paper'),
    // Optional ticker for equity research, e.g. "WFC"
    ticker: z.string().optional(),
    // Optional exchange shown before the ticker, e.g. "NYSE"
    exchange: z.string().optional(),
    // Optional PDF. Put the file in public/papers/ and reference it as
    // "/papers/<file>.pdf". Without it the PDF buttons are hidden.
    pdfUrl: z.string().optional(),
    // Estimated read time in minutes. Computed from the body when omitted.
    readTime: z.number().optional(),
    authors: z.string().optional(),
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
    // "work" or "leadership", used to group the Experience page.
    kind: z.enum(['work', 'leadership']).default('work'),
    location: z.string().optional(),
    start: z.coerce.date(),
    // Leave out for a current role.
    end: z.coerce.date().optional(),
    url: z.url().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, papers, experience };
