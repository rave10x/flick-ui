"use client";

import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import type { PointerEvent } from "react";
import { Divider, Frame } from "./frame";

/* ---------- 1. design-tool mock with a moving cursor ---------- */
function DesignMock() {
  const pages = ["Blog", "Home", "About", "Contact", "Services", "Pitch deck"];
  return (
    <div className="relative mx-auto flex h-full w-full max-w-[460px] overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)]">
      <aside className="w-[112px] shrink-0 border-r border-border p-3 text-[10px]">
        <p className="font-semibold">Studio v2.2</p>
        <p className="mt-1 text-muted-foreground">
          Drafts <span className="rounded-full border border-border px-1.5 py-px">Pro</span>
        </p>
        <p className="mb-2 mt-4 text-muted-foreground">Pages</p>
        <ul className="space-y-1.5">
          {pages.map((p) => (
            <li key={p} className="flex items-center gap-1.5 text-foreground/80">
              <span className="size-2 rounded-[3px] border border-rail" />
              {p}
            </li>
          ))}
        </ul>
      </aside>
      <div className="relative grid flex-1 grid-cols-3 gap-2 bg-surface p-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-lg border border-border bg-card p-2">
            <div className="h-1.5 w-8 rounded bg-border" />
            <div className={`mt-2 rounded-md bg-surface ${i === 0 ? "h-40" : "h-24"}`} />
            <div className="mt-2 h-1.5 w-full rounded bg-border" />
            <div className="mt-1 h-1.5 w-2/3 rounded bg-border" />
          </div>
        ))}
        <motion.div
          className="absolute left-[18%] top-[30%] flex items-start gap-1"
          animate={{ x: [0, 150, 150, 40, 0], y: [0, 40, 110, 70, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
            <path d="M2 1l11 5-5 1.6L6.4 13z" fill="var(--brand)" stroke="var(--background)" strokeWidth="1" />
          </svg>
          <span className="mt-3 rounded-full bg-brand px-2 py-0.5 text-[10px] font-medium text-brand-ink">Ava</span>
        </motion.div>
      </div>
    </div>
  );
}

/* ---------- 2. laptop shipping a page ---------- */
function LaptopMock() {
  return (
    <div className="grid h-full place-items-center">
      <div className="w-full max-w-[300px]">
        <div className="rounded-t-xl border border-border bg-card p-2 shadow-[var(--shadow-soft)]">
          <div className="space-y-2 rounded-md bg-surface p-3">
            <div className="flex items-center justify-between">
              <span className="h-1.5 w-10 rounded bg-border" />
              <span className="h-3 w-12 rounded-full bg-brand" />
            </div>
            <p className="pt-3 text-center text-[11px] font-semibold leading-tight">
              Fast by default,
              <br />
              shipped weekly.
            </p>
            <div className="grid grid-cols-3 gap-1.5 pt-2">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="h-12 rounded bg-card"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="mx-[-14px] h-2 rounded-b-xl bg-gradient-to-b from-border to-rail" />
      </div>
    </div>
  );
}

/* ---------- 3. interactive scrubber ---------- */
function ScrubCard() {
  const [p, setP] = useState(0.38);
  const track = useRef<HTMLDivElement>(null);

  const set = (e: PointerEvent) => {
    const r = track.current?.getBoundingClientRect();
    if (!r) return;
    setP(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
  };

  const mark = (on: boolean) => ({
    backgroundColor: on ? "color-mix(in oklab, var(--brand) 22%, transparent)" : "transparent",
    transition: "background-color .25s",
    borderRadius: 4,
  });

  return (
    <div className="mx-auto w-full max-w-[420px] rounded-3xl border border-border bg-card p-7 shadow-[var(--shadow-soft)]">
      <p className="text-[17px] leading-relaxed">
        This is an interactive slider{" "}
        <span style={mark(p > 0.25)}>built for you</span> with nothing but motion.
      </p>
      <p className="mt-4 text-[17px] leading-relaxed">
        Great animation doesn&apos;t have to be heavy,{" "}
        <span style={mark(p > 0.6)}>that&apos;s why we&apos;re here</span>.
      </p>
      <div
        ref={track}
        role="slider"
        tabIndex={0}
        aria-label="Scrub"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(p * 100)}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          set(e);
        }}
        onPointerMove={(e) => e.buttons === 1 && set(e)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") setP((v) => Math.min(1, v + 0.05));
          if (e.key === "ArrowLeft") setP((v) => Math.max(0, v - 0.05));
        }}
        className="relative mt-6 h-11 cursor-ew-resize touch-none overflow-hidden rounded-xl bg-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <div className="absolute inset-y-0 left-0 bg-brand" style={{ width: `${p * 100}%` }} />
        <div className="absolute inset-0 flex items-center justify-between px-3" aria-hidden>
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="h-3 w-px bg-background/40" />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- 4. chat thread ---------- */
const THREAD = [
  { who: "Alex", time: "9:41 AM", mine: false, text: "Morning, can we bump the hero motion slightly? Feels a touch fast on mobile." },
  { who: "Ava", time: "9:42 AM", mine: true, text: "Absolutely. I eased the spring and added a 40ms delay on enter so it lands softer on small screens. Pushing a preview in a sec." },
  { who: "Alex", time: "9:46 AM", mine: false, text: "Perfect, that feels right. Ship it." },
];

