"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";

export type GalleryAlbum = {
  title: string;
  date: string;
  count: number;
  cover: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;
/** Varied tile heights (px) cycled across the masonry, per the spec. */
const TILE_HEIGHTS = [210, 268, 224, 300, 242, 196] as const;
/** Runtime caps the number of rendered placeholder tiles per album. */
const MAX_TILES = 20;

/** Deterministic navy→gold gradient for a placeholder tile, varied by index. */
function tileGradient(n: number): string {
  const angle = 120 + ((n * 37) % 90);
  const mid = 34 + ((n * 13) % 30);
  return `linear-gradient(${angle}deg, #0c1f3f 0%, #1A3A6B ${mid}%, #9a7d2e 100%)`;
}

/** Small inline camera glyph used on cover pills. */
function CameraIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

export function AlbumGallery({ albums }: { albums: GalleryAlbum[] }) {
  const reduce = useReducedMotion();
  const [albumIdx, setAlbumIdx] = useState<number | null>(null);
  const [photoIdx, setPhotoIdx] = useState<number | null>(null);

  const current = albumIdx !== null ? albums[albumIdx] : null;
  const photoCount = current ? Math.min(current.count, MAX_TILES) : 0;

  // Deep-link support: read + reflect the #a=<n> hash.
  useEffect(() => {
    const applyHash = () => {
      const m = /#a=(\d+)/.exec(window.location.hash);
      if (m) {
        const n = Number(m[1]);
        if (n >= 0 && n < albums.length) {
          setAlbumIdx(n);
          return;
        }
      }
      setAlbumIdx(null);
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [albums.length]);

  const openAlbum = useCallback((i: number) => {
    setAlbumIdx(i);
    setPhotoIdx(null);
    if (typeof window !== "undefined") {
      history.replaceState(null, "", `#a=${i}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const backToList = useCallback(() => {
    setAlbumIdx(null);
    setPhotoIdx(null);
    if (typeof window !== "undefined") {
      history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  const stepAlbum = useCallback(
    (dir: 1 | -1) => {
      setAlbumIdx((prev) => {
        if (prev === null) return prev;
        const next = (prev + dir + albums.length) % albums.length;
        if (typeof window !== "undefined")
          history.replaceState(null, "", `#a=${next}`);
        return next;
      });
      setPhotoIdx(null);
    },
    [albums.length],
  );

  const stepPhoto = useCallback(
    (dir: 1 | -1) => {
      setPhotoIdx((prev) => {
        if (prev === null || photoCount === 0) return prev;
        return (prev + dir + photoCount) % photoCount;
      });
    },
    [photoCount],
  );

  const lightboxOpen = photoIdx !== null;

  // Keyboard: Esc closes lightbox, Arrow keys navigate photos.
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPhotoIdx(null);
      else if (e.key === "ArrowRight") stepPhoto(1);
      else if (e.key === "ArrowLeft") stepPhoto(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxOpen, stepPhoto]);

  return (
    <>
      {current === null ? (
        <ListView albums={albums} onOpen={openAlbum} reduce={reduce} />
      ) : (
        <AlbumView
          album={current}
          photoCount={photoCount}
          onBack={backToList}
          onPrevAlbum={() => stepAlbum(-1)}
          onNextAlbum={() => stepAlbum(1)}
          onOpenPhoto={setPhotoIdx}
          reduce={reduce}
        />
      )}

      <AnimatePresence>
        {lightboxOpen && current !== null && photoIdx !== null ? (
          <Lightbox
            title={current.title}
            index={photoIdx}
            count={photoCount}
            onClose={() => setPhotoIdx(null)}
            onPrev={() => stepPhoto(-1)}
            onNext={() => stepPhoto(1)}
            reduce={reduce}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}

/* ── List view ─────────────────────────────────────────────────── */
function ListView({
  albums,
  onOpen,
  reduce,
}: {
  albums: GalleryAlbum[];
  onOpen: (i: number) => void;
  reduce: boolean | null;
}) {
  return (
    <Container width="normal">
      <motion.div
        className="grid grid-cols-[repeat(auto-fill,minmax(264px,1fr))] gap-[22px]"
        initial={reduce ? undefined : "hidden"}
        animate={reduce ? undefined : "show"}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
        }}
      >
        {albums.map((al, i) => (
          <motion.button
            key={al.title}
            type="button"
            onClick={() => onOpen(i)}
            variants={{
              hidden: { opacity: 0, y: 26, filter: "blur(8px)" },
              show: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: { duration: 0.7, ease: EASE },
              },
            }}
            className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-white text-left no-underline transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-navy">
              <Image
                src={al.cover}
                alt={al.title}
                fill
                sizes="(max-width:768px) 100vw, 300px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-full bg-navy-deep/70 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                Album
              </span>
              <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-navy-deep/70 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                <CameraIcon />
                {al.count}
              </span>
              <span className="absolute bottom-3 right-3 translate-y-1 rounded-full bg-gold px-3 py-1 text-[11px] font-bold text-[#1a1505] opacity-0 shadow-[0_6px_20px_rgba(201,168,76,0.5)] transition-all duration-[250ms] group-hover:translate-y-0 group-hover:opacity-100">
                Open album →
              </span>
            </div>
            <div className="px-[18px] pb-[18px] pt-4">
              <h3 className="m-0 text-[16.5px] font-bold leading-[1.3] tracking-[-0.01em] text-ink">
                {al.title}
              </h3>
              <div className="mt-2 flex items-center gap-2 text-[12.5px] text-muted-2">
                <span>{al.date}</span>
                <span className="opacity-50">·</span>
                <span>{al.count} photos</span>
              </div>
            </div>
          </motion.button>
        ))}
      </motion.div>
    </Container>
  );
}

/* ── Album detail view ─────────────────────────────────────────── */
function AlbumView({
  album,
  photoCount,
  onBack,
  onPrevAlbum,
  onNextAlbum,
  onOpenPhoto,
  reduce,
}: {
  album: GalleryAlbum;
  photoCount: number;
  onBack: () => void;
  onPrevAlbum: () => void;
  onNextAlbum: () => void;
  onOpenPhoto: (i: number) => void;
  reduce: boolean | null;
}) {
  const tiles = useMemo(
    () => Array.from({ length: photoCount }, (_, i) => i),
    [photoCount],
  );

  return (
    <Container width="normal">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-[14px] font-bold text-navy no-underline transition-colors hover:text-gold"
      >
        ← All albums
      </button>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-6 border-b border-line-soft pb-7">
        <div className="max-w-[640px]">
          <div className="eyebrow mb-3">Album</div>
          <h2 className="m-0 text-[clamp(26px,4vw,36px)] font-extrabold tracking-[-0.02em] text-navy">
            {album.title}
          </h2>
          <div className="mt-3 flex items-center gap-2 text-[13.5px] text-muted">
            <span>{album.date}</span>
            <span className="opacity-50">·</span>
            <span>{album.count} photos</span>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <ArrowButton label="Previous album" dir="left" onClick={onPrevAlbum} />
          <ArrowButton label="Next album" dir="right" onClick={onNextAlbum} />
        </div>
      </div>

      <motion.div
        key={album.title}
        className="mt-8 [column-gap:16px] [column-width:230px]"
        initial={reduce ? undefined : "hidden"}
        animate={reduce ? undefined : "show"}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.035, delayChildren: 0.04 } },
        }}
      >
        {tiles.map((n) => {
          const h = TILE_HEIGHTS[n % TILE_HEIGHTS.length];
          return (
            <motion.button
              key={n}
              type="button"
              onClick={() => onOpenPhoto(n)}
              variants={{
                hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
                show: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.6, ease: EASE },
                },
              }}
              className="group mb-4 block w-full cursor-pointer overflow-hidden rounded-xl border border-line bg-navy [break-inside:avoid]"
              style={{ height: h }}
            >
              <span
                className="relative flex h-full w-full items-center justify-center transition-transform duration-500 group-hover:scale-105"
                style={{ background: tileGradient(n) }}
              >
                <span className="hero-grid-mask absolute inset-0 opacity-[0.06]" />
                <span className="relative text-[22px] font-extrabold tracking-[0.02em] text-white/85">
                  #{n + 1}
                </span>
                <span className="absolute inset-0 bg-navy-deep/0 transition-colors duration-[250ms] group-hover:bg-navy-deep/25" />
              </span>
            </motion.button>
          );
        })}
      </motion.div>
    </Container>
  );
}

