"use client";

import { useState, type FormEvent } from "react";
import { clsx } from "clsx";

type Stage = 1 | 2 | 3 | 4;
type StatusLabel = "Pending" | "Under Review" | "Approved" | "Lapsed";

type MemberRecord = {
  name: string;
  initials: string;
  meta: string;
  stage: Stage;
  status: StatusLabel;
  message: string;
};

const DB: Record<string, MemberRecord> = {
  "1990001": {
    name: "Aneek R Haque",
    initials: "AH",
    meta: "Batch 1990 · General Secretary",
    stage: 4,
    status: "Approved",
    message:
      "Welcome back — your membership is active. Head to the directory to find your batchmates.",
  },
  "2002014": {
    name: "Rahim Khan",
    initials: "RK",
    meta: "Batch 2002 · Software Engineering",
    stage: 2,
    status: "Under Review",
    message:
      "Your application has been submitted and is queued for administrator review. No action needed from you right now.",
  },
  "1995008": {
    name: "Ayesha Haque",
    initials: "AH",
    meta: "Batch 1995 · Medicine",
    stage: 3,
    status: "Under Review",
    message:
      "An administrator is currently verifying your batch and identity. You will get an email the moment it is approved.",
  },
};

const STAGES = ["Register", "Submit", "Review", "Approved"] as const;

const statusColor: Record<StatusLabel, string> = {
  Pending: "bg-muted-2/15 text-muted",
  "Under Review": "bg-gold/15 text-gold-ink",
  Approved: "bg-navy/8 text-navy",
  Lapsed: "bg-[#cf6b4f]/15 text-[#cf6b4f]",
};

export function StatusChecker() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<MemberRecord | null>(null);
  const [notFound, setNotFound] = useState(false);

  function onCheck(e: FormEvent) {
    e.preventDefault();
    const key = query.trim();
    const hit = DB[key];
    if (hit) {
      setResult(hit);
      setNotFound(false);
    } else {
      setResult(null);
      setNotFound(key.length > 0);
    }
  }

  return (
    <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
      <div className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-muted-2">
        Status checker
      </div>
      <p className="mt-3 text-[13.5px] text-muted">
        Try a sample ID like 1990001 or 2002014.
      </p>

      <form onSubmit={onCheck} className="mt-4 flex flex-wrap gap-2.5">
        <div className="flex min-w-[200px] flex-1 items-center gap-2.5 rounded-[10px] border-[1.5px] border-line bg-white px-3.5 focus-within:border-gold">
          <span className="text-muted-2">⌕</span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Membership ID or email"
            className="w-full border-none bg-transparent py-3 text-[15px] text-ink outline-none"
          />
        </div>
        <button
          type="submit"
          className="rounded-[10px] bg-navy px-6 text-[15px] font-bold text-white transition-transform hover:scale-[1.02]"
        >
          Check
        </button>
      </form>

      {result ? (
        <div className="mt-6 rounded-xl border border-line-soft bg-cloud p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-navy font-extrabold tracking-[0.04em] text-gold">
                {result.initials}
              </div>
              <div>
                <div className="text-[16px] font-bold text-ink">
                  {result.name}
                </div>
                <div className="mt-0.5 text-[13px] text-muted">
                  {result.meta}
                </div>
              </div>
            </div>
            <span
              className={clsx(
                "rounded-full px-3 py-1 text-[12px] font-bold",
                statusColor[result.status],
              )}
            >
              {result.status}
            </span>
          </div>

          {/* progress tracker */}
          <div className="mt-6 flex items-center">
            {STAGES.map((label, i) => {
              const step = i + 1;
              const done = step < result.stage;
              const current = step === result.stage;
              return (
                <div key={label} className="flex flex-1 items-center last:flex-none">
                  <div className="flex flex-col items-center">
                    <div
                      className={clsx(
                        "flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-bold",
                        done && "bg-navy text-gold",
                        current && "bg-gold text-[#1a1505]",
                        !done && !current && "bg-line text-muted-2",
                      )}
                    >
                      {done ? "✓" : step}
                    </div>
                    <div
                      className={clsx(
                        "mt-2 text-[11px] font-semibold",
                        done || current ? "text-navy" : "text-muted-2",
                      )}
                    >
                      {label}
                    </div>
                  </div>
                  {i < STAGES.length - 1 ? (
                    <div
                      className={clsx(
                        "mx-1 mb-5 h-[2px] flex-1 rounded-full",
                        step < result.stage ? "bg-navy" : "bg-line",
                      )}
                    />
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-lg border border-line-soft bg-white p-4 text-[13.5px] leading-[1.6] text-ink-2">
            {result.message}
          </div>
        </div>
      ) : null}

      {notFound ? (
        <div className="mt-6 rounded-xl border border-gold/40 bg-gold/10 p-4 text-[13.5px] leading-[1.6] text-gold-ink">
          No record matched that ID. Double-check your membership ID, or{" "}
          <a
            href="/join"
            className="font-bold text-gold-ink underline underline-offset-2 hover:text-navy"
          >
            start an application
          </a>
          .
        </div>
      ) : null}
    </div>
  );
}
