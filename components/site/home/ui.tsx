"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Page column with dashed vertical rails. */
export const Frame = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className="mx-auto w-full max-w-[1280px] border-x border-dashed border-foreground/15">
    <div className={className}>{children}</div>
  </div>
);

export const DashedRule = () => (
  <div aria-hidden className="mx-auto h-px w-full max-w-[1280px] [background-image:linear-gradient(90deg,color-mix(in_oklab,var(--foreground)_22%,transparent)_50%,transparent_50%)] [background-size:8px_1px]" />
);

const CORNERS = [
  "-left-[3px] -top-[3px]",
  "-right-[3px] -top-[3px]",
  "-bottom-[3px] -left-[3px]",
  "-bottom-[3px] -right-[3px]",
];

/** A design-tool selection box drawn around a keyword. */
export const Select = ({ children }: { children: ReactNode }) => (
  <span className="relative mx-[0.08em] inline-block px-[0.22em]">
    <motion.span
      aria-hidden
      className="absolute inset-0 border border-blue-500/80 [background-image:repeating-linear-gradient(135deg,rgb(59_130_246/0.2)_0_1px,transparent_1px_5px)]"
      initial={{ opacity: 0, scaleX: 0.7 }}
      transition={{ delay: 0.25, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      whileInView={{ opacity: 1, scaleX: 1 }}
    >
      {CORNERS.map((position) => (
        <span className={`bg-background absolute size-[7px] border border-blue-500 ${position}`} key={position} />
      ))}
    </motion.span>
    <span className="relative">{children}</span>
  </span>
);

/** Small pill that labels a section, with an optional count. */
export const SectionBadge = ({ count, label }: { count?: string; label: string }) => (
  <p className="bg-muted/60 inline-flex w-fit items-center overflow-hidden rounded-full border font-mono text-xs">
    <span className="px-2.5 py-1">{label}</span>
    {count && <span className="text-muted-foreground border-l px-2.5 py-1">{count}</span>}
  </p>
);

export const SectionTitle = ({
  badge,
  count,
  text,
  title,
}: {
  badge: string;
  count?: string;
  text?: string;
  title: ReactNode;
}) => (
  <div className="flex flex-col items-start gap-5 px-6 pt-20 pb-12 md:px-10">
    <SectionBadge count={count} label={badge} />
    <h2 className="max-w-3xl text-3xl leading-[1.08] font-semibold tracking-[-0.04em] text-balance sm:text-5xl">{title}</h2>
    {text && <p className="text-muted-foreground max-w-xl text-[17px] leading-relaxed text-pretty">{text}</p>}
  </div>
);
