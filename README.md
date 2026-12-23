# Zenith Maritime Solutions (ZEMS) — Website

React + Vite marketing website for Zenith Maritime Solutions (ZEMS), built around the **Passage Plan** design system.

## Scripts

```bash
npm run dev             # Local dev server
npm run build           # Production build
npm run lint            # ESLint check
npm run verify:content  # Checks divisions.js, home.js, about.js word for word against src/content/source/*.md
npm run images          # Converts src/assets/photos/*-source.{jpg,jpeg,png} into WebP (800, 1400, 2400 @ q78)
npm run shots           # Builds and runs Playwright QA screenshots at 1440x900 and 390x844
```

## Environment variables

Copy `.env.example` to `.env` (or configure these in Vercel Project Settings):

| Variable | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Live canonical origin with no trailing slash (e.g. `https://zenithmaritime.co.uk`). Used at build time for `canonical`, `og:url`, absolute `og:image` / `twitter:image`, JSON-LD `url`, `sitemap.xml`, and `Sitemap:` in `robots.txt`. Prints a build warning if missing. |
| `VITE_ALLOW_INDEXING` | Set to `"true"` **only** on the live production site. For any other value (including unset on preview links), builds emit `<meta name="robots" content="noindex, nofollow">` and `robots.txt` with `Disallow: /`. |

## Content to replace before launch

### 1. Client-confirmed legal, URL & contact details (`src/content/site.js`, `.env`)
- [ ] **`VITE_SITE_URL`** — set production domain URL in Vercel env vars before launch (and set `VITE_ALLOW_INDEXING=true` only when ready for search engines)
- [ ] **Registered company name** — confirm UK **`Ltd`** vs South Asian **`Pvt Ltd`** (logo currently shows `PVT LTD`; footer displays `"Zenith Maritime Solutions"` without suffix until confirmed)
- [ ] **UK company registration number**
- [ ] **Headquarters postal address**
- [ ] **Enquiries email address**
- [ ] **Office telephone & 24/7 emergency casualty line**
- [ ] **WhatsApp number**
- [ ] **Enquiry response time** (`[[X]]` hours)
- [ ] **CEO full name**
- [ ] **Verified figures** (years of experience, surveyor count, ports/countries covered — currently omitted / `null`; no counters show invented numbers)
- [ ] **Enquiry submission backend** (`src/lib/enquiry.js` opens a prefilled `mailto:` draft until Formspree / Web3Forms / API is configured)

### 2. Brand & logo files
- [ ] Replace raster PNGs in `public/` with original vector logos (`SVG` or `AI`) for crisp rendering at every scale

### 3. Photography placeholders to replace with real maritime photography
Run `npm run images` after adding or replacing any `*-source.jpg` file in `src/assets/photos/`.

**AI-generated placeholders currently in use (replace with real photography before launch):**
- [ ] `src/assets/photos/h1-hero-source.jpg` (Home hero aerial tanker still + optional `h1-hero.mp4` / `h1-hero.webm` desktop loop)
- [ ] `src/assets/photos/c2-commitment-source.jpg` (WP 02 Commitment — marine surveyor on deck in PPE)
- [ ] `src/assets/photos/d1-surveying-source.jpg` (Division 1 — bulk carrier hull, hatch covers, cranes)
- [ ] `src/assets/photos/d2-assurance-source.jpg` (Division 2 — tanker at storage terminal jetty)
- [ ] `src/assets/photos/d3-voyage-source.jpg` (Division 3 — navigation bridge / ECDIS)

**Missing real photos (currently shown as plain abyss `ChartGrid` with `"Photo pending"`):**
- [ ] `src/assets/photos/p1-bridge-source.jpg` (WP 06 People & network — officer on bridge / sea view, 5:4)
- [ ] `src/assets/photos/p2-engine-source.jpg` (About page surveying network — engine room machinery, 16:9)
- [ ] `src/assets/photos/a1-port-source.jpg` (About page hero — port at dusk / container terminal, 16:9)
- [ ] `src/assets/photos/c1-dusk-source.jpg` (WP 09 Final CTA band — moody ship at sea at dusk/night, 21:9)

### 4. Draft copy awaiting client approval
- [ ] **20 one-line descriptions** on Division 1 services in `src/content/divisions.js` (flagged `draft: true`)
- [ ] **4-step "How we work" workflow** in `src/content/home.js` (flagged `draft: true`)