function ChatMock() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <div ref={ref} className="mx-auto w-full max-w-[460px] overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)]">
      <div className="flex items-center justify-between border-b border-border px-4 py-3 text-sm">
        <span>
          <span className="text-muted-foreground">#</span>
          <b className="font-semibold">daily-updates</b>
          <span className="ml-2 rounded-md bg-surface px-2 py-0.5 text-xs text-muted-foreground">Fathom</span>
        </span>
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="size-2 rounded-full bg-emerald-500" /> Live
        </span>
      </div>
      <div className="space-y-4 bg-surface/60 p-4">
        {THREAD.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25 + i * 0.7, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={`flex items-end gap-2.5 ${m.mine ? "flex-row-reverse" : ""}`}
          >
            <span className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-semibold ${m.mine ? "bg-brand text-brand-ink" : "bg-foreground text-background"}`}>
              {m.who[0]}
            </span>
            <div className={`max-w-[78%] ${m.mine ? "text-right" : ""}`}>
              <p className="mb-1 text-[11px] text-muted-foreground">
                {m.who} · {m.time}
              </p>
              <p className={`rounded-2xl px-3.5 py-2.5 text-left text-sm leading-snug ${m.mine ? "bg-brand text-brand-ink" : "border border-border bg-card"}`}>
                {m.text}
                {m.mine && (
                  <span className="mt-2 block rounded-lg bg-brand-ink/10 px-3 py-2 font-mono text-[11px]">
                    PREVIEW · hero-spring-v3
                  </span>
                )}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Cell({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`checker flex min-h-[340px] min-w-0 items-center justify-center overflow-hidden p-4 sm:p-6 md:p-9 ${className}`}>{children}</div>;
}

function Label({ n, bold, rest, tone }: { n: number; bold: string; rest: string; tone: "brand" | "ink" }) {
  return (
    <div className="flex items-start gap-4 p-6 md:p-7">
      <span
        className={`grid size-12 shrink-0 place-items-center rounded-lg text-lg font-semibold shadow-[var(--shadow-soft)] ${
          tone === "brand" ? "bg-brand text-brand-ink" : "bg-foreground text-background"
        }`}
      >
        {n}
      </span>
      <p className="text-xl leading-snug text-muted-foreground">
        <b className="font-semibold text-foreground">{bold}</b> {rest}
      </p>
    </div>
  );
}

export function Process() {
  return (
    <section id="process">
      <Divider />
      <Frame>
        <div className="px-6 py-14 md:px-10">
          <h2 className="text-3xl font-semibold tracking-tight">A process tuned for momentum</h2>
          <p className="mt-3 max-w-md text-lg text-muted-foreground">
            Design, build, polish, and stay in sync. Nothing gets lost in the handoff.
          </p>
        </div>
        <div className="grid border-t border-border md:grid-cols-2">
          <Cell><DesignMock /></Cell>
          <Cell className="md:border-l md:border-border"><LaptopMock /></Cell>
          <div className="border-y border-border md:border-r"><Label n={1} bold="Designing" rest="with top-notch attention to detail for every pixel." tone="brand" /></div>
          <div className="border-b border-border"><Label n={2} bold="Development" rest="on the latest stack, performance-tuned and built to scale." tone="ink" /></div>
          <Cell><ScrubCard /></Cell>
          <Cell className="md:border-l md:border-border"><ChatMock /></Cell>
        </div>
      </Frame>
    </section>
  );
}
