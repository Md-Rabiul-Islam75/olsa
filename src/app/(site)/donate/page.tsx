import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { DonationWidget } from "@/components/donate/DonationWidget";

export const metadata: Metadata = {
  title: "Donate",
};

/* ── Data ──────────────────────────────────────────────────────── */

type HeroStat = { value: string; label: string };
type Campaign = {
  title: string;
  desc: string;
  raised: number;
  goal: number;
  donors: number;
  pct: string;
  width: string;
};
type ImpactTier = { amount: string; text: string };
type Pledge = string;
type RecentGift = {
  name: string;
  initials: string;
  cause: string;
  when: string;
  amount: number;
};

const heroStats: HeroStat[] = [
  { value: "৳86.6K", label: "Raised this year" },
  { value: "61", label: "Donors in 2026" },
  { value: "100%", label: "Goes to the cause" },
];

const campaigns: Campaign[] = [
  {
    title: "School science lab renovation",
    desc: "Modernize the chemistry and physics labs that gave the school its name.",
    raised: 86500,
    goal: 250000,
    donors: 58,
    pct: "35% funded",
    width: "35%",
  },
  {
    title: "olsa.net domain acquisition",
    desc: "Secure the olsa.net domain as the association's permanent home online.",
    raised: 110,
    goal: 300000,
    donors: 3,
    pct: "0.04% funded",
    width: "max(4px,0.04%)",
  },
];

const impactTiers: ImpactTier[] = [
  {
    amount: "৳500",
    text: "Covers a student's lab notebook and exam materials for a term.",
  },
  {
    amount: "৳2,500",
    text: "Sponsors a batch reunion welcome kit and printed directory.",
  },
  {
    amount: "৳10,000",
    text: "Funds platform hosting and the member directory for a full month.",
  },
  {
    amount: "৳25,000",
    text: "Equips a section of the renovated science laboratory.",
  },
];

const pledges: Pledge[] = [
  "OLsA takes no commission — 100% of your gift reaches the designated cause.",
  "Donor names are shown only with consent; you may give anonymously.",
  "Annual financial summaries are published to all members each year.",
];

const recentGifts: RecentGift[] = [
  {
    name: "Aneek R Haque",
    initials: "AH",
    cause: "General Fund",
    when: "2h ago",
    amount: 10000,
  },
  {
    name: "Anonymous",
    initials: "··",
    cause: "Lab Renovation",
    when: "5h ago",
    amount: 5000,
  },
  {
    name: "Tareq Bhuiyan",
    initials: "TB",
    cause: "Lab Renovation",
    when: "Yesterday",
    amount: 2500,
  },
  {
    name: "Ayesha Haque",
    initials: "AH",
    cause: "General Fund",
    when: "2 days ago",
    amount: 1000,
  },
  {
    name: "Anonymous",
    initials: "··",
    cause: "olsa.net",
    when: "3 days ago",
    amount: 100,
  },
];

const subNav: { label: string; href: string }[] = [
  { label: "Campaigns", href: "#campaigns" },
  { label: "Your Impact", href: "#impact" },
  { label: "Transparency", href: "#transparency" },
];

function bdt(n: number): string {
  return `BDT ${n.toLocaleString("en-US")}`;
}

/* ── Page ──────────────────────────────────────────────────────── */

