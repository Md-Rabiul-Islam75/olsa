import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import {
  AlbumGallery,
  type GalleryAlbum,
} from "@/components/albums/AlbumGallery";

export const metadata: Metadata = {
  title: "Photo Albums",
  description:
    "Reunions, picnics, concerts, and quiet corridors — the visual memory of the brotherhood, album by album.",
};

const albums: GalleryAlbum[] = [
  {
    title: "OLsA Sports Carnival",
    date: "Dec 2025",
    count: 128,
    cover: "/assets/images/albSports.jpg",
  },
  {
    title: "MoU Signing Ceremony, OLsA Privilege Card",
    date: "Aug 2025",
    count: 86,
    cover: "/assets/images/albMou.jpg",
  },
  {
    title: "OLsA Iftar 2025",
    date: "Mar 2025",
    count: 64,
    cover: "/assets/images/albIftar.jpg",
  },
  {
    title: "OLsA Extraordinary General Meeting 2025",
    date: "Feb 2025",
    count: 42,
    cover: "/assets/images/albEgm.jpg",
  },
];

const albumTotal = albums.length;
const photoTotal = albums.reduce((sum, a) => sum + a.count, 0);

export default function AlbumsPage() {
  return (
    <>
      <PageHero
        align="left"
        eyebrow="The Photo Album"
        title="Moments, captured."
        sub="Reunions, picnics, concerts, and quiet corridors — the visual memory of the brotherhood, album by album. Open any album to browse every photo."
        crumbs={[{ label: "Home", href: "/" }, { label: "Album" }]}
        stats={[
          { value: albumTotal, label: "Albums" },
          { value: photoTotal, label: "Photos" },
        ]}
      />

      <section className="bg-cloud py-[clamp(48px,7vw,88px)]">
        <AlbumGallery albums={albums} />
      </section>
    </>
  );
}
