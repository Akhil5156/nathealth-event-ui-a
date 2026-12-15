# Annual Summit 2027 page (/v5)

Final year: 2027 (the user switched 2027 → 2026 → 2027 on 2026-12-15). Content was taken from the 2025 edition and moved forward: 13th edition (2025 was the 11th), date 25 March 2027 (the user first gave 25 Dec, corrected to March on 2026-12-16; the year is assumed), 10:00 IST start carried over from 2025 (`EVENT_START`, `DATE_SHORT`, `DATE_LONG` in V5Page.tsx). Venue, session titles, sponsors and partners are still 2025's, and the media coverage and related events are labelled as 2025 highlights. Confirm the date, venue and agenda with the client.

Content source: https://nathealthindia.org/etn/annual-summit-2025/ (11th NATHEALTH Arogya Bharat Summit, 19 March 2025, 10:00–16:00, Shangri La Eros, New Delhi; theme "Ideas to propel healthcare in India towards Viksit Bharat"; six session titles; media coverage logos; secretariat contacts).
Design source: the Evenza template (see evenzax-reference.md). Unlike /v4, /v5 keeps the template's own look: colours (#E32682 theme, #000D44 header, #788094 text), Bricolage Grotesque + DM Sans, pill theme-btn with a navy fill on hover, rounded white header that turns sticky after 250px, a 700ms preloader, the custom cursor (10px dot and 30px translucent ring), SplitText-style char titles, clip-path image reveals, counters, and a back-to-top button that only appears at the bottom of the page.

## Gaps in the source, filled or dropped
- The source lists no speakers, per-session times, stats or pricing, so the speaker and pricing sections were dropped. Every session shows the event-wide date, time and venue.
- Session photos are local (public/images/summit-2025); the source's session galleries expose no image URLs.
- Media logos, sponsors.png, partners.png and the NATHEALTH logo are hotlinked from nathealthindia.org.
- The countdown runs to the 25 March 2027 date. The newsletter form is not wired up.

## /v6 (blue variant, the chosen look)
Requested 2026-12-15: the same page with purple/blue instead of pink, as a separate version. `/v6` renders `V5Page` with `className="v5-violet"`, which overrides `--theme` (#2563EB blue) and `--theme-deep` (#1E3A8A navy blue); first violet, made bluer when the user picked it over the pink (2026-12-15) in v5.css. All template pinks now go through those two variables, so /v5 keeps its pink.
