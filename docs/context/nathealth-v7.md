# /v7: NATHEALTH site in the Evenza layout

The `/v7` pages copy the Evenza event template (nayonacademy.com/html/evenzax) closely. The code is our own, but it uses the template's real sizes, fonts and motion values. Every piece of text and every outbound link comes from nathealthindia.org. No template images or speaker photos are shipped.

## Pages
| Route | Template page | Content source |
|---|---|---|
| `/v7` | index.html | home, about-us, etn/annual-summit-2023/2024/2025 |
| `/v7/about` | about.html | about-us, become-a-member ("Why Join?", "What's Unique?"), our-team |
| `/v7/event` | event.html | events (roundtables, forums, roadshows), annual-summit pages, become-a-member (fees) |
| `/v7/news` | news-grid.html | home "In The News" headlines and recent events from /events/ |
| `/v7/contact` | contact.html | contact-us (address, phone, email, form fields, social links) |

## Code
- `app/v7/shared.tsx` holds what every page uses:
  - data: nav, leaders, summits, news, social
  - motion: `Scrub` for the SplitText wave, `SecTitle`
  - layout: `ThemeBtn`, `Footer`, `TopBar`, `Cta`, `Breadcrumb`, and `V7Frame`, which is the Shell plus CTA plus footer
- The page frame (preloader, cursor and sticky header) is `Shell` in `app/v5/V5Page.tsx`.
- All `ez-*` styles are in `app/v7/v7.css`. The inner-page styles are in the "inner pages" block.

## Colour
- The main colour is blue: `--theme: #2563EB`.
- The logo red is `--accent: #E21E26`. It appears only on small details:
  - the hero call-to-action button and the red fill on button hover
  - the marks under titles and some icons
  - the date badges
  - the back-to-top button and the loading spinner

## Content gaps and placeholders
- **2027 summit:** no date or venue has been announced. The hero says "Coming Soon / Dates to be announced", and the countdown is commented out.
- **"15+ Iconic Speakers"** in the home about block is a figure taken from the template. It is not confirmed.
- **Press releases:** the list on nathealthindia.org renders no items, so the news grid mixes the three known headlines with recent events.
- **Event photos:** the site gives no photos for roundtables and forums. Those cards use 2025 summit photos, which are decorative only.
- **Membership:** the site's join button links to `#`. "Join Now" goes to the become-a-member page.
- **Contact:**
  - The site has no map embed. The map is Google Maps' keyless embed, searched for the K.G. Marg address.
  - The form has no backend. Send opens the visitor's mail app, addressed to secretariat@nathealth.co.in.
- **Newsletter:** the form is not wired up.
- **Leader photos:**
  - Dr. Sangita Reddy, Himanshu Baid and Shankha Banerjee use resized local copies in `public/images/leaders/`.
  - The other leader photos load from nathealthindia.org.

## Social links (confirmed by the user)
Facebook https://www.facebook.com/nathealthindia, X https://x.com/nathealthindia, LinkedIn https://www.linkedin.com/company/nathealthindia/, YouTube https://www.youtube.com/@nathealthindia. Use these on every page.

## Dec 15 changes
- Nav: Home, About Us, Experts (`/v7/experts`), Events, Show Interest (`/v7/contact`). The News page stays at `/v7/news` but is out of the nav; nav labels may change on Jyotsana's recommendation.
- `/v7/contact` is the public "Show Your Interest" form: name, email, organisation, phone, designation (mailto shortcut, no backend). The RSVP form for invitees is separate and not built.
- `/v7/experts`: the 5 leaders in a 3-column grid of circle photos (Anwesha Pandey removed at the user's request). The Governing Council list was removed at the user's request.
- Siddhartha Bhattacharya's photo is removed everywhere (user request). Phone shows the placeholder 000000000 everywhere until a real number is given.
- Membership pricing section removed from `/v7/event`.
