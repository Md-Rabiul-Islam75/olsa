"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ── Types ─────────────────────────────────────────────────────── */

type TierId = "general" | "life";

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  batchYear: string;
  section: string;
  city: string;
  country: string;
  profession: string;
  tier: TierId;
  agree: boolean;
};

type Tier = {
  id: TierId;
  name: string;
  kicker: string;
  price: string;
  period: string;
  perks: string[];
  featured: boolean;
};

type StepMeta = { key: string; label: string };

const STEPS: StepMeta[] = [
  { key: "details", label: "Details" },
  { key: "batch", label: "Batch" },
  { key: "plan", label: "Plan" },
  { key: "review", label: "Review" },
];

const TIERS: Tier[] = [
  {
    id: "general",
    name: "General Member",
    kicker: "Annual",
    price: "৳1,000",
    period: "/ year",
    perks: ["Full directory access", "Join your chapter", "Event registration"],
    featured: false,
  },
  {
    id: "life",
    name: "Life Member",
    kicker: "One-time",
    price: "৳15,000",
    period: "once",
    perks: ["Everything in General", "Never renew again", "Funds the school"],
    featured: true,
  },
];

const INITIAL: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  batchYear: "",
  section: "",
  city: "",
  country: "",
  profession: "",
  tier: "general",
  agree: false,
};

/* ── Shared field ──────────────────────────────────────────────── */

function Field({
  label,
  optional,
  type = "text",
  placeholder,
  value,
  onChange,
  className,
}: {
  label: string;
  optional?: boolean;
  type?: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  className?: string;
}) {
  return (
    <label className={className}>
      <span className="mb-1.5 block text-[13px] font-semibold text-ink-2">
        {label}
        {optional ? (
          <span className="ml-1.5 font-normal text-muted-2">(optional)</span>
        ) : null}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-[10px] border-[1.5px] border-line bg-cloud px-3.5 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-muted-2 focus:border-gold focus:bg-white"
      />
    </label>
  );
}

/* ── Wizard ────────────────────────────────────────────────────── */

