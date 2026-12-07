// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The one place to change the site address.
// For a custom domain, set this to e.g. 'https://example.com' and set the
// domain in the repo's Pages settings (see README). Leave `base` unset.
export const SITE_URL = 'https://camilleyeyou.vercel.app';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  // Keep whitespace between inline elements (Astro 7 defaults to 'jsx').
  compressHTML: true,
  integrations: [sitemap()],
});
