"use client";

import { ArrowRight, SlidersHorizontal } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { HotspotImage } from "@/components/ui/hotspot-image";
import { Odometer } from "@/components/ui/odometer";
import { useCart } from "./cart-context";
import { Container, Reveal } from "./fx";
import { HERO_SPECIMENS, SITE } from "./site";

const CURRENCY = { currency: "USD", maximumFractionDigits: 0, style: "currency" } as const;

export function Hero() {
  const [selectedId, setSelectedId] = useState(HERO_SPECIMENS[0].id);
  const { openProductById } = useCart();
  const reduceMotion = useReducedMotion() ?? false;
  const active = HERO_SPECIMENS.find((item) => item.id === selectedId) ?? HERO_SPECIMENS[0];

  return (
    <section className="relative overflow-hidden border-b border-border/70" id="top">
      <div aria-hidden="true" className="tr-bench-grid pointer-events-none absolute inset-0" />
      <Container className="relative grid min-h-[calc(100dvh-4.5rem)] items-center gap-8 py-8 lg:grid-cols-[0.98fr_1.12fr] lg:gap-12 lg:py-10">
        <div className="min-w-0">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-xl border border-border bg-card px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground shadow-xs">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-spark opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-spark" />
              </span>
              {SITE.dispatchBadge}
            </p>
          </Reveal>

          <h1 className="tr-display mt-5 text-[clamp(2.35rem,5vw,4.25rem)] leading-[1.03] text-balance">
            Robotics silicon, ready to wire.
          </h1>

          <Reveal delay={0.08}>
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
              {SITE.description}
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xl bg-spark px-6 text-sm font-semibold text-spark-ink shadow-[0_12px_28px_-12px_var(--spark)] transition-transform hover:-translate-y-px active:scale-[0.98]"
                href="#catalog"
              >
                Shop catalog
                <ArrowRight size={16} weight="bold" />
              </a>
              <a
                className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground transition-colors hover:bg-surface active:scale-[0.98]"
                href="#builder"
              >
                Build a robot stack
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 border-t border-border/80 pt-5">
              <div aria-label="Featured hardware specimen" className="grid grid-cols-3 gap-2" role="tablist">
                {HERO_SPECIMENS.map((item, idx) => {
                  const selected = item.id === active.id;
                  return (
                    <button
                      aria-selected={selected}
                      className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                        selected
                          ? "border-foreground/30 bg-card shadow-xs"
                          : "border-transparent bg-surface/65 text-muted-foreground hover:bg-card/70 hover:text-foreground"
                      }`}
                      key={item.id}
                      onClick={() => setSelectedId(item.id)}
                      role="tab"
                      type="button"
                    >
                      <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-spark-text">
                        0{idx + 1}<span className="hidden sm:inline"> · {item.sku}</span>
                      </span>
                      <span className="mt-0.5 block truncate text-xs font-semibold text-foreground sm:text-sm">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} y={24}>
          <div className="flex flex-col gap-3">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                key={active.id}
                transition={{ duration: 0.22 }}
              >
                <HotspotImage
                  alt={active.alt}
                  className="border-border shadow-[var(--shadow-soft)]"
                  markerClassName="bg-spark text-spark-ink"
                  spots={active.spots}
                  src={active.image}
                />
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="rounded-md bg-surface px-2 py-0.5 font-mono text-xs text-muted-foreground">
                  {active.sku}
                </span>
                <span className="text-sm font-semibold">{active.label}</span>
              </div>
              <div className="flex items-center gap-3">
                <Odometer className="tr-display font-mono text-lg" format={CURRENCY} value={active.price} />
                <button
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-foreground px-3.5 text-xs font-semibold text-background transition-transform hover:-translate-y-px"
                  onClick={() => openProductById(active.productId)}
                  type="button"
                >
                  <SlidersHorizontal size={14} weight="bold" />
                  Configure
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
