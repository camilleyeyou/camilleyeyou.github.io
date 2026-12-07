# Site content (source of truth)

Fill every TODO you can. Anything left as TODO is simply not shown.

## Profile

- Name: Camille Yeyou
- Headline: I build AI agents that do real work, and the full stack around them.
- Subline: Based in Buea, Cameroon, working with US teams. English and French.
- Availability: Open to full-time remote roles and freelance projects with US-based teams.
- Photo: assets/photo.jpg (TODO: add the file)
- Email: TODO
- GitHub: https://github.com/camilleyeyou
- LinkedIn: TODO
- CV: assets/cv.pdf (TODO: add the file)

## About

I design and build AI systems end to end: the agent pipeline, the API, the
database and the screen people use. Most of my work is multi-agent
orchestration with LangGraph, retrieval systems, and the guardrails that
make them safe to run, such as cost caps, human review gates and verified
sources.

I lead development for a US creative agency and build products of my own.
I also teach programming.

(TODO: rewrite in your own words if you want a different voice.)

## Featured projects

Each has: one line, problem, what I built, worth showing, stack, links,
status, badge (optional short label for the status), role, result,
screenshots.

### L402 Agent Market

- One line: An AI agent with its own Lightning wallet buys research notes from a paywalled API, one payment per note, inside a budget it cannot exceed.
- Problem: Software cannot fill in a signup form or hold a credit card, so agents need a way to pay for what they use.
- What I built: A seller API behind Lightning Labs' Aperture paywall, a LangGraph buyer agent that decides what is worth buying, a live web page showing each decision and payment, a small Go price service so the paywall locks each token to one document, and an MCP server so Claude Code can buy notes too.
- Worth showing: The wallet refuses a payment over budget and the agent finishes with what it has. The whole demo runs from one command with no API key, and is tested end to end in CI.
- Stack: Python, FastAPI, LangGraph, TypeScript, React, Go, Docker, Lightning (lnd, Aperture, L402 SDK)
- Repository: https://github.com/camilleyeyou/l402-agent-market
- Video: TODO
- Status: Open-source demo. Runs on a Bitcoin test network only.
- Role: Sole developer
- Result: TODO
- Screenshots: TODO (assets/screenshots/l402-1.png)

### Jesse A. Eisenbalm

- One line: A one-product lip balm brand, sold by a system I built end to end: the online shop, a weekly magazine written by nine agents, and an agent that plans, writes and publishes its LinkedIn posts.
- Problem: A brand with one product and no marketing team still has to show up every week, in its own voice, without publishing anything a person has not approved.
- What I built: Three parts that all exist to sell the same product.
  1. The shop: an e-commerce site with Stripe checkout, a blog and an admin panel.
  2. The Eisenbalm Dispatch: a weekly magazine-style site that spotlights one overlooked charity per issue, written by a nine-agent LangGraph pipeline and approved by a human editor, with a studio for the editor and a control dashboard for the agents.
  3. The content strategist: a system that plans a week of LinkedIn posts, writes them, has three reviewer agents critique each one, publishes, and scores itself against its own plan.
- Worth showing: The shop takes real payments. Nothing in the Dispatch publishes without the editor's sign-off. The content system learns from engagement data, remembers the positions it has argued, and checks its own voice for drift.
- Stack: React, Next.js, Express, Python, FastAPI, LangGraph, OpenRouter, OpenAI and Gemini models, Stripe, Supabase, Sanity, Convex
- Live: https://jesseaeisenbalm.com
- Dispatch link: TODO
- Repository: https://github.com/camilleyeyou/jesse-eisenbalm (shop), https://github.com/camilleyeyou/Eisenbalm (Dispatch), https://github.com/camilleyeyou/Jesse-Automation (content strategist)
- Status: Live
- Badge: Live · 50+ sales
- Role: Sole developer
- Result: Over 50 sales through the shop
- Screenshots: TODO (assets/screenshots/jesse-1.png)

### Dossier

- One line: A research assistant for working writers that returns an organised, sourced packet in which a made-up citation is structurally impossible.
- Problem: AI research tools invent sources, and editors now ask freelancers to prove where every claim came from.
- What I built: A seven-step LangGraph pipeline that builds a brief, gathers sources, researches, checks each source, fact-checks and organises. The model only ever cites a source by number; code attaches the real URL. A separate non-AI step fetches each page and checks the claim against it.
- Worth showing: A human review gate before the expensive step, a per-run cost cap, runs that resume after a restart, and reviews that annotate the research without rewriting it.
- Stack: Python, FastAPI, LangGraph, OpenRouter, Tavily, Postgres, Convex, Next.js
- Live: TODO
- Repository: private
- Status: TODO (live with users / in client testing / built, not launched)
- Role: Sole developer
- Result: TODO
- Screenshots: TODO (assets/screenshots/dossier-1.png)

### Article Group AI Concierge

- One line: Ask a question about the agency's work and get a tailored, on-brand presentation built from its real case studies.
- Problem: An agency's best proof sits in dozens of case studies that a prospect will never read through.
- What I built: A retrieval layer over the case studies with combined meaning and keyword search, and a Claude step that plans the layout. The page is then assembled from pre-built components, so the design stays on brand whatever the model returns.
- Worth showing: An evaluation suite with test personas, browser tests, and a component library.
- Stack: Next.js, TypeScript, Supabase with pgvector, Claude, Playwright, Storybook
- Live: TODO
- Repository: https://github.com/camilleyeyou/Article-Group-Concierge
- Status: TODO
- Role: Sole developer
- Result: TODO
- Screenshots: TODO (assets/screenshots/concierge-1.png)

## More projects

### CV Optimizer

- One line: A full resume product: builder, ATS scoring, tailored cover letters, interview practice and a job tracker, with free and paid plans.
- Worth showing: A complete product with accounts, payments, PDF and Word export, and resume translation.
- Stack: React, Node.js, Express, Supabase, Stripe, Vercel
- Live: TODO
- Repository: https://github.com/camilleyeyou/CV-Optimizer
- Status: Live
- Badge: Live · about 20 users
- Result: About 20 users
- Role: Sole developer

### Tradeflow

- One line: A lead-generation platform for heating and plumbing companies, where every enquiry is captured, routed and followed up automatically.
- Worth showing: Each client sees only their own data, enforced in the database. Missed calls trigger a text back.
- Stack: Next.js, FastAPI, Supabase, Stripe, CallRail, GoHighLevel
- Live: TODO
- Repository: https://github.com/camilleyeyou/Tradeflow
- Status: Live with users
- Badge: Live with users
- Role: Developer and co-founder
