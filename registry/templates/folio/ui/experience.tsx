"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Reveal } from "./fx";
import { EXPERIENCE } from "./site";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 });
  return (
    <section id="experience" className="mx-auto max-w-[1100px] px-5 py-24 md:px-8">
      <Reveal>
        <p className="pf-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Experience</p>
        <h2 className="pf-display mt-4 text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.04]">Where I&apos;ve <span className="pf-mark">worked</span></h2>
      </Reveal>
      <div ref={ref} className="relative mt-14 md:pl-12">
        <div aria-hidden className="absolute bottom-2 left-[11px] top-2 hidden w-px bg-border md:block">
          <motion.div className="h-full w-px origin-top bg-pulse" style={{ scaleY: fill }} />
        </div>
        <div className="space-y-12">
          {EXPERIENCE.map((e, i) => (
            <Reveal key={e.org} delay={i * 0.05}>
              <div className="relative grid gap-4 md:grid-cols-[180px_1fr] md:gap-10">
                <span className="absolute -left-12 top-2 hidden size-6 place-items-center rounded-full border-2 border-border bg-background md:grid">
                  <span className="size-2 rounded-full bg-pulse" />
                </span>
                <p className="pf-mono pt-1.5 text-sm text-muted-foreground">{e.years}</p>
                <div>
                  <h3 className="pf-display text-3xl">{e.role}</h3>
                  <p className="mt-1 text-lg text-muted-foreground">{e.org}</p>
                  <ul className="mt-4 space-y-2.5">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-3 leading-relaxed text-foreground/85">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-pulse" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
