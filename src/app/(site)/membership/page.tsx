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
import { StatusChecker } from "@/components/membership/StatusChecker";
import { ReinstatementForm } from "@/components/membership/ReinstatementForm";

export const metadata: Metadata = {
  title: "Membership",
};

const tabs: SubNavTab[] = [
  { id: "join", label: "How to Join" },
  { id: "types", label: "Membership Types" },
  { id: "status", label: "Check Status" },
  { id: "reinstatement", label: "Reinstatement" },
  { id: "chapters", label: "Chapters" },
];

type Who = "You" | "Admin" | "OLsA";
type Step = { num: string; who: Who; title: string; desc: string };
const steps: Step[] = [
  {
    num: "01",
    who: "You",
    title: "Register",
    desc: "Create your profile with your name, batch year, and contact details. Takes about three minutes.",
  },
  {
    num: "02",
    who: "You",
    title: "Submit",
    desc: "Add any verification you have — old ID, batch reference, or a referring member — and submit for review.",
  },
  {
    num: "03",
    who: "Admin",
    title: "Review",
    desc: "An administrator confirms your batch and identity against association records to protect the directory.",
  },
  {
    num: "04",
    who: "OLsA",
    title: "Approved",
    desc: "You are in. Full access to the alumni directory, chapters, events, and your batch network.",
  },
];

type Tier = {
  kicker: string;
  name: string;
  price: string;
  period: string;
  perks: string[];
  cta: string;
  featured: boolean;
};
const tiers: Tier[] = [
  {
    kicker: "Annual",
    name: "General Member",
    price: "BDT 1,000",
    period: "/ year",
    cta: "Join as General Member",
    featured: false,
    perks: [
      "Full alumni directory access",
      "Search and connect by batch year",
      "Join your regional chapter",
      "Event registration & RSVPs",
    ],
  },
  {
    kicker: "One-time",
    name: "Life Member",
    price: "BDT 15,000",
    period: "once — no renewals",
    cta: "Become a Life Member",
    featured: true,
    perks: [
      "Everything in General Membership",
      "Lifetime access — never renew again",
      "Listed as a Life Member in the directory",
      "Priority RSVP for reunions & galas",
      "Your contribution funds the school",
    ],
  },
];

type LegendItem = { dot: string; label: string; note: string };
const statusLegend: LegendItem[] = [
  {
    dot: "#9CA3AF",
    label: "Pending",
    note: "Application created, awaiting your submission.",
  },
  {
    dot: "#C9A84C",
    label: "Under Review",
    note: "An administrator is verifying your details.",
  },
  {
    dot: "#1A3A6B",
    label: "Approved",
    note: "You are a full member with directory access.",
  },
  {
    dot: "#cf6b4f",
    label: "Lapsed",
    note: "Inactive — request reinstatement to return.",
  },
];

type Note = { num: string; text: string };
const reinstateNotes: Note[] = [
  {
    num: "1",
    text: "Submit the form with the email tied to your old membership so we can match your record.",
  },
  {
    num: "2",
    text: "An administrator reviews your history and reason — no re-verification of your batch needed.",
  },
  {
    num: "3",
    text: "Once approved, your profile, connections, and batch listing are restored exactly as they were.",
  },
];

type Chapter = {
  flag: string;
  name: string;
  region: string;
  members: string;
  status: "Active" | "Forming";
};
const chapters: Chapter[] = [
  { flag: "🇧🇩", name: "Dhaka (HQ)", region: "Bangladesh", members: "4,200+", status: "Active" },
  { flag: "🇺🇸", name: "North America", region: "USA & Canada", members: "820+", status: "Active" },
  { flag: "🇬🇧", name: "UK & Europe", region: "London hub", members: "310+", status: "Active" },
  { flag: "🇦🇪", name: "Middle East", region: "Gulf region", members: "260+", status: "Active" },
  { flag: "🇦🇺", name: "Australia", region: "Sydney & Melbourne", members: "140+", status: "Active" },
  { flag: "🇲🇾", name: "Southeast Asia", region: "KL · Singapore", members: "90+", status: "Forming" },
];

const whoPill: Record<Who, string> = {
  You: "bg-navy/8 text-navy",
  Admin: "bg-gold/15 text-gold-ink",
  OLsA: "bg-navy/8 text-navy",
};

