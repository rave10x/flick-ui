"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

export const Reveal = ({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) => (
  <motion.div
    className={`min-w-0 ${className ?? ""}`}
    initial={{ opacity: 0, y: 22 }}
    transition={{ delay, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    viewport={{ margin: "-60px", once: true }}
    whileInView={{ opacity: 1, y: 0 }}
  >
    {children}
  </motion.div>
);

export const SectionHead = ({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  text?: string;
  title: ReactNode;
}) => (
  <Reveal className="mx-auto mb-12 flex max-w-2xl flex-col items-center gap-4 text-center">
    <p className="text-muted-foreground font-mono text-xs tracking-[0.18em] uppercase">
      {eyebrow}
    </p>
    <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-5xl">{title}</h2>
    {text && <p className="text-muted-foreground max-w-xl text-lg text-pretty">{text}</p>}
  </Reveal>
);

export const Mark = ({ children }: { children: ReactNode }) => (
  <span className="rounded-md bg-blue-600 px-[0.18em] text-white [box-decoration-break:clone]">
    {children}
  </span>
);
