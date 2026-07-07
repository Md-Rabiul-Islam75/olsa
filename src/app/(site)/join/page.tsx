import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { ApplyWizard } from "@/components/join/ApplyWizard";

export const metadata: Metadata = {
  title: "Join OLsA",
  description:
    "Apply for membership of the Old Laboratorians Association. The application takes about three minutes.",
};

const benefits: string[] = [
  "Search 7,500+ alumni and connect by batch year",
  "Your batch group, chapters, and reunion invites",
  "Jobs, the resume bank, and mentorship",
  "Vote on polls and post to the Idea Bank",
];

export default function JoinPage() {
  return (
    <>
      <PageHero
        eyebrow="Join OLsA"
        title={
          <>
            Add your chapter to
            <br />
            65 years of Laboratorians.
          </>
        }
        sub="The application takes about three minutes. Once verified, you'll unlock the full directory, your batch network, chapters, and every reunion to come."
        crumbs={[{ label: "Home", href: "/" }, { label: "Join OLsA" }]}
      />

      <section id="apply" className="bg-cloud py-[clamp(48px,7vw,88px)]">
        <Container width="normal">
          <div className="grid items-start gap-8 lg:grid-cols-[300px_1fr]">
            {/* ── Left sticky rail (hidden on mobile) ─────────────── */}
            <aside className="hidden lg:block lg:sticky lg:top-[96px]">
              <Reveal>
                <div className="rounded-2xl bg-navy p-6 text-white shadow-card">
                  <div className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-gold">
                    What you unlock
                  </div>
                  <ul className="mt-4 flex flex-col gap-3.5">
                    {benefits.map((b) => (
                      <li key={b} className="flex gap-3 text-[14px] leading-[1.5] text-white/80">
                        <span className="mt-0.5 shrink-0 text-gold">✓</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 rounded-2xl border border-line bg-white p-6">
                  <p className="m-0 text-[14px] leading-[1.6] text-muted">
                    Already applied?{" "}
                    <Link
                      href="/membership#status"
                      className="font-bold text-navy no-underline hover:text-gold"
                    >
                      Check your status →
                    </Link>
                  </p>
                  <p className="mt-3.5 border-t border-line-soft pt-3.5 text-[14px] leading-[1.6] text-muted">
                    Already a member?{" "}
                    <Link
                      href="/login"
                      className="font-bold text-navy no-underline hover:text-gold"
                    >
                      Log in →
                    </Link>
                  </p>
                </div>
              </Reveal>
            </aside>

            {/* ── Right — the wizard ──────────────────────────────── */}
            <Reveal delay={0.08}>
              <ApplyWizard />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
