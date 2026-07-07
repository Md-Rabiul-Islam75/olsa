import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Counter } from "@/components/motion/Counter";
import { Hero } from "@/components/home/Hero";
import {
  heroStats,
  albums,
  members,
  events,
  posts,
  featuredVideo,
  moreVideos,
  joinSteps,
} from "@/lib/data/home";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* ── Album ─────────────────────────────────────────────── */}
      <section
        id="album"
        className="border-y border-line-soft bg-white py-[clamp(56px,8vw,96px)]"
      >
        <Container width="normal">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[640px]">
              <div className="eyebrow mb-3">Album</div>
              <h2 className="m-0 text-[clamp(28px,4vw,36px)] font-extrabold tracking-[-0.02em] text-navy">
                Moments, Captured
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-muted">
                Reunions, picnics, concerts, and quiet corridors — the visual
                memory of the brotherhood. Open any album to browse every photo.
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
                      src={al.cover!}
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

      {/* ── Stats band ────────────────────────────────────────── */}
      <section id="stats" className="bg-navy">
        <Container
          width="normal"
          className="grid grid-cols-2 gap-y-8 py-[clamp(40px,6vw,64px)] md:grid-cols-4"
        >
          {heroStats.map((st) => (
            <div key={st.label} className="px-4 text-center md:border-l md:border-white/12 md:first:border-l-0">
              <div className="text-[clamp(38px,5vw,52px)] font-extrabold leading-none tracking-[-0.02em] text-gold">
                <Counter to={st.count} suffix={st.suffix} />
              </div>
              <div className="mt-2.5 text-sm font-medium text-white/70">
                {st.label}
              </div>
            </div>
          ))}
        </Container>
      </section>

      {/* ── Reconnect ─────────────────────────────────────────── */}
      <section id="reconnect" className="py-[clamp(64px,9vw,110px)]">
        <Container width="normal">
          <div className="grid items-center gap-[clamp(40px,5vw,72px)] lg:grid-cols-[1fr_1.05fr]">
            <Reveal>
              <div className="eyebrow mb-4">Find Your Batchmates</div>
              <h2 className="m-0 text-[clamp(28px,4vw,38px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-navy">
                Still looking for your old batchmates?
              </h2>
              <p className="mt-5 max-w-[420px] text-base leading-[1.6] text-muted">
                Over 7,500 Laboratorians are listed in our alumni directory.
                Search by batch year and reconnect with the people who shared
                your corridors.
              </p>
              <form className="mt-7 flex flex-wrap gap-2.5">
                <div className="flex min-w-[200px] flex-1 items-center gap-2.5 rounded-[10px] border-[1.5px] border-line bg-white px-3.5 focus-within:border-gold">
                  <span className="text-muted-2">⌕</span>
                  <input
                    type="text"
                    placeholder="Enter your batch year..."
                    className="w-full border-none bg-transparent py-3.5 text-[15px] text-ink outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-[10px] bg-navy px-6 text-[15px] font-bold text-white transition-transform hover:scale-[1.02]"
                >
                  Search
                </button>
              </form>
              <div className="mt-5 flex flex-wrap gap-[22px]">
                <Link
                  href="/login"
                  className="text-sm font-semibold text-navy no-underline hover:text-gold"
                >
                  Already a member? Log in →
                </Link>
                <Link
                  href="/join"
                  className="text-sm font-medium text-muted no-underline hover:text-gold"
                >
                  New here? Join OLsA →
                </Link>
              </div>
            </Reveal>

            <Stagger className="grid grid-cols-[repeat(auto-fit,minmax(168px,1fr))] gap-4">
              {members.map((m) => (
                <StaggerItem key={m.name}>
                  <div className="group relative cursor-pointer overflow-hidden rounded-2xl border border-line bg-white p-5 transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card-lg">
                    <div className="flex flex-col items-center text-center">
                      <div className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-navy text-lg font-extrabold tracking-[0.04em] text-gold">
                        {m.initials}
                      </div>
                      <div className="mt-3.5">
                        <div className="select-none blur-[5px] transition group-hover:blur-[5px]">
                          <div className="text-[15px] font-bold text-ink">
                            {m.name}
                          </div>
                          <div className="mt-1.5 text-[13px] text-muted">
                            {m.flag} {m.country}
                          </div>
                          <div className="mt-1 text-xs text-muted-2">
                            {m.industry}
                          </div>
                        </div>
                        <div className="mt-3 inline-block rounded-full bg-gold/15 px-2.5 py-1 text-[11.5px] font-bold tracking-[0.02em] text-gold-ink">
                          Batch {m.batch}
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center bg-white/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100">
                      <span className="rounded-lg bg-gold px-4 py-2.5 text-[13px] font-bold text-[#1a1505] shadow-[0_6px_20px_rgba(201,168,76,0.5)]">
                        Log in to connect →
                      </span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </section>

      {/* ── Activities preview ────────────────────────────────── */}
      <section
        id="activities"
        className="border-y border-line-soft bg-white py-[clamp(56px,8vw,96px)]"
      >
        <Container width="normal">
          <Reveal className="mb-12">
            <SectionHeading
              eyebrow="Activities"
              title="What's Happening"
              align="center"
            />
          </Reveal>

          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Events */}
            <StaggerItem className="rounded-2xl border border-line-soft bg-cloud p-6">
              <div className="mb-[18px] text-[11.5px] font-bold uppercase tracking-[0.14em] text-muted-2">
                Events
              </div>
              {events.map((e) => (
                <div
                  key={e.title}
                  className="mb-3.5 rounded-[10px] border border-line border-l-[3px] border-l-gold bg-white p-4 transition-all hover:-translate-y-[3px] hover:shadow-card"
                >
                  <div className="text-[14.5px] font-bold leading-[1.35] text-ink">
                    {e.title}
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    <span className="text-[12.5px] text-muted">{e.date}</span>
                    <span className="rounded-[14px] bg-navy/8 px-2.5 py-[3px] text-[11px] font-semibold text-navy">
                      {e.cat}
                    </span>
                    <span className="rounded-[14px] bg-gold/15 px-2.5 py-[3px] text-[11px] font-semibold text-gold-ink">
                      {e.tag}
                    </span>
                  </div>
                </div>
              ))}
              <Link
                href="/activities#events"
                className="text-[13px] font-semibold text-muted no-underline hover:text-gold"
              >
                View all events →
              </Link>
            </StaggerItem>

            {/* Notice board */}
            <StaggerItem className="flex flex-col rounded-2xl border border-line-soft bg-cloud p-6">
              <div className="mb-[18px] text-[11.5px] font-bold uppercase tracking-[0.14em] text-muted-2">
                Notice Board
              </div>
              <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-[#D8DCE2] bg-white px-5 py-9 text-center">
                <div className="mb-3.5 text-3xl">📋</div>
                <div className="text-[14.5px] font-semibold text-ink-2">
                  No notices right now
                </div>
                <div className="mt-1 text-[13px] text-muted-2">
                  Check back soon.
                </div>
              </div>
              <Link
                href="/activities#notices"
                className="mt-[18px] text-[13px] font-semibold text-muted no-underline hover:text-gold"
              >
                View all notices →
              </Link>
            </StaggerItem>

            {/* Poll board */}
            <StaggerItem className="flex flex-col rounded-2xl border border-line-soft bg-cloud p-6">
              <div className="mb-[18px] text-[11.5px] font-bold uppercase tracking-[0.14em] text-muted-2">
                Poll Board
              </div>
              <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-[#D8DCE2] bg-white px-5 py-9 text-center">
                <div className="mb-3.5 text-3xl">📊</div>
                <div className="text-[14.5px] font-semibold text-ink-2">
                  No active polls right now
                </div>
                <div className="mt-1 text-[13px] text-muted-2">
                  New polls open periodically.
                </div>
              </div>
              <Link
                href="/activities#polls"
                className="mt-[18px] text-[13px] font-semibold text-muted no-underline hover:text-gold"
              >
                View all polls →
              </Link>
            </StaggerItem>
          </Stagger>

          <div className="mt-9 text-center">
            <Link
              href="/activities"
              className="text-[14.5px] font-bold text-navy no-underline hover:text-gold"
            >
              View all activities →
            </Link>
          </div>
        </Container>
      </section>

      {/* ── Stories ───────────────────────────────────────────── */}
      <section id="stories" className="py-[clamp(56px,8vw,96px)]">
        <Container width="normal">
          <Reveal className="mb-11">
            <SectionHeading
              eyebrow="From the Community"
              title="Stories, Insights & News"
            />
          </Reveal>

          <div className="grid items-start gap-7 lg:grid-cols-[1.6fr_1fr]">
            {/* posts */}
            <div className="grid gap-5">
              {posts.map((p) => (
                <Reveal key={p.title}>
                  <article className="rounded-2xl border border-line bg-white p-6 transition-all duration-[250ms] hover:-translate-y-1 hover:shadow-card">
                    {p.image ? (
                      <div className="relative mb-4 aspect-[16/7] overflow-hidden rounded-xl bg-navy">
                        <Image
                          src={p.image}
                          alt={p.title}
                          fill
                          sizes="(max-width:1024px) 100vw, 640px"
                          className="object-cover"
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-navy-deep/70 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                          {p.cat}
                        </span>
                      </div>
                    ) : null}
                    <div className="flex flex-wrap items-center gap-3 text-[12.5px] text-muted-2">
                      <span className="rounded-[14px] bg-navy/7 px-2.5 py-1 font-bold text-navy">
                        {p.cat}
                      </span>
                      <span>{p.date}</span>
                      <span className="opacity-50">·</span>
                      <span>{p.views} views</span>
                    </div>
                    <h3 className="mt-3.5 text-xl font-bold leading-[1.3] tracking-[-0.01em] text-ink">
                      {p.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.6] text-muted">
                      {p.excerpt}
                    </p>
                    <div className="mt-[18px] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-navy text-[12.5px] font-bold text-gold">
                          {p.authorInitials}
                        </div>
                        <span className="text-[13.5px] font-semibold text-ink-2">
                          {p.author}
                        </span>
                      </div>
                      <Link
                        href="/resources#blog"
                        className="text-[13.5px] font-bold text-navy no-underline hover:text-gold"
                      >
                        Read More →
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* youtube rail */}
            <Reveal>
              <div className="mb-3.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-muted-2">
                Watch on YouTube
              </div>
              <VideoThumb v={featuredVideo} large />
              <div className="mt-2 text-sm font-semibold text-ink-2">
                {featuredVideo.title}
              </div>
              {featuredVideo.views ? (
                <div className="mt-1 text-xs font-semibold text-muted-2">
                  {featuredVideo.views}
                </div>
              ) : null}

              <div className="mt-5 flex flex-col gap-5 border-t border-line-soft pt-5">
                {moreVideos.map((v) => (
                  <a
                    key={v.title}
                    href={v.href}
                    target="_blank"
                    rel="noopener"
                    className="no-underline"
                  >
                    <VideoThumb v={v} />
                    <div className="mt-3 text-sm font-semibold leading-[1.4] text-ink-2">
                      {v.title}
                    </div>
                    {v.views ? (
                      <div className="mt-1 text-xs font-semibold text-muted-2">
                        {v.views}
                      </div>
                    ) : null}
                  </a>
                ))}
              </div>

              <a
                href={featuredVideo.href}
                target="_blank"
                rel="noopener"
                className="mt-5 inline-block text-[13.5px] font-bold text-navy no-underline hover:text-gold"
              >
                Visit our YouTube channel →
              </a>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── Fundraiser strip ──────────────────────────────────── */}
      <section className="border-y border-line bg-[#F3F4F6]">
        <Container
          width="normal"
          className="flex flex-wrap items-center justify-between gap-8 py-[clamp(28px,4vw,40px)]"
        >
          <div className="min-w-[220px] flex-1">
            <div className="mb-2 text-[11.5px] font-bold uppercase tracking-[0.14em] text-gold-ink">
              Active Fundraiser
            </div>
            <div className="text-lg font-bold text-navy">olsa.net</div>
            <div className="mt-0.5 text-[13.5px] text-muted">
              Purchase the olsa.net domain for OLsA
            </div>
          </div>
          <div className="min-w-[260px] flex-[1.4]">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-sm text-ink-2">
                <strong className="text-ink">BDT 109.99</strong> raised of{" "}
                <strong className="text-ink">BDT 300,000</strong> goal
              </span>
              <span className="text-[12.5px] font-bold text-gold-ink">
                0.04% funded
              </span>
            </div>
            <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-line">
              <div className="h-full w-[max(4px,0.04%)] rounded-full bg-gradient-to-r from-gold to-gold-soft" />
            </div>
          </div>
          <Button href="/donate" variant="navy" className="whitespace-nowrap">
            Donate Now
          </Button>
        </Container>
      </section>

      {/* ── Join CTA ──────────────────────────────────────────── */}
      <section id="join" className="relative overflow-hidden bg-navy">
        <div className="pointer-events-none absolute inset-0 opacity-50 [background:radial-gradient(80%_120%_at_80%_0%,rgba(201,168,76,0.16),transparent_55%),radial-gradient(70%_100%_at_0%_100%,rgba(201,168,76,0.1),transparent_50%)]" />
        <Container
          width="narrow"
          className="relative py-[clamp(64px,9vw,108px)] text-center"
        >
          <Reveal>
            <div className="eyebrow mb-4">Become Part of the Brotherhood</div>
            <h2 className="m-0 text-[clamp(30px,5vw,42px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-white">
              65 Years of Bonds.
              <br />
              Join the Legacy.
            </h2>
          </Reveal>

          <Stagger className="my-12 grid grid-cols-1 gap-7 sm:grid-cols-3">
            {joinSteps.map((s) => (
              <StaggerItem key={s.num} className="text-left">
                <div className="text-[38px] font-extrabold leading-none tracking-[-0.02em] text-gold">
                  {s.num}
                </div>
                <div className="mt-2.5 text-lg font-bold text-white">
                  {s.title}
                </div>
                <div className="mt-1.5 max-w-[220px] text-sm leading-[1.55] text-white/65">
                  {s.desc}
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal>
            <Button href="/join" variant="gold" size="lg" className="px-10 py-4">
              Join OLsA
            </Button>
            <div className="mt-[22px]">
              <Link
                href="/login"
                className="text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-gold"
              >
                Already a member? Log in →
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

/** Gradient/thumbnail video tile with a gold play button. */
function VideoThumb({ v, large = false }: { v: { thumb: string; dur?: string }; large?: boolean }) {
  return (
    <div
      className={`relative flex ${large ? "aspect-video" : "aspect-video"} items-center justify-center overflow-hidden rounded-xl bg-navy transition-transform hover:scale-[1.01]`}
    >
      <Image
        src={v.thumb}
        alt=""
        fill
        sizes="369px"
        className="object-cover opacity-90"
      />
      <div className="relative flex h-[62px] w-[62px] items-center justify-center rounded-full bg-gold shadow-[0_8px_28px_rgba(201,168,76,0.5)]">
        <div className="ml-[5px] h-0 w-0 border-b-[11px] border-l-[18px] border-t-[11px] border-b-transparent border-l-[#1a1505] border-t-transparent" />
      </div>
      {v.dur ? (
        <div className="absolute bottom-2.5 right-3 rounded bg-navy-deep/80 px-[7px] py-0.5 text-[11px] font-bold tracking-[0.02em] text-white">
          {v.dur}
        </div>
      ) : null}
    </div>
  );
}
