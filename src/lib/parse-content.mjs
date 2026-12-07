// Parses CONTENT.md into structured data.
// Shared by the site (src/content.config.ts) and scripts/check-content.mjs,
// so CONTENT.md stays the one place to edit.
//
// Rules:
// - Any field whose value contains "TODO" is treated as missing and recorded
//   in `todos`. It never reaches a page.
// - A paragraph in "About" that starts with "(TODO" is dropped and recorded.

import { readFileSync } from 'node:fs';

const isTodo = (v) => /\bTODO\b/.test(v);

export function slugify(s) {
  return s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Split "# heading" blocks of a given depth.
function splitSections(text, level) {
  const marker = '#'.repeat(level) + ' ';
  const out = [];
  let current = null;
  for (const line of text.split('\n')) {
    if (line.startsWith(marker)) {
      current = { title: line.slice(marker.length).trim(), lines: [] };
      out.push(current);
    } else if (current) {
      current.lines.push(line);
    }
  }
  return out;
}

// "- Key: value" lines, with indented continuation lines appended to the
// previous field (kept with their line breaks).
function parseFields(lines) {
  const fields = [];
  let last = null;
  for (const raw of lines) {
    const m = raw.match(/^- ([^:]+):\s*(.*)$/);
    if (m) {
      last = { key: m[1].trim(), value: m[2].trim() };
      fields.push(last);
    } else if (last && /^\s+\S/.test(raw)) {
      last.value += '\n' + raw.trim();
    } else if (raw.trim() !== '') {
      last = null; // free text (e.g. a section intro), not a field
    }
  }
  return fields;
}

// "https://a (shop), https://b (Dispatch)" -> [{url, label}]
function parseLinks(value) {
  const links = [];
  const re = /(https?:\/\/[^\s,()]+)(?:\s*\(([^)]+)\))?/g;
  let m;
  while ((m = re.exec(value))) links.push({ url: m[1], label: m[2] ?? null });
  return links;
}

// "assets/a.png (caption), assets/b.png" -> [{path, caption}]
function parsePaths(value) {
  return value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => {
      const m = s.match(/^(\S+)(?:\s*\(([^)]+)\))?$/);
      return m ? { path: m[1], caption: m[2] ?? null } : null;
    })
    .filter(Boolean);
}

const LINK_FIELDS = ['Live', 'Repository', 'Dispatch link', 'Video'];

const PROJECT_KEYS = {
  'One line': 'oneLine',
  Problem: 'problem',
  'What I built': 'built',
  'Worth showing': 'worthShowing',
  Status: 'status',
  Badge: 'badge',
  Role: 'role',
  Result: 'result',
};

function parseProject(section, group, index, todos) {
  const p = {
    id: slugify(section.title),
    title: section.title,
    group,
    order: index + 1,
    stack: [],
    links: [],
    screenshots: [],
  };
  const where = `${group === 'featured' ? 'Featured' : 'More'} projects › ${section.title}`;
  for (const { key, value } of parseFields(section.lines)) {
    if (!value) continue;
    if (isTodo(value)) {
      todos.push({ where, field: key, note: value });
      continue;
    }
    if (LINK_FIELDS.includes(key)) {
      const links = parseLinks(value);
      if (links.length) {
        for (const l of links) p.links.push({ kind: key, url: l.url, label: l.label });
      } else {
        // e.g. "Repository: private" -> plain text, not a link
        p.links.push({ kind: key, url: null, label: value });
      }
    } else if (key === 'Screenshots') {
      p.screenshots = parsePaths(value);
    } else if (key === 'Stack') {
      // split on commas that are not inside parentheses
      p.stack = value.split(/,(?![^(]*\))/).map((s) => s.trim()).filter(Boolean);
    } else if (PROJECT_KEYS[key]) {
      p[PROJECT_KEYS[key]] = value;
    }
  }
  // Short status for rows and cards: the first sentence, as written.
  if (p.status) p.statusShort = p.status.split(/(?<=\.)\s+/)[0].replace(/\.$/, '');
  // Label on rows and cards: the optional Badge, else the short status.
  const label = p.badge ?? p.statusShort;
  if (label) p.label = label;
  return p;
}

const PROFILE_KEYS = {
  Name: 'name',
  Headline: 'headline',
  Subline: 'subline',
  Availability: 'availability',
  Eyebrow: 'eyebrow',
  Photo: 'photo',
  Email: 'email',
  GitHub: 'github',
  LinkedIn: 'linkedin',
  CV: 'cv',
};

export function parseContent(markdown) {
  const todos = [];
  const top = splitSections(markdown, 2);
  const get = (name) => top.find((s) => s.title.toLowerCase() === name.toLowerCase());

  // Profile. Optional "Now <label>: value" fields fill the hero "Now" block.
  const profile = { now: [] };
  for (const { key, value } of parseFields(get('Profile')?.lines ?? [])) {
    if (!value) continue;
    if (isTodo(value)) {
      todos.push({ where: 'Profile', field: key, note: value });
    } else if (/^Now\s+/i.test(key)) {
      profile.now.push({ label: key.replace(/^Now\s+/i, ''), value });
    } else if (PROFILE_KEYS[key]) {
      profile[PROFILE_KEYS[key]] = value;
    }
  }

  // About: paragraphs, TODO notes removed.
  const aboutText = (get('About')?.lines ?? []).join('\n').trim();
  const about = [];
  for (const para of aboutText.split(/\n\s*\n/)) {
    const p = para.replace(/\s*\n\s*/g, ' ').trim();
    if (!p) continue;
    if (isTodo(p)) todos.push({ where: 'About', field: 'text', note: p });
    else about.push(p);
  }

  const projects = [];
  splitSections(get('Featured projects')?.lines.join('\n') ?? '', 3).forEach((s, i) =>
    projects.push(parseProject(s, 'featured', i, todos)),
  );
  splitSections(get('More projects')?.lines.join('\n') ?? '', 3).forEach((s, i) =>
    projects.push(parseProject(s, 'more', i, todos)),
  );

  return { profile, about, projects, todos };
}

export function loadContent(path = 'CONTENT.md') {
  return parseContent(readFileSync(path, 'utf8'));
}
