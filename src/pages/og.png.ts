// Open Graph image, rendered at build time from CONTENT.md.
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { getSite } from '../lib/data';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Greedy word wrap by character count. Kept conservative because the CI
// runner may substitute a wider serif (e.g. DejaVu Serif) for Georgia.
function wrap(text: string, max: number) {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    if (line && (line + ' ' + word).length > max) {
      lines.push(line);
      line = word;
    } else {
      line = line ? line + ' ' + word : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export const GET: APIRoute = async () => {
  const { profile } = await getSite();
  const headline = wrap(profile.headline, 28).slice(0, 4);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#FAF7F2"/>
  <rect x="80" y="80" width="40" height="4" fill="#B4451F"/>
  <text x="80" y="140" font-family="Helvetica, Arial, sans-serif" font-size="28" font-weight="600" fill="#17150F">${esc(profile.name)}</text>
  ${headline
    .map(
      (l, i) =>
        `<text x="80" y="${240 + i * 70}" font-family="Georgia, 'Times New Roman', serif" font-size="58" fill="#17150F">${esc(l)}</text>`,
    )
    .join('\n  ')}
  ${profile.subline ? `<text x="80" y="560" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="#45413A">${esc(profile.subline)}</text>` : ''}
</svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
