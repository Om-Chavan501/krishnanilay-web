# KrishnaNilay Villa — Website

Static React + Vite site for KrishnaNilay Villa, a private coastal stay in Malgund, Ganpatipule, Maharashtra.

## Stack
- Vite 7 + React 19
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- `react-icons` (tree-shaken via central registry in `src/components/icons.jsx`)
- `vite-plugin-image-optimizer` (sharp/mozjpeg) — auto-compresses images on build

## Local dev
```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production bundle in dist/
npm run preview      # serve the production build locally
```

## Project layout
```
src/
  components/   # one file per section
  data/         # JSON content — edit these to update site content
  index.css     # Tailwind + theme tokens
public/
  images/       # hero/gallery/amenities/views — referenced from JSON
  robots.txt
  sitemap.xml
scripts/
  screenshot.mjs   # Playwright shots for visual review
```

## Content updates
All copy and image references live in `src/data/*.json`. Edit a JSON file, commit, push — Vercel rebuilds automatically.

## Branch strategy
- `main` → production (auto-deploys to Vercel)
- feature branches → PR → Vercel preview deploy per PR

## Deployment
Pushes to `main` deploy via Vercel's GitHub integration. No CLI needed once the project is connected once in the Vercel dashboard.
