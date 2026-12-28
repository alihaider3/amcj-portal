# AMCJ Portal — Version History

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
