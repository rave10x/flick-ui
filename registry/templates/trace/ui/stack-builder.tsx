"use client";

import { CheckCircle, Cpu, Plus } from "@phosphor-icons/react";
import { useState } from "react";
import { DirectionalButton } from "@/components/ui/directional-button";
import { Odometer } from "@/components/ui/odometer";
import { useCart } from "./cart-context";
import { Container, Reveal } from "./fx";
import { STACK_OPTIONS, type StackPart } from "./site";

const CURRENCY = { currency: "USD", maximumFractionDigits: 0, style: "currency" } as const;

const STAGES: { key: keyof typeof STACK_OPTIONS; step: string; title: string }[] = [
  { key: "brain", step: "01", title: "Compute / MCU" },
  { key: "driver", step: "02", title: "Driver / Power" },
  { key: "actuators", step: "03", title: "Motion stage" },
  { key: "sensor", step: "04", title: "Perception" },
];

export function StackBuilder() {
  const { addItem, setDrawerOpen } = useCart();
  const [selected, setSelected] = useState<Record<keyof typeof STACK_OPTIONS, string>>({
    brain: STACK_OPTIONS.brain[0].id,
    driver: STACK_OPTIONS.driver[0].id,
    actuators: STACK_OPTIONS.actuators[0].id,
    sensor: STACK_OPTIONS.sensor[0].id,
  });

  const parts = STAGES.map((stage) => {
    const list = STACK_OPTIONS[stage.key];
    return list.find((p) => p.id === selected[stage.key]) ?? list[0];
  });

  const rawPrice = parts.reduce((sum, p) => sum + p.price, 0);
  const discountedPrice = Math.round(rawPrice * 0.88);
  const savings = rawPrice - discountedPrice;
  const totalWatts = parts.reduce((sum, p) => sum + p.watts, 0);
  const peakAmps = Number(parts.reduce((sum, p) => sum + p.amps, 0).toFixed(1));
  const totalGrams = parts.reduce((sum, p) => sum + p.grams, 0);

  const addFullStack = () => {
    parts.forEach((part: StackPart) => {
      if (part.price > 0) {
        addItem({
          id: part.id,
          image: part.image,
          name: `${part.name} (Stack)`,
          price: Math.round(part.price * 0.88),
          sku: `${part.sku}-STK`,
        });
      }
    });
    setDrawerOpen(true);
  };

  return (
    <section className="scroll-mt-20 border-t border-border/80 bg-surface/55 py-16 lg:py-24" id="builder">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="tr-display max-w-2xl text-3xl leading-[1.08] text-balance sm:text-4xl lg:text-5xl">
                Build a matched robot stack
              </h2>
              <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
                Pair compute, power, actuators, and SLAM perception. Trace checks logic rails and saves 12% on complete stacks.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 font-mono text-xs text-spark-text">
              <CheckCircle size={15} weight="bold" />
              3.3V UART + I2C bus verified
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {STAGES.map((stage) => {
              const options = STACK_OPTIONS[stage.key];
              return (
                <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5" key={stage.key}>
                  <div className="flex items-center justify-between">
                    <h3 className="tr-display text-lg">{stage.title}</h3>
                    <span className="font-mono text-xs text-muted-foreground">{stage.step}</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    {options.map((opt) => {
                      const active = selected[stage.key] === opt.id;
                      return (
                        <button
                          aria-pressed={active}
                          className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-left transition-colors ${
                            active ? "border-spark bg-spark/10" : "border-border bg-surface/50 hover:bg-surface"
                          }`}
                          key={opt.id}
                          onClick={() => setSelected((prev) => ({ ...prev, [stage.key]: opt.id }))}
                          type="button"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img alt="" className="size-11 shrink-0 rounded-lg border border-border object-cover" src={opt.image} />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold">{opt.name}</p>
                            <p className="truncate font-mono text-[11px] text-muted-foreground">{opt.detail}</p>
                          </div>
                          <span className="shrink-0 font-mono text-xs font-semibold">
                            {opt.price > 0 ? `$${opt.price}` : "Free"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-border bg-foreground p-6 text-background shadow-[var(--shadow-soft)] sm:p-7">
              <div>
                <div className="flex items-center justify-between border-b border-background/15 pb-4">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-spark">
                    <Cpu size={15} weight="bold" />
                    Stack telemetry
                  </span>
                  <span className="rounded-md bg-spark px-2 py-0.5 font-mono text-xs font-semibold text-spark-ink">
                    Save ${savings}
                  </span>
                </div>

                <dl className="mt-5 grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-background/15 bg-background/5 p-3">
                    <dt className="font-mono text-[10px] uppercase text-background/60">Power</dt>
                    <dd className="mt-1 font-mono text-lg font-semibold">
                      <Odometer value={totalWatts} />
                      <span className="ml-0.5 text-xs text-spark">W</span>
                    </dd>
                  </div>
                  <div className="rounded-xl border border-background/15 bg-background/5 p-3">
                    <dt className="font-mono text-[10px] uppercase text-background/60">Peak</dt>
                    <dd className="mt-1 font-mono text-lg font-semibold">
                      {peakAmps}
                      <span className="ml-0.5 text-xs text-spark">A</span>
                    </dd>
                  </div>
                  <div className="rounded-xl border border-background/15 bg-background/5 p-3">
                    <dt className="font-mono text-[10px] uppercase text-background/60">Mass</dt>
                    <dd className="mt-1 font-mono text-lg font-semibold">
                      <Odometer value={totalGrams} />
                      <span className="ml-0.5 text-xs text-spark">g</span>
                    </dd>
                  </div>
                </dl>

                <ul className="mt-5 space-y-2 border-t border-background/15 pt-4 text-sm">
                  {parts
                    .filter((p) => p.price > 0)
                    .map((p) => (
                      <li className="flex items-center justify-between gap-2 text-background/85" key={p.id}>
                        <span className="truncate">{p.name}</span>
                        <span className="shrink-0 font-mono text-xs">${p.price}</span>
                      </li>
                    ))}
                </ul>
              </div>

              <div className="border-t border-background/15 pt-5">
                <div className="mb-4 flex items-baseline justify-between">
                  <span className="text-sm text-background/70">12% stack bundle total</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-sm text-background/50 line-through">${rawPrice}</span>
                    <Odometer className="tr-display font-mono text-3xl text-background" format={CURRENCY} value={discountedPrice} />
                  </div>
                </div>
                <DirectionalButton
                  activeTextClassName="text-spark-ink"
                  className="h-12 w-full rounded-xl border-background/20 bg-spark text-sm text-spark-ink"
                  fillClassName="bg-background"
                  onClick={addFullStack}
                >
                  <span className="inline-flex items-center gap-2">
                    <Plus size={16} weight="bold" />
                    Add full stack to bench
                  </span>
                </DirectionalButton>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