export default function MembershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Membership"
        title={
          <>
            Belong to the
            <br />
            Brotherhood, for Life.
          </>
        }
        sub="One verified membership connects you to 7,500+ Laboratorians across 15 countries — the directory, your batch, the chapters, and every reunion to come."
        ctas={[
          { label: "Start Your Application", href: "/join", variant: "gold" },
          { label: "Check My Status", href: "#status", variant: "ghostLight" },
        ]}
      />

      <SubNav tabs={tabs} />

      {/* ── How to Join ───────────────────────────────────────── */}
      <Section id="join" tone="cloud" className="scroll-mt-[40px]">
        <Reveal className="mb-12">
          <SectionHeading
            eyebrow="How to Join"
            title="From application to approved member"
            sub="Every Laboratorian goes through the same four-stage lifecycle. Verification protects the directory — so the people you reconnect with are genuinely your own."
          />
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <StaggerItem
              key={s.num}
              className="rounded-2xl border border-line bg-white p-6 transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card"
            >
              <div className="flex items-center justify-between">
                <span className="text-[34px] font-extrabold leading-none tracking-[-0.02em] text-gold">
                  {s.num}
                </span>
                <span
                  className={clsx(
                    "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                    whoPill[s.who],
                  )}
                >
                  {s.who}
                </span>
              </div>
              <h3 className="mt-4 text-[17px] font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-muted">
                {s.desc}
              </p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-8">
          <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
            <h3 className="text-[17px] font-bold text-ink">Who is eligible?</h3>
            <p className="mt-2 max-w-[720px] text-[14.5px] leading-[1.6] text-muted">
              Anyone who studied at Government Laboratory High School, Dhaka —
              any batch, any year, anywhere in the world. Membership is governed
              by Article 6 of the OLsA Constitution.
            </p>
            <Link
              href="/about#constitution"
              className="mt-4 inline-block text-[14px] font-bold text-navy no-underline hover:text-gold"
            >
              Read Article 6 →
            </Link>
          </div>
        </Reveal>
      </Section>

      {/* ── Membership Types ──────────────────────────────────── */}
      <Section id="types" tone="white" bordered className="scroll-mt-[40px]">
        <Reveal className="mb-12">
          <SectionHeading
            eyebrow="Membership Types"
            title="Choose how you belong"
            sub="Two ways to join the association — both unlock the full network. Life membership is a one-time contribution that funds the school and waives renewals forever."
          />
        </Reveal>

        <Stagger className="mx-auto grid max-w-[820px] grid-cols-1 gap-6 md:grid-cols-2">
          {tiers.map((t) => (
            <StaggerItem
              key={t.name}
              className={clsx(
                "relative flex flex-col rounded-2xl border p-7 transition-all duration-[250ms] hover:-translate-y-[5px]",
                t.featured
                  ? "border-gold bg-navy text-white shadow-card-lg"
                  : "border-line bg-white hover:border-gold hover:shadow-card",
              )}
            >
              {t.featured ? (
                <span className="absolute right-5 top-5 rounded-full bg-gold px-2.5 py-1 text-[11px] font-bold text-[#1a1505]">
                  Most chosen
                </span>
              ) : null}
              <div
                className={clsx(
                  "text-[11.5px] font-bold uppercase tracking-[0.14em]",
                  t.featured ? "text-gold" : "text-muted-2",
                )}
              >
                {t.kicker}
              </div>
              <h3
                className={clsx(
                  "mt-2 text-[22px] font-bold",
                  t.featured ? "text-white" : "text-ink",
                )}
              >
                {t.name}
              </h3>
              <div className="mt-3 flex items-baseline gap-2">
                <span
                  className={clsx(
                    "text-[32px] font-extrabold tracking-[-0.02em]",
                    t.featured ? "text-gold" : "text-navy",
                  )}
                >
                  {t.price}
                </span>
                <span
                  className={clsx(
                    "text-[13px]",
                    t.featured ? "text-white/60" : "text-muted",
                  )}
                >
                  {t.period}
                </span>
              </div>

              <div
                className={clsx(
                  "my-5 h-px w-full",
                  t.featured ? "bg-white/15" : "bg-line",
                )}
              />

              <ul className="flex flex-1 flex-col gap-3">
                {t.perks.map((p) => (
                  <li key={p} className="flex items-start gap-2.5">
                    <span
                      className={clsx(
                        "mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                        t.featured
                          ? "bg-gold text-[#1a1505]"
                          : "bg-navy/8 text-navy",
                      )}
                    >
                      ✓
                    </span>
                    <span
                      className={clsx(
                        "text-[14px] leading-[1.5]",
                        t.featured ? "text-white/85" : "text-ink-2",
                      )}
                    >
                      {p}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                href="/join"
                variant={t.featured ? "gold" : "navy"}
                className="mt-6 w-full"
              >
                {t.cta}
              </Button>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-8">
          <p className="mx-auto max-w-[720px] text-center text-[13.5px] leading-[1.6] text-muted-2">
            Honorary membership may be conferred by the Executive Committee under
            Article 6; fees are illustrative and set by the General Council.
          </p>
        </Reveal>
      </Section>

      {/* ── Check Status ──────────────────────────────────────── */}
      <Section id="status" tone="cloud" className="scroll-mt-[40px]">
        <div className="grid items-start gap-[clamp(32px,5vw,64px)] lg:grid-cols-[1fr_1.05fr]">
          <Reveal>
            <div className="eyebrow mb-3">Membership Status</div>
            <h2 className="m-0 text-[clamp(28px,4vw,36px)] font-extrabold tracking-[-0.02em] text-navy">
              Where is my application?
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-muted">
              Enter the membership ID or email you applied with to see the
              current stage of your review. Every application moves through these
              four states.
            </p>

            <div className="mt-7 flex flex-col gap-4">
              {statusLegend.map((l) => (
                <div key={l.label} className="flex items-start gap-3">
                  <span
                    className="mt-1.5 h-3 w-3 shrink-0 rounded-full"
                    style={{ backgroundColor: l.dot }}
                  />
                  <div>
                    <div className="text-[14.5px] font-bold text-ink">
                      {l.label}
                    </div>
                    <div className="text-[13px] text-muted">{l.note}</div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <StatusChecker />
          </Reveal>
        </div>
      </Section>

      {/* ── Reinstatement ─────────────────────────────────────── */}
      <Section
        id="reinstatement"
        tone="white"
        bordered
        className="scroll-mt-[40px]"
      >
        <div className="grid items-start gap-[clamp(32px,5vw,64px)] lg:grid-cols-[1fr_1.05fr]">
          <Reveal>
            <div className="eyebrow mb-3">Reinstatement Request</div>
            <h2 className="m-0 text-[clamp(28px,4vw,36px)] font-extrabold tracking-[-0.02em] text-navy">
              Lapsed? Come back home.
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-muted">
              If your membership was suspended or marked inactive, request
              reinstatement and an administrator will review your record. Your
              batch history, profile, and connections are preserved.
            </p>

            <div className="mt-7 flex flex-col gap-5">
              {reinstateNotes.map((n) => (
                <div key={n.num} className="flex items-start gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-[14px] font-bold text-gold">
                    {n.num}
                  </span>
                  <p className="m-0 pt-1 text-[14.5px] leading-[1.6] text-ink-2">
                    {n.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <ReinstatementForm />
          </Reveal>
        </div>
      </Section>

      {/* ── Chapters ──────────────────────────────────────────── */}
      <Section id="chapters" tone="cloud" className="scroll-mt-[40px]">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Chapters"
            title="A chapter near you"
            sub="Wherever Laboratorians settle, a chapter follows. Join your regional chapter for local meetups, picnics, and a tighter circle within the wider brotherhood."
          />
          <Link
            href="#"
            className="whitespace-nowrap text-[14.5px] font-bold text-navy no-underline hover:text-gold"
          >
            Request a new chapter →
          </Link>
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((c) => (
            <StaggerItem key={c.name}>
              <Link
                href="#"
                className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 no-underline transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{c.flag}</span>
                  <span
                    className={clsx(
                      "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                      c.status === "Active"
                        ? "bg-navy/8 text-navy"
                        : "bg-gold/15 text-gold-ink",
                    )}
                  >
                    {c.status}
                  </span>
                </div>
                <h3 className="mt-4 text-[18px] font-bold text-ink">{c.name}</h3>
                <div className="mt-1 text-[13.5px] text-muted">{c.region}</div>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-[22px] font-extrabold text-navy">
                    {c.members}
                  </span>
                  <span className="text-[13px] text-muted-2">Members</span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* ── Final CTA ─────────────────────────────────────────── */}
      <section id="cta" className="relative overflow-hidden bg-navy">
        <div className="pointer-events-none absolute inset-0 opacity-50 [background:radial-gradient(80%_120%_at_80%_0%,rgba(201,168,76,0.16),transparent_55%),radial-gradient(70%_100%_at_0%_100%,rgba(201,168,76,0.1),transparent_50%)]" />
        <div className="relative mx-auto max-w-[980px] px-4 py-[clamp(64px,9vw,108px)] text-center sm:px-6 lg:px-12">
          <Reveal>
            <div className="eyebrow mb-4">Become Part of the Brotherhood</div>
            <h2 className="m-0 text-[clamp(30px,5vw,42px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-white">
              Your seat at the reunion is waiting.
            </h2>
            <p className="mx-auto mt-5 max-w-[560px] text-base leading-[1.6] text-white/70">
              Apply today, get verified, and step into 65 years of
              Laboratorians.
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
