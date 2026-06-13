# Environment

## What this is
KrishnaNilay Villa marketing site — single-page React SPA, static, no backend.

## Where it runs
| Environment | URL | Branch | Auto-deploy |
|-|-|-|-|
| Production | `https://krishnanilay-web.vercel.app` (final domain TBD) | `main` | Yes — push to `main` triggers build |
| Preview | `https://krishnanilay-web-git-<branch>-<user>.vercel.app` | any feature branch with open PR | Yes — every commit on a PR builds a fresh preview |
| Local dev | `http://localhost:5173` | any | `npm run dev` |

## How it was deployed
- Vercel GitHub integration (https://vercel.com → Add New Project → import `Om-Chavan501/krishnanilay-web`)
- Framework auto-detected: Vite. Build = `npm run build`. Output = `dist/`.
- No CLI used; **no Vercel token stored anywhere**.

## Stack
| Layer | Tech |
|-|-|
| Framework | React 19 + Vite 7 |
| Styling | Tailwind CSS v4 via `@tailwindcss/vite` |
| Icons | `react-icons` (tree-shaken via central registry `src/components/icons.jsx`) |
| Image optimization | `vite-plugin-image-optimizer` (sharp + mozjpeg) — runs on `npm run build` |
| Hosting/CDN | Vercel |
| DNS/registrar | TBD — using `*.vercel.app` for now |

## Secrets

### Used by the running app (production)
| Secret | Where it lives | Purpose | Required? |
|-|-|-|-|
| `VITE_GMAPS_KEY` | Vercel project env vars | Google Maps JS API key for upgraded map embed | No — keyless iframe used currently |

### Used during development only (never deployed)
| Secret | Where it lives | Purpose |
|-|-|-|
| `VITE_GMAPS_KEY` | `.env.local` at repo root (gitignored) | Local map dev |
| GitHub PAT | `../github-om-chavan501-token.secret` (outside repo) | Initial push only — Vercel uses OAuth, not PAT |

### Rotation
- Google Maps key: Console → APIs & Credentials → Regenerate → update in Vercel + `.env.local`
- GitHub PAT: github.com/settings/tokens. Project does **not** depend on it after initial push.

## Tools used during development

### Playwright MCP / direct Playwright
Used by the agent for: visual verification of UI changes, regression checks across viewport sizes, screenshot-based debugging when CSS sizing/layout is unclear from code alone. Script: `scripts/screenshot.mjs`. **Not** used for: end-to-end tests (overkill for a static marketing site).

### Image curation
WhatsApp/raw source images → `/Users/omchavan/Documents/Om/projects/krishnanilay/assets/` (curation staging area, outside repo) → copied to `public/images/` inside repo when ready. `.prompt.txt` files alongside images = AI enhancement instructions pending; not consumed by code.

### `to-jpg` CLI (~/Documents/commands/)
Personal user tool — converts HEIC/PNG/WebP/etc. to JPG. Not part of this repo. Used to normalize incoming photos before adding them to `public/images/`.

## Performance baseline
- JS bundle: ~250 KB / 77 KB gzipped
- CSS: ~40 KB / 7 KB gzipped
- Total images (after optimization): ~42 MB across 60 files (most are gallery, lazy-loaded)
