"use client";

import { motion } from "motion/react";
import { CountUp, Magnetic, PillLink, Reveal, Scramble } from "./fx";
import { PHOTOS } from "./photos";
import { SITE, STATS } from "./site";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[72px]">
      <div aria-hidden className="pf-grid-bg absolute inset-x-0 top-0 h-[640px]" />
      <div className="relative mx-auto grid max-w-[1100px] gap-14 px-5 pb-24 pt-20 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pt-28">
        <div>
          {SITE.available && (
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-pulse opacity-80" />
                  <span className="relative inline-flex size-2 rounded-full bg-pulse" />
                </span>
                Available for new projects
              </p>
            </Reveal>
          )}
          <Reveal delay={0.08}>
            <h1 className="pf-display mt-6 text-[clamp(3rem,7vw,5.4rem)] leading-[0.98]">
              Hi, I&apos;m <span className="pf-mark"><Scramble text={SITE.name.split(" ")[0]} /></span>.
              <br />
              <span className="mt-4 block text-[0.5em] font-medium leading-[1.2] tracking-[-0.03em] text-muted-foreground">I design and build for the web.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">{SITE.bio}</p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic><PillLink href="#work" variant="pulse">View my work</PillLink></Magnetic>
              <PillLink href="#contact" variant="ghost">Get in touch</PillLink>
            </div>
          </Reveal>
          <Reveal delay={0.32}>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-6">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="pf-display text-4xl"><CountUp to={s.value} suffix={s.suffix} /></dd>
                  <p className="mt-1 text-xs leading-snug text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.94, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto w-full max-w-[400px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border shadow-[var(--shadow-soft)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PHOTOS.portrait} alt={`Portrait of ${SITE.name}`} className="size-full object-cover grayscale transition-all duration-700 hover:grayscale-0" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
