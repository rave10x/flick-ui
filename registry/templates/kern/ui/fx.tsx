"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import { SITE } from "./site";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 md:px-8 ${className}`}>{children}</div>;
}

/** A dotted rule between sections. */
export function Divider() {
  return <div className="kn-dots-h mx-auto max-w-[1240px]" aria-hidden />;
}

/** A hand-swiped marker highlight behind a phrase. */
export function Marker({ children }: { children: ReactNode }) {
  return <span className="kn-mark">{children}</span>;
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`kn-display inline-flex items-center gap-2.5 text-xl ${className}`}>
      <span className="relative grid size-7 place-items-center rounded-lg bg-spark" aria-hidden>
        <span className="absolute inset-[7px] rounded-[3px] border border-spark-ink/45" />
        <span className="size-1.5 rounded-full bg-spark-ink" />
      </span>
      {SITE.name}
    </span>
  );
}

export function Reveal({ children, delay = 0, className = "", y = 20 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`min-w-0 ${className}`}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref} className="tabular-nums">{v}{suffix}</span>;
}

export function Magnetic({ children, strength = 0.3, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const move = (e: MouseEvent) => {
    if (reduce) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  return (
    <motion.div ref={ref} style={{ x, y }} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0); }} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  );
}

const BTN = "inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 text-[15px] font-semibold transition-transform hover:-translate-y-px active:translate-y-0 active:scale-[0.98]";

export function Button({ href, children, variant = "spark", className = "", type = "button" }: { href?: string; children: ReactNode; variant?: "spark" | "dark" | "ghost"; className?: string; type?: "button" | "submit" }) {
  const styles = {
    spark: "bg-spark text-spark-ink shadow-[inset_0_0_0_1px_rgb(255_255_255/0.22),0_10px_24px_-10px_var(--spark)]",
    dark: "bg-foreground text-background",
    ghost: "border border-foreground/20 bg-card/60 hover:bg-card",
  }[variant];
  const cls = `${BTN} ${styles} ${className}`;
  return href ? <a href={href} className={cls}>{children}</a> : <button type={type} className={cls}>{children}</button>;
}

/** Small mono label above headings: 01 / Work. */
export function Label({ n, children }: { n?: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.18em] text-muted-foreground">
      {n && <span className="text-spark-text">{n}</span>}
      <span className="h-px w-8 bg-rail" />
      {children}
    </p>
  );
}

export function SectionHead({ n, label, title, text, className = "" }: { n: string; label: string; title: ReactNode; text?: string; className?: string }) {
  return (
    <Reveal className={`max-w-2xl ${className}`}>
      <Label n={n}>{label}</Label>
      <h2 className="kn-display mt-5 text-[clamp(2rem,4.2vw,3.2rem)] leading-[1.06] text-balance">{title}</h2>
      {text && <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-muted-foreground">{text}</p>}
    </Reveal>
  );
}

/** Registration marks in the corners, like a drawing sheet. */
export function Corners() {
  return (
    <>
      {["left-2.5 top-2.5", "right-2.5 top-2.5 rotate-90", "right-2.5 bottom-2.5 rotate-180", "left-2.5 bottom-2.5 -rotate-90"].map((p) => (
        <span key={p} aria-hidden className={`pointer-events-none absolute size-2.5 border-l border-t border-foreground/30 ${p}`} />
      ))}
    </>
  );
}
