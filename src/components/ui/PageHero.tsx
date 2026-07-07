import Link from "next/link";
import { clsx } from "clsx";
import type { ReactNode } from "react";
import { Container } from "./Container";
import { Button } from "./Button";
import { Reveal } from "@/components/motion/Reveal";

type Crumb = { label: string; href?: string };
type HeroStat = { value: ReactNode; label: string };
type HeroCta = { label: string; href: string; variant?: "gold" | "ghostLight" };

/**
 * The recurring inner-page hero: dark navy gradient background with the grid
 * flourish, eyebrow + headline + lede, optional breadcrumb, CTAs and stat row.
 * Used by About, Membership, Activities, Career, Resources, Donate, Join,
 * Constitution and Albums.
 */
export function PageHero({
  eyebrow,
  title,
  sub,
  crumbs,
  ctas,
  stats,
  align = "center",
  bengaliTitle = false,
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  sub?: ReactNode;
  crumbs?: Crumb[];
  ctas?: HeroCta[];
  stats?: HeroStat[];
  align?: "center" | "left";
  bengaliTitle?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-deep">
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_75%_18%,rgba(201,168,76,0.14),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_58%_at_50%_47%,rgba(26,58,107,0.45),transparent_72%)]" />
        <div className="hero-grid-mask absolute inset-0 opacity-[0.04]" />
      </div>

      <Container
        className={clsx(
          "relative pb-[clamp(48px,7vw,80px)] pt-[clamp(120px,15vw,180px)]",
          align === "center" ? "text-center" : "text-left",
        )}
        width="narrow"
      >
        <Reveal y={26} blur={6}>
          {crumbs ? (
            <div className="mb-5 flex flex-wrap items-center gap-2 text-[13px] text-white/55">
              {crumbs.map((c, i) => (
                <span key={c.label} className="flex items-center gap-2">
                  {c.href ? (
                    <Link
                      href={c.href}
                      className="text-white/55 no-underline hover:text-gold"
                    >
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-white/80">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 ? (
                    <span className="opacity-40">/</span>
                  ) : null}
                </span>
              ))}
            </div>
          ) : null}

          {eyebrow ? <div className="eyebrow mb-5">{eyebrow}</div> : null}

          <h1
            className={clsx(
              "m-0 font-extrabold leading-[1.06] tracking-[-0.025em] text-white",
              bengaliTitle
                ? "font-bengali text-[clamp(34px,6vw,56px)]"
                : "text-[clamp(34px,6vw,58px)]",
            )}
          >
            {title}
          </h1>

          {sub ? (
            <p
              className={clsx(
                "mt-6 text-[clamp(16px,2vw,19px)] leading-[1.55] text-white/80",
                align === "center" ? "mx-auto max-w-[620px]" : "max-w-[620px]",
              )}
            >
              {sub}
            </p>
          ) : null}

          {ctas && ctas.length ? (
            <div
              className={clsx(
                "mt-9 flex flex-wrap gap-3.5",
                align === "center" ? "justify-center" : "",
              )}
            >
              {ctas.map((c) => (
                <Button
                  key={c.label}
                  href={c.href}
                  variant={c.variant ?? "gold"}
                  size="lg"
                >
                  {c.label}
                </Button>
              ))}
            </div>
          ) : null}

          {stats && stats.length ? (
            <div
              className={clsx(
                "mt-11 flex flex-wrap gap-x-10 gap-y-5",
                align === "center" ? "justify-center" : "",
              )}
            >
              {stats.map((s) => (
                <div key={s.label} className={align === "center" ? "text-center" : ""}>
                  <div className="text-[clamp(28px,4vw,40px)] font-extrabold leading-none text-gold">
                    {s.value}
                  </div>
                  <div className="mt-2 text-[13px] font-medium uppercase tracking-[0.1em] text-white/60">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          {children}
        </Reveal>
      </Container>
    </section>
  );
}
