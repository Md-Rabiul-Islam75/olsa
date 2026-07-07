import type { ReactNode } from "react";
import {
  directoryMembers,
  countryOptions,
  industryOptions,
} from "@/lib/data/portal";

export function BatchmatesTab() {
  return (
    <div className="flex flex-col gap-7">
      {/* Header */}
      <div>
        <div className="eyebrow mb-3">Alumni Directory</div>
        <h1 className="m-0 text-[clamp(24px,3vw,32px)] font-extrabold tracking-[-0.02em] text-navy">
          Find Your Batchmates
        </h1>
        <p className="mt-3 max-w-[620px] text-[15px] leading-[1.6] text-muted">
          Over 7,500 Laboratorians across 15 countries. Filter by batch, name,
          country, or industry.
        </p>
      </div>

      {/* Filter bar */}
      <div className="rounded-2xl border border-line bg-white p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]">
          <Field label="Batch Year">
            <input
              type="text"
              placeholder="e.g. 1998"
              className="w-full rounded-[10px] border-[1.5px] border-line bg-cloud px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors focus:border-gold focus:bg-white"
            />
          </Field>
          <Field label="Name">
            <input
              type="text"
              placeholder="Search by name"
              className="w-full rounded-[10px] border-[1.5px] border-line bg-cloud px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors focus:border-gold focus:bg-white"
            />
          </Field>
          <Field label="Country">
            <Select options={countryOptions} />
          </Field>
          <Field label="Industry">
            <Select options={industryOptions} />
          </Field>
          <div className="flex items-end">
            <button
              type="button"
              className="w-full rounded-[10px] bg-navy px-6 py-2.5 text-[14px] font-bold text-white transition-transform hover:scale-[1.02] lg:w-auto"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Member cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {directoryMembers.map((m) => (
          <div
            key={m.name}
            className="flex flex-col rounded-2xl border border-line bg-white p-5 transition-all duration-[250ms] hover:-translate-y-[4px] hover:border-gold hover:shadow-card"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-[52px] w-[52px] flex-none items-center justify-center rounded-full bg-navy text-[15px] font-extrabold tracking-[0.03em] text-gold">
                {m.initials}
              </div>
              <div className="min-w-0">
                <div className="truncate text-[15.5px] font-bold text-ink">
                  {m.name}
                </div>
                <div className="mt-0.5 inline-block rounded-full bg-gold/15 px-2 py-[2px] text-[11px] font-bold text-gold-ink">
                  Batch {m.batch}
                </div>
              </div>
            </div>

            <div className="mt-3.5 space-y-1 text-[13.5px] text-muted">
              <div>
                {m.flag} {m.country}
              </div>
              <div className="text-ink-2">{m.role}</div>
            </div>

            <div className="mt-4 flex gap-2.5 border-t border-line-soft pt-4">
              <button
                type="button"
                className="flex-1 rounded-[10px] bg-navy px-3 py-2 text-[13px] font-bold text-white transition-transform hover:scale-[1.02]"
              >
                Connect
              </button>
              <button
                type="button"
                className="flex-1 rounded-[10px] border-[1.5px] border-line px-3 py-2 text-[13px] font-semibold text-navy transition-colors hover:border-gold hover:text-gold"
              >
                Message
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="text-[13.5px] text-muted">
          Showing <strong className="text-ink">1–6</strong> of{" "}
          <strong className="text-ink">7,500+</strong> members
        </div>
        <div className="flex items-center gap-1.5">
          <PagerBtn label="‹" />
          <PagerBtn label="1" active />
          <PagerBtn label="2" />
          <PagerBtn label="3" />
          <PagerBtn label="›" />
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.08em] text-muted-2">
        {label}
      </span>
      {children}
    </label>
  );
}

function Select({ options }: { options: readonly string[] }) {
  return (
    <select
      defaultValue={options[0]}
      className="w-full appearance-none rounded-[10px] border-[1.5px] border-line bg-cloud bg-[length:18px] bg-[right_10px_center] bg-no-repeat px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors focus:border-gold focus:bg-white"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%236B7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9.5 12 15l6-5.5'/%3E%3C/svg%3E\")",
      }}
    >
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

function PagerBtn({ label, active }: { label: string; active?: boolean }) {
  return (
    <button
      type="button"
      className={
        active
          ? "flex h-9 min-w-9 items-center justify-center rounded-[9px] bg-navy px-3 text-[13.5px] font-bold text-gold"
          : "flex h-9 min-w-9 items-center justify-center rounded-[9px] border border-line bg-white px-3 text-[13.5px] font-semibold text-navy transition-colors hover:border-gold hover:text-gold"
      }
    >
      {label}
    </button>
  );
}
