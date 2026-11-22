"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Container, Divider, Marker, Reveal, SectionHead } from "./fx";
import { STEPS } from "./site";

export function Process() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 70%", "end 65%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="process">
      <Divider />
      <Container className="grid gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHead n="03" label="How it works" title={<>Four steps, <Marker>no surprises</Marker></>} text="Every engagement follows the same path, so you always know what is next and what it will cost you." />
        </div>
        <ol ref={list} className="relative flex flex-col gap-10">
          <span aria-hidden className="absolute bottom-3 left-[23px] top-3 w-px bg-border" />
          <motion.span aria-hidden className="absolute bottom-3 left-[23px] top-3 w-px origin-top bg-spark" style={{ scaleY: fill }} />
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={0.04}>
              <li className="relative grid grid-cols-[48px_1fr] gap-5">
                <span className={`relative z-10 grid size-12 place-items-center rounded-xl font-mono text-sm font-semibold shadow-[var(--shadow-soft)] ${i % 2 ? "bg-foreground text-background" : "bg-spark text-spark-ink"}`}>{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0 pb-2">
                  <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-spark-text">{s.days}</p>
                  <h3 className="kn-display mt-1.5 text-2xl">{s.title}</h3>
                  <p className="mt-2 max-w-[56ch] text-[17px] leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
