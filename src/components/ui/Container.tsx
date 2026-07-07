import { clsx } from "clsx";
import type { ReactNode } from "react";

/** Centered content column. `width` maps to the recurring max-widths in the design. */
export function Container({
  children,
  className,
  width = "wide",
}: {
  children: ReactNode;
  className?: string;
  width?: "wide" | "normal" | "narrow" | "prose";
}) {
  const max = {
    wide: "max-w-[1280px]",
    normal: "max-w-[1180px]",
    narrow: "max-w-[980px]",
    prose: "max-w-[760px]",
  }[width];

  return (
    <div
      className={clsx(
        max,
        "mx-auto px-4 sm:px-6 lg:px-12",
        className,
      )}
    >
      {children}
    </div>
  );
}