function ArrowButton({
  label,
  dir,
  onClick,
}: {
  label: string;
  dir: "left" | "right";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-[18px] font-bold text-navy transition-all duration-[200ms] hover:-translate-y-[2px] hover:border-gold hover:text-gold hover:shadow-card"
    >
      {dir === "left" ? "←" : "→"}
    </button>
  );
}

/* ── Lightbox ──────────────────────────────────────────────────── */
function Lightbox({
  title,
  index,
  count,
  onClose,
  onPrev,
  onNext,
  reduce,
}: {
  title: string;
  index: number;
  count: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  reduce: boolean | null;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-md sm:p-8"
      style={{ backgroundColor: "rgba(8,16,33,0.92)" }}
      initial={reduce ? undefined : { opacity: 0 }}
      animate={reduce ? undefined : { opacity: 1 }}
      exit={reduce ? undefined : { opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-2xl leading-none text-white/80 transition-colors hover:border-gold hover:text-gold"
      >
        ×
      </button>

      <button
        type="button"
        aria-label="Previous photo"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 text-2xl text-white/80 transition-colors hover:border-gold hover:text-gold sm:left-6"
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="Next photo"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 text-2xl text-white/80 transition-colors hover:border-gold hover:text-gold sm:right-6"
      >
        ›
      </button>

      <motion.div
        className="w-full max-w-[860px]"
        onClick={(e) => e.stopPropagation()}
        initial={reduce ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
        animate={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
        exit={reduce ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.28, ease: EASE }}
      >
        <div
          key={index}
          className="relative flex aspect-[3/2] w-full items-center justify-center overflow-hidden rounded-2xl"
          style={{ background: tileGradient(index) }}
        >
          <span className="hero-grid-mask absolute inset-0 opacity-[0.06]" />
          <span className="relative text-[64px] font-extrabold tracking-[0.02em] text-white/85">
            #{index + 1}
          </span>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="text-[15px] font-bold text-white">{title}</div>
          <div className="text-[13px] font-semibold text-white/60">
            Photo {index + 1} of {count}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
