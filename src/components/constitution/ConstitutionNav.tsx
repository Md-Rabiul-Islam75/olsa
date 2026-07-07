"use client";

import { useEffect, useState } from "react";
import { clsx } from "clsx";

type Tab = { label: string; href: string; id: string };

const tabs: Tab[] = [
  { label: "Overview", href: "#overview", id: "overview" },
  { label: "Articles", href: "#articles", id: "articles" },
  { label: "Download", href: "#download", id: "download" },
];

/** Sticky sub-nav that highlights the section currently in view. */
export function ConstitutionNav() {
  const [active, setActive] = useState<string>("overview");

  useEffect(() => {
    const sections = tabs
      .map((t) => document.getElementById(t.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="sticky top-[64px] z-40 border-y border-line-soft bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1180px] gap-1 overflow-x-auto px-4 sm:px-6 lg:px-12">
        {tabs.map((t) => (
          <a
            key={t.id}
            href={t.href}
            className={clsx(
              "relative whitespace-nowrap px-4 py-4 text-[14px] font-semibold no-underline transition-colors",
              active === t.id
                ? "text-navy"
                : "text-muted hover:text-navy",
            )}
          >
            {t.label}
            <span
              className={clsx(
                "absolute inset-x-3 bottom-0 h-[2.5px] rounded-full bg-gold transition-opacity duration-200",
                active === t.id ? "opacity-100" : "opacity-0",
              )}
            />
          </a>
        ))}
      </div>
    </div>
  );
}
