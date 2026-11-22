"use client";

import { Reveal } from "./fx";
import { TESTIMONIALS } from "./site";

export function Proof() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-[1100px] px-5 md:px-8">
        <Reveal>
          <p className="pf-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Kind words</p>
          <h2 className="pf-display mt-4 text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.04]">What clients <span className="pf-mark">say</span></h2>
        </Reveal>
      </div>
      <div className="pf-marquee-wrap mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="pf-marquee flex w-max gap-4 pr-4" style={{ animationDuration: "55s" }}>
          {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
            <figure key={i} className="w-[340px] shrink-0 rounded-3xl border border-border bg-card p-7 transition-colors hover:border-pulse md:w-[400px]">
              <blockquote className="leading-relaxed">“{t.q}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.img} alt="" className="size-11 rounded-full object-cover" />
                <span className="text-sm leading-tight">
                  <b className="block font-semibold">{t.name}</b>
                  <span className="text-muted-foreground">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
