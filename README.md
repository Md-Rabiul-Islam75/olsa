# OLsA — Old Laboratorians Association

A Next.js rebuild of the OLsA alumni website — the network of **Government
Laboratory High School, Dhaka** (est. 1961). Built as a **static site first**
with an intentionally high-craft, animated front end, structured so it can be
made **fully dynamic** later without a rewrite.

> One School. One Brotherhood. A Lifetime of Bonds. · আলো আরও আলো

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript** (strict)
- **Tailwind CSS v4** — design tokens live in `src/app/globals.css` (`@theme`)
- **Framer Motion** — scroll reveals, staggered grids, count-ups, page/tab motion
- **next/font** — Inter (UI) + Hind Siliguri (Bengali)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Project structure

```
src/
  app/
    layout.tsx              # root: fonts + <html>/<body>, global metadata
    globals.css             # Tailwind v4 import + design tokens + keyframes
    (site)/                 # ── public marketing pages (shared Header + Footer)
      layout.tsx            #    renders <Header/> {children} <Footer/>
      page.tsx              #    Home
      about/ membership/ activities/ career/ resources/ donate/
      join/ albums/ constitution/
    login/                  # ── standalone: full-screen split auth (no chrome)
    portal/                 # ── standalone: member dashboard (own shell + Footer)
    data-deletion/          # ── standalone: legal page (solid Header + Footer)
  components/
    layout/                 # Header, Footer, MobileDrawer, Logo
    motion/                 # Reveal, Stagger/StaggerItem, Counter
    ui/                     # Button, Container, Section, SectionHeading, PageHero
    home/ donate/ join/ portal/ albums/ career/ resources/   # per-page pieces
  lib/
    site.ts                 # nav, dropdowns, socials, footer columns, brand
    fonts.ts                # next/font config
    data/                   # sample content per page (the seam for a CMS/API)
public/assets/              # images + hero video (see assets/README.md)
_reference/                 # the original bundled HTML (git-ignored, not shipped)
```

## Design system

| Token        | Value     | Use                          |
| ------------ | --------- | ---------------------------- |
| `navy`       | `#1A3A6B` | primary brand                |
| `navy-deep`  | `#0c1f3f` | hero / dark backgrounds      |
| `gold`       | `#C9A84C` | accent, eyebrows, CTAs       |
| `cloud`      | `#F8F9FB` | page background              |
| `ink`/`muted`| —         | body text                    |

Use them as Tailwind utilities (`bg-navy`, `text-gold`, `border-line`, …).
Reusable primitives: `<PageHero>`, `<Section>`, `<SectionHeading>`, `<Button>`,
`<Container>`, `<Reveal>`, `<Stagger>/<StaggerItem>`, `<Counter>`.

## Status: static

All 13 pages render with representative **sample data** and non-functional forms.
The interactive pieces that *are* wired (client-side only): the donation widget,
the Join wizard, the Login flow, the Member Portal tabs, and the Albums lightbox.

## → Making it dynamic (proposal)

The static build was structured so the dynamic phase is additive. See
[`docs/DYNAMIC.md`](docs/DYNAMIC.md) for the full plan. In short:

1. **Data layer** — every page reads sample arrays from `src/lib/data/*`. Swap
   these for server components that fetch from a database (Postgres via Prisma or
   Supabase) or a headless CMS. The component tree doesn't change.
2. **Auth** — add NextAuth/Auth.js (or Supabase Auth). `/login` and `/portal`
   already model the logged-in shell; wire them to real sessions + middleware.
3. **Members & directory** — Batchmate Finder → a searchable `members` table with
   server-side filtering + pagination.
4. **Content** — Blog, Events, Notices, Polls, Albums, Jobs, Campaigns become CMS
   collections with admin CRUD.
5. **Forms & payments** — Contact, Join application, Donations wired to API routes;
   payments via bKash / Stripe; emails via Resend.
6. **Media** — move `/public/assets` to object storage + CDN.
