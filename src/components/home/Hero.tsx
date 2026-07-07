"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

const EASE = [0.22, 1, 0.36, 1] as const;
const up = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE, delay },
});

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-navy-deep"
    >
      {/* video + gradient stack */}
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/assets/images/albSports.jpg"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/assets/video/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_75%_18%,rgba(201,168,76,0.16),transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,18,38,0.62)_0%,rgba(8,18,38,0.42)_45%,rgba(10,22,45,0.8)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_58%_at_50%_47%,rgba(26,58,107,0.4),rgba(26,58,107,0.14)_55%,transparent_72%)]" />
        <div className="hero-grid-mask absolute inset-0 opacity-[0.035]" />
      </div>

      <div className="relative z-[2] max-w-[920px] px-5 pb-[90px] pt-[120px] text-center sm:px-8">
        <motion.div
          {...up(0.05)}
          className="mb-6 text-[13px] font-bold uppercase tracking-[0.22em] text-gold"
        >
          {`Government Laboratory High School, Dhaka · Est. 1961`}
        </motion.div>

        <h1 className="m-0 text-[clamp(38px,6.4vw,64px)] font-extrabold leading-[1.04] tracking-[-0.025em] text-white">
          <motion.span {...up(0.15)} className="block">
            One School.
          </motion.span>
          <motion.span {...up(0.25)} className="block">
            One Brotherhood.
          </motion.span>
          <motion.span {...up(0.35)} className="block">
            A Lifetime of <span className="text-gold">Bonds.</span>
          </motion.span>
        </h1>

        <motion.p
          {...up(0.5)}
          className="mx-auto mt-6 max-w-[600px] text-[clamp(16px,2vw,20px)] leading-[1.55] text-white/80"
        >
          Celebrating 65 years of Laboratorians — across generations, across
          borders.
        </motion.p>

        <motion.div
          {...up(0.62)}
          className="mt-9 flex flex-wrap justify-center gap-3.5"
        >
          <Button href="#reconnect" variant="gold" size="lg">
            Find Your Batchmates
          </Button>
          <Button href="/join" variant="ghostLight" size="lg">
            Join OLsA
          </Button>
        </motion.div>
      </div>

      <motion.div
        {...up(0.78)}
        className="absolute bottom-7 left-1/2 z-[2] -translate-x-1/2"
      >
        <Link
          href="#stats"
          aria-label="Scroll down"
          className="flex h-[38px] w-[38px] items-center justify-center rounded-full border-[1.5px] border-white/40 text-white no-underline [animation:arrowBounce_1.8s_ease-in-out_infinite]"
        >
          ↓
        </Link>
      </motion.div>
    </section>
  );
}
