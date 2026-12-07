# Build prompt

Paste the block below into a fresh Claude Code session opened in this folder.

```text
Read CLAUDE.md and CONTENT.md, then build my portfolio site.

Structure
- Home: headline, subline and availability; four featured project cards;
  two smaller project cards; a short about; contact links.
- One page per featured project: problem, what I built, worth showing,
  stack, links, status, role, screenshots. A "Result" line only when
  CONTENT.md has one.
- About page: the about text, photo and CV download, when those files exist.
- A 404 page.

Content
- Every word comes from CONTENT.md. Parse it into the framework's content
  files so I can edit one place.
- Any TODO field is left out of the page entirely. Missing screenshot,
  link, status, photo or CV must not leave a gap or a broken element.
- scripts/check-content: list every TODO still open, and fail on a broken
  internal link or a missing image that a page references.

Design
- Follow the Design section of CLAUDE.md exactly: it describes the
  approved Figma design (fonts, colours, sizes, page order).
- Editorial and typographic. Generous white space, one accent colour,
  light and dark themes that follow the system setting.
- The project cards carry the page. Each shows the one line, the stack as
  quiet tags, and a status label in plain words.
- No stock gradients, no animated backgrounds, no skill-percentage bars,
  no icon grids. It should look like a person made considered choices.
- Readable at 375px wide and at 1440px.

Technical
- Astro, static output, deployed to GitHub Pages with the official
  GitHub Actions workflow. Read the current Astro and Pages docs first
  and pin versions.
- The site lives at https://camilleyeyou.github.io for now. Make the
  site URL one setting, and document in the README how to add a custom
  domain later (CNAME file, DNS records, HTTPS).
- Page title, description, Open Graph image and a sitemap.
- No analytics, no cookies, no external fonts loaded from third parties.

Done when
- The site builds and the check script passes with the TODOs listed.
- I can preview it locally with one command, written in the README.
- Lighthouse on the home page: performance, accessibility, best
  practices and SEO all 95 or above. Show me the numbers.

Do not create the GitHub repository or push. Stop and show me the local
preview command and the list of open TODOs.
```
