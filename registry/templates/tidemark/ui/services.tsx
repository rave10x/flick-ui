"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Reveal } from "./fx";
import { PHOTOS } from "./photos";

const SERVICES = [
  { n: "01", title: "Paid media", tags: ["Meta", "Google", "TikTok", "YouTube"], body: "Always-on acquisition across search and social, with creative testing built into every sprint and budgets that move to what is working.", img: PHOTOS.social },
  { n: "02", title: "SEO & content", tags: ["Technical SEO", "Editorial", "AI search"], body: "Compounding organic growth. We fix what blocks you, publish what ranks, and make sure you show up in AI answers too.", img: PHOTOS.desk },
  { n: "03", title: "Brand & creative", tags: ["Positioning", "Video", "Landing pages"], body: "A sharper story and the assets to carry it: concepts, short-form video and conversion-tuned pages that match your campaigns.", img: PHOTOS.sketch },
  { n: "04", title: "Lifecycle & CRM", tags: ["Email", "SMS", "Automation"], body: "Turn first purchases into repeat revenue with flows, segmentation and win-back programs that run themselves.", img: PHOTOS.office },
];

export function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section id="services" className="bg-deep text-deep-ink">
      <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-8">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-deep-ink/60">Services</p>
          <h2 className="mt-4 max-w-3xl tm-display text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.06] tracking-tight">
            One team for <span className="tm-hl">every channel</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_0.8fr]">
          <ul className="divide-y divide-deep-ink/15 border-y border-deep-ink/15">
            {SERVICES.map((s, i) => {
              const active = open === i;
              return (
                <li key={s.n}>
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    onMouseEnter={() => setOpen(i)}
                    aria-expanded={active}
                    className="group flex w-full items-start gap-5 py-6 text-left"
                  >
                    <span className="mt-2 font-mono text-sm text-deep-ink/50">{s.n}</span>
                    <span className="flex-1">
                      <span className={`block tm-display text-4xl tracking-tight transition-all duration-300 md:text-5xl ${active ? "translate-x-2 text-signal" : "group-hover:translate-x-2"}`}>
                        {s.title}
                      </span>
                      <AnimatePresence initial={false}>
                        {active && (
                          <motion.span
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="block overflow-hidden"
                          >
                            <span className="mt-3 block max-w-lg text-lg leading-relaxed text-deep-ink/75">{s.body}</span>
                            <span className="mt-4 flex flex-wrap gap-2">
                              {s.tags.map((t) => (
                                <span key={t} className="rounded-full border border-deep-ink/25 px-3 py-1 text-sm">{t}</span>
                              ))}
                            </span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                    <span className={`mt-3 grid size-10 place-items-center rounded-full border transition-all duration-300 ${active ? "rotate-45 border-signal bg-signal text-signal-ink" : "border-deep-ink/30"}`}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M7 17 17 7M8 7h9v9" /></svg>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="relative hidden aspect-[4/5] overflow-hidden rounded-[2rem] lg:block">
            <AnimatePresence mode="popLayout">
              <motion.img
                key={open}
                src={SERVICES[open].img}
                style={{ background: ["#f6a369", "#d7ebfd", "#fdebd6", "#dcd7ff"][open] }}
                alt=""
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 size-full object-contain"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
