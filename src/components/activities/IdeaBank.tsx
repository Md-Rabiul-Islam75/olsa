"use client";

import { useState } from "react";
import { clsx } from "clsx";

type Status = "Planned" | "Under Review" | "Idea";
type Idea = {
  status: Status;
  votes: number;
  title: string;
  desc: string;
  author: string;
  initials: string;
  batch: string;
};

const ideas: Idea[] = [
  {
    status: "Planned",
    votes: 214,
    title: "Formal batch-to-batch mentorship program",
    desc: "Pair recent graduates with senior Laboratorians by industry for career guidance.",
    author: "Tanvir H.",
    initials: "TH",
    batch: "1995",
  },
  {
    status: "Under Review",
    votes: 187,
    title: "Digitize the school yearbook archive",
    desc: "Scan and host every yearbook from 1964 onward in a searchable member archive.",
    author: "Ayesha H.",
    initials: "AH",
    batch: "1990",
  },
  {
    status: "Under Review",
    votes: 156,
    title: "Need-based scholarship for current students",
    desc: "An OLsA-funded scholarship for promising Laboratory students in financial need.",
    author: "Rahim K.",
    initials: "RK",
    batch: "2002",
  },
  {
    status: "Idea",
    votes: 103,
    title: "Native mobile app for the directory",
    desc: "A lightweight iOS/Android app for the member directory, events, and notifications.",
    author: "Mahir S.",
    initials: "MS",
    batch: "2010",
  },
];

const statusPill: Record<Status, string> = {
  Planned: "bg-success/15 text-success",
  "Under Review": "bg-gold/15 text-gold-ink",
  Idea: "bg-navy/8 text-navy",
};

export function IdeaBank() {
  const [voted, setVoted] = useState<Record<number, boolean>>({});

  const toggle = (i: number) =>
    setVoted((prev) => ({ ...prev, [i]: !prev[i] }));

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {ideas.map((idea, i) => {
        const isVoted = Boolean(voted[i]);
        return (
          <div
            key={idea.title}
            className="flex gap-4 rounded-2xl border border-line bg-white p-6 transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card"
          >
            <button
              type="button"
              onClick={() => toggle(i)}
              aria-pressed={isVoted}
              className={clsx(
                "flex h-[62px] w-[54px] shrink-0 flex-col items-center justify-center rounded-xl border transition-colors",
                isVoted
                  ? "border-gold bg-gold/15 text-gold-ink"
                  : "border-line bg-cloud text-navy hover:border-gold",
              )}
            >
              <span className="text-[15px] leading-none">▲</span>
              <span className="mt-1 text-[14px] font-extrabold leading-none">
                {idea.votes + (isVoted ? 1 : 0)}
              </span>
            </button>

            <div className="min-w-0 flex-1">
              <span
                className={clsx(
                  "inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold",
                  statusPill[idea.status],
                )}
              >
                {idea.status}
              </span>
              <h3 className="mt-2.5 text-[16.5px] font-bold leading-[1.3] text-ink">
                {idea.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-muted">
                {idea.desc}
              </p>
              <div className="mt-4 flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-[12px] font-bold text-gold">
                  {idea.initials}
                </div>
                <span className="text-[13px] font-semibold text-ink-2">
                  {idea.author} · Batch {idea.batch}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
