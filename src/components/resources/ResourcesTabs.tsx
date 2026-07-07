"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { clsx } from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import {
  featuredPost,
  blogPosts,
  comments,
  albums,
} from "@/lib/data/resources";

const TABS = [
  { id: "blog", label: "Blog" },
  { id: "album", label: "Album" },
  { id: "contact", label: "Contact Us" },
] as const;

type TabId = (typeof TABS)[number]["id"];

function isTabId(v: string): v is TabId {
  return TABS.some((t) => t.id === v);
}

export function ResourcesTabs() {
  const [active, setActive] = useState<TabId>("blog");

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.replace("#", "");
      if (isTabId(hash)) setActive(hash);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const selectTab = (id: TabId) => {
    setActive(id);
    if (typeof window !== "undefined") {
      history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <>
      {/* Sticky sub-nav */}
      <div className="sticky top-[64px] z-30 border-y border-line bg-white/90 backdrop-blur">
        <Container width="normal">
          <div className="flex justify-start gap-1 overflow-x-auto sm:justify-center sm:gap-2">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => selectTab(t.id)}
                className={clsx(
                  "relative whitespace-nowrap px-4 py-4 text-[14.5px] font-semibold transition-colors sm:px-6",
                  active === t.id ? "text-navy" : "text-muted hover:text-navy",
                )}
              >
                {t.label}
                {active === t.id ? (
                  <motion.span
                    layoutId="resources-tab-underline"
                    className="absolute inset-x-3 bottom-0 h-[3px] rounded-full bg-gold"
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                ) : null}
              </button>
            ))}
          </div>
        </Container>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {active === "blog" ? <BlogSection /> : null}
          {active === "album" ? <AlbumSection /> : null}
          {active === "contact" ? <ContactSection /> : null}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

