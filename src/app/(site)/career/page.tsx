import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { CareerTabs } from "@/components/career/CareerTabs";
import { careerStats } from "@/lib/data/career";

export const metadata: Metadata = {
  title: "Career Network — OLsA",
  description:
    "Jobs shared by fellow Laboratorians, a resume bank recruiters trust, and senior alumni ready to mentor the next generation.",
};

export default function CareerPage() {
  return (
    <>
      <PageHero
        eyebrow="Career"
        title={
          <>
            The network is
            <br />
            your advantage.
          </>
        }
        sub="Jobs shared by fellow Laboratorians, a resume bank recruiters actually trust, and senior alumni ready to mentor the next generation."
        crumbs={[{ label: "Home", href: "/" }, { label: "Career" }]}
        ctas={[
          { label: "Browse Jobs", href: "/career#jobs", variant: "gold" },
          {
            label: "Find a Mentor",
            href: "/career#mentorship",
            variant: "ghostLight",
          },
        ]}
        stats={careerStats.map((s) => ({ value: s.value, label: s.label }))}
      />

      <CareerTabs />

      {/* ── Powered-by CTA ────────────────────────────────────── */}
      <section
        id="cta"
        className="relative overflow-hidden bg-navy"
      >
        <div className="pointer-events-none absolute inset-0 opacity-50 [background:radial-gradient(80%_120%_at_80%_0%,rgba(201,168,76,0.16),transparent_55%),radial-gradient(70%_100%_at_0%_100%,rgba(201,168,76,0.1),transparent_50%)]" />
        <Container
          width="narrow"
          className="relative py-[clamp(64px,9vw,108px)] text-center"
        >
          <Reveal>
            <div className="eyebrow mb-4">Powered by the Brotherhood</div>
            <h2 className="m-0 text-[clamp(28px,4.5vw,40px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-white">
              Your next role starts with a hello.
            </h2>
            <p className="mx-auto mt-5 max-w-[560px] text-base leading-[1.7] text-white/75">
              Members post jobs, share resumes, and mentor one another. Join to
              unlock the full career network.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3.5">
              <Button href="/join" variant="gold" size="lg">
                Join OLsA
              </Button>
              <Button href="/#reconnect" variant="ghostLight" size="lg">
                Find Your Batchmates
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
