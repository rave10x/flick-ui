"use client";

import { useMemo, useState } from "react";
import { Reveal, Spotlight } from "./fx";
import { LocalTime } from "./nav";
import { SITE, STACK } from "./site";

/** Deterministic pseudo-random so server and client agree. */
function seeded(n: number) {
  let s = 1234567;
  return Array.from({ length: n }, () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  });
}

function Heatmap() {
  const cols = 30;
  const rows = 7;
  const [tip, setTip] = useState<string | null>(null);
  const cells = useMemo(
    () => seeded(cols * rows).map((r, i) => {
      const col = Math.floor(i / rows);
      const lvl = r < 0.28 ? 0 : r < 0.55 ? 1 : r < 0.78 ? 2 : r < 0.93 ? 3 : 4;
      return { lvl, count: lvl * 3 + Math.floor(r * 3), col };
    }),
    [],
  );
  const alpha = [0, 0.22, 0.45, 0.72, 1];
  return (
    <div>
      <div className="grid grid-flow-col grid-rows-7 gap-[3px]" onMouseLeave={() => setTip(null)}>
        {cells.map((c, i) => (
          <span
            key={i}
            onMouseEnter={() => setTip(`${c.count} contributions`)}
            className="pf-cell aspect-square rounded-[3px] transition-transform duration-150 hover:scale-150"
            style={{ background: c.lvl === 0 ? "var(--surface)" : `color-mix(in oklab, var(--pulse) ${alpha[c.lvl] * 100}%, transparent)`, animationDelay: `${c.col * 28}ms` }}
          />
        ))}
      </div>
      <p className="pf-mono mt-3 h-4 text-[11px] text-muted-foreground">{tip ?? "Last 30 weeks of commits"}</p>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-[1100px] px-5 py-24 md:px-8">
      <Reveal>
        <p className="pf-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">About</p>
        <h2 className="pf-display mt-4 max-w-2xl text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.04]">Designer by training, <span className="pf-mark">developer by habit</span></h2>
      </Reveal>
      <div className="mt-14 grid gap-4 md:grid-cols-6">
        <Reveal className="md:col-span-4">
          <Spotlight className="h-full rounded-3xl border border-border bg-card p-8">
            <p className="text-xl leading-relaxed md:text-2xl">
              I started in graphic design, fell for code, and never stopped doing both. Today I work with startups and small teams to turn rough ideas into{" "}
              <span className="text-muted-foreground">fast, accessible products that feel considered down to the last pixel.</span>
            </p>
            <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
              I care about clear hierarchy, honest copy and motion that explains rather than decorates. Outside of work I run, take film photos and over-engineer my coffee setup.
            </p>
          </Spotlight>
        </Reveal>
        <Reveal delay={0.06} className="md:col-span-2">
          <Spotlight className="flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-7">
            <p className="pf-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Based in</p>
            <div>
              <p className="pf-display text-3xl">{SITE.location.split(",")[0]}</p>
              <p className="mt-1 text-sm text-muted-foreground">Local time <LocalTime /></p>
              <p className="mt-4 text-sm text-muted-foreground">Working with teams across Europe and the US.</p>
            </div>
          </Spotlight>
        </Reveal>

        <Reveal delay={0.04} className="md:col-span-3">
          <Spotlight className="h-full rounded-3xl border border-border bg-card p-7">
            <p className="pf-mono mb-5 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Activity</p>
            <Heatmap />
          </Spotlight>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-3">
          <Spotlight className="pf-marquee-wrap flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-7">
            <p className="pf-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Tools I use daily</p>
            <div className="mt-6 space-y-3 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
              {[0, 1].map((row) => (
                <div key={row} className="pf-marquee flex w-max gap-2.5" style={{ animationDirection: row ? "reverse" : "normal" }}>
                  {[...STACK, ...STACK].map((t, i) => (
                    <span key={i} className="rounded-full border border-border bg-surface px-4 py-2 text-sm transition-colors hover:border-pulse hover:text-pulse">{t}</span>
                  ))}
                </div>
              ))}
            </div>
          </Spotlight>
        </Reveal>
      </div>
    </section>
  );
}
