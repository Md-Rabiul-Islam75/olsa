"use client";

import type { ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type Variants,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.11 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.76, ease: EASE },
  },
};

/** Container that staggers its <StaggerItem> children into view. */
export function Stagger({
  children,
  ...rest
}: HTMLMotionProps<"div">) {
  const reduce = useReducedMotion();
  if (reduce)
    return (
      <div className={rest.className as string | undefined}>
        {children as ReactNode}
      </div>
    );

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px", amount: 0.06 }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** A single staggered child. Must be a direct child of <Stagger>. */
export function StaggerItem({
  children,
  ...rest
}: HTMLMotionProps<"div">) {
  const reduce = useReducedMotion();
  if (reduce)
    return (
      <div className={rest.className as string | undefined}>
        {children as ReactNode}
      </div>
    );

  return (
    <motion.div variants={itemVariants} {...rest}>
      {children}
    </motion.div>
  );
}
