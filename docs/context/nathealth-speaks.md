# NATHEALTH Speaks page (`/nathealth-speaks`)

Rebuilt from https://nathealthindia.org/nathealth-speaks/ on 2026-12-14. The code is in `app/nathealth-speaks/SpeaksPage.tsx`. The summit page's "Explore NATHEALTH Speaks" button links here.

- **Content source:** the live page. Every item is a YouTube video, and cards link out to YouTube. Thumbnails come from `i.ytimg.com/vi/<id>/hqdefault.jpg`, which is allowed in `next.config.ts`.
- **Sections:**
  - Leadership Reach Out Series: 5 named leaders, shown on dark Vault-style cards.
  - Expert Speak Series: 2 videos.
  - Roadshow 2023 Series: 4 videos.
  - ABDM Series: 1 video.
  - In the news: 3 "View all" links to nathealthindia.org.
  - Become-a-member CTA.
- **Departures from the source:**
  - The source repeats the Chennai roadshow under Expert Series; it appears only under Roadshows here.
  - The source shows the Leadership block twice; it appears once here.
  - The intro is rewritten (paraphrased).
  - "Let's get started" links to /contact-us/, because the source button is `#`.
  - The Union Budget FY23-24 subpage is not included.
- **Design language:** the same as the summit page. It reuses `Reveal`, `SplitHeading` and `Brand`, which are exported from `app/LandingPage.tsx`.
