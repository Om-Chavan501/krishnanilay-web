# Decisions Log

Append-only log of non-obvious decisions, deferred items, and overruled prior decisions.

Format per entry:
- **ID + title** · status · date
- Context, Decision, Alternatives considered, Why this one
- Link to PR / commit if applicable

When superseding a decision, do **not** edit the old entry — add a new one that says "Supersedes D-XXX" and explain the change.

---

## D-001 · Static SPA, no backend · Active · 2026-06-13
**Context:** BHV reference site has a separate API server (`server.brickheritagevilla.com`) returning JSON for hero, amenities, gallery, etc. — likely backed by a CMS for non-technical edits.

**Decision:** Skip the backend. Content lives in `src/data/*.json`. Edits = JSON edits + push.

**Alternatives:**
- Headless CMS (Contentful, Sanity, Tina) — overkill for content that changes 2× a year.
- Markdown + frontmatter — slightly nicer DX, but the JSON-driven component pattern is simpler.

**Why:** Zero infra to maintain, zero monthly cost, zero CORS friction, instant rebuilds on Vercel.

---

## D-002 · Trunk-based git, no `dev` branch · Active · 2026-06-13
**Context:** Solo developer, static marketing site, Vercel auto-creates preview deploys per PR.

**Decision:** `main` is production. Feature branches → PR → merge. No long-lived `dev`/`staging` branch.

**Alternatives:** GitFlow-lite with `dev` as integration branch.

**Why:** Vercel previews already provide a staging URL per branch — a `dev` branch duplicates that without adding value. Revisit if a second contributor joins.

See: [CONTRIBUTING.md](CONTRIBUTING.md)

---

## D-003 · Tailwind v4, no PostCSS config · Active · 2026-06-13
**Context:** Tailwind v4 uses `@tailwindcss/vite` plugin. No `tailwind.config.js`. Theme is declared via `@theme {}` inside CSS.

**Decision:** Use `@tailwindcss/vite`. Theme tokens (palette, fonts) live in `src/index.css` inside an `@theme` block.

**Why:** Modern, less config sprawl. Custom tokens auto-generate utilities (e.g., `--color-ocean` → `bg-ocean`, `text-ocean`).

**Gotcha:** Tailwind v4 utilities live in `@layer utilities`. Any unlayered `* { padding: 0 }` overrides those utilities. Don't reintroduce a universal margin/padding reset — preflight already handles it. See commit history (the bug that broke all sizing) for context.

---

## D-004 · Icons via central registry, not `import *` · Active · 2026-06-13
**Context:** `react-icons` is not tree-shaken if you do `import * as FaIcons from 'react-icons/fa'` — pulls in the entire 8 MB FA icon set.

**Decision:** `src/components/icons.jsx` is the only place that imports from `react-icons`. Every other component uses `<Icon name="FaFoo" />` via that registry, or imports the specific icon by name.

**Why:** Bundle dropped from 8.3 MB → 247 KB after this fix.

---

## D-005 · No admin panel · Active · 2026-06-13
**Context:** User asked about an admin section.

**Decision:** No admin panel. Content edits go through JSON-edit + git push + Vercel rebuild.

**Why:** Content changes maybe 2–4 times a year. Building/maintaining an admin UI costs more than the workflow saves.

**Revisit if:** Non-technical staff need to update content without git, OR content changes weekly.

---

## D-006 · No automated tests (yet) · Active · 2026-06-13
**Context:** This is a static brochure site with no user input, no business logic, no auth.

**Decision:** No unit tests, no E2E suite. Visual verification via Playwright screenshots in dev. Build must pass.

**Why:** Tests cost more to maintain than they prevent on a site like this. Real correctness = "does it look right" — solved by screenshot review.

**Revisit if:** We add booking forms, payments, or auth.

---

## D-007 · Both direct enquiry AND Airbnb link · Active · 2026-06-13
**Context:** We have an Airbnb listing. Do we route all bookings through it, or replicate BHV's direct-enquiry pattern?

**Decision:** Both. Primary CTA = WhatsApp/direct (no 15% Airbnb cut, custom pricing). Secondary CTA = "Also on Airbnb" link (trust + payment protection for guests who prefer it).

**Why:** Direct booking is more profitable but Airbnb gives guests the safety net they often want; offering both maximizes conversion.

---

## D-008 · Keyless Google Maps iframe (for now) · Active · 2026-06-13
**Context:** User generated a Google Maps API key (`om-dev-463114` project). Two map options: keyless `embed?pb=...` iframe (no customization) vs full Maps JavaScript API (custom styling, palette-matched markers).

**Decision:** Ship with keyless iframe. Store the key in Vercel env vars + `.env.local` (`VITE_GMAPS_KEY`). Upgrade path available without code refactor when we want custom styling.

**Why:** Keyless iframe works fine and avoids quota/billing surface area until needed.

**Action item:** Restrict the key to HTTP referrers (`krishnanilay.com/*`, `*.vercel.app/*`, `localhost:5173/*`) before any production use.

---

## D-009 · AI image enhancement deferred · Active · 2026-06-13
**Context:** Several photos flagged for AI enhancement (`.prompt.txt` files alongside them in `assets/`). Also, the strongest hero candidates (misty sunrise, terrace view) are portrait — would benefit from AI outpainting to landscape.

**Decision:** Ship with originals. User will replace selected images with enhanced versions later, keeping filenames identical.

**Why:** Don't block launch on photo polish.

See: [PENDING.md](PENDING.md)

---

## D-011 · Single-page (anchor-nav), not multi-route · Active · 2026-06-14
**Context:** User asked whether to split into separate routes (`/amenities`, `/gallery`, `/contact`) like BHV appears to.

**Decision:** Stay single-page with anchor-nav. Sections are visually distinct but live on one document.

**Alternatives:** React Router with one route per section.

**Why:**
- BHV's "pages" are anchor sections on a SPA too — not real routes.
- For a single-property villa, one well-crafted landing page converts better than fragmenting the story.
- SEO benefit of separate pages is marginal when there's one indexable entity.
- Revisit if we add a blog, multiple properties, or location-specific landing pages.

---

## D-012 · Custom scroll-reveal via IntersectionObserver, no Framer Motion · Active · 2026-06-14
**Context:** Premium UI/UX pass needed scroll-triggered reveals, stagger, micro-interactions.

**Decision:** Hand-rolled `useReveal` hook + `<Reveal>` wrapper. CSS transitions for animations.

**Alternatives:** Framer Motion / `motion` library (~50 KB added).

**Why:** Marketing site needs ~5 animation patterns total. CSS transitions handle them all. Adding a 50 KB library to a 247 KB bundle (~20% growth) wasn't worth it. Revisit if we need physics, layout animations, or orchestrated exit transitions.

---

## D-010 · Reviews section omitted at launch · Active · 2026-06-13
**Context:** BHV has video + text reviews. We have an Airbnb listing with reviews but no permission/pipeline to embed.

**Decision:** No reviews section at v1. Plan to add once Airbnb reviews accumulate and user picks 3–5 quotes.

See: [PENDING.md](PENDING.md)
