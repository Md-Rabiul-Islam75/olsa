"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { navItems, socials, site } from "@/lib/site";
import { Logo } from "./Logo";
import { MobileDrawer } from "./MobileDrawer";

/**
 * Fixed site header. Over a dark hero it is transparent with white text; after
 * ~40px of scroll it turns solid white with navy text and a soft shadow.
 * Pass `solid` for pages without a dark hero (e.g. legal pages).
 */
export function Header({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(solid);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (solid) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solid]);

  const dark = !scrolled; // dark = light text over hero

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-[1000] transition-[background,box-shadow] duration-[250ms]",
          scrolled
            ? "bg-white shadow-[0_6px_24px_rgba(17,24,39,0.07)]"
            : "bg-transparent",
        )}
      >
        {/* thin utility bar — hidden once scrolled, and hidden on phones
            (it would wrap and eat vertical space behind the hero) */}
        <div
          className={clsx(
            "hidden overflow-hidden border-b transition-all duration-[250ms] sm:block",
            scrolled
              ? "max-h-0 border-transparent opacity-0"
              : "max-h-12 border-white/15 opacity-100",
          )}
        >
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 py-[7px] text-[12.5px] text-white/80 sm:px-6 lg:px-12">
            <div className="flex flex-wrap items-center gap-3.5">
              <span>{site.email}</span>
              <span className="opacity-40">·</span>
              <span>
                Established {site.established} ·{" "}
                <span className="font-bengali">{site.motto}</span>
              </span>
            </div>
            <div className="hidden items-center gap-1.5 sm:flex">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-xs font-bold text-current no-underline transition-colors hover:border-gold hover:text-gold"
                >
                  {s.glyph}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* main bar */}
        <div
          className={clsx(
            "mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-4 transition-all duration-[250ms] sm:px-6 lg:px-12",
            scrolled ? "py-2.5" : "py-[18px]",
          )}
        >
          <Logo
            size={scrolled ? 52 : 64}
            className="[&_img]:h-[48px] [&_img]:w-[48px] sm:[&_img]:h-auto sm:[&_img]:w-auto"
          />

          {/* desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <Link
                  href={item.href}
                  className={clsx(
                    "flex items-center gap-1.5 rounded-lg px-3 py-2 text-[14.5px] font-semibold no-underline transition-colors hover:bg-gold/15",
                    dark ? "text-white" : "text-ink-2",
                  )}
                >
                  {item.label}
                  {item.links ? (
                    <span className="text-[10px] opacity-70">▾</span>
                  ) : null}
                </Link>

                <AnimatePresence>
                  {item.links && openMenu === item.label ? (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-0 top-full min-w-[230px] pt-1.5"
                    >
                      <div className="overflow-hidden rounded-xl border border-line bg-white p-2 shadow-[0_16px_44px_rgba(17,24,39,0.14)]">
                        {item.links.map((lnk) => (
                          <Link
                            key={lnk.label}
                            href={lnk.href}
                            className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-2 no-underline transition-all hover:bg-cloud hover:pl-4 hover:text-navy"
                          >
                            {lnk.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* desktop CTAs */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <Link
              href="/join"
              className="rounded-[9px] border-[1.5px] border-gold bg-navy px-[18px] py-2.5 text-sm font-bold text-white no-underline shadow-[0_4px_14px_rgba(26,58,107,0.25)] transition-transform hover:scale-[1.03]"
            >
              Join OLsA
            </Link>
            <Link
              href="/login"
              className={clsx(
                "rounded-[9px] border-[1.5px] px-[18px] py-2.5 text-sm font-semibold no-underline transition-colors hover:border-gold hover:text-gold",
                dark ? "border-white/50 text-white" : "border-line text-navy",
              )}
            >
              Login
            </Link>
          </div>

          {/* mobile hamburger */}
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
            className="flex flex-col gap-[5px] p-2 lg:hidden"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={clsx(
                  "block h-[2.5px] w-6 rounded-sm",
                  dark ? "bg-white" : "bg-navy",
                )}
              />
            ))}
          </button>
        </div>
      </header>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
