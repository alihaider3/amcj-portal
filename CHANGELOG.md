# AMCJ Portal — Version History

## v24.0 — Dedicated Journal & Magazine page
**Date:** 28 December 2026

### Added
- **New `/publications/` page ("Journal, Magazine & Publications")** with:
  - Hero introducing JAMCJ and the annual College Magazine, with quick highlight strip.
  - **JAMCJ section:** about the journal, 3 focus-area cards with detail modals/downloads, and 6 manuscript categories.
  - **Author guidelines:** 6-step submission process, manuscript checklist, mentoring/IERB support and downloadable author guidelines.
  - **College Magazine section:** 6 magazine sections, contribution guidance, 4-step annual cycle and downloadable contributor guide.
  - **Related resources:** 6 cards linking research/IERB, e-library, question bank, medical media, photo gallery and academics JAMCJ tab.
  - **Editorial desk CTA** with email contact and demo disclaimer.
- Added `public/downloads/amcj-jamcj-author-guidelines.txt` and `amcj-college-magazine-contributor-guide.txt`.
- Added the page to footer Explore, mobile drawer, search index and directory; updated links from the home JAMCJ card, academics JAMCJ tab, student-life publications card and directory entries.

### Verified
- Layout/overflow audit all 10 pages at 320–1280px: **0 issues**.
- Journal and resource detail modals open correctly; download links resolve.
- `npm run check`: 0 errors, 0 warnings, 0 hints · build: 10 pages.

---

## v23.5 — Under-construction status on teaching hospital & department cards
**Date:** 28 December 2026

### Changes
- **Home teaching hospital card:** added an "Under Construction" badge, appended "(under construction)" to the heading, and added a sentence noting the 500-bedded complex is currently under construction.
- **Hospital page:** added "Under Construction" badges to all 4 hospital ward cards and all 11 department cards (with wrapping tag layout), and marked the overview section, department section description, hero lead and CTA band as under construction.
- **About page:** marked the campus infrastructure description/paragraph as "(under construction)".
- Build output contains 15 "Under Construction" badges on the hospital page.

### Verified
- `npm run check`: 0 errors, 0 warnings, 0 hints · build: 9 pages.

---

## v23.4 — Motto removed, hospital under-construction status & borderless hero/cards
**Date:** 28 December 2026

### Changes
- **Motto removed:** deleted the "Motto: Towards Excellence" pill from the home hero and the Motto card from the About history section. The hero reel controls now sit cleanly at the top-right with no empty space.
- **Hospital status:** the 500-bedded hospital is now labelled **(under construction)** in the home "At a Glance" clinical training card, About institutional facts and history timeline, Hospital page hero/meta description, and search/navigation descriptions.
- **Cleaner cards:** removed the thin edge border from the home hero card, inner-page hero cards and the "At a Glance" cards (kept the glass fill, radius and soft shadow).

### Verified
- No "Motto" labels remain in the built pages.
- `npm run check`: 0 errors, 0 warnings, 0 hints · build: 9 pages.

---

## v23.3 — Contact icons & map overlay fixes
**Date:** 28 December 2026

### Fixes (About page contact section)
- **Contact icons are now centered** in their tiles on phone and desktop. A generic `.contact-item span { display: block }` rule was overriding the icon tile's grid centering, pushing the map-pin, phone, mail and clock icons to the top-left corner. Added a dedicated `.contact-item > .icon-tile` rule; measured icon offset is now exactly `0, 0` at every width.
- **"Open in Maps" no longer blocks the map.** The label card is now a slim frosted bar pinned to the bottom edge, and the map illustration fills the card (`preserveAspectRatio="slice"`). On phones the bar is a single compact row (~52px, about 22% of the map instead of covering most of it), with the subtitle hidden under 480px so the map stays visible at 320px too.

### Verified
- Contact icon centers: `dx 0, dy 0` on mobile, desktop and dark mode.
- Map card 240px tall; label bar 52px at 320/360/390px (22% coverage), no horizontal overflow.
- Layout audit all 9 pages 320–1280px: **0 issues** · `npm run check`: 0 errors · build: 9 pages.

---

## v23.2 — Menu & ticker fixes
**Date:** 28 December 2026

Fixed three real-device bugs found with Chromium touch hit-testing.

