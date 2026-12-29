# NATHEALTH event landing page

A Next.js 15 (App Router) + React 19 + Framer Motion design prototype. Run it with `npm install && npm run dev` and open http://localhost:3000. `/` is the live landing page (built in `app/vnext`, served by `app/page.tsx`; `/vnext` redirects to `/`; the previous landing page is still at `/v8`); its inner pages are `/v7/about`, `/v7/speakers` and so on. The `/v7` landing page and `/v1` to `/v6` are earlier design versions. The README covers scope and deployment.

## Context docs
Each piece of project context lives in its own file under `docs/context/`. Read the files that are relevant before doing design or content work. When the user gives new context (a reference, a brief, a decision), add a new `.md` file there and list it below.

- [docs/context/design-references.md](docs/context/design-references.md): the reference sites (Hyperiux Vault, Elena Voss, Prax Summit) and what to borrow from each.
- [docs/context/nathealth-speaks.md](docs/context/nathealth-speaks.md): the `/nathealth-speaks` page, its content source and how it departs from the source.
- [docs/context/evenzax-reference.md](docs/context/evenzax-reference.md): the Evenzax event template, which `/v4` follows section by section, and the placeholders on that page.
- [docs/context/annual-summit-2025.md](docs/context/annual-summit-2025.md): the `/v5` page, Annual Summit 2027 (content from the 2025 edition) in the full Evenza design (colours, motion, cursor), and its content gaps; `/v6` is the same page in blue, the look the user chose.
- [docs/context/nathealth-v7.md](docs/context/nathealth-v7.md): the live site, `/v7` (2027 Annual Summit and One NATHEALTH Community): pages, code map, decisions, large-screen rules and what to confirm before launch.
- [docs/context/nathealth-v8.md](docs/context/nathealth-v8.md): the previous landing page, now at `/v8` (user's section order, hero countdown, provisional agenda).
- [docs/context/nathealth-vnext.md](docs/context/nathealth-vnext.md): `/`, the live landing page (code in app/vnext): subtle, clean, scroll and pointer motion; the user's copy, the 12th summit speakers and Leader's Voice videos, and what to confirm.
- [docs/context/nathealth-reports.md](docs/context/nathealth-reports.md): the four NATHEALTH reports (2025–26) quoted on `/v7`, what each gives and where it appears.
