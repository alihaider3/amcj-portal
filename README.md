# Army Medical College Jashore (AMCJ) — Portal

**Current version:** `v23.3 — Glass Aurora Edition` (see [`CHANGELOG.md`](./CHANGELOG.md) for full details).

A complete, fully responsive static portal for **Army Medical College Jashore** — *Towards Excellence* — built with **Astro + TypeScript + Tailwind CSS (v4 utility layer)**, local fonts and local optimised imagery. Its visual language follows the supplied glass demo: animated green fog aurora backdrop, frosted translucent glass cards with soft white borders and green shadows, cinematic photographic hero with fluid canvas motion, serif editorial headings, forest green + brass accents, deep dark panels/footer and a black + green-fog dark theme — applied consistently across every inner page through `src/styles/reference.css`.

> **Demonstration portal.** This is a static front-end project. Forms validate, autosave and generate reference receipts entirely in the browser — no server, database, authentication or form delivery is included, and nothing is transmitted to AMCJ or any third party. Always verify admission, fee, recognition and recruitment details with the official college administration or [amcj.edu.bd](https://amcj.edu.bd).
>
> **New to GitHub or hosting?** Follow the step-by-step beginner guide in [`GUIDE.md`](./GUIDE.md) — it covers Git, GitHub, access tokens and free Cloudflare Pages deployment from zero.

---

## Quick start

Requirements: **Node.js 20+** and npm (`.node-version` pins Node 20 for Cloudflare Pages).

```bash
cd amcj-portal
npm install
npm run dev       # local dev server (http://localhost:4321)
npm run build     # production build -> dist/
npm run preview   # preview the production build
npm run check     # Astro + TypeScript diagnostics
```

> In this Termux environment the npm scripts call `node ./node_modules/astro/astro.js` directly because executable bins with `#!/usr/bin/env node` shebangs cannot be resolved. The commands work the same on macOS, Linux, Windows and Termux.

The production site is pure static HTML, CSS, JS and assets in `dist/` — deploy that folder anywhere.

---

## Pages & routes

| Route | What is covered |
| --- | --- |
| `/` | Cinematic campus hero with fluid motion, at-a-glance strip, MBBS phase explorer, e-library/media card, notice board with category filters, admissions band, leadership, 500-bedded hospital & departments, news & events |
| `/about/` | History timeline, mission & vision, institutional facts, governance tabs (Board of Trustees, Governing Body, Administration, Academic Council, Officers & Staff), campus infrastructure, contact desk with validated demo form |
| `/academics/` | Four-phase curriculum explorer with 11 course outline modals, BUP-style question bank (filter/search/modal/download), e-library, JAMCJ focus previews, FAQ |
| `/notices/` | Searchable/filterable/sortable notice archive with bookmarks, read modal, print & text download; prospectus & fee overview; admission overview; 3-step Foreign Student Desk application form with autosave, review, reference receipt, download and print |
| `/hospital/` | 500-bedded teaching hospital overview, filterable directory of all 11 departments, leadership messages, filterable news & events with modals |
| `/student-life/` | Handbook tabs (approvals, rules + attendance calculator, BUP 2026–2031 roadmap with `.ics`, ethics/MEU), admission results, interactive document checklist, first-year book list, essentials, international desk & fees, research/IERB flow, campus life |
| `/media/` | Filterable photo gallery with keyboard-accessible lightbox, local MP4 video reels, alumni registration, careers accordions, privacy/terms/accessibility tabs |
| `/directory/` | Searchable 58-section institutional index across 8 groups + 3 quick links; every entry resolves to a live page or anchor |
| `/404.html` | Custom not-found page with search and quick navigation |

Other generated files: `/sitemap-index.xml`, `/sitemap-0.xml`, `/robots.txt` (generated from `SITE_URL` at build time), `/logo.png`, `/favicon.png`, `/apple-touch-icon.png`, `/og-cover.jpg`, `/downloads/*`, `/media/*.mp4`.

---

## Feature highlights

- **Design system** — reference-matched layer in `reference.css`: CSS custom properties for light/dark themes, Source Serif 4 display headings + Space Grotesk + Inter + IBM Plex Mono loaded from local WOFF2 files, animated aurora blobs, solid white/tinted surface containers matching the reference (translucent tinting only on photo overlays such as hero chips and captions), brass accent rings and tonal surfaces.
- **Tailwind CSS v4** — available as a utility layer (`src/styles/tailwind.css` + `@tailwindcss/vite`) with shared brand tokens (`amcj-forest`, `amcj-brass`, `amcj-sage`, fonts); the existing bespoke design layer is kept as plain CSS so the reference layout stays pixel-consistent.
- **Official emblem** — the real AMCJ crest (Bengali ring inscription, maroon roundel with Rod of Asclepius, gold laurel and ribbon) is shown transparently — no badge, white circle or padding — in the header, mobile drawer and footer via `BrandMark.astro`, and used for the favicon, Apple touch icon and social preview. The clean 1024 px transparent master is kept at `design/logo-source.png`; `public/logo.png` (512 px), `favicon.png`, `apple-touch-icon.png` and `og-cover.jpg` are generated from it.
- **Icons** — zero-dependency inline SVG `Icon.astro` set in a Heroicons-style 24px stroke grid (no icon font or runtime request).
- **Images** — local WebP files; the hero uses the reference campus image; inner pages use the matching campus, anatomy lab, auditorium and hospital assets. Unsplash/Fontshare can be added later, but nothing is fetched from a third party at runtime.
- **Theme** — light mode by default, dark mode toggle persisted in `localStorage` with `prefers-color-scheme` as the first-visit fallback. A tiny inline head script sets the theme before first paint to avoid flashing.
- **Navigation** — sticky frosted pill navbar, active-route/hash indicators, search and theme controls, plus a mobile drawer with focus trap.
- **Global search** — `Ctrl/Cmd + K`, `/`, or the search icon opens a modal searching 134 indexed destinations (pages, directory sections, notices, courses, departments, leaders, news, question bank, e-library, careers, gallery).
- **Moving ticker** — marquee of the latest notices with pause/resume, hover pause, and a static scrollable fallback under `prefers-reduced-motion`.
- **Motion** — Astro `ClientRouter` page transitions, brass scroll-progress bar, a live fluid-wave canvas over the hero photo, gentle Ken Burns drift with pause/play control, IntersectionObserver scroll reveals, and ambient drifting aurora glows. All motion respects `prefers-reduced-motion`.
- **Notices** — live search, category filter, sort (newest / oldest / title), bookmark persistence, modal reader, print stylesheet, and downloadable text copies.
- **Application desk** — 3-step form with per-step validation, `localStorage` draft autosave/restore, summary review, consent, generated reference receipt, download/print and start-over flow.
- **Media** — gallery filters, lightbox with prev/next buttons + arrow keys, locally hosted MP4 reels in a modal player, and downloadable MP4s.
- **Accessibility** — skip link, semantic landmarks, ARIA tab/tabpanel patterns with keyboard navigation, focus trapping and restoration in dialogs, visible focus outlines, inline validation with `aria-invalid` and live errors, reduced-motion support, print styles and responsive layouts from 360 px upwards.

---

## Project structure

```text
amcj-portal/
├─ astro.config.mjs        # Static output, SITE_URL, Tailwind Vite plugin, sitemap, passthrough image service
├─ GUIDE.md                # Beginner guide: GitHub version control + Cloudflare Pages hosting
├─ design/logo-source.png  # Transparent 1024 px master emblem (not published to the site)
├─ .node-version           # Node 20 for Cloudflare Pages / CI
├─ .github/workflows/ci.yml # Runs npm ci, check and build on every push / PR
├─ public/
│  ├─ _headers             # Security + cache headers for Cloudflare Pages / Netlify
│  ├─ downloads/           # Prospectus, checklist, programme overview, .ics
│  ├─ media/               # Locally generated MP4 reels
│  ├─ logo.png, favicon.png, apple-touch-icon.png, og-cover.jpg
├─ src/
│  ├─ assets/
│  │  ├─ fonts/            # Source Serif 4, Inter, Space Grotesk, IBM Plex Mono (latin WOFF2)
│  │  └─ images/           # Pre-optimised WebP photos + typed index
│  ├─ components/          # Header, Footer, BrandMark, Ticker, PageHero, SectionHeading, Icon
│  ├─ data/site.ts         # Single source of truth: nav, notices, courses, papers,
│  │                       # departments, leaders, events, careers, legal, directory, search index
│  ├─ layouts/BaseLayout.astro
│  ├─ pages/               # index, about, academics, notices, hospital,
│  │                       # student-life, media, directory, 404, robots.txt.ts
│  ├─ scripts/app.ts       # All progressive enhancement, no runtime dependencies
│  └─ styles/                # tailwind.css utility layer + global.css base + reference.css design layer
└─ package.json
```

### Content and data source

- Institutional facts, governance composition, leadership names, contact details, photos and notice titles are drawn from the Stitch design package and public pages of **amcj.edu.bd** (history, mission & vision, at a glance, board of trustees, governing body, college administration, academic council, notice archive).
- Notification and news bodies are plain-language summaries written for this portal, not official circular text. Two archive news cards (hospital complex in focus, Victory Day observance) use “2026” / “Archive” / “December 2025” labels because the brief does not give exact dates; treat all demo news as illustrative and verify with official channels.
- Question bank entries are clearly labelled **curated revision prompts**, not official BUP question papers.
- JAMCJ entries describe **focus areas and author guidance**, not specific published articles.
- International fee (`USD 42,000` five-year tuition & hostel package) and all admission/recruitment/legal summaries are marked **indicative** or **demonstration**. Update `src/data/site.ts` when official details change.

### Images & fonts

- All photographs live in `src/assets/images` as pre-optimised WebP files and are rendered through `astro:assets` (`<Image />`).
- `astro.config.mjs` uses `passthroughImageService()` so the build remains portable on Android/Termux where native `sharp` binaries are unavailable. Because the source images are already compressed WebP, no runtime resizing is required; swap to Astro's default Sharp service on a standard server if you want automatic `srcset` generation.
- Fonts are local WOFF2 files under `src/assets/fonts` (SIL Open Font License) and loaded via `@font-face` — no Google Fonts request is made at runtime.
- Video reels in `public/media` were generated locally from the campus/event photography and contain no third-party footage.
- The illustrative map on the About page is inline SVG (no iframe or tile requests).

---

## Deployment

Build command: `npm run build` · Publish/output directory: `dist` · Node 20+ recommended.

`site` in `astro.config.mjs` reads the `SITE_URL` environment variable (default `https://amcj-portal.pages.dev`). Set `SITE_URL` to your real URL so canonical links, Open Graph tags, sitemap and the generated `robots.txt` all match where the site is hosted.

### Cloudflare Pages (recommended — free, no card)

1. Push this project to its own GitHub repository (see [`GUIDE.md`](./GUIDE.md), Parts 1–3).
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → select the repo.
3. Build command `npm run build`, build output directory `dist`, framework preset `Astro`.
4. Environment variables: `NODE_VERSION=20` and `SITE_URL=https://your-project.pages.dev` (or your custom domain).
5. Save and Deploy. Every later `git push` to `main` auto-deploys; other branches get preview URLs.
6. `public/_headers` adds security and cache headers automatically on Cloudflare Pages.

The full beginner walkthrough, including GitHub tokens and troubleshooting, is in [`GUIDE.md`](./GUIDE.md).

### Netlify

`netlify.toml` is included:

```toml
[build]
  command = "npm run build"
  publish = "dist"
```

Connect the repository, or drag-and-drop the `dist/` folder into Netlify Drop.

### Vercel

`vercel.json` is included with `framework: "astro"`, `buildCommand: "npm run build"` and `outputDirectory: "dist"`. Import the repository and deploy — no environment variables are required.

### GitHub Pages

1. Set `site` in `astro.config.mjs` to your Pages URL and add `base: '/<repo-name>'` if deploying to a project site (e.g. `https://user.github.io/amcj-portal`). Internal links use root-relative paths, so a project-site `base` would also need prefixing or a custom domain; a user/organisation site or custom domain works without changes.
2. Build with `npm run build` and publish `dist/` using `actions/deploy-pages` or the `gh-pages` branch. Add a `.nojekyll` file (or use Pages' artifact deployment) so `_astro/` is served.
3. For a custom domain, set `site` to that domain and adjust `Sitemap:` in `public/robots.txt`.

### Any static host

Upload the contents of `dist/` to Cloudflare Pages, S3 + CloudFront, nginx, Apache, Firebase Hosting, etc. All routes are pre-rendered as `route/index.html`; configure a 404 fallback to `/404.html`.

### Before going live

- Set `SITE_URL` in your host's environment to the real deployment URL (or change the default in `astro.config.mjs`). `robots.txt` is generated automatically at build time.
- Replace demonstration texts/data in `src/data/site.ts`, `public/downloads/*` and the embed/OG image as needed.
- Wire forms to a real endpoint if you want actual delivery (currently intentionally local-only).

---

## Notes on data handling

- `localStorage` keys used: `amcj-theme`, `amcj-notice-bookmarks`, `amcj-checklist`, `amcj-draft-contact`, `amcj-draft-alumni`, `amcj-draft-application`.
- No cookies, analytics, trackers or third-party scripts are loaded. External links (Facebook, YouTube, amcj.edu.bd, Google Maps) open only when clicked.
- Clearing browser storage removes all locally saved drafts, bookmarks and checklist progress.

## Credits

- Design language & content brief: Stitch design package / front-page reference for AMCJ.
- Reference hero campus image: supplied with the front-page reference; additional campus/hospital, leadership and event photographs: public pages of [amcj.edu.bd](https://amcj.edu.bd).
- Official AMCJ emblem: transparent master supplied for this project (`design/logo-source.png`); derived favicon, Apple touch icon and social cover are generated from it.
- Fonts: Source Serif 4, Inter, Space Grotesk and IBM Plex Mono (SIL Open Font License), self-hosted as local WOFF2 files.
- Icons: custom inline SVG set following the Heroicons 24px outline style.
- Built with [Astro](https://astro.build) and `@astrojs/sitemap`.
