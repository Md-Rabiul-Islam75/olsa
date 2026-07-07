import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ResourcesTabs } from "@/components/resources/ResourcesTabs";
import { legalDocs, credits, contributorSkills } from "@/lib/data/resources";

export const metadata: Metadata = {
  title: "Resources — OLsA",
  description:
    "Stories from the community, the policies that govern your data, the people who keep OLsA running — and a direct line to the committee.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title={
          <>
            Reading, policies,
            <br />
            and a way to reach us.
          </>
        }
        sub="Stories from the community, the policies that govern your data, the people who keep OLsA running — and a direct line to the committee."
        crumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]}
        ctas={[
          { label: "Read the Blog", href: "/resources#blog", variant: "gold" },
          {
            label: "Contact Us",
            href: "/resources#contact",
            variant: "ghostLight",
          },
        ]}
      />

      <ResourcesTabs />

      {/* ── Terms & Privacy (always visible) ──────────────────── */}
      <section id="legal" className="bg-white py-[clamp(56px,8vw,96px)]">
        <Container width="normal">
          <Reveal className="mb-10">
            <div className="eyebrow mb-3">Terms &amp; Privacy</div>
            <h2 className="m-0 text-[clamp(28px,4vw,36px)] font-extrabold tracking-[-0.02em] text-navy">
              How we handle your trust
            </h2>
            <p className="mt-4 max-w-[640px] text-base leading-[1.7] text-muted">
              Plain-language summaries of the policies that govern membership and
              your personal data. The full text of each is available to read in
              one click.
            </p>
          </Reveal>

          <Stagger className="grid gap-5 md:grid-cols-3">
            {legalDocs.map((d) => (
              <StaggerItem key={d.title}>
                <Link
                  href={d.href}
                  className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 no-underline transition-all duration-[250ms] hover:-translate-y-[5px] hover:border-gold hover:shadow-card"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy/8 text-2xl text-navy">
                    {d.icon}
                  </div>
                  <h3 className="mt-4 text-[17px] font-bold tracking-[-0.01em] text-ink">
                    {d.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[14px] leading-[1.6] text-muted">
                    {d.desc}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-line-soft pt-3.5">
                    <span className="text-[12.5px] text-muted-2">
                      Updated {d.updated}
                    </span>
                    <span className="text-[13.5px] font-bold text-navy">
                      Read →
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* ── Powered By (always visible) ───────────────────────── */}
      <section id="powered" className="bg-cloud py-[clamp(56px,8vw,96px)]">
        <Container width="normal">
          <div className="grid items-start gap-[clamp(40px,5vw,72px)] lg:grid-cols-[1fr_1fr]">
            <Reveal>
              <div className="eyebrow mb-3">Powered By</div>
              <h2 className="m-0 text-[clamp(28px,4vw,36px)] font-extrabold tracking-[-0.02em] text-navy">
                Built by Laboratorians, for Laboratorians
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-muted">
                The OLsA platform is designed, built, and maintained by volunteer
                alumni — a small team giving their evenings so the brotherhood
                stays connected. No agencies, no ads, no selling your data.
              </p>

              <div className="mt-8 flex flex-col gap-4">
                {credits.map((c) => (
                  <div key={c.role} className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-xl text-gold">
                      {c.glyph}
                    </div>
                    <div>
                      <div className="text-[15.5px] font-bold text-ink">
                        {c.role}
                      </div>
                      <div className="mt-0.5 text-[13.5px] text-muted">
                        {c.note}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="relative overflow-hidden rounded-2xl bg-navy p-7 sm:p-9">
                <div className="pointer-events-none absolute inset-0 opacity-60 [background:radial-gradient(80%_120%_at_90%_0%,rgba(201,168,76,0.18),transparent_55%)]" />
                <div className="relative">
                  <div className="eyebrow mb-3">Open to contributors</div>
                  <h3 className="m-0 text-[clamp(22px,3vw,28px)] font-extrabold leading-[1.2] tracking-[-0.01em] text-white">
                    Can you design, build, or write?
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.65] text-white/75">
                    We welcome alumni who want to help maintain the directory,
                    build features, or contribute content. Lend a few hours and
                    leave your mark on the platform.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {contributorSkills.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-white/10 px-3 py-1.5 text-[12.5px] font-semibold text-white"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7">
                    <Button href="/resources#contact" variant="gold" size="lg">
                      Volunteer with us
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
