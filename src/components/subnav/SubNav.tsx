"use client";

import { useEffect, useState } from "react";
import { clsx } from "clsx";

export type SubNavTab = { id: string; label: string };

/**
 * Sticky in-page section navigation used under inner-page heroes (About,
 * Membership, Activities). Highlights the section currently in view via an
 * IntersectionObserver scroll-spy; clicking a tab deep-links to that section.
 */
export function SubNav({ tabs }: { tabs: SubNavTab[] }) {
  const [active, setActive] = useState<string>(tabs[0]?.id ?? "");

  useEffect(() => {
    const sections = tabs
      .map((t) => document.getElementById(t.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [tabs]);

  return (
    <div className="sticky top-[68px] z-30 border-y border-line-soft bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1180px] gap-1 overflow-x-auto px-4 sm:px-6 lg:px-12">
        {tabs.map((t) => (
          <a
            key={t.id}
            href={`#${t.id}`}
            onClick={() => setActive(t.id)}
            className={clsx(
              "whitespace-nowrap border-b-[3px] px-4 py-[18px] text-[14px] font-semibold no-underline transition-colors",
              active === t.id
                ? "border-gold text-navy"
                : "border-transparent text-muted hover:text-navy",
            )}
          >
            {t.label}
          </a>
        ))}
      </div>
    </div>
  );
}
