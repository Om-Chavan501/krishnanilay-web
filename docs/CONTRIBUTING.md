# Contributing

## Branching strategy: **trunk-based with PR previews**

### Why this (and not a `dev` branch)
For a solo-dev static marketing site, a long-lived `dev` branch adds friction without value:
- Every release becomes a `dev → main` merge ceremony.
- Two integration branches means twice the rebase pain.
- Vercel **already gives you a staging environment for free per PR** (preview URL). A `dev` branch is staging built in software when the platform gives it for free.

A `dev` branch makes sense when: multiple devs work in parallel and need a single integration point before promotion to prod. Not our situation. **Revisit this decision if a second contributor joins.** See [DECISIONS.md → D-002](DECISIONS.md).

### The actual flow
```
main  ──────●─────────●─────────●────►  (production, auto-deploys)
             \         \
              feat/X    feat/Y          (preview deploys per PR)
```

- `main` = production. Every commit on `main` deploys to the live site.
- Feature branches = short-lived (hours to days). Branch off `main`, open PR, merge back.
- Never push directly to `main` for anything non-trivial — use a PR so you get the Vercel preview to eyeball.
- Trivial = content-only JSON edits where you've already eyeballed locally. Use judgement.

### Branch naming
| Prefix | When | Example |
|-|-|-|
| `feat/` | New section, new feature | `feat/reviews-section` |
| `content/` | JSON/copy/image edits only | `content/update-amenities-text` |
| `fix/` | Bug fix | `fix/mobile-navbar-overlap` |
| `chore/` | Tooling, deps, configs | `chore/upgrade-vite-8` |
| `docs/` | Documentation only | `docs/update-decisions-log` |

Keep names short, kebab-case, descriptive.

## Commit messages
Single-line subject (max ~70 chars), imperative mood. Body optional for non-obvious changes.

```
Add reviews section with Airbnb pull-quotes

Embeds the testimonials in src/data/reviews.json. Rendered by
new components/Reviews.jsx. Keyboard-accessible carousel.
```

Conventions:
- No emojis in commit messages
- Reference the *why*, not just the *what* — the diff already shows what
- Don't include Claude/AI attribution unless explicitly asked

## PRs
- Title = the final commit subject after squash. Same rules as commit messages.
- Body explains the *why* and any visual changes (paste a preview-URL screenshot if UI changed).
- Self-review the diff before requesting review.
- Squash-merge into `main` (keeps history clean — preview history doesn't pollute prod log).

## What goes into `docs/PENDING.md`
Anything we deferred, paused, or chose not to do yet. See that file for current items.

## What goes into `docs/DECISIONS.md`
Any non-obvious decision: stack choices, structural choices, things we chose *not* to do. New entries at the bottom. Don't edit historical entries — supersede with a new entry that links back.

## Local checks before pushing
```bash
npm run build                  # must pass — image optimizer warnings are OK
node scripts/screenshot.mjs    # eyeball UI changes in /tmp/kn-shots/
```

No automated tests right now — see [DECISIONS.md → D-006](DECISIONS.md).
