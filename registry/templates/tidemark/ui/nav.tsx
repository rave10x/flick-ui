"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { Magnetic } from "./fx";
import { ThemeToggle } from "./theme-toggle";

const LINKS = [
  ["Results", "#results"],
  ["Services", "#services"],
  ["Work", "#work"],
  ["Process", "#process"],
  ["Pricing", "#pricing"],
] as const;

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 tm-display text-[26px] leading-none tracking-tight ${className}`}>
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="11" fill="var(--signal)" />
        <path d="M4 14c3 0 3-5 6-5s3 5 6 5 2-3 4-3" stroke="var(--signal-ink)" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
      Tidemark
    </span>
  );
}

export function Nav() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-lg">
      <motion.div aria-hidden className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-signal" style={{ scaleX }} />
      <nav aria-label="Primary" className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between px-5 md:px-8">
        <a href="#top"><Logo /></a>
        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="group relative rounded-full px-4 py-2 text-[15px] text-foreground/75 transition-colors hover:text-foreground">
                {label}
                <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-foreground transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Magnetic>
            <a href="#contact" className="inline-block rounded-full bg-foreground px-5 py-2.5 text-[15px] font-medium text-background transition-transform active:scale-95">
              Book a call
            </a>
          </Magnetic>
        </div>
      </nav>
    </header>
  );
}
