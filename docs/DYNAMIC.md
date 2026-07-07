# From Static to Dynamic — Implementation Proposal

This site was deliberately built static-first, but every boundary that a dynamic
version needs is already in place. This document is the roadmap for turning it
into a live, member-driven platform **without rebuilding the front end**.

## Guiding principle

The UI never talks to data directly — it renders arrays imported from
`src/lib/data/*`. To go dynamic, replace those imports with data fetched in
Server Components. The JSX, styling and animation stay exactly as they are.

```tsx
// today (static)
import { members } from "@/lib/data/home";

// tomorrow (dynamic) — same component, real data
const members = await db.member.findMany({ take: 3, orderBy: { featured: "desc" } });
```

---

## Phase 1 — Data layer & CMS

**Goal:** content editors manage the site; pages read from a database.

- **Database:** PostgreSQL (Supabase or Neon) with **Prisma** as the ORM.
- **Collections:** `members`, `batches`, `chapters`, `events`, `notices`,
  `polls`, `poll_votes`, `posts`, `comments`, `albums`, `photos`, `jobs`,
  `mentors`, `campaigns`, `donations`, `pages` (for legal/CMS copy).
- Convert list pages to `async` Server Components; keep interactive bits
  (`DonationWidget`, `ApplyWizard`, `AlbumGallery`, portal tabs) as Client
  Components that receive server data via props.
- Add `revalidate`/ISR or tag-based revalidation for near-real-time updates.

## Phase 2 — Authentication & the Member Portal

**Goal:** real login, verification, and a personalized dashboard.

- **Auth.js (NextAuth)** or **Supabase Auth** — email/password + optional Google.
- `middleware.ts` guards `/portal/**`; unauthenticated users bounce to `/login`.
- Member states: `pending → verified → active` (mirrors the Join lifecycle UI).
- Wire the existing `/portal` tabs to the session: profile edit → `PATCH`,
  visibility, notification prefs, membership card (generate PNG/PDF server-side).
- Roles: `member`, `chapter_admin`, `exec` — gate admin/CRUD actions.

## Phase 3 — Directory, search & networking

- **Batchmate Finder:** server-side search over `members` (batch, name, country,
  industry) with pagination; privacy rules (blur until connected, visibility
  settings) enforced on the server, not the client.
- **Connect / Message:** connection requests + a lightweight inbox.

## Phase 4 — Community features

- **Blog/Comments:** posts with a moderated comment thread (members only).
- **Events:** RSVP/registration, "My Events", calendar export, galleries.
- **Notices / Polls / Idea Bank:** admin-posted notices; polls with one-vote
  enforcement and live results; idea submissions with upvotes.
- **Career:** job board submissions + approval, résumé bank with consent-gated
  contact, mentorship request/accept flow.

## Phase 5 — Forms, payments & email

- **API routes / Server Actions** for Contact, Join application, Donations.
- **Payments:** bKash (local) and/or Stripe for cards; store `donations`, update
  campaign progress live; receipts by email.
- **Email:** Resend (or SES) for verification, approvals, RSVPs, receipts.

## Phase 6 — Media & performance

- Move `/public/assets` to object storage (Supabase Storage / S3 + CDN);
  register the host in `next.config.ts → images.remotePatterns`.
- Album photos become real uploads with responsive `next/image`.

## Suggested milestones

| Milestone | Ships |
| --------- | ----- |
| M1 | DB + Prisma, home/blog/events/albums read from DB |
| M2 | Auth + Login + Portal profile (real sessions) |
| M3 | Directory search + connections |
| M4 | Events RSVP, notices, polls |
| M5 | Career (jobs/resume/mentorship), comments |
| M6 | Donations + payments + email; media to CDN |

Each milestone is shippable on its own — the static site keeps working while
pieces come online.
