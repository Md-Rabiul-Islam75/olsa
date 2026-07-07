# Assets

Media served statically from `/public/assets`. Reference them with a root-absolute
path, e.g. `/assets/images/logo.png`.

```
assets/
  images/
    logo.png              OLsA circular crest (used in header, footer, cards)
    albSports.jpg         Album cover — OLsA Sports Carnival
    albMou.jpg            Album cover — MoU Signing Ceremony
    albIftar.jpg          Album cover — OLsA Iftar 2025
    albEgm.jpg            Album cover — Extraordinary General Meeting 2025
    postFeature.jpg       Blog — "Everything OLsA Can Do" feature
    postLifecycle.jpg     Blog — Membership lifecycle article
    ytFeatured.jpg        YouTube thumbnail — featured
    ytRollCall.jpg        YouTube thumbnail — RollCall concert
    ytParvez.jpg          YouTube thumbnail — tribute
    ytWarsite.jpg         YouTube thumbnail — reunion documentary
  video/
    hero.mp4              Homepage hero background loop (~4 MB)
```

## Dropping in new assets

- **Photos / covers** → `assets/images/`. Rendered through `next/image`; put them
  inside an aspect-ratio box with `fill` so they crop cleanly (see the album cards
  in `src/app/(site)/page.tsx`).
- **Album galleries** → the Albums page currently renders gradient placeholder
  tiles. To show real photos, add them here and wire the paths in
  `src/components/albums/AlbumGallery.tsx`.
- **Replacing the hero video** → drop a new `hero.mp4` (keep it short + compressed;
  a poster frame is set in `src/components/home/Hero.tsx`).

When the site goes dynamic, media will typically move to a storage bucket / CDN —
add its host to `images.remotePatterns` in `next.config.ts` and swap the `src`
values for remote URLs.
