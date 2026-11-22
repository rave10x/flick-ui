"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { Container, Divider, Marker, Reveal, SectionHead } from "./fx";
import { WORK } from "./site";

export function Work() {
  return (
    <section id="work">
      <Divider />
      <Container className="py-20 lg:py-28">
        <SectionHead n="01" label="Selected work" title={<>Small teams, <Marker>hard interactions</Marker></>} text="Three projects where the interface was the product. Each started with a prototype and ended with production code." />
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {WORK.map((w, i) => (
            <Reveal key={w.client} delay={(i % 2) * 0.08} className={w.big ? "lg:col-span-7 lg:row-span-2" : "lg:col-span-5"}>
              <motion.a href="#contact" whileHover="hover" className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card">
                <div className={`relative overflow-hidden ${w.big ? "aspect-[4/3.1]" : "aspect-[16/8]"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={w.img} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-lg bg-spark px-2.5 py-1 font-mono text-xs font-semibold text-spark-ink">{w.metric.value} <span className="font-normal opacity-80">{w.metric.label}</span></span>
                  <motion.span variants={{ hover: { x: 3, y: -3 } }} className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-background text-foreground shadow-md">
                    <ArrowUpRight size={18} weight="bold" />
                  </motion.span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
                  <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted-foreground">{w.client}</p>
                  <h3 className={`kn-display text-balance ${w.big ? "text-2xl md:text-3xl" : "text-xl"}`}>{w.title}</h3>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-1">
                    {w.tags.map((t) => <li key={t} className="rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground">{t}</li>)}
                  </ul>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
