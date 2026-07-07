import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { SCHOOL, ALB_SPORTS, ALB_MOU, ALB_IFTAR, ALB_EGM } from "@/lib/photos";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Counter } from "@/components/motion/Counter";
import { SubNav, type SubNavTab } from "@/components/subnav/SubNav";

export const metadata: Metadata = {
  title: "About OLsA",
};

const tabs: SubNavTab[] = [
  { id: "our-story", label: "Our Story" },
  { id: "mission", label: "Mission & Vision" },
  { id: "headmasters", label: "Headmasters" },
  { id: "executive", label: "Executive Committee" },
  { id: "advisory", label: "Advisory Council" },
  { id: "constitution", label: "Constitution" },
];

type StoryPhoto = { year: string; caption: string; image: string };
const storyPhotos: StoryPhoto[] = [
  { year: "1961", caption: "School founded — Tejgaon", image: SCHOOL },
  { year: "1975", caption: "Early alumni gatherings", image: ALB_EGM },
  { year: "1988", caption: "Third reunion — Sheraton Dhaka", image: ALB_MOU },
  { year: "2000", caption: "Renamed OLsA — Sheltech Tower", image: ALB_IFTAR },
  { year: "2024", caption: "Annual Reunion — Golden Evening", image: ALB_SPORTS },
];

type TimelineEvent = { year: string; when?: string; text: string };
const timeline: TimelineEvent[] = [
  {
    year: "1961",
    when: "September",
    text: "Government Laboratory High School is founded in Dhaka.",
  },
  {
    year: "1964",
    text: "The first batch sits their SSC examinations.",
  },
  {
    year: "1975",
    text: "First alumni-organisation attempt under president Shahidullah Khan Badal (Batch 1965); the name AGLHSES is proposed and the first reunion is held.",
  },
  {
    year: "1984",
    text: "The second reunion is held on the school grounds.",
  },
  {
    year: "1988",
    text: "Third reunion and national campaign; a new committee forms and the fourth reunion is held at Sheraton Hotel Dhaka on 28 May.",
  },
  {
    year: "2000",
    when: "April",
    text: "The association is renamed OLsA at the Sheltech Tower meeting, proposed by Batch 1971 alumnus Taufiq Mohammed Siraj.",
  },
  {
    year: "2000",
    when: "July",
    text: "The draft constitution is adopted at the BEL Tower executive meeting.",
  },
  {
    year: "2002",
    text: "A reunion is held with family members on the school grounds.",
  },
  {
    year: "2010",
    text: "Nurul Kabir (Kona) becomes president, following the long tenure of Shahidullah Khan Badal.",
  },
  {
    year: "2011",
    when: "onwards",
    text: "Continued growth — chapters, members, and reunions spanning the globe.",
  },
];

type Value = { num: string; title: string; desc: string };
const values: Value[] = [
  {
    num: "১",
    title: "Knowledge",
    desc: "Carrying forward the school's pursuit of learning — আলো আরো আলো, light ever more light.",
  },
  {
    num: "২",
    title: "Integrity",
    desc: "Upholding honesty and accountability in every chapter, committee, and decision.",
  },
  {
    num: "৩",
    title: "Service",
    desc: "Giving back to the school, the students who follow, and the wider community.",
  },
  {
    num: "৪",
    title: "Lifelong Friendship",
    desc: "Reviving and protecting the bonds formed in the corridors of the Laboratory.",
  },
];

