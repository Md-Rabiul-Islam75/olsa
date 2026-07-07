import { currentUser } from "@/lib/data/portal";

export function CardTab() {
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-center">
        <h1 className="m-0 text-[clamp(24px,3vw,32px)] font-extrabold tracking-[-0.02em] text-navy">
          Membership Card
        </h1>
        <p className="mt-3 max-w-[520px] text-[15px] leading-[1.6] text-muted">
          Your digital proof of membership in the Old Laboratorians Association.
        </p>
      </div>

      {/* Digital card */}
      <div className="w-full max-w-[440px]">
        <div className="relative aspect-[1.62/1] overflow-hidden rounded-2xl border-2 border-gold bg-navy p-6 shadow-card-lg sm:p-7">
          {/* flourish */}
          <div className="pointer-events-none absolute inset-0 opacity-70 [background:radial-gradient(80%_120%_at_92%_0%,rgba(201,168,76,0.22),transparent_55%),radial-gradient(70%_110%_at_0%_100%,rgba(201,168,76,0.12),transparent_55%)]" />
          <div className="hero-grid-mask pointer-events-none absolute inset-0 opacity-[0.05]" />

          <div className="relative flex h-full flex-col justify-between">
            {/* brand row */}
            <div className="flex items-center justify-between">
              <div className="text-[22px] font-extrabold tracking-[-0.03em] text-white">
                OL<span className="text-gold">s</span>A
              </div>
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-gold">
                Member Card
              </div>
            </div>

            {/* member */}
            <div>
              <div className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/50">
                Member Name
              </div>
              <div className="mt-1 text-[22px] font-extrabold tracking-[-0.01em] text-white">
                {currentUser.fullName}
              </div>
              <div className="mt-1 text-[13px] text-white/65">
                Batch {currentUser.batch} · ID {currentUser.memberId}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-success/15 px-2.5 py-1 text-[11px] font-bold text-[#4ade80]">
                  <span className="inline-block h-[7px] w-[7px] rounded-full bg-success" />
                  Active Member
                </span>
                <span className="text-[11.5px] text-white/45">
                  Member since {currentUser.memberSince}
                </span>
              </div>
            </div>

            {/* footer motto */}
            <div className="flex items-end justify-between">
              <span className="font-bengali text-[15px] text-gold-soft">
                আলো আরও আলো
              </span>
              <span className="text-[10px] uppercase tracking-[0.14em] text-white/35">
                Old Laboratorians
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Download buttons */}
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-[10px] bg-navy px-6 py-3 text-[14px] font-bold text-white transition-transform hover:scale-[1.03]"
        >
          ↓ Download PNG
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-[10px] bg-gold px-6 py-3 text-[14px] font-bold text-[#1a1505] shadow-[0_8px_28px_rgba(201,168,76,0.4)] transition-transform hover:scale-[1.03]"
        >
          ↓ Download PDF
        </button>
      </div>
    </div>
  );
}
