"use client";

import { useState } from "react";
import { clsx } from "clsx";

type Option = { label: string; base: number };
const options: Option[] = [
  { label: "Dhaka — School Grounds", base: 142 },
  { label: "Cox's Bazar Resort", base: 98 },
  { label: "Sylhet Tea Estate", base: 64 },
  { label: "Virtual + Regional Hubs", base: 37 },
];

const pollMeta: string[] = [
  "One member, one vote — verified accounts only.",
  "Results publish automatically when a poll closes.",
];

export function PollCard() {
  const [chosen, setChosen] = useState<number | null>(null);
  const voted = chosen !== null;

  const baseTotal = options.reduce((sum, o) => sum + o.base, 0);
  const total = baseTotal + (voted ? 1 : 0);

  const votesFor = (i: number) => options[i].base + (chosen === i ? 1 : 0);
  const pctFor = (i: number) =>
    total === 0 ? 0 : Math.round((votesFor(i) / total) * 100);

  return (
    <div className="grid items-start gap-[clamp(32px,5vw,64px)] lg:grid-cols-[1fr_1.1fr]">
      {/* left */}
      <div>
        <div className="eyebrow mb-3">Poll Board</div>
        <h2 className="m-0 text-[clamp(28px,4vw,36px)] font-extrabold tracking-[-0.02em] text-navy">
          Your voice, counted
        </h2>
        <p className="mt-4 text-base leading-[1.7] text-muted">
          Members vote on decisions that shape the association — from reunion
          venues to where the next chapter should open. One member, one vote.
        </p>
        <div className="mt-7 flex flex-col gap-4">
          {pollMeta.map((m) => (
            <div key={m} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-[12px] text-gold-ink">
                ✓
              </span>
              <span className="text-[14.5px] leading-[1.5] text-ink-2">{m}</span>
            </div>
          ))}
        </div>
      </div>

      {/* right — poll card */}
      <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-navy/8 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-navy">
            Active Poll
          </span>
          <span className="text-[12.5px] font-semibold text-muted-2">
            Closes Jul 15, 2026
          </span>
        </div>

        <h3 className="mt-4 text-[19px] font-bold leading-[1.35] text-ink">
          Where should OLsA host the 2026 Grand Reunion?
        </h3>

        <div className="mt-5 flex flex-col gap-3">
          {options.map((o, i) => {
            const active = chosen === i;
            const pct = pctFor(i);
            return (
              <button
                key={o.label}
                type="button"
                onClick={() => setChosen(i)}
                className={clsx(
                  "relative overflow-hidden rounded-[10px] border px-4 py-3 text-left transition-colors",
                  active
                    ? "border-gold bg-gold/5"
                    : "border-line bg-white hover:border-gold",
                )}
              >
                {/* fill bar */}
                <span
                  aria-hidden
                  className={clsx(
                    "absolute inset-y-0 left-0 rounded-[10px] transition-all duration-700 ease-out",
                    active ? "bg-gold/20" : "bg-navy/5",
                  )}
                  style={{ width: voted ? `${pct}%` : "0%" }}
                />
                <span className="relative flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2.5">
                    <span
                      className={clsx(
                        "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold",
                        active
                          ? "border-gold bg-gold text-[#1a1505]"
                          : "border-line text-transparent",
                      )}
                    >
                      ✓
                    </span>
                    <span className="text-[14.5px] font-semibold text-ink">
                      {o.label}
                    </span>
                  </span>
                  {voted ? (
                    <span className="text-[13px] font-bold text-navy">
                      {pct}%
                    </span>
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-line-soft pt-4">
          <span className="text-[13px] font-semibold text-muted">
            {total.toLocaleString("en-US")} votes cast
          </span>
          {voted ? (
            <button
              type="button"
              onClick={() => setChosen(null)}
              className="text-[13px] font-bold text-navy no-underline hover:text-gold"
            >
              Change my vote
            </button>
          ) : (
            <span className="text-[13px] text-muted-2">Tap an option to vote</span>
          )}
        </div>
      </div>
    </div>
  );
}
