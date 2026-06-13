# Pending Items

Open backlog. Add items here as they come up; move to closed at the bottom (or delete) when done.

Format: short title · owner · blockers · notes.

---

## Open — content / data

### TBDs awaiting user input
- **Phone, WhatsApp number** · user · update `src/data/contact.json`
- **Email** · user · update `src/data/contact.json`
- **Host name + contact** · user · update `src/data/contact.json`
- **Sleeps / Bedrooms / Bathrooms** counts · user · update `src/data/villa-intro.json` (currently `"TBD"`)
- **Instagram / Facebook handles** · user · update `src/data/contact.json` (or remove from UI if none)
- **Final domain decision** · user · once decided, update `index.html` canonical/og:url, `public/robots.txt`, `public/sitemap.xml`

### Visual / asset gaps
- **OG image (1200×630)** · designer/user · for social previews; not yet created
- **Favicon / logo** · designer/user · using Vite default
- **Night exterior shot of the villa** · user (photo shoot) · BHV's strongest image type; we have none
- **Drone/aerial of villa approach** · user (photo shoot) · would elevate hero substantially
- **Sunrise terrace timelapse** · user (video) · could replace static hero with video bg
- **Walkthrough video (~30s)** · user (video) · for hero or a dedicated video card

### AI image enhancements deferred
Originals in use; `.prompt.txt` files alongside images in `assets/` describe the intended fix. Replace with same filename:
- `gallery_indoor_bedroom_blue_accent.jpeg` — clean bed, lighting boost
- `gallery_indoor_bedroom_patterned.jpeg` — clarity
- `gallery_indoor_kitchen_cooking.jpeg` — brighten
- `gallery_indoor_living_long_space.jpeg` — contrast
- `gallery_outdoor_terrace_night.jpeg` — detail recovery
- `gallery_outdoor_covered_walkway_night.jpeg` — low-light enhance
- `gallery_outdoor_courtyard_night.jpeg` — detail recovery
- `views_daytime_landscape_valley.jpeg` — color depth

### AI outpainting candidates (portrait → landscape)
- `views_sunrise_misty_valley.jpeg` — best hero shot, currently portrait
- `views_misty_valley_morning.jpeg` — similar issue

---

## Open — code / features

- **Reviews section** · deferred · waiting for 3–5 curated Airbnb pull-quotes ([D-010](DECISIONS.md))
- **Custom-styled Google Map** · deferred · key generated, keyless iframe in use ([D-008](DECISIONS.md)). When upgrading: use `@vis.gl/react-google-maps`, custom marker in ocean palette, custom info-window on click
- **Skip to content link** · accessibility, not yet added
- **Light/dark mode (day–night)** · exploration — consider a mode toggle that crossfades hero/gallery images between daytime and night shots (we have both for some scenes), shifting the palette from the ocean-light scheme to a deep-dark ocean variant. Could be implemented as a CSS class toggle on `<html>` + Tailwind `dark:` variants. The image crossfade is the premium differentiator (not just color inversion). Needs night-time villa shots first.
- **Image dimensions for CLS** · add explicit `width`/`height` attributes to hero + gallery images
- **Lazy-load hero non-active slides** · only the first slide needs eager loading; defer the rest

---

## Open — ops / infra

- **Restrict Google Maps API key** · user · console → Credentials → HTTP referrer restrictions (see ENVIRONMENT.md)
- **Rotate exposed GitHub PAT** · user · was shared in chat; revoke at github.com/settings/tokens
- **Vercel project setup** · user · import repo at vercel.com (see ENVIRONMENT.md)
- **Custom domain + Cloudflare DNS** · deferred until domain chosen
- **Set production env vars in Vercel** · once Vercel project exists, copy `VITE_GMAPS_KEY` from `.env.local`

---

## Open — docs / process

- **SEO smoke test routine** · define in [SEO.md](SEO.md) — what to verify before each release
- **Lighthouse target** · pick a minimum score and document

---

## Closed
_(move items here when done; or just delete — git remembers)_
