"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { Button, Magnetic } from "./fx";
import { NAV, SITE } from "./site";
import { ThemeToggle } from "./theme-toggle";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="cw-display grid size-8 place-items-center rounded-lg bg-pop text-lg leading-none text-pop-ink">{SITE.name[0]}</span>
      <span className="cw-display text-xl leading-none">{SITE.name}</span>
    </span>
  );
}

export function Nav() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <motion.div aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-pop" style={{ scaleX }} />
      <nav aria-label="Primary" className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between px-5 md:px-8">
        <a href="#top" aria-label={`${SITE.name} home`}><Logo /></a>
        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="group relative rounded-full px-4 py-2 text-[15px] text-muted-foreground transition-colors hover:text-foreground">
                {n.label}
                <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-foreground transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Magnetic>
            <Button href="#visit" variant="dark" className="h-10 px-5 text-sm">Book a tour</Button>
          </Magnetic>
        </div>
      </nav>
    </header>
  );
}
