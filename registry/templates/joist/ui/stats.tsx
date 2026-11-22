"use client";

import { CountUp, Reveal } from "./fx";
import { MEMBERS, STATS } from "./site";

export function Stats() {
  return (
    <section aria-label="Members and numbers" className="border-y border-border bg-surface">
      <div className="mx-auto max-w-[1240px] px-5 py-14 md:px-8">
        <Reveal>
          <p className="text-center text-sm text-muted-foreground">Home to 80 teams, including</p>
          <ul className="mt-6 grid grid-cols-2 items-center gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
            {MEMBERS.map((m) => (
              <li key={m.name} className="flex items-center justify-center gap-2.5">
                <span aria-hidden className={`cw-display grid size-9 place-items-center bg-foreground text-lg leading-none text-background ${m.shape}`}>{m.mark}</span>
                <span className="cw-display text-lg">{m.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <dl className="mt-14 grid grid-cols-2 gap-y-10 lg:grid-cols-4 lg:divide-x lg:divide-border">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="px-2 text-center lg:px-6">
                <dd className="cw-display text-[clamp(2.6rem,5vw,4rem)] leading-none"><CountUp to={s.value} suffix={s.suffix} /></dd>
                <dt className="mt-2 text-muted-foreground">{s.label}</dt>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
