"use client";

import { motion } from "motion/react";
import { PHOTOS } from "./photos";
import { Divider, Frame, Highlight, Logo } from "./frame";

const WORK = [
  { img: PHOTOS.hotel, name: "Marlow Resorts", kind: "Booking redesign", stat: "+38% direct bookings" },
  { img: PHOTOS.home, name: "Hearth & Form", kind: "Storefront and 3D previews", stat: "2.1× conversion" },
  { img: PHOTOS.cafe, name: "Daybreak Café", kind: "Brand site and ordering", stat: "LCP 0.9s" },
  { img: PHOTOS.city, name: "Meridian Cities", kind: "Editorial platform", stat: "4M monthly readers" },
];

export function Work() {
  return (
    <section id="work">
      <Divider />
      <Frame className="px-4 py-16 md:px-8">
        <div className="mb-10 flex items-end justify-between gap-6 px-2">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Recent <Highlight>work</Highlight>
          </h2>
          <p className="hidden max-w-xs text-lg text-muted-foreground md:block">Real launches, measured in outcomes rather than screenshots.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {WORK.map((w, i) => (
            <motion.a
              key={w.name}
              href="#contact"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 2) * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="group relative block overflow-hidden rounded-3xl"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={w.img} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060d1c]/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
                <span>
                  <b className="block text-xl font-semibold">{w.name}</b>
                  <span className="text-sm text-white/80">{w.kind}</span>
                </span>
                <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-xs backdrop-blur">{w.stat}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </Frame>
    </section>
  );
}

const TIERS = [
  { name: "Sprint", price: "$4,800", note: "One landing page, shipped in 2 weeks", items: ["Design + build", "Light and dark themes", "Basic SEO setup", "1 revision round"], featured: false },
  { name: "Studio", price: "$12,500", note: "A full marketing site, 4–6 weeks", items: ["Up to 8 pages", "Custom motion system", "CMS integration", "Performance budget", "30 days of support"], featured: true },
  { name: "Partner", price: "Custom", note: "Ongoing design and engineering", items: ["Dedicated team", "Weekly ships", "Analytics and experiments", "Priority response"], featured: false },
];

export function Pricing() {
  return (
    <section id="pricing">
      <Divider />
      <Frame className="px-4 py-16 md:px-8">
        <h2 className="mb-10 text-center text-3xl font-semibold tracking-tight md:text-4xl">
          Simple pricing, <Highlight>no surprises</Highlight>
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {TIERS.map((t) => (
            <article key={t.name} className={`flex flex-col rounded-3xl p-7 ${t.featured ? "bg-foreground text-background shadow-[var(--shadow-soft)]" : "border border-border bg-surface"}`}>
              <p className="font-mono text-xs uppercase tracking-widest opacity-70">{t.name}</p>
              <p className="mt-3 text-4xl font-semibold tracking-tight">{t.price}</p>
              <p className="mt-2 opacity-75">{t.note}</p>
              <ul className="mt-6 flex-1 space-y-2.5 text-[15px]">
                {t.items.map((it) => (
                  <li key={it} className="flex items-center gap-2.5">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={t.featured ? "var(--brand)" : "var(--brand)"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12l5 5 9-10" /></svg>
                    {it}
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`mt-8 rounded-xl px-5 py-3 text-center font-medium transition-transform hover:-translate-y-px ${t.featured ? "bg-brand text-brand-ink" : "border border-border bg-card"}`}>
                {t.featured ? "Start a project" : "Get in touch"}
              </a>
            </article>
          ))}
        </div>
      </Frame>
    </section>
  );
}

const FAQ = [
  ["How fast can you ship?", "Landing pages in two weeks, full marketing sites in four to six. We agree on a schedule before we start and share a live preview every few days."],
  ["Do you support dark mode?", "Yes. Every site we build ships with light and dark themes that follow the visitor's system setting and can be toggled by hand."],
  ["What stack do you build with?", "Next.js, TypeScript and Tailwind, deployed on Vercel. You get the full source and own it outright."],
  ["Can you work with our existing brand?", "Of course. We can extend your system or build one from scratch, then document it so your team can keep going without us."],
];

export function Faq() {
  return (
    <section id="faq">
      <Divider />
      <Frame className="px-4 py-16 md:px-8">
        <h2 className="mb-8 text-center text-3xl font-semibold tracking-tight md:text-4xl">Questions, answered</h2>
        <div className="mx-auto max-w-2xl divide-y divide-border rounded-2xl border border-border bg-card">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {q}
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-surface text-brand transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </Frame>
    </section>
  );
}

export function CtaFooter() {
  return (
    <>
      <section id="contact">
        <Divider />
        <Frame className="px-4 py-16 md:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-brand px-6 py-16 text-center text-brand-ink">
            <div aria-hidden className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(currentColor 1px, transparent 1.2px)", backgroundSize: "14px 14px" }} />
            <h2 className="relative mx-auto max-w-xl text-balance text-3xl font-semibold tracking-tight md:text-5xl">Have a site that should earn more trust?</h2>
            <p className="relative mx-auto mt-4 max-w-md text-lg opacity-85">Tell us what you&apos;re building. You&apos;ll hear back from a person within a day.</p>
            <a href="mailto:rahulwebjs@gmail.com" className="relative mt-8 inline-block rounded-xl bg-background px-6 py-3 font-medium text-foreground shadow-lg transition-transform hover:-translate-y-px">
              rahulwebjs@gmail.com
            </a>
          </div>
        </Frame>
      </section>
      <footer>
        <Divider />
        <Frame className="flex flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row">
          <Logo className="text-foreground" />
          <p>© 2026 Fathom Studio. Photos via Unsplash.</p>
        </Frame>
      </footer>
    </>
  );
}