/* ── Blog ────────────────────────────────────────────────── */
function BlogSection() {
  return (
    <section id="blog" className="bg-white py-[clamp(56px,8vw,96px)]">
      <Container width="normal">
        <Reveal className="mb-9 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[640px]">
            <div className="eyebrow mb-3">Blog</div>
            <h2 className="m-0 text-[clamp(28px,4vw,36px)] font-extrabold tracking-[-0.02em] text-navy">
              Stories, insights &amp; updates
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-muted">
              Platform guides, reunion recaps, and reflections from
              Laboratorians across the generations.
            </p>
          </div>
          <Link
            href="#"
            className="whitespace-nowrap text-[14.5px] font-bold text-navy no-underline hover:text-gold"
          >
            All articles →
          </Link>
        </Reveal>

        {/* Featured */}
        <Reveal className="mb-8">
          <article className="grid overflow-hidden rounded-2xl border border-line bg-white transition-all duration-[250ms] hover:border-gold hover:shadow-card lg:grid-cols-[1fr_1.3fr]">
            <div className="relative aspect-[16/10] overflow-hidden bg-navy lg:aspect-auto">
              <Image
                src={featuredPost.cover}
                alt={featuredPost.title}
                fill
                sizes="(max-width:1024px) 100vw, 500px"
                className="object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[11px] font-bold text-[#1a1505]">
                Featured
              </span>
            </div>
            <div className="flex flex-col justify-center p-7 lg:p-9">
              <div className="flex flex-wrap items-center gap-2.5 text-[12.5px] text-muted-2">
                <span className="rounded-[14px] bg-navy/7 px-2.5 py-1 font-bold text-navy">
                  {featuredPost.category}
                </span>
                <span>{featuredPost.date}</span>
                <span className="opacity-50">·</span>
                <span>{featuredPost.read}</span>
              </div>
              <h3 className="mt-4 text-[clamp(20px,2.4vw,26px)] font-bold leading-[1.25] tracking-[-0.01em] text-ink">
                {featuredPost.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-muted">
                {featuredPost.excerpt}
              </p>
              <div className="mt-6 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-navy text-[13px] font-bold text-gold">
                    {featuredPost.authorInitials}
                  </div>
                  <span className="text-[13.5px] font-semibold text-ink-2">
                    {featuredPost.author}
                  </span>
                </div>
                <Link
                  href="#"
                  className="whitespace-nowrap text-[14px] font-bold text-navy no-underline hover:text-gold"
                >
                  Read article →
                </Link>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Post cards */}
        <Stagger className="grid gap-5 md:grid-cols-3">
          {blogPosts.map((p) => (
            <StaggerItem key={p.title}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card">
                <div className="relative aspect-[16/9] overflow-hidden bg-navy">
                  {p.image ? (
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width:768px) 100vw, 360px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-mid to-gold-ink" />
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-navy-deep/70 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                    {p.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="m-0 text-[16.5px] font-bold leading-[1.3] tracking-[-0.01em] text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[14px] leading-[1.6] text-muted">
                    {p.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-line-soft pt-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-navy text-[11.5px] font-bold text-gold">
                        {p.authorInitials}
                      </div>
                      <div className="leading-tight">
                        <div className="text-[12.5px] font-semibold text-ink-2">
                          {p.author}
                        </div>
                        <div className="text-[11.5px] text-muted-2">
                          {p.date} · {p.read}
                        </div>
                      </div>
                    </div>
                    <span className="whitespace-nowrap text-[12px] font-semibold text-muted-2">
                      💬 {p.comments}
                    </span>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Discussion */}
        <Reveal className="mt-10">
          <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="m-0 text-xl font-bold tracking-[-0.01em] text-navy">
                Discussion
              </h3>
              <span className="rounded-full bg-navy/8 px-2.5 py-1 text-[11px] font-semibold text-navy">
                3 comments
              </span>
            </div>
            <p className="mt-1.5 text-[13.5px] text-muted">
              On &ldquo;Everything OLsA Can Do: A Complete Feature Guide&rdquo;
            </p>

            <div className="mt-6 flex flex-col gap-5">
              {comments.map((c) => (
                <div
                  key={c.name}
                  className="flex gap-3.5 border-b border-line-soft pb-5 last:border-none last:pb-0"
                >
                  <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-navy text-[13px] font-bold text-gold">
                    {c.initials}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-[14.5px] font-bold text-ink">
                        {c.name}
                      </span>
                      <span className="rounded-full bg-gold/15 px-2.5 py-[3px] text-[11px] font-semibold text-gold-ink">
                        Batch {c.batch}
                      </span>
                      <span className="text-[12.5px] text-muted-2">
                        {c.date}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[14.5px] leading-[1.6] text-ink-2">
                      {c.text}
                    </p>
                    <button
                      type="button"
                      className="mt-2 text-[13px] font-semibold text-muted hover:text-gold"
                    >
                      Reply
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Comment form */}
            <div className="mt-7 flex gap-3.5 border-t border-line pt-6">
              <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-navy text-[13px] font-bold text-gold">
                IC
              </div>
              <div className="flex-1">
                <textarea
                  rows={3}
                  placeholder="Add a comment as a member…"
                  className="w-full resize-none rounded-xl border-[1.5px] border-line bg-cloud px-4 py-3 text-[14.5px] text-ink outline-none transition-colors focus:border-gold"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[12.5px] text-muted">
                    Only verified members can comment.{" "}
                    <Link
                      href="/login"
                      className="font-semibold text-navy no-underline hover:text-gold"
                    >
                      Log in
                    </Link>{" "}
                    to join the discussion.
                  </p>
                  <Button variant="navy">Post Comment</Button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* ── Album ───────────────────────────────────────────────── */
function AlbumSection() {
  return (
    <section id="album" className="bg-cloud py-[clamp(56px,8vw,96px)]">
      <Container width="normal">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[640px]">
            <div className="eyebrow mb-3">Album</div>
            <h2 className="m-0 text-[clamp(28px,4vw,36px)] font-extrabold tracking-[-0.02em] text-navy">
              Moments, captured
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-muted">
              Reunions, picnics, concerts, and quiet corridors — the visual
              memory of the brotherhood, album by album.
            </p>
          </div>
          <Link
            href="/albums"
            className="whitespace-nowrap text-[14.5px] font-bold text-navy no-underline hover:text-gold"
          >
            All albums →
          </Link>
        </Reveal>

        <Stagger className="grid grid-cols-[repeat(auto-fill,minmax(258px,1fr))] gap-5">
          {albums.map((al) => (
            <StaggerItem key={al.title}>
              <Link
                href={al.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white no-underline transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card"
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
                  <span className="absolute right-3 top-3 rounded-full bg-navy-deep/70 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                    {al.count}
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
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

/* ── Contact ─────────────────────────────────────────────── */
const contactInfo = [
  { icon: "✉", label: "Email", value: "info@laboratorians.net" },
  { icon: "⌖", label: "Office", value: "Government Laboratory High School, Dhaka" },
  { icon: "☎", label: "Response time", value: "Within 2–3 business days" },
] as const;

function ContactSection() {
  return (
    <section id="contact" className="bg-white py-[clamp(56px,8vw,96px)]">
      <Container width="normal">
        <div className="grid items-start gap-[clamp(40px,5vw,72px)] lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="eyebrow mb-3">Contact Us</div>
            <h2 className="m-0 text-[clamp(28px,4vw,36px)] font-extrabold tracking-[-0.02em] text-navy">
              We&apos;d love to hear from you
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-muted">
              Questions about membership, an event, or the platform? Reach the
              committee directly — we usually reply within a couple of days.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              {contactInfo.map((c) => (
                <div key={c.label} className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy/8 text-xl text-navy">
                    {c.icon}
                  </div>
                  <div>
                    <div className="text-[12.5px] font-semibold uppercase tracking-[0.1em] text-muted-2">
                      {c.label}
                    </div>
                    <div className="mt-0.5 text-[15px] font-semibold text-ink">
                      {c.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-line bg-cloud p-6 sm:p-8">
              <h3 className="m-0 text-xl font-bold tracking-[-0.01em] text-navy">
                Send a message
              </h3>
              <form className="mt-6 flex flex-col gap-4">
                <Field label="Name" placeholder="Your name" />
                <Field label="Email" type="email" placeholder="you@example.com" />
                <Field label="Subject" placeholder="What's this about?" />
                <div>
                  <label className="mb-1.5 block text-[13px] font-semibold text-ink-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Write your message..."
                    className="w-full resize-none rounded-xl border-[1.5px] border-line bg-white px-4 py-3 text-[14.5px] text-ink outline-none transition-colors focus:border-gold"
                  />
                </div>
                <Button variant="navy" size="lg" className="mt-1 w-full">
                  Send Message
                </Button>
              </form>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-[13px] font-semibold text-ink-2">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border-[1.5px] border-line bg-white px-4 py-3 text-[14.5px] text-ink outline-none transition-colors focus:border-gold"
      />
    </div>
  );
}
