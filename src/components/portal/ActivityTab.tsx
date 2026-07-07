import { clsx } from "clsx";
import { activityCards, type ActivityCard } from "@/lib/data/portal";

const badgeTone: Record<NonNullable<ActivityCard["badge"]>["tone"], string> = {
  success: "bg-success/12 text-[#15803d]",
  gold: "bg-gold/15 text-gold-ink",
  navy: "bg-navy/8 text-navy",
};

export function ActivityTab() {
  return (
    <div className="flex flex-col gap-7">
      <div>
        <h1 className="m-0 text-[clamp(24px,3vw,32px)] font-extrabold tracking-[-0.02em] text-navy">
          My Activity
        </h1>
        <p className="mt-3 text-[15px] leading-[1.6] text-muted">
          A record of your contributions to the community.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {activityCards.map((c) => (
          <div
            key={c.kicker}
            className="flex flex-col rounded-2xl border border-line bg-white p-6 transition-all duration-[250ms] hover:-translate-y-[3px] hover:border-gold hover:shadow-card"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-muted-2">
                {c.kicker}
              </div>
              {c.badge ? (
                <span
                  className={clsx(
                    "rounded-full px-2.5 py-1 text-[11px] font-bold",
                    badgeTone[c.badge.tone],
                  )}
                >
                  {c.badge.label}
                </span>
              ) : null}
            </div>

            <h3 className="mt-3 text-[16px] font-bold leading-[1.35] tracking-[-0.01em] text-ink">
              {c.title}
            </h3>

            {c.progress ? (
              <div className="mt-3">
                <div className="text-[13px] text-muted">
                  You voted:{" "}
                  <strong className="text-ink">{c.progress.choice}</strong>
                </div>
                <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-line">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-gold to-gold-soft"
                    style={{ width: `${c.progress.pct}%` }}
                  />
                </div>
                <div className="mt-1.5 text-[12.5px] font-semibold text-muted-2">
                  {c.progress.caption}
                </div>
              </div>
            ) : (
              <div className="mt-2.5 flex items-center gap-3">
                <span className="text-[13px] text-muted">{c.meta}</span>
                {c.stat ? (
                  <span className="rounded-full bg-navy/8 px-2.5 py-1 text-[12px] font-bold text-navy">
                    {c.stat}
                  </span>
                ) : null}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
