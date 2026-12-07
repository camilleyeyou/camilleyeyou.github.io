import { getCollection, getEntry } from 'astro:content';
import { findFile, findImage } from './assets';

export async function getSite() {
  const entry = await getEntry('site', 'site');
  if (!entry) throw new Error('CONTENT.md: missing Profile section');
  const { profile, about } = entry.data;
  return {
    profile,
    about,
    photo: findImage(profile.photo),
    cvUrl: findFile(profile.cv),
  };
}

export async function getProjects(group: 'featured' | 'more') {
  const all = await getCollection('projects', ({ data }) => data.group === group);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const pad = (n: number) => String(n).padStart(2, '0');
export const projectPath = (id: string) => `/work/${id}/`;

/** About text: the first sentence as a lead, the rest as body paragraphs. */
export function splitLead(about: string[]) {
  const [first = '', ...rest] = about;
  const m = first.match(/^(.+?[.!?])\s+(.*)$/);
  return m ? { lead: m[1], body: [m[2], ...rest] } : { lead: first, body: rest };
}
