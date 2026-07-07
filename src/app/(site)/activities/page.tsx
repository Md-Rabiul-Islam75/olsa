import Link from "next/link";
import type { Metadata } from "next";
import { clsx } from "clsx";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { SubNav, type SubNavTab } from "@/components/subnav/SubNav";
import { PollCard } from "@/components/activities/PollCard";
import { IdeaBank } from "@/components/activities/IdeaBank";
import { AlbumLightbox } from "@/components/activities/AlbumLightbox";

export const metadata: Metadata = {
  title: "Activities",
};

const tabs: SubNavTab[] = [
  { id: "events", label: "Events" },
  { id: "notices", label: "Notice Board" },
  { id: "polls", label: "Poll Board" },
  { id: "ideas", label: "Idea Bank" },
  { id: "fundraisers", label: "Fundraisers" },
];

type EventTag = "Free" | "Ticketed" | "Invite Only" | "Open";
type EventItem = {
  mon: string;
  day: string;
  cat: string;
  tag: EventTag;
  title: string;
  place: string;
};
const events: EventItem[] = [
  {
    mon: "Jun",
    day: "20",
    cat: "Picnic",
    tag: "Free",
    title: "OLsA-NA North East Chapter Picnic 2026",
    place: "Harriman State Park, New York",
  },
  {
    mon: "Jul",
    day: "12",
    cat: "Reunion",
    tag: "Ticketed",
    title: "Grand Reunion 2026 — 65 Years Gala",
    place: "Dhaka · venue by poll",
  },
  {
    mon: "May",
    day: "25",
    cat: "Council",
    tag: "Invite Only",
    title: "নির্বাহী পরিষদ সভা — Executive Council Meeting",
    place: "OLsA Office, Dhaka",
  },
  {
    mon: "Aug",
    day: "09",
    cat: "Meetup",
    tag: "Open",
    title: "UK & Europe Chapter Family Day",
    place: "Hyde Park, London",
  },
];

type Notice = {
  pinned: boolean;
  cat: string;
  date: string;
  title: string;
  body: string;
};
const notices: Notice[] = [
  {
    pinned: true,
    cat: "Executive Committee",
    date: "Jun 10, 2026",
    title: "Nominations open for the 2026–2028 Executive Committee",
    body: "Eligible members may submit nominations through the member dashboard until June 30. Voting opens in July.",
  },
  {
    pinned: false,
    cat: "Finance",
    date: "Jun 02, 2026",
    title: "Annual membership renewal window now open",
    body: "General members can renew for the 2026–27 cycle from your profile. Life members are unaffected.",
  },
  {
    pinned: false,
    cat: "Directory",
    date: "May 28, 2026",
    title: "Verify your profile details before the reunion",
    body: "Please confirm your batch year and contact information so reunion invitations reach you correctly.",
  },
];

type Fundraiser = {
  statusLabel: string;
  pctLabel: string;
  title: string;
  desc: string;
  barWidth: string;
  raised: string;
  goal: string;
};
const fundraisers: Fundraiser[] = [
  {
    statusLabel: "Active",
    pctLabel: "0.04% funded",
    title: "olsa.net domain acquisition",
    desc: "Purchase the olsa.net domain to give the association a permanent home online.",
    barWidth: "max(4px,0.04%)",
    raised: "BDT 110",
    goal: "BDT 300,000",
  },
  {
    statusLabel: "Active",
    pctLabel: "35% funded",
    title: "School science lab renovation",
    desc: "Modernize the chemistry and physics labs that gave the school its name.",
    barWidth: "35%",
    raised: "BDT 86,500",
    goal: "BDT 250,000",
  },
];

const tagStyle: Record<EventTag, string> = {
  Free: "bg-success/15 text-success",
  Open: "bg-success/15 text-success",
  Ticketed: "bg-gold/15 text-gold-ink",
  "Invite Only": "bg-gold/15 text-gold-ink",
};

