# Agent Entry Point

This file is auto-loaded by Claude Code in this repo. Read this first. Follow the links — do not re-derive context.

## What this project is
Static marketing site for **KrishnaNilay Villa** — a private villa in Malgund, Ganpatipule (coastal Maharashtra). One-page React SPA. JSON-driven content. Deployed to Vercel.

## Required reading before changes
1. [`docs/ENVIRONMENT.md`](docs/ENVIRONMENT.md) — what runs where, secrets, tools, deployment
2. [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md) — branching, commits, PR flow
3. [`docs/DECISIONS.md`](docs/DECISIONS.md) — why things are the way they are (and what was deferred)
4. [`docs/PENDING.md`](docs/PENDING.md) — open backlog (TBDs, future enhancements)
5. [`docs/SEO.md`](docs/SEO.md) — SEO philosophy and what's in place

## Hard rules
- **Never commit secrets.** All `*.secret`, `*.env*` are gitignored. API keys live in Vercel env vars + local `.env.local`.
- **Content edits are JSON edits.** All copy, image refs, distances, FAQs live in `src/data/*.json`. Don't bury content in JSX.
- **Icons go through the registry.** Add to `src/components/icons.jsx` — never `import * as FaIcons` (bundles all of Font Awesome).
- **Image refs are relative to `public/`.** `/images/hero/foo.jpeg` resolves to `public/images/hero/foo.jpeg`.
- **TBD markers are intentional.** If you see `"TBD"` in JSON, the user owes data — do not invent values. Track in [`docs/PENDING.md`](docs/PENDING.md).

## Stack reference
React 19 · Vite 7 · Tailwind v4 (`@tailwindcss/vite`) · react-icons · vite-plugin-image-optimizer

## Verifying changes
- Build must pass: `npm run build`
- Visual check via Playwright shots: `node scripts/screenshot.mjs` → `/tmp/kn-shots/`
- Dev server: `npm run dev` → http://localhost:5173
