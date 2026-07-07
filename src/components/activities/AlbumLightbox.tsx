"use client";

import { useState } from "react";
import Image from "next/image";

type Album = {
  name: string;
  year: string;
  count: number;
  cover: string;
};

const albums: Album[] = [
  {
    name: "OLsA Sports Carnival",
    year: "Dec 2025",
    count: 128,
    cover: "/assets/images/albSports.jpg",
  },
  {
    name: "MoU Signing Ceremony, OLsA Privilege Card",
    year: "Aug 2025",
    count: 86,
    cover: "/assets/images/albMou.jpg",
  },
  {
    name: "OLsA Iftar 2025",
    year: "Mar 2025",
    count: 64,
    cover: "/assets/images/albIftar.jpg",
  },
  {
    name: "OLsA Extraordinary General Meeting 2025",
    year: "Feb 2025",
    count: 42,
    cover: "/assets/images/albEgm.jpg",
  },
];

const lightboxTiles = [
  "from-[#0c1f3f] to-[#1a3a6b]",
  "from-[#11294f] to-[#9a7d2e]",
  "from-[#1a3a6b] to-[#0c1f3f]",
  "from-[#0f254a] to-[#c9a84c]",
  "from-[#1a3a6b] to-[#9a7d2e]",
  "from-[#11294f] to-[#0c1f3f]",
];

export function AlbumLightbox() {
  const [open, setOpen] = useState<Album | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {albums.map((al) => (
          <button
            key={al.name}
            type="button"
            onClick={() => setOpen(al)}
            className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white text-left transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-navy">
              <Image
                src={al.cover}
                alt={al.name}
                fill
                sizes="(max-width:768px) 100vw, 280px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute right-3 top-3 rounded-full bg-navy-deep/70 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                {al.count} photos
              </span>
            </div>
            <div className="px-[18px] pb-[18px] pt-4">
              <h3 className="m-0 text-[15.5px] font-bold leading-[1.3] text-ink">
                {al.name}
              </h3>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-[12.5px] text-muted-2">{al.year}</span>
                <span className="text-[12.5px] font-bold text-navy">
                  View Album →
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-[1100] flex items-center justify-center bg-navy-deep/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-[880px] overflow-y-auto rounded-2xl bg-white p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="eyebrow mb-2">Photo Album</div>
                <h3 className="m-0 text-[22px] font-bold text-ink">
                  {open.name}
                </h3>
                <p className="mt-1 text-[13.5px] text-muted">
                  {open.count} photos
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setOpen(null)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-[18px] text-muted transition-colors hover:border-gold hover:text-gold"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {lightboxTiles.map((grad, i) => (
                <div
                  key={i}
                  className={`aspect-[4/3] rounded-xl bg-gradient-to-br ${grad}`}
                />
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