export function ApplyWizard() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState<number>(1);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [form, setForm] = useState<FormState>(INITIAL);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const back = () => setStep((s) => Math.max(1, s - 1));
  const next = () => {
    if (step < 4) {
      setStep((s) => s + 1);
    } else {
      setSubmitted(true);
    }
  };

  const selectedTier = TIERS.find((t) => t.id === form.tier)!;
  const canSubmit = step !== 4 || form.agree;

  if (submitted) return <SuccessCard tier={selectedTier} />;

  const headers: Record<number, { title: string; sub: string }> = {
    1: {
      title: "Your details",
      sub: "Tell us who you are. This is how batchmates will find you.",
    },
    2: {
      title: "Your time at the Laboratory",
      sub: "Your batch year is the key we use to verify and connect you.",
    },
    3: {
      title: "Choose your membership",
      sub: "Both unlock the full network. You can upgrade to Life membership anytime.",
    },
    4: {
      title: "Review & submit",
      sub: "Check your details before we send them for verification.",
    },
  };

  const variants = reduce
    ? {}
    : {
        initial: { opacity: 0, x: 24, filter: "blur(6px)" },
        animate: { opacity: 1, x: 0, filter: "blur(0px)" },
        exit: { opacity: 0, x: -24, filter: "blur(6px)" },
      };

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
      {/* Stepper */}
      <div className="flex items-center gap-2 border-b border-line-soft bg-cloud px-5 py-4 sm:gap-3 sm:px-7">
        {STEPS.map((s, i) => {
          const n = i + 1;
          const done = n < step;
          const current = n === step;
          return (
            <div key={s.key} className="flex flex-1 items-center gap-2 sm:gap-3">
              <div className="flex items-center gap-2">
                <span
                  className={[
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold transition-colors",
                    done
                      ? "bg-navy text-gold"
                      : current
                        ? "bg-gold text-[#1a1505]"
                        : "bg-white text-muted-2 ring-1 ring-line",
                  ].join(" ")}
                >
                  {done ? "✓" : n}
                </span>
                <span
                  className={[
                    "hidden text-[13px] font-semibold sm:block",
                    current ? "text-navy" : done ? "text-ink-2" : "text-muted-2",
                  ].join(" ")}
                >
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 ? (
                <span
                  className={[
                    "h-px flex-1 transition-colors",
                    done ? "bg-navy/40" : "bg-line",
                  ].join(" ")}
                />
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Body */}
      <div className="px-5 py-6 sm:px-7 sm:py-8">
        <div className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-gold-ink">
          Step {step} of 4
        </div>
        <h2 className="mt-1.5 text-[clamp(20px,3vw,26px)] font-extrabold tracking-[-0.02em] text-navy">
          {headers[step].title}
        </h2>
        <p className="mt-1.5 text-[14px] leading-[1.6] text-muted">
          {headers[step].sub}
        </p>

        <div className="relative mt-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              {...variants}
              transition={{ duration: 0.36, ease: EASE }}
            >
              {step === 1 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="First name"
                    placeholder="Your first name"
                    value={form.firstName}
                    onChange={(v) => set("firstName", v)}
                  />
                  <Field
                    label="Last name"
                    placeholder="Your last name"
                    value={form.lastName}
                    onChange={(v) => set("lastName", v)}
                  />
                  <Field
                    label="Email address"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(v) => set("email", v)}
                  />
                  <Field
                    label="Phone"
                    optional
                    type="tel"
                    placeholder="+880 ..."
                    value={form.phone}
                    onChange={(v) => set("phone", v)}
                  />
                </div>
              ) : null}

              {step === 2 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="SSC batch year"
                    type="number"
                    placeholder="e.g. 1995"
                    value={form.batchYear}
                    onChange={(v) => set("batchYear", v)}
                  />
                  <Field
                    label="Section"
                    optional
                    placeholder="e.g. A / Science"
                    value={form.section}
                    onChange={(v) => set("section", v)}
                  />
                  <Field
                    label="Current city"
                    placeholder="e.g. Dhaka"
                    value={form.city}
                    onChange={(v) => set("city", v)}
                  />
                  <Field
                    label="Country"
                    placeholder="e.g. Bangladesh"
                    value={form.country}
                    onChange={(v) => set("country", v)}
                  />
                  <Field
                    className="sm:col-span-2"
                    label="Profession"
                    optional
                    placeholder="e.g. Software Engineer"
                    value={form.profession}
                    onChange={(v) => set("profession", v)}
                  />
                </div>
              ) : null}

              {step === 3 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {TIERS.map((t) => {
                    const active = form.tier === t.id;
                    const dark = t.featured;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => set("tier", t.id)}
                        className={[
                          "group relative flex flex-col rounded-2xl border-2 p-5 text-left transition-all duration-[250ms]",
                          dark
                            ? "bg-navy text-white"
                            : "bg-white text-ink",
                          active
                            ? "border-gold shadow-card-lg -translate-y-[3px]"
                            : dark
                              ? "border-navy hover:-translate-y-[3px] hover:border-gold"
                              : "border-line hover:-translate-y-[3px] hover:border-gold",
                        ].join(" ")}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div
                              className={[
                                "text-[11px] font-bold uppercase tracking-[0.14em]",
                                dark ? "text-gold" : "text-gold-ink",
                              ].join(" ")}
                            >
                              {t.kicker}
                            </div>
                            <div
                              className={[
                                "mt-1 text-[17px] font-extrabold",
                                dark ? "text-white" : "text-navy",
                              ].join(" ")}
                            >
                              {t.name}
                            </div>
                          </div>
                          <span
                            className={[
                              "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                              active
                                ? "border-gold bg-gold text-[#1a1505]"
                                : dark
                                  ? "border-white/40"
                                  : "border-line",
                            ].join(" ")}
                          >
                            {active ? (
                              <span className="text-[11px] font-bold">✓</span>
                            ) : null}
                          </span>
                        </div>

                        <div className="mt-4 flex items-baseline gap-1.5">
                          <span
                            className={[
                              "text-[26px] font-extrabold tracking-[-0.02em]",
                              dark ? "text-gold" : "text-navy",
                            ].join(" ")}
                          >
                            {t.price}
                          </span>
                          <span
                            className={[
                              "text-[13px] font-semibold",
                              dark ? "text-white/60" : "text-muted",
                            ].join(" ")}
                          >
                            {t.period}
                          </span>
                        </div>

                        <ul className="mt-4 flex flex-col gap-2">
                          {t.perks.map((p) => (
                            <li
                              key={p}
                              className={[
                                "flex gap-2 text-[13.5px] leading-[1.5]",
                                dark ? "text-white/80" : "text-ink-2",
                              ].join(" ")}
                            >
                              <span
                                className={dark ? "text-gold" : "text-gold-ink"}
                              >
                                ✓
                              </span>
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </button>
                    );
                  })}
                </div>
              ) : null}

              {step === 4 ? (
                <div>
                  <dl className="divide-y divide-line-soft overflow-hidden rounded-xl border border-line-soft">
                    <ReviewRow
                      label="Name"
                      value={
                        [form.firstName, form.lastName]
                          .filter(Boolean)
                          .join(" ") || "—"
                      }
                    />
                    <ReviewRow label="Email" value={form.email || "—"} />
                    <ReviewRow
                      label="SSC Batch"
                      value={
                        [form.batchYear, form.section]
                          .filter(Boolean)
                          .join(" · ") || "—"
                      }
                    />
                    <ReviewRow
                      label="Location"
                      value={
                        [form.city, form.country].filter(Boolean).join(", ") ||
                        "—"
                      }
                    />
                    <ReviewRow
                      label="Membership"
                      value={`${selectedTier.name} — ${selectedTier.price} ${selectedTier.period}`}
                    />
                  </dl>

                  <label className="mt-5 flex cursor-pointer gap-3 rounded-xl border border-line bg-cloud p-4">
                    <input
                      type="checkbox"
                      checked={form.agree}
                      onChange={(e) => set("agree", e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-gold"
                    />
                    <span className="text-[13.5px] leading-[1.55] text-ink-2">
                      I confirm the details above are accurate and agree to the{" "}
                      <Link
                        href="/resources#legal"
                        className="font-bold text-navy no-underline hover:text-gold"
                      >
                        Terms &amp; Privacy Policy
                      </Link>
                      . I understand my membership requires admin verification.
                    </span>
                  </label>
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Nav */}
        <div className="mt-8 flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={back}
              className="rounded-[10px] border-[1.5px] border-line px-5 py-3 text-[14px] font-semibold text-navy transition-colors hover:border-gold hover:text-gold"
            >
              ← Back
            </button>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={next}
            disabled={!canSubmit}
            className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-gold px-7 py-3 text-[14.5px] font-bold text-[#1a1505] shadow-[0_8px_28px_rgba(201,168,76,0.4)] transition-transform hover:scale-[1.03] hover:shadow-[0_12px_36px_rgba(201,168,76,0.55)] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
          >
            {step === 4 ? "Submit application" : "Continue →"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Review row ────────────────────────────────────────────────── */

function ReviewRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 bg-white px-4 py-3.5">
      <dt className="text-[13px] font-semibold text-muted">{label}</dt>
      <dd className="m-0 text-right text-[14px] font-semibold text-ink">
        {value}
      </dd>
    </div>
  );
}

/* ── Success state ─────────────────────────────────────────────── */

const LIFECYCLE: { title: string; note: string; done: boolean }[] = [
  { title: "Register", note: "Done", done: true },
  { title: "Verify", note: "1–3 days", done: false },
  { title: "Connect", note: "Full access", done: false },
];

function SuccessCard({ tier }: { tier: Tier }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white p-7 text-center shadow-card sm:p-11">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/15 text-[30px] text-success">
        ✓
      </div>
      <h2 className="mt-5 text-[clamp(22px,3.5vw,28px)] font-extrabold tracking-[-0.02em] text-navy">
        Application submitted
      </h2>
      <p className="mx-auto mt-3 max-w-[460px] text-[15px] leading-[1.6] text-muted">
        Welcome to the first step. Here&apos;s what happens next — we&apos;ll
        email you as you progress.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {LIFECYCLE.map((l, i) => (
          <div
            key={l.title}
            className={[
              "rounded-xl border p-4 text-left",
              l.done ? "border-success/40 bg-success/5" : "border-line bg-cloud",
            ].join(" ")}
          >
            <div className="flex items-center gap-2">
              <span
                className={[
                  "flex h-6 w-6 items-center justify-center rounded-full text-[12px] font-bold",
                  l.done
                    ? "bg-success text-white"
                    : "bg-white text-muted-2 ring-1 ring-line",
                ].join(" ")}
              >
                {l.done ? "✓" : i + 1}
              </span>
              <span className="text-[14px] font-bold text-navy">{l.title}</span>
            </div>
            <div className="mt-2 text-[12.5px] font-semibold text-muted">
              {l.note}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 text-[13px] text-muted-2">
        Applied for{" "}
        <span className="font-semibold text-ink-2">{tier.name}</span>.
      </div>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/membership#status"
          className="inline-flex items-center justify-center rounded-[10px] bg-gold px-7 py-3 text-[14.5px] font-bold text-[#1a1505] shadow-[0_8px_28px_rgba(201,168,76,0.4)] no-underline transition-transform hover:scale-[1.03]"
        >
          Track my status
        </Link>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-line px-7 py-3 text-[14.5px] font-semibold text-navy no-underline transition-colors hover:border-gold hover:text-gold"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
