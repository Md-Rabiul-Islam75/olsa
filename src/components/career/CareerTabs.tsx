"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import {
  jobs,
  jobFilters,
  resumeSteps,
  candidates,
  mentors,
  type JobType,
} from "@/lib/data/career";

const TABS = [
  { id: "jobs", label: "Jobs" },
  { id: "resume", label: "Resume Bank" },
  { id: "mentorship", label: "Mentorship" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const typeBadge: Record<JobType, string> = {
  "Full-time": "bg-success/15 text-[#15803d]",
  Contract: "bg-gold/15 text-gold-ink",
  Internship: "bg-navy/8 text-navy",
};

function isTabId(v: string): v is TabId {
  return TABS.some((t) => t.id === v);
}

export function CareerTabs() {
  const [active, setActive] = useState<TabId>("jobs");
  const [filter, setFilter] = useState<string>("All");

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

  const shownJobs =
    filter === "All" ? jobs : jobs.filter((j) => j.category === filter);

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
                  active === t.id
                    ? "text-navy"
                    : "text-muted hover:text-navy",
                )}
              >
                {t.label}
                {active === t.id ? (
                  <motion.span
                    layoutId="career-tab-underline"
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
          {active === "jobs" ? (
            <section id="jobs" className="bg-cloud py-[clamp(56px,8vw,96px)]">
              <Container width="normal">
                <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-6">
                  <div className="max-w-[640px]">
                    <div className="eyebrow mb-3">Jobs</div>
                    <h2 className="m-0 text-[clamp(28px,4vw,36px)] font-extrabold tracking-[-0.02em] text-navy">
                      Opportunities, shared by alumni
                    </h2>
                    <p className="mt-4 text-base leading-[1.7] text-muted">
                      Roles posted by Laboratorians who want to bring their own
                      into the fold. Many list a referral from a fellow alum.
                    </p>
                  </div>
                  <Button href="#" variant="ghost">
                    + Post a job
                  </Button>
                </Reveal>

                <Reveal className="mb-7 flex flex-wrap gap-2.5">
                  {jobFilters.map((f) => (
                    <button
                      key={f.label}
                      type="button"
                      onClick={() => setFilter(f.label)}
                      className={clsx(
                        "rounded-full border px-4 py-2 text-[13px] font-semibold transition-all",
                        filter === f.label
                          ? "border-navy bg-navy text-white"
                          : "border-line bg-white text-ink-2 hover:border-gold hover:text-navy",
                      )}
                    >
                      {f.label}{" "}
                      <span className="opacity-60">({f.count})</span>
                    </button>
                  ))}
                </Reveal>

                <Stagger className="grid grid-cols-[repeat(auto-fill,minmax(min(340px,100%),1fr))] gap-5">
                  {shownJobs.map((j) => (
                    <StaggerItem key={j.title}>
                      <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3.5">
                            <div
                              className={clsx(
                                "flex h-12 w-12 items-center justify-center rounded-xl text-xl font-extrabold text-white",
                                j.logoColor,
                              )}
                            >
                              {j.logo}
                            </div>
                            <div>
                              <h3 className="m-0 text-[16.5px] font-bold leading-[1.3] tracking-[-0.01em] text-ink">
                                {j.title}
                              </h3>
                              <div className="mt-1 text-[13.5px] font-medium text-muted">
                                {j.company}
                              </div>
                            </div>
                          </div>
                          <span
                            className={clsx(
                              "whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold",
                              typeBadge[j.type],
                            )}
                          >
                            {j.type}
                          </span>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                          <span className="rounded-full bg-navy/8 px-2.5 py-1 text-[11px] font-semibold text-navy">
                            {j.category}
                          </span>
                          <span className="rounded-full bg-navy/8 px-2.5 py-1 text-[11px] font-semibold text-navy">
                            📍 {j.location}
                          </span>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-3 border-t border-line-soft pt-4">
                          <div className="flex items-center gap-2.5">
                            <div className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-navy text-[12px] font-bold text-gold">
                              {j.posterInitials}
                            </div>
                            <span className="text-[12.5px] text-muted">
                              Posted by {j.poster} · {j.posted}
                            </span>
                          </div>
                          <Link
                            href="#"
                            className="whitespace-nowrap text-[13.5px] font-bold text-navy no-underline hover:text-gold"
                          >
                            Apply →
                          </Link>
                        </div>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              </Container>
            </section>
          ) : null}

          {active === "resume" ? (
            <section id="resume" className="bg-white py-[clamp(56px,8vw,96px)]">
              <Container width="normal">
                <div className="grid items-start gap-[clamp(40px,5vw,72px)] lg:grid-cols-[1fr_1.05fr]">
                  <Reveal>
                    <div className="eyebrow mb-3">Resume Bank</div>
                    <h2 className="m-0 text-[clamp(28px,4vw,36px)] font-extrabold tracking-[-0.02em] text-navy">
                      A talent pool, vouched for
                    </h2>
                    <p className="mt-4 text-base leading-[1.7] text-muted">
                      Members upload a resume once; verified recruiters from
                      within the brotherhood search it by skill, batch, and
                      field. Contact details stay private until you accept an
                      introduction.
                    </p>

                    <div className="mt-8 flex flex-col gap-6">
                      {resumeSteps.map((s) => (
                        <div key={s.num} className="flex gap-4">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy text-[15px] font-extrabold text-gold">
                            {s.num}
                          </div>
                          <div>
                            <div className="text-[16px] font-bold text-ink">
                              {s.title}
                            </div>
                            <p className="mt-1 text-[14.5px] leading-[1.6] text-muted">
                              {s.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <Button href="#" variant="navy">
                        Upload my resume
                      </Button>
                      <Button href="#" variant="ghost">
                        I&apos;m hiring
                      </Button>
                    </div>
                  </Reveal>

                  <Reveal delay={0.08}>
                    <div className="mb-4 text-[11.5px] font-bold uppercase tracking-[0.14em] text-muted-2">
                      In the bank now
                    </div>
                    <div className="flex flex-col gap-4">
                      {candidates.map((c) => (
                        <div
                          key={c.role}
                          className="rounded-2xl border border-line bg-white p-5 transition-all duration-[250ms] hover:-translate-y-[3px] hover:border-gold hover:shadow-card"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-center gap-3.5">
                              <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-navy/8 text-xl font-extrabold text-navy/50">
                                ··
                              </div>
                              <div>
                                <div className="text-[15.5px] font-bold text-ink">
                                  {c.role}
                                </div>
                                <div className="mt-1 text-[12.5px] text-muted">
                                  Batch {c.batch} · {c.exp} · {c.location}
                                </div>
                              </div>
                            </div>
                            <Link
                              href="/join"
                              className="whitespace-nowrap text-[13px] font-bold text-navy no-underline hover:text-gold"
                            >
                              View →
                            </Link>
                          </div>
                          <div className="mt-3.5 flex flex-wrap gap-2">
                            {c.skills.map((sk) => (
                              <span
                                key={sk}
                                className="rounded-full bg-gold/15 px-2.5 py-1 text-[11px] font-semibold text-gold-ink"
                              >
                                {sk}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="mt-5 text-[13px] leading-[1.6] text-muted">
                      Names are revealed only after a mutual introduction.{" "}
                      <Link
                        href="/join"
                        className="font-semibold text-navy no-underline hover:text-gold"
                      >
                        Members
                      </Link>{" "}
                      see full profiles.
                    </p>
                  </Reveal>
                </div>
              </Container>
            </section>
          ) : null}

          {active === "mentorship" ? (
            <section
              id="mentorship"
              className="bg-cloud py-[clamp(56px,8vw,96px)]"
            >
              <Container width="normal">
                <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-6">
                  <div className="max-w-[640px]">
                    <div className="eyebrow mb-3">Mentorship</div>
                    <h2 className="m-0 text-[clamp(28px,4vw,36px)] font-extrabold tracking-[-0.02em] text-navy">
                      Learn from those who walked ahead
                    </h2>
                    <p className="mt-4 text-base leading-[1.7] text-muted">
                      Senior Laboratorians volunteer their time across
                      industries. Request a mentor in your field, or give back
                      by becoming one.
                    </p>
                  </div>
                  <Link
                    href="#"
                    className="whitespace-nowrap text-[14.5px] font-bold text-navy no-underline hover:text-gold"
                  >
                    Become a mentor →
                  </Link>
                </Reveal>

                <Stagger className="grid grid-cols-[repeat(auto-fill,minmax(258px,1fr))] gap-5">
                  {mentors.map((m) => {
                    const open = m.status === "open";
                    return (
                      <StaggerItem key={m.name}>
                        <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 text-center transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card">
                          <div className="mx-auto flex h-[64px] w-[64px] items-center justify-center rounded-full bg-gradient-to-br from-navy to-gold text-lg font-extrabold tracking-[0.03em] text-white">
                            {m.initials}
                          </div>
                          <div className="mt-3.5 text-[16px] font-bold leading-[1.25] text-ink">
                            {m.name}
                          </div>
                          <div className="mt-1 text-[12.5px] font-semibold text-gold-ink">
                            Batch {m.batch}
                          </div>
                          <p className="mt-2.5 flex-1 text-[13.5px] leading-[1.55] text-muted">
                            {m.role}
                          </p>
                          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
                            <span className="rounded-full bg-navy/8 px-2.5 py-1 text-[11px] font-semibold text-navy">
                              {m.field}
                            </span>
                            <span
                              className={clsx(
                                "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                                open
                                  ? "bg-success/15 text-[#15803d]"
                                  : "bg-line text-muted",
                              )}
                            >
                              {open ? "Accepting mentees" : "Waitlist"}
                            </span>
                          </div>
                          <Link
                            href="#"
                            className={clsx(
                              "mt-5 rounded-[10px] px-4 py-2.5 text-[13.5px] font-bold no-underline transition-all",
                              open
                                ? "bg-navy text-white hover:bg-navy-mid"
                                : "border-[1.5px] border-line text-navy hover:border-gold hover:text-gold",
                            )}
                          >
                            {open ? "Request mentorship" : "Join waitlist"}
                          </Link>
                        </div>
                      </StaggerItem>
                    );
                  })}
                </Stagger>
              </Container>
            </section>
          ) : null}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
