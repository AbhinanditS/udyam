import { getCollection } from 'astro:content';

/** Content queries. Every function returns only what may be shown publicly. */

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) => a.data.order - b.data.order;
const newestFirst = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.getTime() - a.data.date.getTime();

export async function getLeaders(tier: 'board' | 'advisory') {
  return (await getCollection('leadership', ({ data }) => data.status === 'published' && data.tier === tier)).sort(byOrder);
}

export async function getStories() {
  return (
    await getCollection('stories', ({ data }) => data.status === 'approved' && data.consent && !data.illustrative)
  ).sort(byOrder);
}

export async function getGallery() {
  return (await getCollection('gallery', ({ data }) => data.status === 'published' && data.consentConfirmed)).sort(
    (a, b) => (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0) || byOrder(a, b),
  );
}

export async function getNews() {
  return (await getCollection('news', ({ data }) => data.status === 'published')).sort(newestFirst);
}

export async function getPublications() {
  return (await getCollection('publications', ({ data }) => data.status === 'published')).sort(newestFirst);
}