export default function DonatePage() {
  return (
    <>
      {/* ── Hero #give ──────────────────────────────────────────── */}
      <section
        id="give"
        className="relative overflow-hidden bg-navy-deep"
      >
        <div aria-hidden className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_75%_18%,rgba(201,168,76,0.14),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_58%_at_50%_47%,rgba(26,58,107,0.45),transparent_72%)]" />
          <div className="hero-grid-mask absolute inset-0 opacity-[0.04]" />
        </div>

        <Container
          width="normal"
          className="relative grid items-center gap-[clamp(40px,5vw,64px)] pb-[clamp(56px,8vw,88px)] pt-[clamp(120px,15vw,176px)] lg:grid-cols-[1fr_0.92fr]"
        >
          <Reveal y={26} blur={6}>
            <div className="eyebrow mb-5">Donate</div>
            <h1 className="m-0 text-[clamp(34px,6vw,56px)] font-extrabold leading-[1.06] tracking-[-0.025em] text-white">
              Keep the light
              <br />
              burning bright.
            </h1>
            <p className="mt-6 max-w-[540px] text-[clamp(16px,2vw,19px)] leading-[1.55] text-white/80">
              Your gift funds the school, the platform, and the reunions that
              keep 7,500+ Laboratorians connected. Every taka is accounted for.
            </p>

            <div className="mt-11 flex flex-wrap gap-x-10 gap-y-5">
              {heroStats.map((s) => (
                <div key={s.label}>
                  <div className="text-[clamp(28px,4vw,40px)] font-extrabold leading-none text-gold">
                    {s.value}
                  </div>
                  <div className="mt-2 text-[13px] font-medium uppercase tracking-[0.1em] text-white/60">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal y={26} blur={6} delay={0.12}>
            <DonationWidget />
          </Reveal>
        </Container>
      </section>

      {/* ── Sticky sub-nav ──────────────────────────────────────── */}
      <div className="sticky top-[72px] z-30 border-y border-line-soft bg-white/85 backdrop-blur-md">
        <Container width="normal">
          <nav className="flex flex-wrap gap-x-7 gap-y-1 py-3.5">
            {subNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[14px] font-semibold text-ink-2 no-underline transition-colors hover:text-gold"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </Container>
      </div>

      {/* ── #campaigns ──────────────────────────────────────────── */}
      <Section id="campaigns" tone="cloud" className="scroll-mt-34">
        <Reveal className="mb-11">
          <SectionHeading
            eyebrow="Active Campaigns"
            title="Where your gift goes"
            sub="Pick a campaign in the donation form, or give to the general fund. Progress on every campaign is tracked openly."
          />
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {campaigns.map((c) => (
            <StaggerItem key={c.title}>
              <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-success/15 px-2.5 py-1 text-[11px] font-bold text-success">
                    Active
                  </span>
                  <span className="text-[12.5px] font-bold text-gold-ink">
                    {c.pct}
                  </span>
                </div>
                <h3 className="mt-4 text-[19px] font-bold leading-[1.3] tracking-[-0.01em] text-ink">
                  {c.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-muted">
                  {c.desc}
                </p>

                <div className="mt-5 h-2 overflow-hidden rounded-full bg-line">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-gold to-gold-soft"
                    style={{ width: c.width }}
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-bold text-ink">
                    {bdt(c.raised)} raised
                  </span>
                  <span className="text-[13px] text-muted">
                    of {bdt(c.goal)} · {c.donors} donors
                  </span>
                </div>

                <div className="mt-6 flex-1" />
                <Button href="#give" variant="navy" className="w-full">
                  Give to this campaign
                </Button>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* ── #impact ─────────────────────────────────────────────── */}
      <Section id="impact" tone="white" bordered className="scroll-mt-34">
        <Reveal className="mb-11">
          <SectionHeading
            eyebrow="Your Impact"
            title="What a gift makes possible"
            sub="Every contribution, big or small, does real work for the school and the association."
          />
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {impactTiers.map((t) => (
            <StaggerItem key={t.amount}>
              <div className="flex h-full flex-col rounded-2xl border border-line bg-cloud p-6 transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card">
                <div className="text-[28px] font-extrabold leading-none tracking-[-0.02em] text-navy">
                  {t.amount}
                </div>
                <div className="my-4 h-[3px] w-10 rounded-full bg-gold" />
                <p className="text-[14.5px] leading-[1.6] text-muted">
                  {t.text}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* ── #transparency ───────────────────────────────────────── */}
      <Section id="transparency" tone="cloud" className="scroll-mt-34">
        <div className="grid items-start gap-[clamp(36px,5vw,64px)] lg:grid-cols-[1fr_0.9fr]">
          <Reveal>
            <div className="eyebrow mb-3">Transparency</div>
            <h2 className="m-0 text-[clamp(28px,4vw,36px)] font-extrabold tracking-[-0.02em] text-navy">
              Every taka, accounted for
            </h2>
            <p className="mt-4 max-w-[560px] text-base leading-[1.7] text-muted">
              OLsA is a volunteer-run, not-for-profit association. We publish
              where funds come from and where they go — reviewed by the
              Executive Committee under the Constitution.
            </p>

            <ul className="mt-7 flex flex-col gap-3.5">
              {pledges.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-[22px] w-[22px] flex-none items-center justify-center rounded-full bg-success/15 text-[12px] font-bold text-success">
                    ✓
                  </span>
                  <span className="text-[14.5px] leading-[1.55] text-ink-2">
                    {p}
                  </span>
                </li>
              ))}
            </ul>

            <a
              href="#"
              className="mt-7 inline-block text-[14px] font-bold text-navy no-underline hover:text-gold"
            >
              ⤓ Download the latest financial report
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-line bg-white p-6 shadow-card sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <div className="text-[16px] font-bold text-navy">
                  Recent gifts
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-success/15 px-2.5 py-1 text-[11px] font-bold text-success">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  Live
                </span>
              </div>

              <div className="mt-5 flex flex-col divide-y divide-line-soft">
                {recentGifts.map((g, i) => (
                  <div
                    key={`${g.name}-${i}`}
                    className="flex items-center gap-3.5 py-3.5 first:pt-0"
                  >
                    <div className="flex h-[42px] w-[42px] flex-none items-center justify-center rounded-full bg-navy text-[13px] font-extrabold text-gold">
                      {g.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[14px] font-bold text-ink">
                        {g.name}
                      </div>
                      <div className="mt-0.5 text-[12.5px] text-muted-2">
                        {g.cause} · {g.when}
                      </div>
                    </div>
                    <div className="text-[14.5px] font-extrabold text-navy">
                      ৳{g.amount.toLocaleString("en-US")}
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="#"
                className="mt-5 inline-block border-t border-line-soft pt-4 text-[13.5px] font-bold text-navy no-underline hover:text-gold"
              >
                See all contributions →
              </a>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ── #cta ────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy">
        <div className="pointer-events-none absolute inset-0 opacity-50 [background:radial-gradient(80%_120%_at_80%_0%,rgba(201,168,76,0.16),transparent_55%),radial-gradient(70%_100%_at_0%_100%,rgba(201,168,76,0.1),transparent_50%)]" />
        <Container
          width="narrow"
          className="relative py-[clamp(64px,9vw,108px)] text-center"
        >
          <Reveal>
            <div className="eyebrow font-bengali mb-4 text-[15px]">
              আলো আরো আলো
            </div>
            <h2 className="m-0 text-[clamp(28px,5vw,42px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-white">
              Light, ever more light — for the next 65 years.
            </h2>
            <p className="mx-auto mt-5 max-w-[560px] text-[clamp(15px,2vw,17px)] leading-[1.6] text-white/75">
              Whether you give once or every month, you carry the school's flame
              forward.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3.5">
              <Button href="#give" variant="gold" size="lg">
                Donate Now
              </Button>
              <Button href="/join" variant="ghostLight" size="lg">
                Become a Member
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
