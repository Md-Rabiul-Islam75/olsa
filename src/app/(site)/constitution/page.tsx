import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ConstitutionNav } from "@/components/constitution/ConstitutionNav";

export const metadata: Metadata = {
  title: "Constitution",
  description:
    "The governing document of the Old Laboratorians Association — full text, every article.",
};

type Article = {
  n: number;
  numBn: string;
  title: string;
  body: [string, string];
};

/**
 * Article numbering is intentionally non-contiguous (1–7, 10, 13); only these
 * nine render. Body text is Bengali placeholder — not the real legal wording.
 */
const PLACEHOLDER =
  "উপরের অনুচ্ছেদটি নমুনা পাঠ হিসেবে ব্যবহৃত হয়েছে এবং এটি কোনো চূড়ান্ত বা আইনি পাঠ নয়। মূল, স্বাক্ষরিত গঠনতন্ত্রের সম্পূর্ণ পাঠ শীঘ্রই এখানে সংযুক্ত করা হবে।";

const articles: Article[] = [
  {
    n: 1,
    numBn: "০১",
    title: "সংগঠনের নাম",
    body: [
      "এই সংগঠনটি “ওল্ড ল্যাবরেটোরিয়ান্স অ্যাসোসিয়েশন (OLsA)” নামে পরিচিত — গভর্নমেন্ট ল্যাবরেটরি হাই স্কুল, ঢাকার প্রাক্তন শিক্ষার্থীদের সংগঠন।",
      PLACEHOLDER,
    ],
  },
  {
    n: 2,
    numBn: "০২",
    title: "সংগঠনের ঠিকানা ও লক্ষ্য",
    body: [
      "সংগঠনের প্রধান কার্যালয় ঢাকায় অবস্থিত এবং এর মূলমন্ত্র “আলো আরও আলো”।",
      PLACEHOLDER,
    ],
  },
  {
    n: 3,
    numBn: "০৩",
    title: "সংগঠনের কার্য এলাকা",
    body: [
      "সংগঠনের কার্যক্রম দেশে ও বিদেশে আঞ্চলিক চ্যাপ্টারের মাধ্যমে পরিচালিত হয়।",
      PLACEHOLDER,
    ],
  },
  {
    n: 4,
    numBn: "০৪",
    title: "সংগঠনের ধরণ",
    body: [
      "সংগঠনটি একটি অরাজনৈতিক, অসাম্প্রদায়িক ও অলাভজনক প্রতিষ্ঠান।",
      PLACEHOLDER,
    ],
  },
  {
    n: 5,
    numBn: "০৫",
    title: "বিস্তারিত লক্ষ্য ও উদ্দেশ্য",
    body: [
      "সংগঠনের বিস্তারিত লক্ষ্য ও উদ্দেশ্যসমূহ এই ধারায় বর্ণিত হবে।",
      PLACEHOLDER,
    ],
  },
  {
    n: 6,
    numBn: "০৬",
    title: "সদস্যপদ",
    body: [
      "সদস্যপদ লাভের যোগ্যতা ও শ্রেণিবিন্যাস সংক্রান্ত বিধান এই ধারায় উল্লিখিত হবে।",
      PLACEHOLDER,
    ],
  },
  {
    n: 7,
    numBn: "০৭",
    title: "সদস্যদের অধিকার ও দায়িত্ব",
    body: [
      "সদস্যদের অধিকার, দায়িত্ব ও কর্তব্যসমূহ এই ধারায় নির্ধারিত হবে।",
      PLACEHOLDER,
    ],
  },
  {
    n: 10,
    numBn: "১০",
    title: "উপদেষ্টা পরিষদ",
    body: [
      "উপদেষ্টা পরিষদের গঠন, ভূমিকা ও কার্যপরিধি এই ধারায় বর্ণিত হবে।",
      PLACEHOLDER,
    ],
  },
  {
    n: 13,
    numBn: "১৩",
    title: "নির্বাহী পরিষদ",
    body: [
      "নির্বাহী পরিষদ সাধারণ সভায় নির্বাচিত হয় এবং এর মেয়াদকাল দুই বছর।",
      PLACEHOLDER,
    ],
  },
];

function DownloadIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

