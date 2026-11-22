"use client";

import { motion } from "motion/react";
import { PHOTOS } from "./photos";
import { Frame, Highlight } from "./frame";

function Card({ visual, title, body, className = "" }: { visual: React.ReactNode; title: string; body: string; className?: string }) {
  return (
    <article className={`flex flex-col overflow-hidden rounded-3xl bg-surface p-6 md:p-8 ${className}`}>
      <div className="relative h-[290px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_75%,transparent)]">{visual}</div>
      <h3 className="mt-5 text-xl font-medium">{title}</h3>
      <p className="mt-1.5 text-lg leading-snug text-muted-foreground">{body}</p>
    </article>
  );
}

function BrowserMock() {
  return (
    <div className="mx-auto w-full max-w-[420px] overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-soft)]">
      <div className="flex items-center gap-2 border-b border-border bg-surface px-3 py-2">
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <span key={c} className="size-2.5 rounded-full" style={{ background: c }} />
        ))}
        <span className="ml-2 rounded-md bg-card px-2.5 py-1 text-[10px] text-muted-foreground">Fathom — Crafting high-performance sites</span>
      </div>
      <div className="p-4 text-center">
        <div className="flex items-center justify-between rounded-lg border border-border px-3 py-1.5 text-[9px]">
          <b>Fathom</b>
          <span className="text-muted-foreground">Process · Services · Work</span>
          <span className="rounded-full bg-brand px-2 py-0.5 text-brand-ink">Talk to us</span>
        </div>
        <p className="mt-5 text-[12px] font-semibold">
          Design-led websites that <span className="text-brand">earn trust</span>
        </p>
        <p className="mx-auto mt-1.5 max-w-[240px] text-[9px] text-muted-foreground">Custom sites with clear hierarchy, intentional motion, and performance that holds up.</p>
        <div className="mt-3 flex justify-center gap-2 text-[9px]">
          <span className="rounded-full bg-brand px-3 py-1 text-brand-ink">Talk to Ava</span>
          <span className="rounded-full border border-border px-3 py-1">Explore work</span>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-md border border-border p-2">
              <div className="h-1.5 w-full rounded bg-border" />
              <div className="mt-1.5 h-1.5 w-2/3 rounded bg-border" />
              <div className="mt-6 h-3 w-8 rounded bg-brand/70" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PhoneMock() {
  return (
    <div className="relative mx-auto h-full w-[230px]">
      <div className="absolute inset-x-0 top-0 h-[420px] overflow-hidden rounded-[38px] border-[6px] border-foreground/80 bg-cover bg-center" style={{ backgroundImage: `url(${PHOTOS.phone})` }}>
        <div className="mx-auto mt-2 h-5 w-20 rounded-full bg-black" />
        <p className="mt-6 text-center text-xs text-white/90">Fri 17 Jul</p>
        <p className="text-center text-4xl font-semibold text-white">2:21</p>
      </div>
      <div className="absolute -inset-x-10 top-[150px] space-y-3">
        {[
          { who: "Ava", msg: "Pushed to prod", delay: 0.2 },
          { who: "Deploy bot", msg: "Build succeeded", delay: 0.6 },
        ].map((n) => (
          <motion.div
            key={n.who}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: n.delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 rounded-2xl border border-white/25 bg-white/25 p-3 text-white backdrop-blur-md"
          >
            <span className="grid size-10 place-items-center rounded-full bg-white/90 text-sm font-semibold text-slate-900">{n.who[0]}</span>
            <span className="text-sm leading-tight">
              <b className="block font-semibold">{n.who}</b>
              {n.msg}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ComposerMock() {
  const row1 = ["esc", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
  const row2 = ["tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
  return (
    <div className="relative mx-auto h-full w-full max-w-[440px]">
      <div className="absolute inset-x-0 bottom-0 space-y-1.5 opacity-90">
        {[row1, row2].map((r, i) => (
          <div key={i} className="flex gap-1.5">
            {r.map((k) => (
              <span key={k} className="grid h-9 flex-1 place-items-center rounded-lg border border-border bg-card text-[10px] text-muted-foreground shadow-sm">{k}</span>
            ))}
          </div>
        ))}
      </div>
      <div className="relative mx-4 mt-2 h-[210px] rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-soft)]">
        <p className="text-sm text-muted-foreground">
          Ask me anything
          <motion.span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-brand" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }} />
        </p>
        <span className="absolute bottom-3 right-3 grid size-7 place-items-center rounded-full bg-foreground text-background">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M3 11l18-8-8 18-2-8z" /></svg>
        </span>
      </div>
    </div>
  );
}

function CallMock() {
  return (
    <div className="relative mx-auto h-full w-full max-w-[400px]">
      <div className="relative h-[230px] overflow-hidden rounded-2xl bg-gradient-to-b from-brand/25 to-brand/5 shadow-[var(--shadow-soft)]">
        <svg viewBox="0 0 200 160" className="absolute inset-x-0 bottom-0 mx-auto h-[170px]" aria-hidden>
          <circle cx="100" cy="62" r="30" fill="var(--foreground)" opacity=".85" />
          <path d="M30 160c4-40 30-56 70-56s66 16 70 56z" fill="var(--foreground)" opacity=".85" />
        </svg>
        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2.5">
          {["mic", "cam"].map((k) => (
            <span key={k} className="grid size-9 place-items-center rounded-full bg-background/70 text-[9px] backdrop-blur">{k}</span>
          ))}
          <span className="grid size-9 place-items-center rounded-full bg-brand text-[9px] text-brand-ink">end</span>
        </div>
      </div>
      <div className="absolute -bottom-2 right-0 h-24 w-24 overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)]">
        <svg viewBox="0 0 100 100" className="size-full" aria-hidden>
          <circle cx="50" cy="40" r="17" fill="var(--brand)" />
          <path d="M14 100c2-26 17-34 36-34s34 8 36 34z" fill="var(--brand)" />
        </svg>
      </div>
    </div>
  );
}

function WideCard() {
  const tints = ["var(--brand)", "var(--foreground)", "color-mix(in oklab, var(--brand) 70%, white)", "var(--muted-foreground)", "color-mix(in oklab, var(--brand) 60%, black)", "color-mix(in oklab, var(--brand) 45%, white)"];
  return (
    <article className="relative overflow-hidden rounded-3xl bg-surface p-6 md:col-span-2 md:p-8">
      <h3 className="text-xl font-medium">Anything and everything web</h3>
      <p className="mt-1.5 max-w-md text-lg leading-snug text-muted-foreground">
        We take care of deployments, hosting, maintenance, analytics and every small thing that keeps a site healthy.
      </p>
      <div className="mt-6 flex -space-x-3 md:absolute md:bottom-8 md:right-10 md:mt-0">
        {tints.map((t, i) => (
          <motion.span
            key={t}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="grid size-12 place-items-center rounded-full border-2 border-surface text-sm font-semibold text-white"
            style={{ background: t }}
          >
            {"ABCDEF"[i]}
          </motion.span>
        ))}
      </div>
    </article>
  );
}

export function Services() {
  return (
    <section id="services">
      <Frame className="px-4 py-16 md:px-8">
        <h2 className="mb-10 text-center text-3xl font-semibold tracking-tight md:text-4xl">
          We take care of things <Highlight>from start to finish</Highlight>
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Card visual={<BrowserMock />} title="Web and app design & development" body="From idea to wireframes to design, everything is handled at a speed nobody can match." />
          <Card visual={<PhoneMock />} title="Microinteractions and 3D" body="We build microinteractions and 3D animation that make your site more engaging and interactive." />
          <Card visual={<ComposerMock />} title="Copywriting and SEO" body="We make sure you get found on Google and on AI platforms like ChatGPT and Perplexity." />
          <Card visual={<CallMock />} title="Consultation and strategy" body="We review your existing landing page and help with design strategy and optimization." />
          <WideCard />
        </div>
      </Frame>
    </section>
  );
}