type CommitteeMember = {
  name: string;
  initials: string;
  batch: string;
  id?: string;
};
type CommitteeGroup = { role: string; members: CommitteeMember[] };
const committee: CommitteeGroup[] = [
  {
    role: "President",
    members: [
      {
        name: "Mosaddeque Azam Siddiqui",
        initials: "MS",
        batch: "1969",
        id: "1969017",
      },
    ],
  },
  {
    role: "Vice-President",
    members: [
      { name: "Mohammad Enamul Huque", initials: "MH", batch: "1988" },
      { name: "Waqar Ahmad Chowdhury", initials: "WC", batch: "1982" },
      { name: "Tareq Bhuiyan", initials: "TB", batch: "1992" },
      { name: "Tanvir Hydar Pavel", initials: "TP", batch: "1995" },
      { name: "Sayedur Rahman", initials: "SR", batch: "1975" },
    ],
  },
  {
    role: "General Secretary",
    members: [
      {
        name: "Aneek R Haque",
        initials: "AH",
        batch: "1990",
        id: "1990001",
      },
    ],
  },
];

type AdvisoryRow = { glyph: string; col1: string; col2: string };
const advisoryRows: AdvisoryRow[] = [
  { glyph: "উ", col1: "Name", col2: "Designation · Batch year" },
  { glyph: "প", col1: "Name", col2: "Designation · Batch year" },
  { glyph: "প", col1: "Name", col2: "Designation · Batch year" },
];

type Article = { no: string; bn: string; en: string };
const articles: Article[] = [
  { no: "ধারা-১", bn: "সংগঠনের নাম", en: "Name of the organisation" },
  { no: "ধারা-২", bn: "সংগঠনের ঠিকানা", en: "Address · Mission & Vision" },
  { no: "ধারা-৩", bn: "সংগঠনের কার্য এলাকা", en: "Area of operation" },
  { no: "ধারা-৪", bn: "সংগঠনের ধরণ", en: "Type of organisation" },
  { no: "ধারা-৫", bn: "বিস্তারিত লক্ষ্য ও উদ্দেশ্য", en: "Detailed aims & objectives" },
  { no: "ধারা-৬", bn: "সদস্যপদ", en: "Membership" },
  { no: "ধারা-১০", bn: "উপদেষ্টা পরিষদ", en: "Advisory Council" },
  {
    no: "ধারা-১৩",
    bn: "নির্বাহী পরিষদ",
    en: "Executive Committee · roles",
  },
];

