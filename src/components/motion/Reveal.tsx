"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & {
  /** vertical travel in px (default 40, matching the original section reveal) */
  y?: number;
  /** entry blur in px (default 10) */
  blur?: number;
  delay?: number;
  duration?: number;
  /** replay every time it scrolls into view instead of once */
  repeat?: boolean;
};

/**
 * Scroll-reveal wrapper. Re-creates the original site's "blur reveal" motion:
 * elements rise from a Y offset + blur into sharp focus on a slow expo ease.
 * Respects prefers-reduced-motion (renders static).
 */
export function Reveal({
  children,
  y = 40,
  blur = 10,
  delay = 0,
  duration = 0.9,
  repeat = false,
  ...rest
}: RevealProps) {
  const reduce = useReducedMotion();

  if (reduce)
    return (
      <div className={rest.className as string | undefined}>
        {children as ReactNode}
      </div>
    );

  return (
    <motion.div
      initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: !repeat, margin: "0px 0px -10% 0px", amount: 0.06 }}
      transition={{ duration, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
