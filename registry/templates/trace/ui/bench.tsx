"use client";

import { Plus } from "@phosphor-icons/react";
import { useState } from "react";
import { DirectionalButton } from "@/components/ui/directional-button";
import { Knob } from "@/components/ui/knob";
import { Loupe } from "@/components/ui/loupe";
import { Odometer } from "@/components/ui/odometer";
import { SplitFlap } from "@/components/ui/split-flap";
import { useCart } from "./cart-context";
import { Container, Reveal } from "./fx";
import { PHOTOS } from "./photos";

export function Bench() {
  const [voltage, setVoltage] = useState(12);
  const { addItem } = useCart();

  // Approximate stall torque scaling across 5V-24V supply rail on our dual MOSFET stage
  const torqueKgCm = Math.round(voltage * 2.5);
  const busReadout = `${String(voltage).padStart(2, "0")}V BUS`;

  return (
    <section className="scroll-mt-20 border-y border-border/80 bg-surface/65 py-16 lg:py-24" id="inspect">
      <Container>
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-spark-text">
            Interactive hardware bench
          </p>
          <h2 className="tr-display mt-3 max-w-2xl text-3xl leading-[1.08] text-balance sm:text-4xl lg:text-5xl">
            Inspect every trace before you solder.
          </h2>
        </Reveal>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <Reveal>
            <div className="flex flex-col gap-3">
              <Loupe
                alt="Top-down macro view of the Trace Dual Stepper Carrier PCB with gold GPIO headers and MOSFET power stages"
                className="border-border bg-card shadow-[var(--shadow-soft)]"
                size={156}
                src={PHOTOS.motorPcb}
                zoom={2.6}
              />
              <p className="font-mono text-xs text-muted-foreground">
                Hover or drag lens across the 4-layer PCB to inspect shunt resistors, silkscreen pins, and JST-XH sockets.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex flex-col gap-6 overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-soft)] sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div>
                  <h3 className="tr-display text-xl">Drive rail simulator</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Dial supply voltage for the Dual Stepper Carrier + STS3215 Servo.
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                <Knob
                  arcClassName="stroke-spark"
                  className="shrink-0"
                  defaultValue={12}
                  label="Supply (VDC)"
                  max={24}
                  min={5}
                  onValueChange={setVoltage}
                  pipClassName="bg-spark"
                  step={1}
                />

                <div className="flex min-w-0 flex-col items-center gap-3 sm:items-end">
                  <div className="max-w-full overflow-hidden">
                    <SplitFlap className="origin-center scale-[0.82] sm:origin-right xl:scale-95" length={7} value={busReadout} />
                  </div>
                  <div className="flex items-baseline gap-2 font-mono">
                    <span className="text-xs text-muted-foreground">Est. torque</span>
                    <Odometer className="tr-display text-2xl text-foreground" value={torqueKgCm} />
                    <span className="text-xs text-spark-text">kg·cm</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                <div className="font-mono text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">$70</span> · Carrier PCB + 1× Bus Servo
                </div>
                <DirectionalButton
                  activeTextClassName="text-spark-ink"
                  className="h-11 rounded-xl px-5 text-xs"
                  fillClassName="bg-spark"
                  onClick={() => {
                    addItem({ id: "carrier-pcb", image: PHOTOS.motorPcb, name: "Dual Stepper Carrier PCB", price: 46, sku: "PCB-DRV2" });
                    addItem({ id: "sts3215", image: PHOTOS.smartServo, name: "STS3215 Smart Bus Servo", price: 24, sku: "ACT-3215" });
                  }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Plus size={14} weight="bold" />
                    Add bench pair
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
