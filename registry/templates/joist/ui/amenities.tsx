"use client";

import { Bicycle, Coffee, Key, UsersThree, WifiHigh } from "@phosphor-icons/react";
import { Reveal, SectionHead } from "./fx";
import { PHOTOS } from "./photos";

export function Amenities() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-24 md:px-8">
      <SectionHead title={<>Everything a <span className="cw-mark">working day</span> needs</>} />
      <div className="mt-12 grid gap-4 lg:grid-cols-4 lg:grid-rows-[repeat(3,minmax(0,auto))]">
        <Reveal className="lg:col-span-2 lg:row-span-2">
          <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PHOTOS.coffee} alt="Two coffees being shared" loading="lazy" className="aspect-[16/10] w-full flex-1 object-cover lg:aspect-auto lg:min-h-[260px]" />
            <div className="p-6">
              <Coffee size={26} aria-hidden />
              <h3 className="cw-display mt-3 text-2xl">Free coffee, tea and fruit</h3>
              <p className="mt-2 max-w-[44ch] text-muted-foreground">Properly good filter coffee, restocked every morning, and a fruit bowl that never seems to empty.</p>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.06} className="lg:col-span-2">
          <article className="flex h-full flex-col justify-between gap-8 rounded-3xl bg-pop p-6 text-pop-ink">
            <WifiHigh size={28} aria-hidden />
            <div>
              <p className="cw-display text-6xl leading-none">1 Gbps</p>
              <h3 className="mt-3 text-lg font-semibold">Fibre that keeps up</h3>
              <p className="mt-1 max-w-[46ch] opacity-80">Symmetric fibre with a backup line, so a video call never drops mid-sentence.</p>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.1}>
          <article className="h-full rounded-3xl border border-border bg-surface p-6">
            <Key size={26} aria-hidden />
            <h3 className="cw-display mt-8 text-xl">Open day and night</h3>
            <p className="mt-2 text-sm text-muted-foreground">Members get a key fob for 24/7 access.</p>
          </article>
        </Reveal>

        <Reveal delay={0.14}>
          <article className="h-full rounded-3xl border border-border bg-card p-6">
            <Bicycle size={26} aria-hidden />
            <h3 className="cw-display mt-8 text-xl">Bikes and showers</h3>
            <p className="mt-2 text-sm text-muted-foreground">Secure bike storage and two showers on the ground floor.</p>
          </article>
        </Reveal>

        <Reveal delay={0.04} className="lg:col-span-4">
          <article className="grid overflow-hidden rounded-3xl border border-border bg-card md:grid-cols-[1fr_1.1fr]">
            <div className="flex flex-col justify-center p-6 md:p-10">
              <UsersThree size={28} aria-hidden />
              <h3 className="cw-display mt-4 text-3xl">A community, not just desks</h3>
              <p className="mt-3 max-w-[46ch] text-muted-foreground">Weekly member lunches, a ping-pong table that sees real competition, and a members-only chat where someone always has an answer.</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={PHOTOS.play} alt="Colourful break area with a ping-pong table" loading="lazy" className="aspect-[16/10] size-full object-cover md:aspect-auto" />
          </article>
        </Reveal>
      </div>
    </section>
  );
}
