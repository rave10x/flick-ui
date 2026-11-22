"use client";

import { Reveal, Spotlight } from "./fx";
import { SERVICES } from "./site";

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-[1100px] px-5 py-24 md:px-8">
      <Reveal>
        <p className="pf-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Services</p>
        <h2 className="pf-display mt-4 text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.04]">How I can <span className="pf-mark">help</span></h2>
      </Reveal>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.07}>
            <Spotlight className="group h-full rounded-3xl border border-border bg-card p-8 transition-transform duration-300 hover:-translate-y-1.5">
              <span className="pf-mono text-sm text-muted-foreground">0{i + 1}</span>
              <h3 className="pf-display mt-10 text-3xl">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.items.map((it) => <li key={it} className="rounded-full border border-border px-3 py-1 text-xs">{it}</li>)}
              </ul>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