export default function ConstitutionPage() {
  return (
    <>
      <PageHero
        align="center"
        bengaliTitle
        eyebrow="About OLsA"
        title={<span className="font-bengali">OLsA গঠনতন্ত্র</span>}
        sub="The governing document of the Old Laboratorians Association — full text, every article."
        crumbs={[{ label: "Home", href: "/" }, { label: "Constitution" }]}
      />

      <ConstitutionNav />

      {/* ── Overview ──────────────────────────────────────────── */}
      <Section id="overview" tone="white" width="narrow">
        <Reveal>
          <div className="eyebrow mb-3">Overview</div>
          <h2 className="m-0 text-[clamp(28px,4vw,36px)] font-extrabold tracking-[-0.02em] text-navy">
            The rules that bind us, since 1961
          </h2>
          <p className="mt-5 text-[16.5px] leading-[1.75] text-muted">
            This constitution defines who we are, the values we hold, and how the
            Association is governed. It was ratified by the General Council and
            may be amended only by a two-thirds majority of its members. The
            articles that follow are presented here in full.
          </p>

          <div className="mt-8 rounded-2xl border border-gold/40 bg-gold/10 p-6">
            <div className="mb-2 text-[11.5px] font-bold uppercase tracking-[0.14em] text-gold-ink">
              Note
            </div>
            <p className="font-bengali m-0 text-[15.5px] leading-[1.85] text-ink-2">
              নিচের অনুচ্ছেদসমূহ নমুনা পাঠ হিসেবে উপস্থাপিত — মূল গঠনতন্ত্রের
              সম্পূর্ণ পাঠ শীঘ্রই সংযুক্ত করা হবে।{" "}
              <span className="font-sans not-italic text-muted">
                (Article bodies below are placeholder text.)
              </span>
            </p>
          </div>
        </Reveal>
      </Section>

      {/* ── Articles ──────────────────────────────────────────── */}
      <section id="articles" className="border-t border-line-soft bg-cloud py-[clamp(56px,8vw,96px)]">
        <Container width="normal">
          <div className="grid gap-10 lg:grid-cols-[248px_1fr] lg:gap-14">
            {/* Sticky TOC (desktop only) */}
            <aside className="hidden lg:block">
              <div className="sticky top-[132px]">
                <div className="mb-4 text-[11.5px] font-bold uppercase tracking-[0.14em] text-muted-2">
                  Table of Contents
                </div>
                <nav className="flex flex-col">
                  {articles.map((a) => (
                    <a
                      key={a.n}
                      href={`#dhara-${a.n}`}
                      className="group flex items-baseline gap-2.5 rounded-lg px-3 py-2 text-[14px] no-underline transition-colors hover:bg-white"
                    >
                      <span className="font-bengali w-[52px] shrink-0 font-bold text-gold-ink">
                        ধারা-{a.numBn}
                      </span>
                      <span className="font-bengali text-ink-2 transition-colors group-hover:text-navy">
                        {a.title}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Article column */}
            <div className="flex flex-col gap-5">
              {articles.map((a) => (
                <Reveal key={a.n}>
                  <article
                    id={`dhara-${a.n}`}
                    className="scroll-mt-[140px] rounded-2xl border border-line bg-white p-7 transition-all duration-[250ms] hover:border-gold/60 hover:shadow-card sm:p-9"
                  >
                    <div className="font-bengali text-[clamp(26px,4vw,34px)] font-extrabold leading-none tracking-[-0.01em] text-gold">
                      ধারা-{a.numBn}
                    </div>
                    <h3 className="font-bengali mt-3 text-[clamp(20px,2.4vw,25px)] font-bold leading-[1.4] text-navy">
                      {a.title}
                    </h3>
                    <div className="mt-4 flex flex-col gap-3.5">
                      {a.body.map((p, i) => (
                        <p
                          key={i}
                          className="font-bengali m-0 text-[15.5px] leading-[1.9] text-ink-2"
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── Download CTA ──────────────────────────────────────── */}
      <section id="download" className="bg-white py-[clamp(56px,8vw,96px)]">
        <Container width="narrow">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-navy px-7 py-12 text-center sm:px-12">
              <div className="pointer-events-none absolute inset-0 opacity-60 [background:radial-gradient(80%_120%_at_80%_0%,rgba(201,168,76,0.18),transparent_55%),radial-gradient(70%_100%_at_0%_100%,rgba(201,168,76,0.1),transparent_50%)]" />
              <div className="relative">
                <h3 className="m-0 text-[clamp(24px,3.4vw,32px)] font-extrabold tracking-[-0.02em] text-white">
                  Want the complete signed document?
                </h3>
                <p className="mx-auto mt-4 max-w-[520px] text-[15.5px] leading-[1.7] text-white/75">
                  Download the full, ratified OLsA Constitution as a PDF —
                  including all schedules and amendments.
                </p>
                <div className="mt-8">
                  <Button href="#" variant="gold" size="lg">
                    <DownloadIcon />
                    Download Original Constitution PDF
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
