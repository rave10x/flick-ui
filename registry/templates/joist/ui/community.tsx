"use client";

import { CalendarBlank, Check, MapPin } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useState } from "react";
import { Reveal, SectionHead } from "./fx";
import { EVENTS, QUOTES } from "./site";

function Rsvp({ title }: { title: string }) {
  const [going, setGoing] = useState(false);
  return (
    <motion.button
      type="button"
      aria-pressed={going}
      aria-label={`${going ? "Cancel RSVP for" : "RSVP for"} ${title}`}
      onClick={() => setGoing((g) => !g)}
      whileTap={{ scale: 0.95 }}
      className={`inline-flex h-11 min-w-[112px] items-center justify-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors ${going ? "border-transparent bg-pop text-pop-ink" : "border-foreground/25 hover:bg-foreground/5"}`}
    >
      {going && <Check size={16} weight="bold" />}
      {going ? "Going" : "RSVP"}
    </motion.button>
  );
}

export function Events() {
  return (
    <section id="events" className="mx-auto max-w-[1240px] px-5 py-24 md:px-8">
      <SectionHead title={<>What&apos;s on <span className="cw-mark">this month</span></>} text="Free for members. Guests are welcome at most events." />
      <ul className="mt-12 divide-y divide-border">
        {EVENTS.map((e, i) => (
          <Reveal key={e.title} delay={i * 0.05}>
            <li className="grid items-center gap-4 py-7 sm:grid-cols-[110px_1fr_auto] sm:gap-8">
              <div className="flex items-baseline gap-2 sm:block">
                <p className="cw-display text-6xl leading-none tabular-nums">{e.day}</p>
                <p className="text-muted-foreground sm:mt-1">{e.dow}</p>
              </div>
              <div>
                <h3 className="cw-display text-2xl">{e.title}</h3>
                <p className="mt-1.5 max-w-[56ch] text-muted-foreground">{e.text}</p>
                <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
                  <span className="flex items-center gap-1.5"><CalendarBlank size={16} />{e.time}</span>
                  <span className="flex items-center gap-1.5"><MapPin size={16} />{e.place}</span>
                </p>
              </div>
              <Rsvp title={e.title} />
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export function Quotes() {
  const [big, ...rest] = QUOTES;
  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-[1240px] px-5 py-24 md:px-8">
        <SectionHead title={<>What <span className="cw-mark">members</span> say</>} />
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <figure className="flex h-full flex-col justify-between gap-10 rounded-3xl bg-pop p-8 text-pop-ink sm:p-10">
              <blockquote className="cw-display text-[clamp(1.7rem,3vw,2.4rem)] leading-[1.15]">{big.q}</blockquote>
              <figcaption className="flex items-center gap-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={big.img} alt="" className="size-14 rounded-full object-cover" />
                <span><b className="block text-lg">{big.name}</b><span className="opacity-75">{big.role}</span></span>
              </figcaption>
            </figure>
          </Reveal>
          <div className="grid gap-4">
            {rest.map((q, i) => (
              <Reveal key={q.name} delay={0.08 * (i + 1)}>
                <figure className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-border bg-card p-7">
                  <blockquote className="text-lg leading-relaxed">{q.q}</blockquote>
                  <figcaption className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={q.img} alt="" className="size-11 rounded-full object-cover" />
                    <span className="text-sm leading-tight"><b className="block font-semibold">{q.name}</b><span className="text-muted-foreground">{q.role}</span></span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
