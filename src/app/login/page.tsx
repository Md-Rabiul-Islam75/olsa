"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Logo } from "@/components/layout/Logo";

const brandStats: { value: string; label: string }[] = [
  { value: "7,500+", label: "Members" },
  { value: "15", label: "Countries" },
  { value: "65", label: "Years" },
];

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setLoggedIn(true);
    }, 1000);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      {/* ── Left brand panel ─────────────────────────────────── */}
      <aside className="relative hidden overflow-hidden bg-navy-deep lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-14">
        {/* flourishes */}
        <div aria-hidden className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_80%_0%,rgba(201,168,76,0.18),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(90%_100%_at_0%_100%,rgba(26,58,107,0.5),transparent_55%)]" />
          <div className="hero-grid-mask absolute inset-0 opacity-[0.05]" />
        </div>

        <div className="relative z-[1]">
          <Link
            href="/"
            aria-label="OLsA — Old Laboratorians Association"
            className="inline-block text-[26px] font-extrabold tracking-[-0.04em] text-white no-underline"
          >
            OL<span className="text-gold">s</span>A
          </Link>
        </div>

        <div className="relative z-[1] max-w-[440px]">
          <div className="eyebrow mb-4">Welcome back</div>
          <h1 className="m-0 text-[clamp(30px,3.6vw,44px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-white">
            The brotherhood
            <br />
            is waiting for you.
          </h1>
          <p className="mt-5 max-w-[400px] text-[clamp(15px,1.4vw,17px)] leading-[1.6] text-white/70">
            Sign in to reach your batch, the directory, chapters, and every
            reunion to come.
          </p>

          <div className="mt-9 flex gap-8">
            {brandStats.map((st) => (
              <div key={st.label}>
                <div className="text-[clamp(26px,3vw,34px)] font-extrabold leading-none tracking-[-0.02em] text-gold">
                  {st.value}
                </div>
                <div className="mt-2 text-[13px] font-medium text-white/60">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-[1] text-sm text-white/50">
          <span className="font-bengali">আলো আরো আলো</span>
          <span className="mx-2 opacity-40">·</span>
          Light, ever more light
        </div>
      </aside>

      {/* ── Right form panel ─────────────────────────────────── */}
      <main className="flex flex-col items-center justify-center bg-cloud px-5 py-12 sm:px-8">
        <div className="w-full max-w-[400px]">
          {/* small logo atop the form (mobile focus) */}
          <div className="mb-8 lg:hidden">
            <Logo variant="wordmark" size={78} />
          </div>

          {loggedIn ? (
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/15 text-[30px] text-success">
                ✓
              </div>
              <h2 className="mt-6 text-[26px] font-extrabold tracking-[-0.02em] text-navy">
                Signed in
              </h2>
              <p className="mx-auto mt-3 max-w-[320px] text-[15px] leading-[1.6] text-muted">
                You&apos;re verified and ready. Jump back into the directory and
                find your batchmates.
              </p>
              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href="/portal"
                  className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-navy px-6 py-[14px] text-[15px] font-bold text-white no-underline shadow-gold transition-transform hover:scale-[1.02]"
                >
                  Go to dashboard →
                </Link>
                <button
                  type="button"
                  onClick={() => setLoggedIn(false)}
                  className="inline-flex items-center justify-center rounded-[10px] border-[1.5px] border-line bg-white px-6 py-[13px] text-[15px] font-semibold text-navy transition-colors hover:border-gold hover:text-gold"
                >
                  Sign out
                </button>
              </div>
            </div>
          ) : (
            <>
              <h2 className="text-[26px] font-extrabold tracking-[-0.02em] text-navy">
                Sign in to your account
              </h2>
              <p className="mt-2 text-[14.5px] text-muted">
                New to OLsA?{" "}
                <Link
                  href="/join"
                  className="font-semibold text-navy no-underline hover:text-gold"
                >
                  Create an account →
                </Link>
              </p>

              <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-5">
                {/* email / batch code */}
                <div>
                  <label
                    htmlFor="identifier"
                    className="mb-1.5 block text-[13.5px] font-semibold text-ink-2"
                  >
                    Email or Batch Code
                  </label>
                  <input
                    id="identifier"
                    type="text"
                    autoComplete="username"
                    placeholder="you@example.com"
                    className="w-full rounded-[10px] border-[1.5px] border-line bg-white px-3.5 py-3 text-[15px] text-ink outline-none transition-colors focus:border-gold"
                  />
                </div>

                {/* password */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="password"
                      className="block text-[13.5px] font-semibold text-ink-2"
                    >
                      Password
                    </label>
                    <a
                      href="#"
                      className="text-[13px] font-semibold text-navy no-underline hover:text-gold"
                    >
                      Forgot?
                    </a>
                  </div>
                  <div className="flex items-center gap-2 rounded-[10px] border-[1.5px] border-line bg-white px-3.5 focus-within:border-gold">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      className="w-full border-none bg-transparent py-3 text-[15px] text-ink outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="flex-none text-[11.5px] font-bold uppercase tracking-[0.08em] text-muted-2 transition-colors hover:text-navy"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                {/* remember me */}
                <label className="flex cursor-pointer select-none items-center gap-2.5 text-[14px] text-ink-2">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 accent-navy"
                  />
                  Remember me
                </label>

                {/* submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2.5 rounded-[10px] bg-navy px-6 py-[14px] text-[15px] font-bold text-white shadow-gold transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-80 disabled:hover:scale-100"
                >
                  {loading ? (
                    <>
                      <span
                        aria-hidden
                        className="h-[18px] w-[18px] animate-spin rounded-full border-2 border-white/30 border-t-white"
                      />
                      Signing in…
                    </>
                  ) : (
                    "Sign in"
                  )}
                </button>
              </form>

              {/* divider */}
              <div className="my-7 flex items-center gap-4">
                <span className="h-px flex-1 bg-line" />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-muted-2">
                  Or continue with
                </span>
                <span className="h-px flex-1 bg-line" />
              </div>

              {/* social */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-line bg-white px-4 py-3 text-[14px] font-semibold text-ink-2 transition-colors hover:border-gold hover:text-navy"
                >
                  <span className="text-navy">⛬</span> Biometric
                </button>
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-line bg-white px-4 py-3 text-[14px] font-semibold text-ink-2 transition-colors hover:border-gold hover:text-navy"
                >
                  <span className="font-extrabold text-gold">G</span> Google
                </button>
              </div>

              {/* fine print */}
              <p className="mt-7 text-center text-[12.5px] leading-[1.6] text-muted-2">
                By signing in you agree to our{" "}
                <Link
                  href="/resources#legal"
                  className="font-semibold text-muted no-underline hover:text-gold"
                >
                  Terms
                </Link>{" "}
                &{" "}
                <Link
                  href="/resources#legal"
                  className="font-semibold text-muted no-underline hover:text-gold"
                >
                  Privacy Policy
                </Link>
                .
              </p>

              <div className="mt-6 text-center">
                <Link
                  href="/"
                  className="text-[13.5px] font-semibold text-navy no-underline hover:text-gold"
                >
                  ← Back to home
                </Link>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
