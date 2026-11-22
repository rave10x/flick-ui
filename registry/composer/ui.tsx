"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/** Heading font. Set --fl-heading in your CSS to change it everywhere. */
export const HEADING = "[font-family:var(--fl-heading)]";

export interface Link {
  href: string;
  label: string;
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1180px] px-5 md:px-8 ${className}`}>{children}</div>;
}

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      transition={{ delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ margin: "-60px", once: true }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}

export function Button({ children, href, variant = "primary" }: { children: ReactNode; href: string; variant?: "primary" | "ghost" }) {
  return (
    <a
      className={`inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-[15px] font-medium transition-transform duration-200 hover:-translate-y-px active:translate-y-0 active:scale-[0.98] ${
        variant === "primary"
          ? "bg-brand text-brand-ink shadow-[inset_0_0_0_1px_rgb(255_255_255/0.2)]"
          : "border border-border bg-card text-foreground hover:bg-surface"
      }`}
      href={href}
    >
      {children}
    </a>
  );
}

/** Renders a title and paints one phrase of it with the brand colour. */
export function Title({ highlight, text }: { highlight?: string; text: string }) {
  const at = highlight ? text.indexOf(highlight) : -1;
  if (!highlight || at < 0) {
    return <>{text}</>;
  }
  return (
    <>
      {text.slice(0, at)}
      <span className="rounded-[0.2em] bg-brand px-[0.18em] text-brand-ink [box-decoration-break:clone]">{highlight}</span>
      {text.slice(at + highlight.length)}
    </>
  );
}

export function SectionHead({ align = "left", eyebrow, sub, title }: { align?: "center" | "left"; eyebrow?: string; sub?: string; title: string }) {
  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${align === "center" ? "mx-auto items-center text-center" : ""}`}>
      {eyebrow ? <p className="text-muted-foreground font-mono text-xs tracking-[0.16em] uppercase">{eyebrow}</p> : null}
      <h2 className={`${HEADING} text-3xl leading-[1.1] font-semibold tracking-tight text-balance md:text-4xl`}>{title}</h2>
      {sub ? <p className="text-muted-foreground text-lg text-pretty">{sub}</p> : null}
    </div>
  );
}

export function Photo({ alt = "", className = "", src }: { alt?: string; className?: string; src: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt={alt} className={`object-cover ${className}`} loading="lazy" src={src} />;
}
