import { getCollection, type CollectionEntry } from 'astro:content';

/** Published entries only (draft: true is hidden in production builds). */
const isPublished = ({ data }: { data: { draft: boolean } }) =>
  import.meta.env.DEV || !data.draft;

export async function getProjects() {
  const items = await getCollection('projects', isPublished);
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getFeaturedProjects(limit = 3) {
  const items = (await getProjects()).filter((p) => p.data.featured);
  return items.sort((a, b) => a.data.order - b.data.order).slice(0, limit);
}

export async function getPapers() {
  const items = await getCollection('papers', isPublished);
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getExperience() {
  const items = await getCollection('experience', isPublished);
  // Current roles first, then by start date.
  return items.sort((a, b) => {
    const aEnd = a.data.end?.valueOf() ?? Infinity;
    const bEnd = b.data.end?.valueOf() ?? Infinity;
    if (aEnd !== bEnd) return bEnd - aEnd;
    return b.data.start.valueOf() - a.data.start.valueOf();
  });
}

const WORDS_PER_MINUTE = 230;

export function readTime(paper: CollectionEntry<'papers'>) {
  if (paper.data.readTime) return paper.data.readTime;
  const words = (paper.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