export default function ActivitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Activities"
        title={
          <>
            The life of the
            <br />
            association, in motion.
          </>
        }
        sub="Reunions and picnics, notices that matter, polls that shape decisions, and the ideas members raise to move OLsA forward — all in one place."
        ctas={[
          { label: "See Upcoming Events", href: "#events", variant: "gold" },
          { label: "Share an Idea", href: "#ideas", variant: "ghostLight" },
        ]}
      />

      <SubNav tabs={tabs} />

      {/* ── Events ────────────────────────────────────────────── */}
      <Section id="events" tone="cloud" className="scroll-mt-[40px]">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Events"
            title="What is coming up"
            sub="Picnics, reunions, and council meetings hosted by chapters around the world. RSVP from your member dashboard."
          />
          <Link
            href="#"
            className="whitespace-nowrap text-[14.5px] font-bold text-navy no-underline hover:text-gold"
          >
            View full calendar →
          </Link>
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {events.map((e) => (
            <StaggerItem
              key={e.title}
              className="flex gap-5 rounded-2xl border border-line bg-white p-6 transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card"
            >
              <div className="flex h-[68px] w-[68px] shrink-0 flex-col items-center justify-center rounded-xl bg-navy">
                <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-gold">
                  {e.mon}
                </span>
                <span className="text-[24px] font-extrabold leading-none text-white">
                  {e.day}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-navy/8 px-2.5 py-1 text-[11px] font-semibold text-navy">
                    {e.cat}
                  </span>
                  <span
                    className={clsx(
                      "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                      tagStyle[e.tag],
                    )}
                  >
                    {e.tag}
                  </span>
                </div>
                <h3 className="mt-2.5 text-[16.5px] font-bold leading-[1.3] text-ink">
                  {e.title}
                </h3>
                <div className="mt-2 flex items-center gap-1.5 text-[13px] text-muted">
                  <span aria-hidden>📍</span>
                  {e.place}
                </div>
                <Link
                  href="#"
                  className="mt-3 inline-block text-[13px] font-bold text-navy no-underline hover:text-gold"
                >
                  View Details →
                </Link>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* ── Notice Board ──────────────────────────────────────── */}
      <Section id="notices" tone="white" bordered className="scroll-mt-[40px]">
        <Reveal className="mb-10">
          <SectionHeading
            eyebrow="Notice Board"
            title="Official announcements"
            sub="Notices from the Executive Committee and chapter conveners. Pinned items stay at the top."
          />
        </Reveal>

        <Stagger className="flex flex-col gap-4">
          {notices.map((n) => (
            <StaggerItem
              key={n.title}
              className={clsx(
                "rounded-2xl border border-line border-l-[4px] bg-white p-6 transition-all duration-[250ms] hover:-translate-y-[3px] hover:shadow-card",
                n.pinned ? "border-l-gold" : "border-l-navy",
              )}
            >
              <div className="flex flex-wrap items-center gap-2">
                {n.pinned ? (
                  <span className="rounded-full bg-gold/15 px-2.5 py-1 text-[11px] font-bold text-gold-ink">
                    Pinned
                  </span>
                ) : null}
                <span className="rounded-full bg-navy/8 px-2.5 py-1 text-[11px] font-semibold text-navy">
                  {n.cat}
                </span>
                <span className="text-[12.5px] text-muted-2">{n.date}</span>
              </div>
              <h3 className="mt-3 text-[17.5px] font-bold leading-[1.3] text-ink">
                {n.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-muted">
                {n.body}
              </p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-8">
          <Link
            href="#"
            className="text-[14.5px] font-bold text-navy no-underline hover:text-gold"
          >
            View all notices →
          </Link>
        </Reveal>
      </Section>

      {/* ── Poll Board ────────────────────────────────────────── */}
      <Section id="polls" tone="cloud" className="scroll-mt-[40px]">
        <Reveal>
          <PollCard />
        </Reveal>
      </Section>

      {/* ── Idea Bank ─────────────────────────────────────────── */}
      <Section id="ideas" tone="white" bordered className="scroll-mt-[40px]">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Idea Bank"
            title="Ideas from the brotherhood"
            sub="Members propose initiatives; the community upvotes. The most-supported ideas reach the Executive Committee."
          />
          <Button href="#" variant="navy" className="whitespace-nowrap">
            + Submit an idea
          </Button>
        </Reveal>
        <Reveal>
          <IdeaBank />
        </Reveal>
      </Section>

      {/* ── Fundraisers ───────────────────────────────────────── */}
      <Section id="fundraisers" tone="cloud" className="scroll-mt-[40px]">
        <Reveal className="mb-10">
          <SectionHeading
            eyebrow="Fundraisers"
            title="Give back, together"
            sub="Member-led campaigns that strengthen the school and the association. Every contribution is tracked transparently."
          />
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {fundraisers.map((f) => (
            <StaggerItem
              key={f.title}
              className="flex flex-col rounded-2xl border border-line bg-white p-6 transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-success/15 px-2.5 py-1 text-[11px] font-bold text-success">
                  {f.statusLabel}
                </span>
                <span className="text-[12.5px] font-bold text-gold-ink">
                  {f.pctLabel}
                </span>
              </div>
              <h3 className="mt-4 text-[19px] font-bold leading-[1.3] text-ink">
                {f.title}
              </h3>
              <p className="mt-2 flex-1 text-[14px] leading-[1.6] text-muted">
                {f.desc}
              </p>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-gold to-gold-soft"
                  style={{ width: f.barWidth }}
                />
              </div>
              <div className="mt-2.5 text-[13.5px] text-ink-2">
                <strong className="text-ink">{f.raised}</strong> raised of{" "}
                <strong className="text-ink">{f.goal}</strong> goal
              </div>
              <Button href="#" variant="navy" className="mt-5 w-full">
                Donate Now
              </Button>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* ── Photo Albums (always visible) ─────────────────────── */}
      <Section id="album" tone="white" bordered className="scroll-mt-[40px]">
        <Reveal className="mb-10">
          <SectionHeading
            eyebrow="Community Moments"
            title="Photo Albums"
            sub="Reunions, concerts, picnics and milestones — captured by Laboratorians, for Laboratorians. Open an album to browse the gallery."
          />
        </Reveal>
        <Reveal>
          <AlbumLightbox />
        </Reveal>
      </Section>

      {/* ── Final CTA ─────────────────────────────────────────── */}
      <section id="cta" className="relative overflow-hidden bg-navy">
        <div className="pointer-events-none absolute inset-0 opacity-50 [background:radial-gradient(80%_120%_at_80%_0%,rgba(201,168,76,0.16),transparent_55%),radial-gradient(70%_100%_at_0%_100%,rgba(201,168,76,0.1),transparent_50%)]" />
        <div className="relative mx-auto max-w-[980px] px-4 py-[clamp(64px,9vw,108px)] text-center sm:px-6 lg:px-12">
          <Reveal>
            <div className="eyebrow mb-4">Stay in the Loop</div>
            <h2 className="m-0 text-[clamp(30px,5vw,42px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-white">
              Don't miss the next reunion.
            </h2>
            <p className="mx-auto mt-5 max-w-[560px] text-base leading-[1.6] text-white/70">
              Members get event invites, vote on polls, and post to the Idea
              Bank. Join to take part.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3.5">
              <Button href="/join" variant="gold" size="lg">
                Join OLsA
              </Button>
              <Button href="/#reconnect" variant="ghostLight" size="lg">
                Find Your Batchmates
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
