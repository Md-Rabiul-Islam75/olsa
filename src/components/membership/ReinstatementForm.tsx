"use client";

import { useState, type FormEvent } from "react";

type Field = { label: string; placeholder: string };
const fields: Field[] = [
  { label: "Full name", placeholder: "As it appears on your record" },
  { label: "Batch year", placeholder: "e.g. 1995" },
  { label: "Email or membership ID", placeholder: "you@example.com or 1995008" },
];

export function ReinstatementForm() {
  const [sent, setSent] = useState(false);

  function onReinstate(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-line-soft bg-cloud p-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-2xl text-success">
          ✓
        </div>
        <h3 className="mt-4 text-[20px] font-bold text-ink">Request received</h3>
        <p className="mt-2 max-w-[380px] text-[14px] leading-[1.6] text-muted">
          An administrator will review your reinstatement and email you at the
          address on file, usually within a few days.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 rounded-[10px] border-[1.5px] border-line px-5 py-2.5 text-[14px] font-semibold text-navy transition-colors hover:border-gold hover:text-gold"
        >
          Submit another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onReinstate}
      className="rounded-2xl border border-line-soft bg-cloud p-6 sm:p-7"
    >
      <div className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-muted-2">
        Reinstatement form
      </div>

      <div className="mt-5 flex flex-col gap-4">
        {fields.map((f) => (
          <label key={f.label} className="block">
            <span className="mb-1.5 block text-[13px] font-semibold text-ink-2">
              {f.label}
            </span>
            <input
              type="text"
              placeholder={f.placeholder}
              className="w-full rounded-[10px] border-[1.5px] border-line bg-white px-3.5 py-3 text-[15px] text-ink outline-none focus:border-gold"
            />
          </label>
        ))}
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-semibold text-ink-2">
            Reason for reinstatement
          </span>
          <textarea
            rows={4}
            placeholder="Briefly tell us what changed..."
            className="w-full resize-y rounded-[10px] border-[1.5px] border-line bg-white px-3.5 py-3 text-[15px] text-ink outline-none focus:border-gold"
          />
        </label>
      </div>

      <button
        type="submit"
        className="mt-5 w-full rounded-[10px] bg-navy px-6 py-3.5 text-[15px] font-bold text-white transition-transform hover:scale-[1.01]"
      >
        Submit Request
      </button>
    </form>
  );
}
