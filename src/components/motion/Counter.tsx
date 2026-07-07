"use client";

import { useEffect, useRef, useState } from "react";
import {
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

type CounterProps = {
  to: number;
  suffix?: string;
  prefix?: string;
  /** show the value with thousands separators */
  separator?: boolean;
  className?: string;
};

/** Counts up from 0 to `to` the first time it scrolls into view. */
export function Counter({
  to,
  suffix = "",
  prefix = "",
  separator = true,
  className,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();

  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { duration: 1600, bounce: 0 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) motionVal.set(to);
  }, [inView, to, motionVal]);

  useEffect(() => {
    if (reduce) {
      setDisplay(to);
      return;
    }
    return spring.on("change", (v) => setDisplay(Math.round(v)));
  }, [spring, reduce, to]);

  const shown = separator ? display.toLocaleString("en-US") : String(display);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {shown}
      {suffix}
    </span>
  );
}
