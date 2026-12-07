# camilleyeyou.github.io

Personal portfolio for Camille Yeyou. Astro 7, static output. Live at https://camilleyeyou.vercel.app, mirrored at https://camilleyeyou.github.io.

## Preview locally

Needs Node 22.23 or newer (24 recommended; see `.nvmrc`).

```sh
npm install        # first time only
npm run preview    # builds the site and serves it at http://localhost:4321
```

`npm run dev` gives a live-reloading dev server instead.

## Editing content

**Every word on the site comes from `CONTENT.md`.** Edit that file and rebuild; there is nothing else to change.

- A field whose value contains `TODO` is hidden on the site. Remove the `TODO` text when the value is ready.
- Files go in `assets/`: `assets/photo.jpg`, `assets/cv.pdf`, `assets/screenshots/*.png`. Once a file is there, take the `TODO` out of its field, e.g. `- Photo: assets/photo.jpg`. Images are resized and lazy-loaded automatically.
- Screenshots: `- Screenshots: assets/screenshots/l402-1.png (Optional caption), assets/screenshots/l402-2.png`
- Status labels: rows and cards show a project's `Badge` when it has one (e.g. `- Badge: Live · 50+ sales`), otherwise the first sentence of its `Status`. The full Status and Result appear on the project page.
- Optional hero fields (shown only when present, under `## Profile`):
  - `- Eyebrow: AI systems architect  ·  Full-stack developer` (the small accent label above the headline)
  - `- Now Role: …`, `- Now Building: …`, `- Now Time zone: …` (the "Now" block beside the hero; any `Now <label>` works)

The parser lives in `src/lib/parse-content.mjs`; the site reads it through Astro content collections (`src/content.config.ts`).

## Check before publishing

```sh
npm run check
```

Builds the site, lists every TODO still open in `CONTENT.md`, and fails if CONTENT.md points at a missing file or a built page has a broken internal link, a missing `#anchor` or a missing image. The deploy workflow runs the same check, so a broken site is never published.

## Deploying

Two hosts publish the same build on every push to `main`:

- **Vercel (main address): https://camilleyeyou.vercel.app.** Vercel project `camilleyeyou`, connected to this GitHub repository. `vercel.json` sets the build command (`npm run check`, so a broken site is never published), the output folder (`dist`) and trailing-slash redirects. Pushes to other branches get preview URLs.
- **GitHub Pages (mirror): https://camilleyeyou.github.io.** `.github/workflows/deploy.yml`, with **Settings → Pages → Source** set to **GitHub Actions**. Some networks can't reach GitHub Pages, which is why Vercel is the main address.

Canonical links, the sitemap and Open Graph tags all point at `SITE_URL` (the Vercel address), so search engines treat the mirror as a copy.

## Site address and custom domain

The address is one setting: `SITE_URL` in `astro.config.mjs`. It feeds canonical links, the sitemap and Open Graph tags.

**On Vercel (recommended, since Vercel is the main host):** in the Vercel project, **Settings → Domains → Add**, enter the domain and add the DNS records Vercel shows. Then set `SITE_URL` to the new domain and push.

**On GitHub Pages** (say `camilleyeyou.com`), in this order:

1. **Verify the domain** (protects it from takeover). On GitHub: your profile picture → **Settings → Pages → Add a domain**. Add the `TXT` record it shows (`_github-pages-challenge-camilleyeyou.<domain>`) at your registrar, then click **Verify**. Keep the TXT record afterwards.
2. **Add it to the repository.** Repository **Settings → Pages → Custom domain**: enter the domain and save. GitHub recommends doing this *before* touching DNS.
3. **Config.** Set `SITE_URL = 'https://camilleyeyou.com'` in `astro.config.mjs` and push. Do not add `base`.
4. **DNS**, at your registrar:
   - Apex domain (`camilleyeyou.com`): `A` records for `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`. Optionally also `AAAA` records for `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` (keep the `A` records too). If your registrar supports `ALIAS`/`ANAME`, a single one pointing to `camilleyeyou.github.io` can replace them.
   - `www`: a `CNAME` record pointing `www` to `camilleyeyou.github.io` (no repository name).
   - Subdomain only (e.g. `portfolio.example.com`): one `CNAME` to `camilleyeyou.github.io`.
   - Don't add other `A`/`AAAA` records on `@` or wildcard records (`*.example.com`): they can block the HTTPS certificate.
5. **HTTPS.** GitHub requests a certificate automatically once DNS resolves (DNS can take up to 24 hours). Then tick **Enforce HTTPS** under **Settings → Pages**; the option can take up to 24 hours to appear. If the certificate stalls, remove the custom domain, re-enter it and save.

**About the `CNAME` file:** this site deploys with a GitHub Actions workflow, and for Actions publishing GitHub ignores any `CNAME` file; the domain lives in the repository's Pages settings (step 2). You don't need `public/CNAME`. Adding one is harmless if you ever switch to branch publishing.

Source: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site (checked December 2026).

## What's where

```
CONTENT.md                  all site text (source of truth)
assets/                     photo, CV, screenshots referenced from CONTENT.md
src/lib/parse-content.mjs   CONTENT.md parser (site + check script)
src/content.config.ts       content collections built from CONTENT.md
src/pages/                  home, about, work/[id], 404, og.png
src/components/             nav, project row, project card, stack, contact band
src/styles/global.css       design tokens (light and dark)
scripts/check-content.mjs   TODO list + link and image check
public/                     favicon
```

Fonts (Newsreader, Inter, JetBrains Mono) are self-hosted from `@fontsource` packages. No analytics, cookies or third-party requests.

## Design notes

Built from the approved Figma file (desktop 1440 and mobile 390 frames, home page only). Two deliberate differences:

- **Muted text colour** is `#6B655B` instead of `#7A746A`. The original measured 4.3:1 on the page and 3.9:1 on the tinted band, below the WCAG AA 4.5:1 minimum for small text.
- **Project, About and 404 pages** have no Figma frames; they reuse the home page's tokens and type scale.
