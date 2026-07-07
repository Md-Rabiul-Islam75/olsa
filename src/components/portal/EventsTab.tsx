"use client";

import { useState } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import {
  upcomingEvents,
  pastEvents,
  type MemberEvent,
} from "@/lib/data/portal";

type Segment = "upcoming" | "past";

export function EventsTab() {
  const [segment, setSegment] = useState<Segment>("upcoming");
  const list = segment === "upcoming" ? upcomingEvents : pastEvents;

  return (
    <div className="flex flex-col gap-7">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <h1 className="m-0 text-[clamp(24px,3vw,32px)] font-extrabold tracking-[-0.02em] text-navy">
            My Events
          </h1>
          <p className="mt-3 text-[15px] leading-[1.6] text-muted">
            Events you&apos;ve registered for and attended.
          </p>
        </div>

        {/* Segmented tabs */}
        <div className="inline-flex rounded-[12px] border border-line bg-cloud p-1">
          {(["upcoming", "past"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSegment(s)}
              className={clsx(
                "rounded-[9px] px-5 py-2 text-[13.5px] font-semibold capitalize transition-all",
                segment === s
                  ? "bg-navy text-gold shadow-sm"
                  : "text-muted hover:text-navy",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {list.map((e) => (
          <EventCard key={e.title} event={e} kind={segment} />
        ))}
      </div>
    </div>
  );
}

function EventCard({
  event,
  kind,
}: {
  event: MemberEvent;
  kind: Segment;
}) {
  return (
    <div className="flex flex-col rounded-2xl border border-line bg-white p-6 transition-all duration-[250ms] hover:-translate-y-[3px] hover:border-gold hover:shadow-card">
      <div className="flex items-center gap-2">
        <span className="rounded-full bg-navy/8 px-2.5 py-1 text-[11px] font-semibold text-navy">
          {event.cat}
        </span>
        <span className="text-[12.5px] text-muted-2">{event.date}</span>
      </div>
      <h3 className="mt-3 text-[16.5px] font-bold leading-[1.3] tracking-[-0.01em] text-ink">
        {event.title}
      </h3>
      <div className="mt-2 flex items-center gap-1.5 text-[13.5px] text-muted">
        <span className="text-muted-2">◉</span>
        {event.location}
      </div>

      <div className="mt-5 border-t border-line-soft pt-4">
        {kind === "upcoming" ? (
          <button
            type="button"
            className="rounded-[10px] border-[1.5px] border-danger/30 px-4 py-2 text-[13px] font-bold text-danger transition-colors hover:border-danger hover:bg-danger/5"
          >
            Cancel Registration
          </button>
        ) : (
          <Link
            href="/activities#album"
            className="text-[13.5px] font-bold text-navy no-underline hover:text-gold"
          >
            View Gallery →
          </Link>
        )}
      </div>
    </div>
  );
}
