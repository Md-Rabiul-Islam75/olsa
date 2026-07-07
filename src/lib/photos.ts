/**
 * Shared pool of real photos used to fill image slots across the site.
 * Central seam so slots can reuse the same assets without repetition and
 * without hard-coding literal paths in every component.
 */

/** Wide sepia campus panorama — best for founding / heritage / banner slots. */
export const SCHOOL = "/assets/images/photo_01.jpg";

/** Ordered pool of every real photo available in /public/assets/images. */
export const PHOTOS: string[] = [
  "/assets/images/photo_01.jpg",
  "/assets/images/albSports.jpg",
  "/assets/images/albMou.jpg",
  "/assets/images/albIftar.jpg",
  "/assets/images/albEgm.jpg",
  "/assets/images/postFeature.jpg",
  "/assets/images/postLifecycle.jpg",
];

/** Pick a pooled photo by index, wrapping around so any index is safe. */
export const photoAt = (i: number): string => PHOTOS[i % PHOTOS.length];

/** Named album covers for direct, readable reuse in event/story slots. */
export const ALB_SPORTS = "/assets/images/albSports.jpg";
export const ALB_MOU = "/assets/images/albMou.jpg";
export const ALB_IFTAR = "/assets/images/albIftar.jpg";
export const ALB_EGM = "/assets/images/albEgm.jpg";
