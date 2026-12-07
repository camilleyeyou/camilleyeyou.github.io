// Every word on the site comes from CONTENT.md at the repo root.
// These loaders parse it at build time; edit CONTENT.md, not this file.
import { resolve } from 'node:path';
import { defineCollection } from 'astro:content';
import type { Loader } from 'astro/loaders';
import { z } from 'astro/zod';
import { loadContent } from './lib/parse-content.mjs';

type Parsed = ReturnType<typeof loadContent>;
const CONTENT_PATH = resolve('CONTENT.md');

// Loads entries from CONTENT.md and, in `astro dev`, reloads them when the
// file changes, so edits show up without restarting the server.
function contentMd(name: string, pick: (c: Parsed) => { id: string }[]): Loader {
  return {
    name,
    load: async ({ store, parseData, watcher, logger }) => {
      const sync = async () => {
        const entries = pick(loadContent(CONTENT_PATH));
        store.clear();
        for (const entry of entries) {
          const data = await parseData({ id: entry.id, data: entry as Record<string, unknown> });
          store.set({ id: entry.id, data });
        }
      };
      await sync();
      watcher?.add(CONTENT_PATH);
      watcher?.on('change', async (changed) => {
        if (resolve(changed) !== CONTENT_PATH) return;
        logger.info('CONTENT.md changed, reloading');
        await sync();
      });
    },
  };
}

const site = defineCollection({
  loader: contentMd('content-md-site', ({ profile, about }) => [{ id: 'site', profile, about }]),
  schema: z.object({
    profile: z.object({
      name: z.string(),
      headline: z.string(),
      subline: z.string().optional(),
      availability: z.string().optional(),
      eyebrow: z.string().optional(),
      photo: z.string().optional(),
      email: z.string().optional(),
      github: z.string().optional(),
      linkedin: z.string().optional(),
      cv: z.string().optional(),
      now: z.array(z.object({ label: z.string(), value: z.string() })),
    }),
    about: z.array(z.string()),
  }),
});

const projects = defineCollection({
  loader: contentMd('content-md-projects', ({ projects }) => projects),
  schema: z.object({
    title: z.string(),
    group: z.enum(['featured', 'more']),
    order: z.number(),
    oneLine: z.string().optional(),
    problem: z.string().optional(),
    built: z.string().optional(),
    worthShowing: z.string().optional(),
    stack: z.array(z.string()),
    status: z.string().optional(),
    statusShort: z.string().optional(),
    badge: z.string().optional(),
    label: z.string().optional(),
    role: z.string().optional(),
    result: z.string().optional(),
    links: z.array(
      z.object({ kind: z.string(), url: z.string().nullable(), label: z.string().nullable() }),
    ),
    screenshots: z.array(z.object({ path: z.string(), caption: z.string().nullable() })),
  }),
});

export const collections = { site, projects };
