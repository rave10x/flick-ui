"use client";

import { Plus } from "@phosphor-icons/react";
import { DirectionalButton } from "@/components/ui/directional-button";
import { Odometer } from "@/components/ui/odometer";
import { useCart } from "./cart-context";
import { Container, Reveal } from "./fx";
import { KITS } from "./site";

const CURRENCY = { currency: "USD", maximumFractionDigits: 0, style: "currency" } as const;

export function Kits() {
  const { addItem } = useCart();

  return (
    <section className="scroll-mt-20 py-16 lg:py-24" id="kits">
      <Container>
        <Reveal>
          <h2 className="tr-display max-w-xl text-3xl leading-[1.08] text-balance sm:text-4xl lg:text-5xl">
            Complete mechanical platforms
          </h2>
          <p className="mt-3 max-w-[54ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
            Pre-machined aluminum frames, harnesses and calibrated drives ready for your Raspberry Pi or Arduino stack.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          {KITS.map((kit, index) => (
            <Reveal delay={index * 0.08} key={kit.id}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)]">
                <div className="relative aspect-[3/2] overflow-hidden border-b border-border bg-surface">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={kit.name}
                    className="size-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                    loading="lazy"
                    src={kit.image}
                  />
                  <span className="absolute top-3 left-3 rounded-lg border border-border bg-background/90 px-2.5 py-1 font-mono text-xs backdrop-blur-sm">
                    {kit.sku}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-5 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="tr-display text-2xl">{kit.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
                        {kit.summary}
                      </p>
                    </div>
                    <Odometer className="tr-display shrink-0 font-mono text-2xl" format={CURRENCY} value={kit.price} />
                  </div>

                  <ul className="grid grid-cols-2 gap-2.5">
                    {kit.specs.map((spec) => (
                      <li
                        className="rounded-xl border border-border bg-surface/65 px-3 py-2 font-mono text-xs text-foreground"
                        key={spec}
                      >
                        {spec}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-2">
                    <DirectionalButton
                      activeTextClassName="text-spark-ink"
                      className="h-11 w-full rounded-xl text-sm"
                      fillClassName="bg-spark"
                      onClick={() =>
                        addItem({
                          id: kit.id,
                          image: kit.image,
                          name: kit.name,
                          price: kit.price,
                          sku: kit.sku,
                        })
                      }
                    >
                      <span className="inline-flex items-center gap-2">
                        <Plus size={15} weight="bold" />
                        Add kit to bench order
                      </span>
                    </DirectionalButton>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
