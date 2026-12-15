# NATHEALTH Annual Summit 2027

Event site for the 13th NATHEALTH Annual Arogya Bharat Summit. Next.js 15 (App Router), React 19, Framer Motion.

## Run
```bash
npm install
npm run dev        # http://localhost:3000, opens /v7
```

## Deploy
```bash
npm run build && npm start
```
Works on Vercel or any Node host. Settings (see `.env.example`):

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public address, for canonical links, social previews and the sitemap |
| `NEXT_PUBLIC_INTEREST_ENDPOINT` | URL that receives the Show Interest and newsletter forms as JSON. Empty: they open the visitor's mail app |

Both are read at build time, so rebuild after changing them.

## Content
Everything is in `app/v7/data.ts`: summit date and venue, sponsors, speakers, events, FAQ. Design decisions and the list of things to confirm before launch are in `docs/context/nathealth-v7.md`.

`/v1` to `/v6` and `/nathealth-speaks` are earlier design versions, kept for comparison and blocked from search engines.
