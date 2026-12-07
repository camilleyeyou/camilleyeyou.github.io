#!/usr/bin/env node
// Content check.
//   1. Lists every TODO still open in CONTENT.md (these are hidden on the site).
//   2. Fails if CONTENT.md points at a file in /assets that does not exist.
//   3. Fails if a built page (dist/) has a broken internal link, a link to a
//      missing #anchor, or an <img> whose file is missing.
// Run `npm run check` (builds first) or `npm run check-content` after a build.

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadContent } from '../src/lib/parse-content.mjs';
import { SITE_URL } from '../astro.config.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ORIGIN = 'https://site.invalid'; // stand-in origin for resolving paths
const errors = [];

// 1. TODOs
const { profile, projects, todos } = loadContent(join(root, 'CONTENT.md'));
console.log(`\nOpen TODOs in CONTENT.md (${todos.length}). Not shown on the site:\n`);
for (const t of todos) {
  const note = t.note === 'TODO' ? '' : `  ${t.note}`;
  console.log(`  - ${t.where} › ${t.field}${note}`);
}

// 2. Files referenced from CONTENT.md
const referenced = [
  profile.photo && { what: 'Profile › Photo', path: profile.photo },
  profile.cv && { what: 'Profile › CV', path: profile.cv },
  ...projects.flatMap((p) =>
    p.screenshots.map((s) => ({ what: `${p.title} › Screenshots`, path: s.path })),
  ),
].filter(Boolean);
for (const r of referenced) {
  if (!existsSync(join(root, r.path))) errors.push(`${r.what}: file not found: ${r.path}`);
}

// 3. Built pages
function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

if (!existsSync(dist)) {
  errors.push('dist/ not found. Run `npm run check` (it builds first).');
} else {
  const pages = walk(dist).filter((f) => f.endsWith('.html'));
  const idCache = new Map();
  const idsOf = (file) => {
    if (!idCache.has(file)) {
      const html = readFileSync(file, 'utf8');
      idCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
    }
    return idCache.get(file);
  };
  // URL path -> file in dist
  const target = (urlPath) => {
    const p = decodeURIComponent(urlPath);
    const candidates = p.endsWith('/')
      ? [join(dist, p, 'index.html')]
      : [join(dist, p), join(dist, p, 'index.html')];
    return candidates.find((c) => existsSync(c) && statSync(c).isFile());
  };

  for (const page of pages) {
    const html = readFileSync(page, 'utf8');
    const rel = relative(dist, page);
    const pageUrl = '/' + rel.replace(/\\/g, '/').replace(/index\.html$/, '');
    const refs = [
      ...[...html.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map((m) => ({ kind: 'link', url: m[1] })),
      ...[...html.matchAll(/<link\b[^>]*\shref="([^"]*)"/g)].map((m) => ({ kind: 'asset', url: m[1] })),
      ...[...html.matchAll(/<img\b[^>]*\ssrc="([^"]*)"/g)].map((m) => ({ kind: 'image', url: m[1] })),
      ...[...html.matchAll(/\ssrcset="([^"]*)"/g)].flatMap((m) =>
        m[1].split(',').map((s) => ({ kind: 'image', url: s.trim().split(/\s+/)[0] })),
      ),
    ];
    for (const { kind, url } of refs) {
      if (!url) {
        errors.push(`${rel}: empty ${kind} reference`);
        continue;
      }
      if (/^(mailto:|tel:|data:)/.test(url)) continue;
      // Absolute URLs to this site (canonical, og) are checked as paths.
      const local = url.startsWith(SITE_URL) ? url.slice(SITE_URL.replace(/\/$/, '').length) || '/' : url;
      const u = new URL(local, ORIGIN + pageUrl);
      if (u.origin !== ORIGIN) continue; // external link
      const file = target(u.pathname);
      if (!file) {
        errors.push(`${rel}: broken ${kind} ${url}`);
        continue;
      }
      if (u.hash.length > 1 && file.endsWith('.html')) {
        const id = decodeURIComponent(u.hash.slice(1));
        if (!idsOf(file).has(id)) errors.push(`${rel}: link ${url} points to a missing #${id}`);
      }
    }
  }
  console.log(`\nChecked ${pages.length} built pages for internal links and images.`);
}

if (errors.length) {
  console.error(`\n✗ ${errors.length} problem(s):\n`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log('✓ No broken internal links or missing images.\n');
