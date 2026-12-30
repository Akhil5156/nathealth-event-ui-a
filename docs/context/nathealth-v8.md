# /v8: the landing page in the user's section order

The live landing page, served at `/` (user, 2026-12-17: "move it to main domain, no /v8 in the address"). Code is in app/v8/, rendered by app/page.tsx; `/v8` redirects to `/` (next.config.ts). Inner pages (about, speakers, events, news, contact) are still /v7's and keep their /v7/... addresses; every logo, Home and Back to Home link points to `/`. The old /v7 landing page stays reachable as an earlier version.

## Order (user)
Hero with countdown, About NATHEALTH (the /v7 about section, `sections/AboutNat.tsx`, user 2026-12-17), Schedule & Agenda, Our Vision & Mission (moved below the agenda, user 2026-12-17), Speakers, Sponsors, Leaders' Videos, Gallery, FAQ; then the newsletter CTA and footer.

## Decisions
- Hero background: the user's photo of the hall at the 12th summit (2026), `public/images/summit-2026/hero-hall.webp` (2560px) and `hero-hall-m.webp` (1280px, phones), captioned "Photo: 12th Annual Arogya Bharat Summit, New Delhi, 2026". A layered navy wash (deep at top and bottom, lighter in the middle), a slow settle-in zoom (off with reduced motion), and "13th" in logo red. The stage screen in the photo shows the 12th summit's guest of honour, Smt Punya Salila Srivastava, faintly behind the title.
- Colours: /v7's blue (user, 2026-12-17). Evenza's purple palette (#734BDF) was tried and reverted; only the agenda's white background was kept.
- No contact strip (address, phone, email) above the header (`topbar={false}`); the white pill header sits 24px from the top.
- Hero and agenda follow Evenza's other home page (demo.awaikenthemes.com/evenza): centred title, "Explore Agenda" and "Watch Video" (opens the 2024 summit film in a modal), then a countdown in four glass boxes under "The 13th Summit Begins In". Countdown runs to `SUMMIT.start`.
- Agenda (`app/v8/agenda.ts`) is PROVISIONAL: two days, sessions built from the five 2026–27 strategic pillars and the 12th summit's topics, timings in the style of earlier editions. The page says "Provisional agenda". Replace it with NATHEALTH's agenda when released.
- Leaders' Videos is /v7's `Stories` (12th summit sponsor videos) with a new title. Gallery (labelled "Gallery", not "Media", user 2026-12-17) is the 8-photo gallery plus the press logo slider.

## Content update, 2026-12-29 (copy and Drive folders from the user, set in this design)
The user clarified that this page (the first version) is the final design and `/` must stay on it; `/vnext` is a separate experiment that is not live. Code: `app/v8/ContentSections.tsx`, data in `app/v8/speakers.ts` and `app/v8/voices.ts`, styles at the end of `v8.css`.
- **About Us**: the user's two paragraphs, word for word, in the template About section (counter, icons and the "About Us" button kept). Section title is "About Us".
- **About Annual Arogya Bharat Summit** (new, after About Us): theme "One World. Better Health. Shared Future", the line "Connecting Innovation, Investment and Partnerships for Global Health.", the four paragraphs and the closing line, as the user wrote them.
- **Schedule & Agenda**: session names only, no timings, descriptions or place (user). Day tabs and the five-or-four sessions per day stay; names are still provisional (`agenda.ts`).
- **Summit Speakers**: the 12th summit's 52 speakers (user: "use the speakers details from the 12th NATHEALTH Annual Arogya Bharat Summit"), in two groups (Government & Institutions 15, Industry & Experts 37), eight shown first, "View All" for the rest. Source: NATHEALTH's "Session Speakers" Drive folder (drive.google.com/drive/folders/1CnJ2Ydmi5Ze7UKvlHoH5xITfy0-mqwUa). Names and photos are that folder's files; roles come from the profile documents and the summit's own speaker cards there. Portraits: `public/images/speakers-12th/` (560x700 webp). Seven government-speaker JPEGs were stored upside down in Drive and were turned 180°. Initials show where the folder has no usable photo (Varun Khanna, Dr. Vishal Goyal, Shobha Mishra Ghosh, Mohit Khullar). Himanshu Baid's photo is `public/images/leaders/himanshu-baid.jpg`. Roles the folder does not give are short (Amit Singh "Yatharth Group", Prabhdeep Singh "Red Health", Nitish Agarwal "Indium Capital"). The section says the 13th summit's line-up is still to be announced. The `/v7/speakers` page is unchanged (placeholders).
- **Leader's Voice** (replaces "Leaders' Videos"): 34 videos from the "Member Videos" Drive folder (drive.google.com/drive/folders/1AVj9BwqkmjR-OTkgrGUFnYFZL2bRswYU), in the template's testimonial carousel. Each plays in the Drive viewer (files are about 370 MB, so they stay on Drive). Cards show the leader's initials: Drive's thumbnails are only the NATHEALTH intro frame and there are no stills. Names are the file names; check spellings (e.g. "Dr. Rajan Ghadiok"). The YouTube "Watch" button was dropped (the videos are not on YouTube).
- Logos: none were attached to the message; the Drive folders hold none except a Gates Foundation zip, not used.

## Photos instead of placeholders, previous summits, drifting gallery (2026-12-29)

- The template illustrations (`public/images/generic/*.svg`) are gone from the landing page. About Us, Vision & Mission, the agenda rows, Leader's Voice, FAQ, the subscribe band and the footer now use real photos of the 11th (2025) and 12th (2026) summits, each chosen to match its topic (agenda photos are set in `app/v8/agenda.ts`). `Faq` takes an optional `img` prop; the footer and subscribe-band photos are set in `v8.css`.
- Agenda photos are wide rounded rectangles (230×150), not circles, so the scene shows.
- New `app/v8/Gallery.tsx`: `PastSummits` (id `events`: the 12th and 11th summits as photo cards with date, venue, theme and three topics, plus the 10th and 9th in a row; all facts from `summits` in `app/v7/data.ts`) and `PhotoGallery` (two rows drifting in opposite directions, faster while scrolling, click to open a lightbox; ported from `/vnext`). The old 4-column gallery grid is removed; press logos ("Our Summits in the News") stay as their own section.
- The "Events" menu item now scrolls to `#events` (previous summits). Home, About Us and Speakers scroll to `#top`, `#about`, `#speakers` (`onePage` prop on `V7Frame`/`SiteHeader`).

## Later changes (2026-12-29 to 2026-12-30)
- **Leader's Voice**: cards show a still of each video (public/images/leaders-voice, 34 stills cropped from the 6 s frame; names and roles read from the on-video banners); a click opens the Drive video in a 9:16 pop-up. `stills={false}` gives the older gradient tiles (kept, unused).
- **Partners**: "Our Summit Partners" (app/v8/partners.ts) lists the 13th summit's partners from the poster the user attached. Four logos (Aster DM Quality Care, Quickclean, Danaher, PharmEasy) were cropped from that poster and are low resolution: replace with the real files.
- **Footer and subscribe band**: solid blue footer with the original logo on a white badge; the band above it has a photo background.
- **Show Interest** opens a pop-up (app/v7/InterestModal.tsx) on this page instead of /v7/contact; the other /v7 pages still use the page. Without `NEXT_PUBLIC_INTEREST_ENDPOINT` it opens the visitor's mail app.
- **News strip** (BrandSlider) no longer goes blank: it snaps back to the start after one full pass.
- **Speakers**: ten of the 12th summit's speakers with the clearest photos (list `SHOWN` in ContentSections.tsx), five per row, photos re-cropped square around each face from the Drive originals. The other 42 stay in speakers.ts, hidden. Heading says 13th.
- **Agenda list** follows /vnext: number, time/date/venue, title and description, photo on the right. Times and venue are provisional.
- **Vision & Mission** photo is the 12th summit award photo, with the scroll drift.
- **Preloader** has a CSS fallback that removes it after 3 s even if the script stalls.
