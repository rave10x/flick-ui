"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { SITE } from "./site";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[88rem] px-5 sm:px-6 lg:px-10 ${className}`}>{children}</div>;
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`tr-display inline-flex items-center gap-2.5 text-xl ${className}`}>
      <span className="relative grid size-7 place-items-center rounded-lg bg-spark text-spark-ink" aria-hidden>
        <span className="size-2 rounded-full border-2 border-spark-ink" />
      </span>
      {SITE.name}
    </span>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 18,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`min-w-0 ${className}`}
      initial={reduce ? false : { opacity: 0, y }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ margin: "-50px", once: true }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}
