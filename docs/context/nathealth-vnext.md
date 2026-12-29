# The live landing page at `/` (app/vnext): subtle and clean

Built 2026-12-24 at the user's request: take the best of v1–v8 and the old WordPress one-pager (Elementor + Essential Addons: basic section structure, the animation does the work), but quieter. The user's notes: the v7/v8 sections had grown too large and looked over-worked; wanted a subtle, clean UI with good scroll animation and a pointer effect. On 2026-12-29 the user asked for it on nathealth-event.vercel.app as the first version, so it is now served at `/` (app/page.tsx). `/vnext` redirects to `/`; the previous landing page (app/v8) is still at `/v8` and is blocked from search engines.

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
- Inner pages (/v7/about etc.) still use the v7 look; the vnext header and footer link to them.

## Content update, 2026-12-29 (copy and shared Drive folders from the user)
- **About**: the user's own text, verbatim. "About NATHEALTH" (two paragraphs) then "About the Annual Arogya Bharat Summit" with the theme "One World. Better Health. Shared Future: Connecting Innovation, Investment and Partnerships for Global Health." and its four paragraphs plus the closing line. The hero shows "One World. Better Health. Shared Future." under the title. The summit's name is still exactly `SUMMIT.name`; the body copy says "13th NATHEALTH Annual Arogya Bharat Summit 2027" as the user wrote it.
- **Agenda**: session names only, no times, no descriptions (user). The two days and their dates stay; names are still the provisional ones in `app/v8/agenda.ts`.
- **Speakers** (`app/vnext/speakers.ts`): the 12th summit's speakers (user: "use the speakers details from the 12th summit"), 52 people in two tabs, from the "Session Speakers" Drive folder (drive.google.com/drive/folders/1CnJ2Ydmi5Ze7UKvlHoH5xITfy0-mqwUa). Names and photos are the folder's files; roles come from the profile documents and the summit's own speaker cards in that folder. Portraits are in `public/images/speakers-12th/` (560x700 webp). Seven government-speaker JPEGs were stored upside down in Drive and were rotated. No photo in the folder for Varun Khanna, Dr. Vishal Goyal (card with text only), Shobha Mishra Ghosh and Mohit Khullar: initials show. Himanshu Baid's photo is the existing `public/images/leaders/himanshu-baid.jpg`. Roles that the folder does not state are left short (Amit Singh: "Yatharth Group"; Prabhdeep Singh: "Red Health"; Nitish Agarwal: "Indium Capital"). The page says the 2027 line-up is still to be announced.
- **Leader's Voice** (`app/vnext/voices.ts`): 34 videos from the "Member Videos" Drive folder (drive.google.com/drive/folders/1AVj9BwqkmjR-OTkgrGUFnYFZL2bRswYU), shown as name cards that open the Drive viewer. The files are about 370 MB each, and Drive's own thumbnails are only the NATHEALTH intro frame, so there are no person stills; roles are not in the folder. To get stills, supply one frame per video or upload the videos to YouTube.
- Replaced: the old "Leaders' videos" (12th summit sponsor videos on YouTube) section.
- Logos: the message named logos but none were attached (the Drive folders hold none except a Gates Foundation logo zip in "Gates Foundation_AI", not used yet).
