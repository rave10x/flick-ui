"use client";

import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "", y = 22 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`min-w-0 ${className}`}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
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

/** Number that glides to its new value whenever it changes. */
export function LiveNumber({ value, prefix = "" }: { value: number; prefix?: string }) {
  const mv = useSpring(value, { stiffness: 120, damping: 22 });
  const [v, setV] = useState(value);
  useEffect(() => { mv.set(value); }, [value, mv]);
  useMotionValueEvent(mv, "change", (l) => setV(Math.round(l)));
  return <span className="tabular-nums">{prefix}{v.toLocaleString("en-US")}</span>;
}

export function Magnetic({ children, strength = 0.28, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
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

/** Pill link with a press squish. */
export function Button({ href, children, variant = "pop", className = "", onClick, type = "button" }: { href?: string; children: ReactNode; variant?: "pop" | "dark" | "ghost"; className?: string; onClick?: () => void; type?: "button" | "submit" }) {
  const styles = {
    pop: "bg-pop text-pop-ink",
    dark: "bg-foreground text-background",
    ghost: "border border-foreground/25 text-foreground hover:bg-foreground/5",
  }[variant];
  const cls = `inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[15px] font-semibold transition-colors ${styles} ${className}`;
  return href ? (
    <motion.a href={href} whileTap={{ scale: 0.96 }} className={cls}>{children}</motion.a>
  ) : (
    <motion.button type={type} onClick={onClick} whileTap={{ scale: 0.96 }} className={cls}>{children}</motion.button>
  );
}

export function SectionHead({ title, text, className = "" }: { title: ReactNode; text?: string; className?: string }) {
  return (
    <Reveal className={`max-w-2xl ${className}`}>
      <h2 className="cw-display text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.06] text-balance">{title}</h2>
      {text && <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-muted-foreground">{text}</p>}
    </Reveal>
  );
}