### Problems & fixes
- **Menu wouldn't close on re-tap:** the open dropdown overlay (full-screen fixed container) covered the header, so taps on the ☰ button landed on the overlay instead of the button. The overlay container now ignores pointer events on mobile — only the visible backdrop and panel take taps — so the menu button works as a proper open/close toggle. Verified with physical touch coordinates.
- **Ticker pause/start unreliable:** the old CSS paused on hover, so after tapping pause the ticker stayed frozen even when "resumed" (the state shown didn't match the motion). Now there's a single source of truth: the button toggles pause (track stops/starts exactly, icon + label sync), and hovering/focusing the ticker only pauses **temporarily** without changing the button state.
- **Cluttered notice icons:** the raw `•` bullets and a competing pulsing dark dot made the moving ticker look noisy. Each notice now has a small static brass **N** badge, clean spacing, and the pause/play button is a proper 44px glass touch target.

### Verified
- Physical touch taps: menu opens, re-tap closes, rapid double-tap toggles correctly; ticker pauses and resumes with matching icon/aria state.
- Layout audit across all 9 pages at 320–1280px: **0 issues**. Interactions (search, theme, tabs) still pass.
- `npm run check`: **0 errors**. Build: **9 pages**.

---

## v23.1 — Glass Aurora refinements (footer, filters & menu)
**Date:** 28 December 2026

Follow-up to v23 with three requested fixes.

### What changed
- **Smaller footer:** compacted paddings, gaps, font sizes and the brand block on every breakpoint. Footer height went from **410px → 337px** on desktop and **1173px → 721px** on mobile (brand row on top, link columns side by side in 2 columns, contact row below).
- **Animated category filters:** switching category (notices, departments, events, gallery, question bank, e-library, home notice board, directory) now plays a staggered fade-up entrance (`filterIn`, 45ms per card) on every visible card. The active filter pill animates in a frosted glass pill bar. Respects reduced-motion.
- **New mobile menu:** the menu now drops down **below the moving notice ticker** (instead of a right-side drawer), as a frosted glass panel with links in **2 columns on phones and 3 columns on tablets**, staggered link entrance, Search/Theme tools and the Foreign Student Desk CTA. Escape, backdrop tap and link clicks close it.

### Verified
- Layout audit across all 9 pages at 320–1280px: **0 overflow/clipping issues**.
- Filter audit: counts unchanged (departments 17→9/10/9/7, notices 6→3/2/1, gallery, papers, events all correct) with the animation playing.
- Real-browser checks: dropdown opens below header at 390px (2 cols) and 768px (3 cols), Escape closes, drawer/search/theme/phase tabs all still pass.
- `npm run check`: **0 errors, 0 warnings, 0 hints**. Build: **9 pages**.

---

## v23 — Glass Aurora Edition
**Date:** 28 December 2026

Redesigned the whole portal to match the supplied glass demo: green fog backdrop, frosted glass cards, deep dark panels and a cleaner layout on phone and desktop.

### What changed
- **Green fog backdrop:** animated sage/olive/forest fog blobs and soft mist behind every page, clearly visible through the frosted surfaces.
- **Glass cards everywhere:** hero stat cards, syllabus panel, media card, notice board, leader cards, hospital band and inner-page cards now use translucent frosted glass (`rgba(255,255,255,.62)` + blur) with white glass borders, soft green shadows, hover lift and a pointer-follow spotlight.
- **Glass header & ticker:** the floating rounded navbar and notice ticker use frosted glass instead of solid white bars.
- **Black + green fog dark mode:** near-black background with stronger green fog blobs and dark frosted glass cards, while keeping the deep green footer and admissions panels.
- **Cleaner navigation:** desktop navbar reduced to the demo's 5 links (About, MBBS Syllabus, Notices, Hospital, Events). Departments, Contact, Student Life, Media & Alumni and All pages are available in the drawer and footer.
- **Cleaner mobile header:** only the emblem/brand and menu button remain in the header. Search and Theme moved into the mobile drawer.
- **Interactions & polish:**
  - Opening Search from the mobile drawer now closes the drawer and keeps the page scroll lock correct.
  - Reveal animations use separate `translate`/`scale` properties so card hover lifts animate smoothly.
  - Card spotlight follows the pointer on desktop.
- **Documentation:** updated the README visual description and added this changelog + `VERSION` file; git tag `v23`.

### Verified
- Layout audit across all 9 pages at 320, 360, 390, 414, 768, 1024 and 1280px: **0 overflow/clipping issues**.
- Real-browser checks passed: drawer open/close, theme toggle (header + drawer), search open/filter/close, header hide/show on scroll, curriculum phase tabs, card spotlight.
- `npm run check`: **0 errors, 0 warnings, 0 hints**.
- `npm run build`: **9 pages**.
- Header fits cleanly from 320px to 1920px.

### How to roll back
```bash
git revert v23
git push origin main
```

---

## Previous commits (before v23)
- `2f4ab99` — Fixed responsive overflow in the header, academics phase media and CTA bands (all 9 pages audited at 320–1280px).
- `a3ea9d1` — Fixed broken interactions and added modern scroll/menu animations.
- `7ac748c` — Reapplied the transparent emblem logo and responsive UI fixes.
