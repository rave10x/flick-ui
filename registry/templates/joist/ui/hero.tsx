"use client";

import { ArrowRight, CalendarCheck } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useState } from "react";
import { Button, LiveNumber, Magnetic, Reveal } from "./fx";
import { PHOTOS } from "./photos";
import { DAYS, DESK_TYPES, SITE } from "./site";

const SEATS = 20;

function BookingPanel() {
  const [type, setType] = useState<(typeof DESK_TYPES)[number]["id"]>("hot");
  const [day, setDay] = useState(2);
  const t = DESK_TYPES.find((d) => d.id === type)!;
  const free = t.free[day];
  const lit = Math.max(1, Math.round((free / t.total) * SEATS));

  const reserve = () => {
    const subject = encodeURIComponent(`Reserve a ${t.label.toLowerCase()} for ${DAYS[day]}`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}`;
  };

  return (
    <div className="mx-auto w-full max-w-[510px] overflow-hidden rounded-3xl border-2 border-foreground bg-card shadow-[7px_7px_0_var(--foreground)]">
      <motion.img
        key={type}
        initial={{ opacity: 0.5 }}
        animate={{ opacity: 1 }}
        className="h-60 w-full border-b-2 border-foreground bg-[#ffe1a4] object-contain"
        alt={`${t.label} layout`}
        src={type === "hot" ? PHOTOS.desks : type === "office" ? PHOTOS.offices : PHOTOS.quiet}
      />
      <div className="p-4 sm:px-7 sm:pb-6">
        <div className="flex items-center justify-between">
          <p className="cw-display text-xl">Reserve a space</p>
          <CalendarCheck size={22} className="text-muted-foreground" aria-hidden />
        </div>

        <div
          role="tablist"
          aria-label="Space type"
          className="relative mt-4 grid grid-cols-3 gap-1 rounded-full bg-surface p-1 text-sm"
        >
          {DESK_TYPES.map((d) => (
            <button
              key={d.id}
              role="tab"
              aria-selected={type === d.id}
              type="button"
              onClick={() => setType(d.id)}
              className="relative rounded-full py-2 font-medium"
            >
              {type === d.id && (
                <motion.span
                  layoutId="hero-type"
                  className="absolute inset-0 rounded-full bg-foreground"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                />
              )}
              <span className={`relative ${type === d.id ? "text-background" : "text-muted-foreground"}`}>
                {d.label}
              </span>
            </button>
          ))}
        </div>

        <div role="group" aria-label="Day" className="mt-3 grid grid-cols-5 gap-1.5">
          {DAYS.map((d, i) => (
            <button
              key={d}
              type="button"
              aria-pressed={day === i}
              onClick={() => setDay(i)}
              className={`rounded-xl border py-2 text-sm font-medium transition-colors ${day === i ? "border-foreground bg-foreground text-background" : "border-border hover:bg-surface"}`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <p className="cw-display text-3xl leading-none">
              <LiveNumber value={free} />{" "}
              <span className="text-base font-normal text-muted-foreground">of {t.total} free</span>
            </p>
            <div className="mt-3 grid grid-flow-col grid-rows-2 gap-1" aria-hidden>
              {Array.from({ length: SEATS }).map((_, i) => (
                <motion.span
                  key={`${type}-${day}-${i}`}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.012, duration: 0.3 }}
                  className={`size-3.5 rounded-[5px] ${i < lit ? "bg-pop" : "bg-foreground/15"}`}
                />
              ))}
            </div>
          </div>
          <p className="text-right text-sm text-muted-foreground">
            from
            <span className="cw-display block text-3xl leading-none text-foreground">
              <LiveNumber value={t.price} prefix="$" />
            </span>
            per {t.unit}
          </p>
        </div>

        <Button variant="dark" className="mt-5 w-full" onClick={reserve}>
          Reserve for {DAYS[day]}
        </Button>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative pt-[68px]">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 pb-16 pt-10 md:px-8 lg:min-h-[calc(100dvh-68px)] lg:grid-cols-[1fr_1.05fr] lg:gap-6 lg:pb-12">
        <div className="relative z-10 min-w-0 lg:pr-8">
          <Reveal>
            <h1 className="cw-display text-[clamp(2.1rem,8.6vw,2.6rem)] sm:text-[clamp(2.6rem,6.7vw,5.6rem)] leading-[1.02] text-balance">
              Your desk on <span className="cw-mark">Mill Street.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-[34ch] text-xl leading-relaxed text-muted-foreground">
              A shared workspace in Bristol, four minutes from the station. Drop in for a day or move your whole
              team upstairs.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Button href="#visit">
                  Book a tour <ArrowRight size={18} weight="bold" />
                </Button>
              </Magnetic>
              <Button href="#pricing" variant="ghost">
                See pricing
              </Button>
            </div>
          </Reveal>
        </div>

        <BookingPanel />
      </div>
    </section>
  );
}
