# SEO

## Philosophy
This is a single-property villa site. The SEO goal is **not** to outrank big OTAs — it's to be the page that confirms legitimacy when someone searches "KrishnaNilay Malgund" or "villa rental Ganpatipule", and to surface rich snippets (rating, location, check-in time) in Google's panel.

Three buckets of work:
1. **On-page basics** — title, description, canonical, viewport, doctype. Boring, decisive.
2. **Social previews** — OG + Twitter card. Drives WhatsApp/Instagram shares (the dominant discovery channel for a villa in India).
3. **Structured data (JSON-LD)** — tells Google "I am a LodgingBusiness at these coordinates with these amenities" → eligible for rich results.

## What's in place

### `index.html`
- `<title>` and `<meta name="description">` — hand-written, keyword-aware ("Malgund", "Ganpatipule", "villa", "Konkan")
- `<link rel="canonical">` — points at production URL (currently placeholder)
- Open Graph: `og:type`, `og:title`, `og:description`, `og:image`, `og:url`, `og:site_name`
- Twitter card: `summary_large_image`
- Geo meta: `geo.region`, `geo.placename`, `geo.position`, `ICBM`
- Theme color: `#2D4874`
- JSON-LD `LodgingBusiness` schema: name, address, geo coords, amenityFeature[], checkin/checkout times

### `public/`
- `robots.txt` — allows all, points at sitemap
- `sitemap.xml` — one URL (the home page); a one-page site doesn't need more
- `favicon.svg` — placeholder, pending real one

### Fonts
- Preconnect to `fonts.googleapis.com` and `fonts.gstatic.com`
- `display=swap` on the font URL → text appears immediately in fallback while custom font loads

### Images
- All build images run through sharp/mozjpeg via `vite-plugin-image-optimizer` (~72% size reduction)
- Gallery uses `loading="lazy"`
- Hero is eager (above the fold)
- TODO: explicit `<img width>` and `<img height>` attributes for CLS prevention

## Conventions
- **Every section heading is an `<h2>`.** The page has one `<h1>` (the hero title that animates per slide).
- **Image alt text comes from `data/*.json` title fields**, not "image of …" boilerplate.
- **Don't add boilerplate text for SEO** (no "best villa in Maharashtra" stuffing). The page reads as a real brochure; search engines reward that.
- **Update `<title>` and `<description>` when copy meaningfully changes.**

## SEO smoke test (before each meaningful release)
Manual, 5 minutes:
1. `npm run build && npm run preview` — open `http://localhost:4173`
2. View source — `<title>`, `<meta name="description">`, `<link rel="canonical">`, OG tags, JSON-LD block all present and correct
3. Paste production URL into:
   - https://cards-dev.twitter.com/validator (Twitter card preview)
   - https://www.opengraph.xyz/ (OG preview — Facebook, LinkedIn, WhatsApp)
   - https://search.google.com/test/rich-results (validates JSON-LD)
4. Lighthouse in Chrome DevTools (or `npx unlighthouse`) — SEO + Best Practices both 95+
5. `curl -s <prod-url>/robots.txt` and `/sitemap.xml` return 200 with expected content

## What we explicitly skip (and why)
- **Google Analytics / GA4** — no traffic to analyze yet. Add when there's signal worth measuring. Avoids cookie-banner friction.
- **Hreflang tags** — single-language site.
- **Multi-page sitemap** — one page, one URL.
- **Blog/content marketing** — outside scope; if we ever do this, it changes the architecture.

## Anti-patterns to avoid
- Don't add keyword-stuffed paragraphs ("luxury villa Malgund best Ganpatipule sea view 2026")
- Don't inflate JSON-LD with claims we can't back up (fake ratings, fake review counts)
- Don't add 30+ FAQs for SEO bait — keep the real ones
