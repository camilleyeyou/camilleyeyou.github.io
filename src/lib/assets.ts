// Files referenced from CONTENT.md live in /assets at the repo root.
// Only files that exist are returned; a missing file renders nothing
// (scripts/check-content.mjs reports it as an error).
import type { ImageMetadata } from 'astro';

const images = import.meta.glob<{ default: ImageMetadata }>(
  '/assets/**/*.{png,jpg,jpeg,webp,avif,gif}',
  { eager: true },
);
const files = import.meta.glob<string>('/assets/**/*.pdf', {
  eager: true,
  query: '?url&no-inline',
  import: 'default',
});

const key = (p: string) => '/' + p.replace(/^\.?\//, '');

export function findImage(path?: string): ImageMetadata | undefined {
  return path ? images[key(path)]?.default : undefined;
}

export function findFile(path?: string): string | undefined {
  return path ? files[key(path)] : undefined;
}
