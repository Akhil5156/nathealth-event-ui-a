# /v7: the 2027 Annual Summit site

`/v7` holds the live inner pages (about, speakers, event, news, contact). The live landing page is `/` (app/v8, see nathealth-v8.md); the /v7 landing page is an earlier version. It combines both Evenza home pages (evenzax/index.html and index-2.html) in our own code, in blue, around the 13th Arogya Bharat Summit 2027 and the One NATHEALTH Community. No template images are shipped.

## Pages
| Route | Template page | Content |
|---|---|---|
| `/v7` | index.html + index-2.html | 2027 summit, schedule banner, sponsors, community, speakers, sponsor videos, countdown, FAQ |
| `/v7/about` | about.html | about-us, become-a-member |
| `/v7/speakers`, `/v7/speakers/[slug]` | team.html, team-details.html | 2027 line-up: Speakers, Experts, Special Invitees, all placeholders until confirmed (`/v7/experts` redirects here) |
| `/v7/event` | event.html + gallery.html | events by year, then the photo gallery. Heading is "Events" only; no pricing (user request) |
| `/v7/news` | news-grid.html | "In The News" headlines and recent events; not in the nav |
| `/v7/contact` | contact.html | the Show Interest form |

## Code
- `app/v7/data.ts`: all content, with the source of each block. Change the summit date, sponsors, speakers, events and FAQ here only.
- `app/v7/Header.tsx`: header, search and mobile menu. `app/v7/shared.tsx`: titles, buttons, footer, page frame. `app/v7/sections/`: home sections.
- `app/v7/submit.ts`: both forms. Posts JSON to `NEXT_PUBLIC_INTEREST_ENDPOINT`, or opens the visitor's mail app when it is not set.
- `app/v7/responsive.css`: header and large-screen rules.

## Decisions (user, 2026-12-15)
- Must present well on large screens and phones. Body container widens at 1700px; from 2200px `zoom` scales header, main and footer, so never use vh/vw for text or fixed heights.
- Header uses the template's wide containers (1536/1621px). The logo is always the original artwork in its own red and dark blue, never recoloured (user, 2026-12-15, after trying white and bright blue). Use `nathealth-logo.webp` as it is everywhere (byte-identical to nathealthindia.org/wp-content/uploads/2022/08/nathealth-logo.webp): no recolour, outline, filter, or anything white behind it, also on the dark header and footer. The user insisted after trying every alternative, knowing the dark blue is faint on navy.
- Dr. Sangita Reddy's photo is removed from the hero. 
- "Become a Member" is no longer the main action: every main button is Show Interest.
- The template's testimonials are the sponsors' videos from the 12th summit.
- Colour: blue `--theme` #2563EB, logo red `--accent` #E21E26 on small details only.

- **No wrong photo beside any text** (user, 2026-12-15; the clients are senior and non-technical). Nobody is confirmed for 2027, so people are labelled placeholders ("Speaker 01", "To be announced"). Pictures are neutral illustrations (`public/images/generic`, `art()` in data.ts). Real photos appear only in the two galleries, titled "11th Annual Summit, March 2025", with scene-only captions, and in the sponsor videos of the 12th summit.
- Motion follows the template's main.js and main.css timings, including eased wheel scrolling (`useSmoothWheel.ts`). Exception: buttons fill logo red on hover.

- **Summit name**: always exactly "13th Annual Arogya Bharat Summit" (user, 2026-12-17): `SUMMIT.name` in data.ts. No "NATHEALTH" or "2027" inside it.

## To confirm with NATHEALTH before launch
- **Summit date**: 12–13 April 2027 (user, 2026-12-17), shown without a "tentative" label; it replaces the earlier working date of 25 March 2027. It drives the countdown. Venue and timings are "to be announced". Set `SUMMIT` in data.ts (and `EVENT_START`/`DATE_*` in app/v5/V5Page.tsx for the older designs).
- **Sponsor logos**: copied from one.nathealthindia.org/sponsored/, a members' page marked confidential. Confirm they may be shown publicly, and whether sponsors approve use on a 2027 page.
- **FAQ**: nathealthindia.org publishes none. The answers restate facts from their site and the community portal.
- **Leadership**: the five confirmed leaders on `/v7/about` are `leaders` in data.ts, President first; photos load directly from nathealthindia.org, as the user asked, so they break if moved there. Hover is a gentle zoom, not the template's blur-wipe, which the user rejected on these photos.
- **Line-up**: fill in `lineup` in data.ts as people confirm (name, role, org, photo, about).
- **Sponsor videos**: stills, names and roles come from the 12th summit videos (roles as of March 2026).
- **Gallery**: photos of the 11th and 12th summits (user request, 2026-12-16), mostly posed groups. 12th summit photos came from NATHEALTH's Kwikpic gallery. Set `galleryPhotos` in data.ts: first 8 show on the landing page, all 15 on the events page.
- **2024 session titles** are gallery headings on the 2024 page; the 2023 page repeats the same list, so check them.
- **Phone**: shows 000000000 until a real number is given.
- **12th summit topics** come from the pre-event press release, not a final agenda.

## Social links (confirmed by the user)
Facebook https://www.facebook.com/nathealthindia, X https://x.com/nathealthindia, LinkedIn https://www.linkedin.com/company/nathealthindia/, YouTube https://www.youtube.com/@nathealthindia. In `app/v7/social.ts`.

## 13th summit logo (2026-12-17)
`public/images/summit-2027/logo-13th-summit.webp` (`SUMMIT_LOGO` in data.ts) is NATHEALTH's approved 13th summit logo, sent by the user on 2026-12-17 and cropped to its white band (1587x788). Use it as it is. It replaced our earlier redrawing (SVG and generator deleted). It has a white background, so it is used only on white: the header on every /v7 and /v8 page (user, 2026-12-17: it replaced the NATHEALTH logo there; 62px tall, 46px on phones; on the dark inner-page header its white background shows as a small rounded badge), the landing page's "Upcoming Annual Summit" block and the preloader (inside the template's normal 180px ring; the user found a 380px ring too big). The footer keeps the plain NATHEALTH logo.
