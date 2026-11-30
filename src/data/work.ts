import { getCollection, type CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'work'>;

// Where a story sits on the site: its breadcrumb, label and accent color.
export const areas = {
  research: { label: 'Research computing', href: '/#research', accent: '#5abdff', goal: '#5abdff', secondary: { label: 'Planning a proposal?', href: '/planning-a-proposal/' } },
  startups: { label: 'Startups', href: '/#startups', accent: '#ef4326', goal: '#fe6045', secondary: { label: 'Build your business', href: '/build-your-business/' } },
} as const;

export async function getPhase1Work(): Promise<Work[]> {
  const all = await getCollection('work', (e) => e.data.phase === 1);
  return all.sort((a, b) => a.data.order - b.data.order);
}
