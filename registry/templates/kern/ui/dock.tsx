"use client";

import { Article, EnvelopeSimple, Flask, House, ListNumbers, SquaresFour } from "@phosphor-icons/react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { NAV } from "./site";

const ICONS: Record<string, ReactNode> = {
  top: <House size={20} weight="bold" />,
  work: <SquaresFour size={20} weight="bold" />,
  lab: <Flask size={20} weight="bold" />,
  process: <ListNumbers size={20} weight="bold" />,
  notes: <Article size={20} weight="bold" />,
  contact: <EnvelopeSimple size={20} weight="bold" />,
};

function Item({ id, label, href, mouseX, active, base }: { id: string; label: string; href: string; mouseX: MotionValue<number>; active: boolean; base: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  // how far the pointer is from the middle of this icon, so neighbours swell together
  const distance = useTransform(mouseX, (x) => {
    const r = ref.current?.getBoundingClientRect();
    return r ? x - (r.left + r.width / 2) : 999;
  });
  const size = useSpring(useTransform(distance, [-120, 0, 120], [base, base * 1.6, base]), { stiffness: 320, damping: 22, mass: 0.4 });

  return (
    <motion.a
      ref={ref}
      href={href}
      aria-label={label}
      aria-current={active ? "location" : undefined}
      style={reduce ? { width: base, height: base } : { width: size, height: size }}
      className={`group relative grid shrink-0 place-items-center rounded-2xl border transition-colors ${active ? "border-transparent bg-spark text-spark-ink" : "border-border bg-card text-foreground/80 hover:text-foreground"}`}
      data-dock={id}
    >
      {ICONS[id]}
      <span className="pointer-events-none absolute -top-9 rounded-md bg-foreground px-2 py-1 text-xs font-medium text-background opacity-0 shadow-lg transition-opacity group-hover:opacity-100">{label}</span>
    </motion.a>
  );
}

const subscribe = (cb: () => void) => {
  const mq = matchMedia("(max-width: 420px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const isCompact = () => matchMedia("(max-width: 420px)").matches;

/** A dock for the page. Icons swell as the pointer passes, and the current section lights up. */
export function Dock() {
  const mouseX = useMotionValue(-999);
  const [active, setActive] = useState("top");
  const compact = useSyncExternalStore(subscribe, isCompact, () => false);

  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => !!el);
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    // the last section never reaches the middle of the screen, so light it up at the very bottom
    const bottom = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) setActive("contact");
    };
    window.addEventListener("scroll", bottom, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", bottom);
    };
  }, []);

  return (
    <nav aria-label="Sections" className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-3">
      <motion.div
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(-999)}
        className="pointer-events-auto flex h-[78px] items-end gap-1.5 sm:gap-2 rounded-3xl border border-border bg-background/80 px-2.5 pb-2.5 shadow-[var(--shadow-soft)] backdrop-blur-xl"
      >
        {NAV.map((n) => (
          <Item key={n.id} id={n.id} label={n.label} href={n.href} mouseX={mouseX} active={active === n.id} base={compact ? 36 : 42} />
        ))}
      </motion.div>
    </nav>
  );
}
