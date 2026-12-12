import { getCollection } from 'astro:content';

/** Published entries only (draft: true is hidden in production builds). */
const isPublished = ({ data }: { data: { draft: boolean } }) =>
  import.meta.env.DEV || !data.draft;

export async function getProjects() {
  const items = await getCollection('projects', isPublished);
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getPapers() {
  const items = await getCollection('papers', isPublished);
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getExperience() {
  const items = await getCollection('experience', isPublished);
  return items.sort((a, b) => b.data.start.valueOf() - a.data.start.valueOf());
}
