"use client";

import HoverRevealList from "@/components/blocks/hover-reveal-list";
import { Container, Divider, Marker, Reveal, SectionHead } from "./fx";
import { NOTES, QUOTES } from "./site";

/** The Flick "Hover reveal list" block: a photo follows the cursor from row to row. */
export function Notes() {
  return (
    <section id="notes">
      <Divider />
      <Container className="py-20 lg:py-28">
        <SectionHead n="05" label="Notes" title={<>Writing about the <Marker>small stuff</Marker></>} text="Short, practical posts on motion, accessibility and design systems. No newsletter pop-ups." />
        <Reveal className="mt-10">
          <HoverRevealList
            className="w-full"
            heading=""
            items={NOTES.map((n) => ({ href: "#contact", image: n.img, meta: `${n.date} · ${n.tag} · ${n.read}`, title: n.title }))}
            titleClassName="kn-display text-[clamp(1.5rem,1rem+2vw,2.6rem)] leading-tight text-balance"
          />
        </Reveal>
      </Container>
    </section>
  );
}

export function Quotes() {
  const [lead, ...rest] = QUOTES;
  return (
    <section aria-label="Kind words">
      <Divider />
      <Container className="grid gap-5 py-20 lg:grid-cols-[1.35fr_1fr] lg:py-24">
        <Reveal>
          <figure className="flex h-full flex-col justify-between gap-10 rounded-3xl bg-foreground p-7 text-background md:p-10">
            <blockquote className="kn-display text-2xl leading-snug text-balance md:text-3xl">&ldquo;{lead.q}&rdquo;</blockquote>
            <figcaption className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={lead.img} alt="" className="size-11 rounded-full object-cover" />
              <span className="text-sm leading-tight"><b className="block font-semibold">{lead.name}</b><span className="opacity-70">{lead.role}</span></span>
            </figcaption>
          </figure>
        </Reveal>
        <div className="flex flex-col gap-5">
          {rest.map((r, i) => (
            <Reveal key={r.name} delay={0.08 * (i + 1)} className="flex-1">
              <figure className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-border bg-surface p-6">
                <blockquote className="text-pretty leading-relaxed">&ldquo;{r.q}&rdquo;</blockquote>
                <figcaption className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.img} alt="" className="size-10 rounded-full object-cover" />
                  <span className="text-sm leading-tight"><b className="block font-semibold">{r.name}</b><span className="text-muted-foreground">{r.role}</span></span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
