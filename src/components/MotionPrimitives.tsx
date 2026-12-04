"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type FadeInDirection = "up" | "left" | "right";
type FadeInTrigger = "mount" | "view";

export function FadeIn({
  children,
  className = "",
  delay = 0,
  direction = "up",
  trigger = "view",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: FadeInDirection;
  trigger?: FadeInTrigger;
}) {
  const offset =
    direction === "left"
      ? { x: -18, y: 0 }
      : direction === "right"
        ? { x: 18, y: 0 }
        : { x: 0, y: 18 };

  return (
    <motion.div
      data-motion-reveal=""
      initial={{ opacity: 0, ...offset }}
      animate={trigger === "mount" ? { opacity: 1, x: 0, y: 0 } : undefined}
      whileInView={trigger === "view" ? { opacity: 1, x: 0, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
