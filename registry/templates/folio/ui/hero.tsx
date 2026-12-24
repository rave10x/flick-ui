"use client";

import { motion } from "motion/react";
import { CountUp, Magnetic, PillLink, Reveal, Scramble } from "./fx";
import { useState } from "react";
import { PROJECTS, SITE, STATS } from "./site";

function ProjectDeck() {
  const [index, setIndex] = useState(0);
  const project = PROJECTS[index];
  const step = (direction: number) => setIndex((i) => (i + direction + PROJECTS.length) % PROJECTS.length);
  return (
    <figure className="mx-auto w-full max-w-[480px]">
      <button
        type="button"
        className="relative block w-full cursor-pointer"
        aria-label="Next project"
        onClick={() => step(1)}
      >
        <span className="absolute inset-0 -rotate-6 rounded-3xl bg-pulse" />
        <span className="absolute inset-0 rotate-6 rounded-3xl border border-border bg-card" />
        <motion.img
          key={project.title}
          initial={{ opacity: 0, rotate: -5, y: 10 }}
          animate={{ opacity: 1, rotate: 0, y: 0 }}
          className="relative aspect-[1.2] w-full rounded-3xl object-cover shadow-xl"
          src={project.img}
          alt={project.title}
        />
      </button>
      <figcaption className="mt-9 flex items-center justify-between gap-3">
        <div aria-live="polite">
          <p className="pf-mono text-xs text-muted-foreground">
            {index + 1} / {PROJECTS.length} · {project.year}
          </p>
          <p className="text-lg font-medium">{project.title}</p>
        </div>
        <div className="flex gap-2">
          {[-1, 1].map((dir) => (
            <button
              key={dir}
              type="button"
              aria-label={dir === 1 ? "Show next project" : "Previous project"}
              onClick={() => step(dir)}
              className="size-11 cursor-pointer rounded-full border border-border bg-card text-xl hover:bg-pulse hover:text-pulse-ink"
            >
              {dir === 1 ? "→" : "←"}
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[72px]">
      <div aria-hidden className="pf-grid-bg absolute inset-x-0 top-0 h-[640px]" />
      <div className="relative mx-auto grid max-w-[1180px] gap-16 px-5 pb-24 pt-20 md:px-8 lg:grid-cols-[1fr_0.92fr] lg:items-center lg:pt-28">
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
              Hi, I&apos;m{" "}
              <span className="pf-mark">
                <Scramble text={SITE.name.split(" ")[0]} />
              </span>
              .
              <br />
              <span className="mt-4 block text-[0.5em] font-medium leading-[1.2] tracking-[-0.03em] text-muted-foreground">
                {SITE.role}
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">{SITE.bio}</p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <PillLink href="#work" variant="pulse">
                  View my work
                </PillLink>
              </Magnetic>
              <PillLink href="#contact" variant="ghost">
                Get in touch
              </PillLink>
            </div>
          </Reveal>
          <Reveal delay={0.32}>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-6">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="pf-display text-4xl">
                    <CountUp to={s.value} suffix={s.suffix} />
                  </dd>
                  <p className="mt-1 text-xs leading-snug text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <ProjectDeck />
      </div>
    </section>
  );
}
