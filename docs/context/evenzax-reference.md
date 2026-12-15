# Evenzax reference (/v4)

Source: https://nayonacademy.com/html/evenzax/?storefront=envato-elements ("Evenza – Event Conference HTML Template", an Envato Elements template). The user asked for a page that uses every element from it. That page is `/v4` (`app/v4/`).

## Section order taken from the template
Header with an off-canvas info panel, hero (eyebrow, big title, outlined year, date, venue, ticket CTA, speaker avatar stack), about (photo collage, round badge, two features, CTA and contact), schedule (day tabs and session cards with entry/time/location), speakers, full-bleed experience CTA, four benefit cards, reasons to attend (video and play button, checklist, three stats), three pricing tiers, 8-photo gallery, sponsor marquee, countdown, three news cards, newsletter, four-column footer. The preloader was skipped.

## Content decisions
- Theme: NATHEALTH purple (#6a12b8) to orange (#f26b21) gradient, dark ink (#120b24) bands. Fonts match the template: Bricolage Grotesque for headings, labels and numbers; DM Sans for body text.
- Speakers and news cards use the real NATHEALTH Speaks videos (see nathealth-speaks.md).
- Placeholders to confirm with the client: the agenda sessions and times, pricing ("On request"), sponsor wordmarks, the event date (12–13 Feb 2025, which drives the countdown; it is in the past, so the countdown shows 00), and the newsletter form, which is not wired to a mailing service.
- Template copy and imagery were not reused; only the section structure was.

## Inner pages (/v4/about, /v4/events, /v4/news, /v4/contact)
Built from the template's about.html, event.html, news-grid.html and contact.html. All share the header, off-canvas menu, newsletter and footer from `app/v4/shared.tsx`; each starts with the template's breadcrumb banner.
- About: journey (photo, badge, checklist), three milestone counters (11 summits, 4 roadshows in 2023, 5 Speaks leaders), "why join" cards, "why it matters" with two photos, speakers, partners.
- Events: Day 01/02 tabs over list rows (date block, hover-swap photo, title, place, time, Register), then the experience CTA and passes.
- News: the 12 real NATHEALTH Speaks videos as posts, 6 per page with 01/02 pagination.
- Contact: website, Speaks, location and contact-page links beside a Google Maps embed of New Delhi, then a contact form. No phone number or email is shown because none was confirmed. The form is not sent anywhere yet.
