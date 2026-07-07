import Link from "next/link";
import {
  currentUser,
  quickStats,
  dashboardEvents,
  notices,
  quickActions,
  type PortalTab,
} from "@/lib/data/portal";

export function DashboardTab({
  onNavigate,
}: {
  onNavigate: (tab: PortalTab) => void;
}) {
  return (
    <div className="flex flex-col gap-7">
      {/* Hero banner */}
      <div className="relative overflow-hidden rounded-2xl bg-navy px-7 py-8 sm:px-9 sm:py-10">
        <div className="pointer-events-none absolute inset-0 opacity-60 [background:radial-gradient(90%_130%_at_88%_0%,rgba(201,168,76,0.2),transparent_55%),radial-gradient(70%_100%_at_0%_100%,rgba(201,168,76,0.1),transparent_50%)]" />
        <div className="relative">
          <div className="eyebrow mb-3">Member Dashboard</div>
          <h1 className="m-0 text-[clamp(24px,3vw,32px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-white">
            Good to see you, <span className="text-gold">{currentUser.firstName}</span>{" "}
            — Batch {currentUser.batch}
          </h1>
          <p className="mt-3.5 max-w-[540px] text-[15px] leading-[1.6] text-white/70">
            Your membership is active and verified. Here&apos;s what&apos;s
            happening in your network.
          </p>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {quickStats.map((st) => (
          <div
            key={st.label}
            className="rounded-2xl border border-line bg-white p-5 transition-all duration-[250ms] hover:-translate-y-[3px] hover:border-gold hover:shadow-card"
          >
            <div className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted-2">
              {st.label}
            </div>
            <div className="mt-2.5 flex items-center gap-2">
              {st.dot ? (
                <span className="inline-block h-[9px] w-[9px] rounded-full bg-success shadow-[0_0_0_4px_rgba(34,197,94,0.15)]" />
              ) : null}
              <span className="text-[26px] font-extrabold leading-none tracking-[-0.01em] text-navy">
                {st.value}
              </span>
            </div>
            <div className="mt-2 text-[13px] text-muted">{st.sub}</div>
          </div>
        ))}
      </div>

      {/* Two columns */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.5fr_1fr]">
        {/* Upcoming events */}
        <div className="rounded-2xl border border-line bg-white p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="m-0 text-[17px] font-bold tracking-[-0.01em] text-ink">
              Upcoming Events
            </h2>
            <button
              type="button"
              onClick={() => onNavigate("events")}
              className="text-[13px] font-bold text-navy no-underline hover:text-gold"
            >
              View all →
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {dashboardEvents.map((e) => (
              <div
                key={e.title}
                className="rounded-[12px] border border-line border-l-[3px] border-l-gold bg-cloud p-4 transition-all hover:-translate-y-[2px] hover:shadow-card"
              >
                <div className="text-[14.5px] font-bold leading-[1.35] text-ink">
                  {e.title}
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <span className="text-[12.5px] text-muted">{e.date}</span>
                  <span className="rounded-full bg-navy/8 px-2.5 py-[3px] text-[11px] font-semibold text-navy">
                    {e.cat}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent notices */}
        <div className="rounded-2xl border border-line bg-white p-6">
          <h2 className="mb-4 m-0 text-[17px] font-bold tracking-[-0.01em] text-ink">
            Recent Notices
          </h2>
          <div className="flex flex-col gap-3">
            {notices.map((n) => (
              <div
                key={n.body}
                className="rounded-[12px] border border-line-soft bg-cloud p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-gold/15 px-2.5 py-[3px] text-[11px] font-semibold text-gold-ink">
                    {n.tag}
                  </span>
                  <span className="text-[12px] text-muted-2">{n.date}</span>
                </div>
                <p className="mt-2.5 text-[13.5px] leading-[1.55] text-ink-2">
                  {n.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="mb-4 m-0 text-[17px] font-bold tracking-[-0.01em] text-ink">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((a) => {
            const inner = (
              <>
                <div className="flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-navy/8 text-[18px] font-bold text-navy transition-colors group-hover:bg-gold/15 group-hover:text-gold-ink">
                  {a.glyph}
                </div>
                <div className="mt-3.5 text-[15px] font-bold text-ink">
                  {a.title}
                </div>
                <div className="mt-1 text-[13px] text-muted">{a.sub}</div>
              </>
            );
            const cls =
              "group block h-full rounded-2xl border border-line bg-white p-5 text-left no-underline transition-all duration-[250ms] hover:-translate-y-[4px] hover:border-gold hover:shadow-card";
            return a.href ? (
              <Link key={a.title} href={a.href} className={cls}>
                {inner}
              </Link>
            ) : (
              <button
                key={a.title}
                type="button"
                onClick={() => a.tab && onNavigate(a.tab)}
                className={cls}
              >
                {inner}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
