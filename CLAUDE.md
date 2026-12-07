# camilleyeyou.github.io

Personal portfolio site for Camille Yeyou. Static, hosted on GitHub Pages.

## Rules
- CONTENT.md is the source of truth for every word on the site. Do not
  invent facts, numbers, clients, results or links. If something is
  missing, leave it out of the page; never fill it with placeholder text.
- A field marked TODO in CONTENT.md is not ready. The site must build and
  look complete without it (no empty boxes, no "coming soon").
- Static output only. No backend, no database, no analytics, no trackers.
- Read the current docs for the framework and the GitHub Pages deploy
  action before using them. Pin versions.
- No secrets in the repo.
- Fast and accessible: works without JavaScript for reading, keyboard
  navigable, good contrast in light and dark, images sized and lazy-loaded.
- Mobile first. Check every page at 375px wide before calling it done.

## Design
The approved design is in Figma (desktop 1440 and mobile 390 frames):
https://www.figma.com/design/CtFdBt5lsB3Ioo0LS7GZbK
If the Figma tools are connected, read the frames from there. Either way,
match these tokens and this structure. Do not restyle.

- Fonts: Newsreader Regular (headlines, project titles), Inter (body and
  UI: Regular, Medium, Semi Bold), JetBrains Mono Regular (labels, stack
  lines). Self-host them; no third-party font requests.
- Colours (light): page #FAF7F2, ink #17150F, soft text #45413A, muted
  #7A746A, rule #E3DDD2, accent #B4451F, card #FFFFFF, tinted band
  #F1EBE0, status green #2F7D4F. Contact band: background #17150F,
  text #FAF7F2, muted #A9A294. Derive the dark theme from these.
- Desktop: 1200px content width, 120px side padding. Headline 80/86,
  project titles 38/44, body 17/28, labels 13px mono, uppercase.
- Mobile: 24px side padding. Headline 44/48, project titles 30/36,
  body 16/26.
- Page order: nav, hero (label, headline, subline, availability pill,
  two actions, a three-line "Now" block), selected work as a numbered
  list of rows divided by rules, more projects as two cards, about
  on a tinted band with photo, contact on a dark band, footer.
- Each project row shows number, title, one line, stack as one quiet
  mono line, a status label with a dot, and "View project".
