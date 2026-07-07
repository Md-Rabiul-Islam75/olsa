import { clsx } from "clsx";
import type { ReactNode } from "react";

/** The recurring eyebrow + heading + optional lede block. */
export function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "left",
  tone = "light",
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  sub?: ReactNode;
  align?: "left" | "center";
  /** "light" = on light bg (navy heading); "dark" = on navy bg (white heading) */
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={clsx(
        align === "center" ? "text-center mx-auto" : "text-left",
        className,
      )}
    >
      {eyebrow ? <div className="eyebrow mb-3">{eyebrow}</div> : null}
      <h2
        className={clsx(
          "m-0 font-extrabold tracking-[-0.02em]",
          "text-[clamp(28px,4vw,36px)]",
          tone === "dark" ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>
      {sub ? (
        <p
          className={clsx(
            "mt-4 text-base leading-[1.7]",
            align === "center" ? "mx-auto" : "",
            tone === "dark" ? "text-white/70" : "text-muted",
            "max-w-[640px]",
          )}
        >
          {sub}
        </p>
      ) : null}
    </div>
  );
}
