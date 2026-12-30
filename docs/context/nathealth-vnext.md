# /vnext (NOT the live page; the live page is app/v8 at `/`): the next landing page (subtle and clean)

Built 2026-12-24 at the user's request: take the best of v1–v8 and the old WordPress one-pager (Elementor + Essential Addons: basic section structure, the animation does the work), but quieter. The user's notes: the v7/v8 sections had grown too large and looked over-worked; wanted a subtle, clean UI with good scroll animation and a pointer effect. `/vnext` is a review route (noindex, listed in robots.ts); it does not replace `/` until the user says so.

## Code (app/vnext)
- `VNextPage.tsx`: every section. Content is NOT copied: it comes from `app/v7/data.ts` (summit, sponsors, videos, FAQ, social) and `app/v8/agenda.ts`, so one edit updates `/` and `/vnext`.
- `motion.tsx`: the motion kit. `Reveal` (fade + 24px rise), `Words` (masked word-by-word heading, `*word*` = serif italic), `Scrub` (paragraph fills in word by word with scroll), `Parallax` (image drifts and unclips), `Magnetic` (buttons lean to the pointer), `Cursor` (red dot + trailing ring; ring grows on links, shows a label over `data-cursor="View|Play|Open"`; hidden on touch), `ProgressLine`, `Drift` (marquee that speeds up and reverses with scroll speed). One easing everywhere: expo-out `[0.16, 1, 0.3, 1]`.
- `vnext.css`: all rules under `.nx`. Reset rules use `:where(.nx)` so component classes win.
- Lenis smooth scroll is the global one in `app/layout.tsx`.

## Design decisions
- Light surfaces, one navy band per screen at most (vision, closing CTA), blue for small labels, logo red only for the pointer dot, progress line and button hover.
- Order: hero (photo + countdown) → About (scrubbed statement, 3 facts) → drifting photo band → Agenda (two day tabs, plain rows, no pictures) → Vision & Mission → Speakers (three "to be announced" cards) → Sponsors (two drifting logo rows, grey until hover) → Leaders' videos (swipeable row, YouTube modal) → Gallery (9 photos, lightbox) → FAQ → CTA → footer.
- Removed vs v8: template boxes, illustration art, the four glass countdown boxes (now one slim row), counters ring, pillars section (the agenda already carries the five pillars), press-logo slider.
- Header: white pill with the 13th summit logo (white background, so only on white, as in v7). Hides on scroll down, returns on scroll up. Footer is light so the NATHEALTH logo keeps its own colours (project rule: never recolour it, nothing white behind it).
- Still honours the v7 rules: no named person beside text unless confirmed (speaker cards are placeholders), summit name exactly `SUMMIT.name`, no invented stats (2012 founding, 12 summits held, 5 pillars all come from data.ts / the live site).

## Images (searched 2026-12-24)
- Source: official photos on nathealthindia.org/etn/annual-summit-2025/ (about 55 `OMP_xxxx` files) and the 12th summit (Kwikpic, already in `public/images/summit-2026`). Reviewed a 24-photo contact sheet of the 2025 set; most are single-person portraits, which the no-wrong-photo rule excludes.
- Added 3 scene-only wide shots to `public/images/summit-2025/`: `stage-wide` (OMP_0170), `front-row` (OMP_0173), `delegates` (OMP_0180), resized to 1800px webp.
- Client approval to use event photos is still pending (see design-references.md).
- The 12th summit ran 24–25 March 2026 at The Lalit, New Delhi (theme "True partnership towards Viksit Bharat 2047"); NATHEALTH released two reports there and Dr. Sangita Reddy became President for FY26–27 (biovoicenews.com, biospectrumindia.com, indiamedtoday.com).

## To decide
- Promote `/vnext` to `/` (move into `app/page.tsx`, drop `noindex`) or keep v8 and port pieces.
- Inner pages (/v7/about etc.) still use the v7 look; the vnext header and footer link to them.

## 2026-12-29
The user said /vnext is not wanted as the live version (the first version, app/v8, is the final design). It was briefly pushed to `/` and rolled back (revert commit a387d00). /vnext stays as a separate noindex page. The shared Drive content went into app/v8 instead (see nathealth-v8.md).
