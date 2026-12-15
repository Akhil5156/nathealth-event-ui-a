# Design references

Sites to take design cues from for the NATHEALTH event landing page. Researched 2026-12-14.

Caveat: these were read as rendered text, not CSS. Font families, hex colours and animation-library imports are **not confirmed** for any site. Check them in a browser's DevTools before copying exact values.

## 1. Hyperiux Vault: https://vault.hyperiux.com
A store of React/Next.js motion components. **Borrow its motion feel.**
- Stack it names: GSAP, Lenis (smooth scroll), Three.js, Motion.
- Sections: hero (video poster, headline, 2 CTAs) → tool-logo strip → feature block next to a live demo → scroll-effect cards in a 2x2 grid → pricing → FAQ → closing CTA.
- Copy tone: plain and confident, e.g. "Motion identity, not decoration."
- Worth taking:
  - Motion that feels deliberate: tuned easing (expo/smooth) and staggered reveals.
  - Paired primary and secondary CTAs.
  - A logo strip as social proof (it may be a marquee; that part is inferred).
  - A reduced-motion fallback and a mobile fallback.

## 2. Elena Voss template: https://onepagelove.com/elena-voss
A one-page portfolio template, built with GSAP, Next.js and Tailwind. Live demo: https://vault.hyperiux.com/template-demo/elenavoss. **Borrow its typography and layout.**
- Showcase description: "minimal design and bold typography."
- Sections: full-bleed hero image with an overlaid headline → image grid → work list → numbered "Why" block → service cards → awards row → client logo wall → testimonials → FAQ accordion → dark footer CTA.
- Nav: logo plus a single "Get in Touch" pill.
- Worth taking:
  - Large display type over full-bleed imagery.
  - A numbered 3-point block.
  - A list with discipline subtitles (e.g. "Photography • Art Direction").
  - A FAQ accordion.
  - A dark closing CTA section.

## 3. Prax Summit: https://www.praxsummit.com/
An AI × Healthcare summit site built on Next.js. It is the closest match in domain. **Borrow its event-page structure.** The page covers Prax 2025 (Sept 10–11, 2025, NYC), so it now reads as a past-event archive.
- Sections: hero with a date/location bar and a ticket CTA → intro with an organiser credit → sponsor logo row → stats row → recap photo carousel ("1 / 19") → attributed testimonials → speaker cards → two-day agenda with times → footer.
- Imagery: candid event photos with captions.
- CTA "Get your tickets →" appears in the hero and again mid-page.
- Worth taking:
  - Date and location directly under the hero headline.
  - Speaker cards showing name, title and company.
  - A time-stamped agenda that credits moderators and panelists.
  - A repeated ticket CTA.

## How these map to our page
| Area | Primary reference |
|---|---|
| Information architecture (event sections) | Prax Summit |
| Typography, whitespace, hero composition | Elena Voss |
| Motion: scroll reveals, easing, stagger | Hyperiux Vault |

Project rules that override the references (see README):
- No fabricated stats.
- No unapproved speaker names or photos.
- Sponsor marks stay placeholders until official logos arrive.

## Implemented (2026-12-14), in `app/page.tsx` + `app/globals.css`
- **Type:** Manrope 800 for display, with tight tracking. Instrument Serif italic is used for accent words (`<em>`). DM Sans for body text.
- **Hero (Elena Voss + Prax):**
  - Full-bleed photo with a dark gradient overlay.
  - Oversized headline that reveals line by line through a mask.
  - Date and location bar, a short intro line and paired CTAs below the headline.
- **Motion (Vault):**
  - Expo-out easing `[0.16, 1, 0.3, 1]` everywhere.
  - `SplitHeading` reveals headings line by line, with a stagger.
  - Hero zooms and fades on scroll.
  - Partner marquee.
  - The theme rows fill with colour on hover.
  - `MotionConfig reducedMotion="user"` plus CSS reduced-motion overrides.
- **Sections:** hero → partner marquee → statement + 3 numbered pillars → focus-area list → carousel with a "01 / 04" counter → NATHEALTH Speaks (dark) → sponsor grid → FAQ accordion → dark closing CTA with the footer.
- **Not adopted:**
  - Lenis smooth scroll, to avoid adding a dependency.
  - A speaker grid and a timed agenda, because no approved speakers or schedule exist yet (README rule).
