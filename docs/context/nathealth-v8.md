# /v8: the landing page in the user's section order

The previous landing page (replaced at `/` by app/vnext on 2026-12-29, now at `/v8`). It was served at `/` (user, 2026-12-17: "move it to main domain, no /v8 in the address"). Code is in app/v8/, rendered by app/page.tsx; `/v8` redirects to `/` (next.config.ts). Inner pages (about, speakers, events, news, contact) are still /v7's and keep their /v7/... addresses; every logo, Home and Back to Home link points to `/`. The old /v7 landing page stays reachable as an earlier version.

## Order (user)
Hero with countdown, About NATHEALTH (the /v7 about section, `sections/AboutNat.tsx`, user 2026-12-17), Schedule & Agenda, Our Vision & Mission (moved below the agenda, user 2026-12-17), Speakers, Sponsors, Leaders' Videos, Gallery, FAQ; then the newsletter CTA and footer.

## Decisions
- Hero background: the user's photo of the hall at the 12th summit (2026), `public/images/summit-2026/hero-hall.webp` (2560px) and `hero-hall-m.webp` (1280px, phones), captioned "Photo: 12th Annual Arogya Bharat Summit, New Delhi, 2026". A layered navy wash (deep at top and bottom, lighter in the middle), a slow settle-in zoom (off with reduced motion), and "13th" in logo red. The stage screen in the photo shows the 12th summit's guest of honour, Smt Punya Salila Srivastava, faintly behind the title.
- Colours: /v7's blue (user, 2026-12-17). Evenza's purple palette (#734BDF) was tried and reverted; only the agenda's white background was kept.
- No contact strip (address, phone, email) above the header (`topbar={false}`); the white pill header sits 24px from the top.
- Hero and agenda follow Evenza's other home page (demo.awaikenthemes.com/evenza): centred title, "Explore Agenda" and "Watch Video" (opens the 2024 summit film in a modal), then a countdown in four glass boxes under "The 13th Summit Begins In". Countdown runs to `SUMMIT.start`.
- Agenda (`app/v8/agenda.ts`) is PROVISIONAL: two days, sessions built from the five 2026–27 strategic pillars and the 12th summit's topics, timings in the style of earlier editions. The page says "Provisional agenda". Replace it with NATHEALTH's agenda when released.
- Leaders' Videos is /v7's `Stories` (12th summit sponsor videos) with a new title. Gallery (labelled "Gallery", not "Media", user 2026-12-17) is the 8-photo gallery plus the press logo slider.