const placeholderGradient =
  "bg-[linear-gradient(135deg,#0c1f3f_0%,#1a3a6b_55%,#9a7d2e_100%)]";

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About OLsA"
        title={
          <>
            A Brotherhood Forged
            <br />
            at the Laboratory.
            <span className="mt-5 block font-bengali text-[clamp(24px,3.4vw,34px)] font-medium text-gold">
              আলো আরো আলো
            </span>
          </>
        }
        sub="Light, Ever More Light. The story of Government Laboratory High School and the alumni who carry its flame across 65 years and 15 countries."
      />

      <SubNav tabs={tabs} />

      {/* ── Our Story ─────────────────────────────────────────── */}
      <Section id="our-story" tone="cloud" className="scroll-mt-[40px]">
        <Reveal className="mb-10">
          <SectionHeading
            eyebrow="Our Story"
            title="Six decades, one unbroken thread"
            sub="From the first batch that sat their SSC exams in 1964 to a global association today, the journey of the Laboratorians has been written reunion by reunion. Trace the milestones below."
          />
        </Reveal>

        {/* Photo rail */}
        <Reveal className="mb-14">
          <div className="-mx-4 flex snap-x gap-5 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6">
            {storyPhotos.map((p) => (
              <div
                key={p.caption}
                className="w-[280px] shrink-0 snap-start overflow-hidden rounded-2xl border border-line bg-white"
              >
                <div
                  className={`relative flex aspect-[4/3] items-end overflow-hidden bg-navy ${placeholderGradient}`}
                >
                  <Image
                    src={p.image}
                    alt={p.caption}
                    fill
                    sizes="(max-width:768px) 100vw, 280px"
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-navy-deep/70 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                    {p.year}
                  </span>
                </div>
                <div className="px-[18px] py-4 text-[14px] font-semibold text-ink-2">
                  {p.caption}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Year chip row */}
        <Reveal>
          <div className="mb-6 flex flex-wrap gap-2">
            {timeline.map((ev, i) => (
              <a
                key={`${ev.year}-${i}`}
                href={`#tl-${i}`}
                className={`rounded-full border px-3.5 py-1.5 text-[13px] font-bold no-underline transition-colors ${
                  i === 0
                    ? "border-navy bg-navy text-white"
                    : "border-line bg-white text-navy hover:border-gold"
                }`}
              >
                {ev.year}
              </a>
            ))}
          </div>
        </Reveal>

        {/* Timeline rail */}
        <Reveal>
          <div className="-mx-4 flex snap-x gap-5 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6">
            {timeline.map((ev, i) => (
              <div
                key={`${ev.year}-${i}`}
                id={`tl-${i}`}
                className="flex w-[260px] shrink-0 snap-start flex-col rounded-2xl border border-line bg-white p-6 transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[30px] font-extrabold tracking-[-0.02em] text-navy">
                    {ev.year}
                  </span>
                  {ev.when ? (
                    <span className="rounded-full bg-gold/15 px-2.5 py-1 text-[11px] font-semibold text-gold-ink">
                      {ev.when}
                    </span>
                  ) : null}
                </div>
                <div className="my-4 h-[2px] w-10 rounded-full bg-gradient-to-r from-gold to-gold-soft" />
                <p className="m-0 text-[14px] leading-[1.6] text-muted">
                  {ev.text}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Motto callout */}
        <Reveal className="mt-14">
          <div className="relative overflow-hidden rounded-2xl bg-navy p-[clamp(28px,5vw,56px)] text-center">
            <div className="pointer-events-none absolute inset-0 opacity-60 [background:radial-gradient(80%_120%_at_50%_0%,rgba(201,168,76,0.2),transparent_55%)]" />
            <div className="relative">
              <div className="eyebrow mb-4">The Motto · Our Theme Song</div>
              <div className="font-bengali text-[clamp(34px,6vw,56px)] font-medium leading-tight text-white">
                আলো আরো আলো
              </div>
              <p className="mx-auto mt-5 max-w-[560px] text-[15.5px] leading-[1.6] text-white/70">
                Light, Ever More Light — now the OLsA theme song, written by
                Suman, Batch 1990.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3.5">
                <Button href="/join" variant="gold" size="lg">
                  Join OLsA
                </Button>
                <Button href="/#reconnect" variant="ghostLight" size="lg">
                  Find Your Batchmates
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* ── Mission & Vision ──────────────────────────────────── */}
      <Section
        id="mission"
        tone="white"
        bordered
        className="scroll-mt-[40px]"
      >
        <Reveal className="mb-12">
          <SectionHeading
            eyebrow="Mission & Vision · Constitution Art. 2"
            title="What we stand for"
            sub="The aims and objectives of OLsA, drawn from Article 2 of the Constitution, rest on four enduring values that bind every Laboratorian."
          />
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <StaggerItem
              key={v.title}
              className="rounded-2xl border border-line bg-white p-6 transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy font-bengali text-2xl font-bold text-gold">
                {v.num}
              </div>
              <h3 className="mt-4 text-[17px] font-bold text-ink">{v.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-muted">
                {v.desc}
              </p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-9">
          <Link
            href="#constitution"
            className="text-[14.5px] font-bold text-navy no-underline hover:text-gold"
          >
            Read the full OLsA Constitution →
          </Link>
        </Reveal>
      </Section>

      {/* ── Headmasters ───────────────────────────────────────── */}
      <Section id="headmasters" tone="cloud" className="scroll-mt-[40px]">
        <Reveal className="mb-10">
          <div className="eyebrow mb-3">Headmasters</div>
          <h2 className="m-0 font-bengali text-[clamp(28px,4vw,38px)] font-bold tracking-[-0.01em] text-navy">
            প্রধান শিক্ষকদের তালিকা
          </h2>
          <p className="mt-4 max-w-[640px] text-base leading-[1.7] text-muted">
            Government Laboratory High School, Dhaka. More than twenty
            headmasters have guided the school since 1961 — the full roster,
            with exact tenure dates, lives in the OLsA archive.
          </p>
        </Reveal>

        <Reveal>
          <div className="grid gap-8 rounded-2xl border border-line bg-white p-[clamp(24px,4vw,40px)] lg:grid-cols-[1.6fr_1fr]">
            <div className="flex items-center gap-5">
              <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full bg-navy text-xl font-extrabold tracking-[0.04em] text-gold">
                KS
              </div>
              <div>
                <span className="inline-block rounded-full bg-gold/15 px-2.5 py-1 text-[11.5px] font-bold text-gold-ink">
                  Founding Headmaster
                </span>
                <h3 className="mt-2.5 text-[22px] font-bold text-ink">
                  Khan Muhammad Salek
                </h3>
                <p className="mt-1.5 text-[14px] text-muted">
                  05 June 1961 – 30 March 1973 · The school's first head
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <div className="text-[clamp(30px,4vw,40px)] font-extrabold leading-none text-navy">
                  <Counter to={20} suffix="+" />
                </div>
                <div className="mt-2 text-[13px] font-medium text-muted">
                  Headmasters since 1961
                </div>
              </div>
              <div>
                <div className="text-[clamp(30px,4vw,40px)] font-extrabold leading-none text-navy">
                  <Counter to={65} />
                </div>
                <div className="mt-2 text-[13px] font-medium text-muted">
                  Years of stewardship
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-9">
          <Link
            href="#"
            className="text-[14.5px] font-bold text-navy no-underline hover:text-gold"
          >
            View the complete roster of headmasters →
          </Link>
        </Reveal>
      </Section>

      {/* ── Executive Committee ───────────────────────────────── */}
      <Section
        id="executive"
        tone="white"
        bordered
        className="scroll-mt-[40px]"
      >
        <Reveal className="mb-12">
          <SectionHeading
            eyebrow="Executive Committee"
            title="Executive Committee"
            sub="Meet the current Executive Committee members and review the responsibilities attached to each official designation, as defined in Article 13 of the Constitution."
          />
        </Reveal>

        <div className="flex flex-col gap-10">
          {committee.map((grp) => (
            <Reveal key={grp.role}>
              <div className="mb-5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-muted-2">
                {grp.role}
              </div>
              <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {grp.members.map((m) => (
                  <StaggerItem
                    key={m.name}
                    className="flex flex-col rounded-2xl border border-line bg-white p-6 transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-navy font-extrabold tracking-[0.04em] text-gold">
                        {m.initials}
                      </div>
                      <div>
                        <div className="text-[16px] font-bold text-ink">
                          {m.name}
                        </div>
                        <div className="mt-0.5 text-[13px] text-muted">
                          {grp.role}
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-navy/8 px-2.5 py-1 text-[11px] font-semibold text-navy">
                        Batch {m.batch}
                      </span>
                      {m.id ? (
                        <span className="rounded-full bg-gold/15 px-2.5 py-1 text-[11px] font-semibold text-gold-ink">
                          ID {m.id}
                        </span>
                      ) : null}
                    </div>
                    <Link
                      href="#"
                      className="mt-4 text-[13px] font-bold text-navy no-underline hover:text-gold"
                    >
                      View Profile →
                    </Link>
                  </StaggerItem>
                ))}
              </Stagger>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ── Advisory Council ──────────────────────────────────── */}
      <Section id="advisory" tone="cloud" className="scroll-mt-[40px]">
        <div className="grid items-start gap-[clamp(32px,5vw,64px)] lg:grid-cols-2">
          <Reveal>
            <div className="eyebrow mb-3">
              Advisory Council · Constitution Art. 10
            </div>
            <h2 className="m-0 text-[clamp(28px,4vw,36px)] font-extrabold tracking-[-0.02em] text-navy">
              Guided by those who came before
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-muted">
              The Advisory Council — উপদেষ্টা পরিষদ — is constituted under
              Article 10. Each member is listed with their name, designation,
              and batch year, offering counsel to the Executive Committee and
              safeguarding the association's legacy.
            </p>
            <Link
              href="#constitution"
              className="mt-6 inline-block text-[14.5px] font-bold text-navy no-underline hover:text-gold"
            >
              Read Article 10 in the Constitution →
            </Link>
          </Reveal>

          <Reveal>
            <div className="rounded-2xl border border-line bg-white p-6">
              <div className="flex flex-col divide-y divide-line-soft">
                {advisoryRows.map((r, i) => (
                  <div key={i} className="flex items-center gap-4 py-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy/8 font-bengali text-lg font-bold text-navy">
                      {r.glyph}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[15px] font-bold text-ink">
                        {r.col1}
                      </div>
                      <div className="mt-0.5 text-[13px] text-muted">
                        {r.col2}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 border-t border-line-soft pt-4 text-[13px] text-muted-2">
                Council members are listed on the live association directory.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ── Constitution ──────────────────────────────────────── */}
      <Section
        id="constitution"
        tone="white"
        bordered
        className="scroll-mt-[40px]"
      >
        <Reveal className="mb-10">
          <div className="eyebrow mb-3">Constitution</div>
          <h2 className="m-0 font-bengali text-[clamp(28px,4vw,38px)] font-bold tracking-[-0.01em] text-navy">
            OLSA গঠনতন্ত্র
          </h2>
          <p className="mt-3 font-bengali text-[15px] text-muted">
            ডাটাবেস থেকে সম্পূর্ণ প্রদর্শন (কোন সংক্ষিপ্তকরণ নয়)
          </p>
          <div className="mt-6">
            <Button href="/constitution#download" variant="navy">
              <span aria-hidden>↓</span> Download Original Constitution PDF
            </Button>
          </div>
        </Reveal>

        <Reveal>
          <div className="mb-5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-muted-2">
            সূচিপত্র · Table of Contents
          </div>
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((a) => (
            <StaggerItem
              key={a.no}
              className="rounded-2xl border border-line bg-white p-5 transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card"
            >
              <span className="inline-block rounded-full bg-navy/8 px-2.5 py-1 font-bengali text-[12px] font-bold text-navy">
                {a.no}
              </span>
              <div className="mt-3 font-bengali text-[16px] font-bold text-ink">
                {a.bn}
              </div>
              <div className="mt-1 text-[13px] text-muted">{a.en}</div>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-8">
          <p className="max-w-[720px] text-[13.5px] leading-[1.6] text-muted-2">
            The complete Bangla text of every article is rendered in full below
            the table of contents on the Constitution page — no abridgement.
          </p>
        </Reveal>
      </Section>

      {/* ── Final CTA ─────────────────────────────────────────── */}
      <section id="join" className="relative overflow-hidden bg-navy">
        <div className="pointer-events-none absolute inset-0 opacity-50 [background:radial-gradient(80%_120%_at_80%_0%,rgba(201,168,76,0.16),transparent_55%),radial-gradient(70%_100%_at_0%_100%,rgba(201,168,76,0.1),transparent_50%)]" />
        <div className="relative mx-auto max-w-[980px] px-4 py-[clamp(64px,9vw,108px)] text-center sm:px-6 lg:px-12">
          <Reveal>
            <div className="eyebrow mb-4">Become Part of the Brotherhood</div>
            <h2 className="m-0 text-[clamp(30px,5vw,42px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-white">
              Your story belongs here too.
            </h2>
            <p className="mx-auto mt-5 max-w-[560px] text-base leading-[1.6] text-white/70">
              Reconnect with your batch, give back to the school, and add your
              chapter to 65 years of Laboratorians.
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