- **Vault card style (from a user screenshot, 2026-12-14):**
  - Used for the 3 pillars, in a `.pillars-band` section.
  - Near-black background (#111) with a dot grid.
  - Tall cards with a 6px orange top bar, an orange line icon (lucide, stroke 1.25), a medium-weight large title and body text pushed to the bottom.
  - Cards stepped 0 / 96 / 192px on desktop; stacked on mobile.

## Event photography (2026-12-14)
- All stock photos have been replaced with real photos from the 11th NATHEALTH Annual Arogya Bharat Summit 2025. Source page: https://nathealthindia.org/etn/annual-summit-2025/. The originals are `wp-content/uploads/2025/05/OMP_xxxx(-scaled).webp`; there are about 55 more there.
- They are saved locally in `public/images/summit-2025/`:
  - hero-hall (OMP_0178)
  - panel (OMP_0510)
  - audience (OMP_0181)
  - opening-address (OMP_0145)
  - award (OMP_0359)
  - speaker (OMP_0322; shows Mr. Rajib Sen of NITI Aayog)
- Client approval for using these photos is still pending.

## Scroll-driven motion, copied from vault.hyperiux.com (2026-12-14)
Inspected live in the browser. Vault runs on Lenis plus a bundled GSAP. We copy it with **Lenis + Framer Motion** and no GSAP.

| Vault effect | How we did it |
|---|---|
| Lenis smooth scroll (the `html.lenis` class) | `<ReactLenis root options={{ anchors: true }} />` in `app/layout.tsx`. It respects reduced-motion by default. `html{scroll-behavior:smooth}` was removed, and body uses `overflow-x: clip` instead of `hidden`, because `hidden` breaks `position: sticky`. |
| Use-case cards: a 250vh wrapper with a `sticky top-0 h-screen` panel; the card row is scrubbed from translateX 20% to -38% | `PillarsScroller`: `.pillars-scroll` (260vh) holds `.pillars-sticky`. `useScroll({ offset: ["start end", "end end"] })` maps progress to x, from 50% of the viewport width to `innerWidth - track.scrollWidth`. On mobile there's no pinning and the cards stack. |
| Word-by-word heading reveal (inline-block word spans) | `SplitHeading` splits each line into masked words with a stagger of 0.06s. Words wrapped in `*asterisks*` render as the italic serif accent. |
| Logo strip reacting to scroll speed | `Marquee`: drifts at 1.5%/s, and `useVelocity(scrollY)` makes it speed up and reverse direction with scroll. It stops under reduced motion. |
| Content fading up on enter | The existing `Reveal`. |

Testing tip: Lenis overrides scripted `window.scrollTo`. Send synthetic `WheelEvent`s to scroll in automated checks.

## Hero comparison: `/` vs `/v2` (2026-12-14)
- The page body lives in `app/LandingPage.tsx`. `app/page.tsx` renders `<LandingPage />` (dark photo hero); `app/v2/page.tsx` renders `<LandingPage heroVariant="ribbons" />`.
- The `/v2` hero recreates the background of the client's 2025 summit key visual:
  - Light lavender gradient.
  - Glossy SVG ribbon waves in purple, orange, pink and green (`HeroRibbons`), with scroll parallax.
  - Dark text, with "moves forward." in purple.
  - A frosted-glass card for the date and CTAs.
- Styles are under `.hero-light` / `.v-ribbons` in `globals.css`. After the client picks one, delete the other variant.
- **Use-case cards, second pass (measured again on Vault on 2026-12-14):**
  - Vault's cards are not permanently stepped. While the panel is pinned, the row slides from 20% to its end, and each card rises from `translateY(37vw)` to 0, staggered.
  - In our code: `PillarCard` with `RISE=0.4` and `STAGGER=0.22` of the pin progress, using `offset ["start start","end end"]`.
  - Icons use Vault's `#ff8400 → #ff4100` gradient through `color="url(#pillar-grad)"`.
- **Pillars section, third pass (2026-12-14):**
  - Fixed an empty dark screen: the heading now sits inside the pinned panel, and the right side has an intro line, a "01 / 03" counter and an orange progress bar.
  - Everything runs on one timeline, `useScroll offset ["start end","end end"]`:
    - Cards rise from CARD_START=0.28, staggered by 0.14, each over 0.24, so card 01 is half up when the panel pins at 0.4.
    - The row slides from 0.4 to 0.8.
    - The heading dims to 25% between 0.7 and 0.85.
- **/v3: the client's 2025 summit mockup (2026-12-14).**
  - Built faithfully from the client's landing mockup: light purple theme, Outfit font, multicolour "11th NATHEALTH / Annual Arogya Bharat Summit 2025" title, ribbon background reused from /v2.
  - Sections: About (with video card), Focus Areas (scrollable tinted cards), Past Events (fanned photo strip).
  - The user asked for these changes:
    - The hero shows no people. It uses an illustrated SVG of the summit tree emblem: a purple hand, golden-angle leaves, and the "Collaboration. Integration. Reimagination." arc.
    - The stats strip (500+ delegates, etc.) was removed.
  - The date (12–13 February 2025) and venue come from the mockup and need confirming.
  - Code is in `app/v3/V3Page.tsx`. Styles are in `app/v3/v3.css`, scoped under `.v3`.
