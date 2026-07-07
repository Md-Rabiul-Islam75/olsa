import { clsx } from "clsx";
import type { ReactNode } from "react";
import { Container } from "./Container";

/** A page section with consistent vertical rhythm and a background tone. */
export function Section({
  id,
  children,
  tone = "cloud",
  width = "normal",
  className,
  bordered = false,
}: {
  id?: string;
  children: ReactNode;
  tone?: "cloud" | "white" | "navy";
  width?: "wide" | "normal" | "narrow" | "prose";
  className?: string;
  bordered?: boolean;
}) {
  const bg = {
    cloud: "bg-cloud",
    white: "bg-white",
    navy: "bg-navy text-white",
  }[tone];

  return (
    <section
      id={id}
      className={clsx(
        bg,
        bordered && "border-y border-line-soft",
        "py-[clamp(56px,8vw,96px)]",
        className,
      )}
    >
      <Container width={width}>{children}</Container>
    </section>
  );
}
