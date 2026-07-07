"use client";

import { useState, type FormEvent } from "react";

type Frequency = "once" | "monthly";

type Designation = {
  id: string;
  label: string;
  hint: string;
};

const PRESETS: number[] = [500, 1000, 2500, 5000, 10000, 25000];
const DEFAULT_AMOUNT = 5000;

const DESIGNATIONS: Designation[] = [
  { id: "general", label: "General Fund", hint: "wherever most needed" },
  { id: "lab", label: "School science lab renovation", hint: "" },
  { id: "domain", label: "olsa.net domain acquisition", hint: "" },
];

function bdt(n: number): string {
  return `BDT ${n.toLocaleString("en-US")}`;
}

/**
 * The interactive donation form — frequency, amount presets, custom amount,
 * and designation, with a live submit label and a success state. Client-only.
 */
export function DonationWidget() {
  const [frequency, setFrequency] = useState<Frequency>("once");
  const [preset, setPreset] = useState<number | null>(DEFAULT_AMOUNT);
  const [custom, setCustom] = useState<string>("");
  const [designation, setDesignation] = useState<string>("general");
  const [submitted, setSubmitted] = useState(false);

  const amount = preset ?? (custom ? Number(custom) : 0);
  const hasAmount = amount > 0;

  const selectedDesignation =
    DESIGNATIONS.find((d) => d.id === designation) ?? DESIGNATIONS[0];

  function selectPreset(value: number) {
    setPreset(value);
    setCustom("");
  }

  function onCustomChange(value: string) {
    setCustom(value);
    setPreset(null);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!hasAmount) return;
    setSubmitted(true);
  }

  function reset() {
    setSubmitted(false);
    setFrequency("once");
    setPreset(DEFAULT_AMOUNT);
    setCustom("");
    setDesignation("general");
  }

  const submitLabel = !hasAmount
    ? "Enter an amount"
    : frequency === "monthly"
      ? `Donate ${bdt(amount)} / month`
      : `Donate ${bdt(amount)}`;

  if (submitted) {
    return (
      <div className="rounded-2xl border border-line bg-white p-7 shadow-card-lg sm:p-8">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-gold/15 text-[28px] text-gold-ink">
            ♥
          </div>
          <h3 className="mt-5 text-[24px] font-extrabold tracking-[-0.02em] text-navy">
            Thank you!
          </h3>
          <p className="mt-3 max-w-[340px] text-[15px] leading-[1.6] text-muted">
            Your {frequency === "monthly" ? "monthly" : "one-time"} gift of{" "}
            <strong className="text-ink">
              {bdt(amount)}
              {frequency === "monthly" ? "/month" : ""}
            </strong>{" "}
            toward{" "}
            <strong className="text-ink">{selectedDesignation.label}</strong>{" "}
            means the world to the brotherhood.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-7 rounded-[10px] border-[1.5px] border-line px-6 py-3 text-[14.5px] font-bold text-navy transition-colors hover:border-gold hover:text-gold"
          >
            Make another gift
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-line bg-white p-6 shadow-card-lg sm:p-7"
    >
      <div className="text-[17px] font-bold text-navy">Make a donation</div>

      {/* Frequency tabs */}
      <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-[12px] bg-cloud p-1.5">
        {(
          [
            { id: "once", label: "One-time" },
            { id: "monthly", label: "Monthly" },
          ] as { id: Frequency; label: string }[]
        ).map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFrequency(f.id)}
            className={`rounded-[9px] py-2.5 text-[14px] font-bold transition-all ${
              frequency === f.id
                ? "bg-white text-navy shadow-card"
                : "text-muted hover:text-navy"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Amount presets */}
      <div className="mt-5 grid grid-cols-3 gap-2.5">
        {PRESETS.map((value) => {
          const active = preset === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => selectPreset(value)}
              className={`rounded-[10px] border-[1.5px] py-3 text-[14.5px] font-bold transition-all ${
                active
                  ? "border-gold bg-gold/15 text-gold-ink"
                  : "border-line bg-white text-ink-2 hover:border-gold hover:text-navy"
              }`}
            >
              ৳{value.toLocaleString("en-US")}
            </button>
          );
        })}
      </div>

      {/* Custom amount */}
      <div
        className={`mt-3 flex items-center gap-2 rounded-[10px] border-[1.5px] bg-white px-3.5 transition-colors ${
          preset === null && custom ? "border-gold" : "border-line"
        } focus-within:border-gold`}
      >
        <span className="text-[13px] font-bold text-muted-2">BDT</span>
        <input
          type="number"
          min={0}
          inputMode="numeric"
          value={custom}
          onChange={(e) => onCustomChange(e.target.value)}
          onFocus={() => setPreset(null)}
          placeholder="Other amount"
          className="w-full border-none bg-transparent py-3 text-[15px] text-ink outline-none placeholder:text-muted-2 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
      </div>

      {/* Designation */}
      <div className="mt-6">
        <div className="text-[12.5px] font-bold uppercase tracking-[0.1em] text-muted-2">
          Direct my gift to
        </div>
        <div className="mt-3 flex flex-col gap-2">
          {DESIGNATIONS.map((d) => {
            const active = designation === d.id;
            return (
              <label
                key={d.id}
                className={`flex cursor-pointer items-center gap-3 rounded-[10px] border-[1.5px] px-3.5 py-3 transition-all ${
                  active
                    ? "border-gold bg-gold/[0.06]"
                    : "border-line bg-white hover:border-gold/60"
                }`}
              >
                <input
                  type="radio"
                  name="designation"
                  value={d.id}
                  checked={active}
                  onChange={() => setDesignation(d.id)}
                  className="sr-only"
                />
                <span
                  className={`flex h-[18px] w-[18px] flex-none items-center justify-center rounded-full border-[1.5px] ${
                    active ? "border-gold" : "border-line"
                  }`}
                >
                  {active ? (
                    <span className="h-[9px] w-[9px] rounded-full bg-gold" />
                  ) : null}
                </span>
                <span className="text-[14px] leading-[1.35] text-ink-2">
                  <span className="font-semibold text-ink">{d.label}</span>
                  {d.hint ? (
                    <span className="text-muted"> — {d.hint}</span>
                  ) : null}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={!hasAmount}
        className={`mt-6 w-full rounded-[10px] py-4 text-[15.5px] font-bold transition-all ${
          hasAmount
            ? "bg-gold text-[#1a1505] shadow-[0_8px_28px_rgba(201,168,76,0.4)] hover:scale-[1.02] hover:shadow-[0_12px_36px_rgba(201,168,76,0.55)]"
            : "cursor-not-allowed bg-line text-muted-2"
        }`}
      >
        {submitLabel}
      </button>

      <div className="mt-3.5 text-center text-[12.5px] text-muted">
        🔒 Secure payment · 100% goes to the cause
      </div>
    </form>
  );
}
