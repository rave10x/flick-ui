"use client";

import { useState } from "react";

import { Odometer } from "@/components/ui/odometer";
import { RubberSlider } from "@/components/ui/rubber-slider";
import { SlideToConfirm } from "@/components/ui/slide-to-confirm";

const ITEMS = [
  { name: "Studio headphones", price: 240 },
  { name: "Carry case", price: 35 },
];

export default function CheckoutCard() {
  const [tip, setTip] = useState(5);
  const [paid, setPaid] = useState(false);
  const subtotal = ITEMS.reduce((sum, item) => sum + item.price, 0);

  return (
    <section className="mx-auto flex w-full max-w-md flex-col gap-6 px-6 py-20">
      <div className="bg-card flex flex-col gap-6 rounded-[28px] border p-5 shadow-[0_20px_45px_-24px_#1e335f55] sm:p-7">
        <h2 className="text-xl font-semibold tracking-tight">Order summary</h2>
        <ul className="flex flex-col gap-3">
          {ITEMS.map((item) => (
            <li className="flex justify-between text-sm" key={item.name}>
              <span>{item.name}</span>
              <span className="font-mono tabular-nums">${item.price}.00</span>
            </li>
          ))}
        </ul>
        <RubberSlider defaultValue={5} label="Delivery tip ($)" max={30} min={0} onValueChange={setTip} />
        <div className="flex items-baseline justify-between border-t border-dashed pt-5">
          <span className="text-muted-foreground text-sm">Total</span>
          <Odometer className="text-3xl font-bold tracking-tight" format={{ currency: "USD", style: "currency" }} value={subtotal + tip} />
        </div>
        <SlideToConfirm className="max-w-none" onConfirm={() => setPaid(true)} />
        <p aria-live="polite" className="text-muted-foreground min-h-5 text-center text-sm">
          {paid ? "Demo payment complete." : "Demo checkout · No charge"}
        </p>
      </div>
    </section>
  );
}
