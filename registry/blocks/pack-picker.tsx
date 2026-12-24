"use client";

import { MinusIcon, PlusIcon } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

import { DirectionalButton } from "@/components/ui/directional-button";
import { Odometer } from "@/components/ui/odometer";

export interface Pack {
  id: string;
  label: string;
  price: number;
  tag: string;
}

const PACKS: Pack[] = [
  { id: "250", label: "250 g", price: 14, tag: "Try it" },
  { id: "500", label: "500 g", price: 26, tag: "Share it" },
  { id: "1000", label: "1 kg", price: 48, tag: "Stock up" },
];

const SCALE: Record<string, number> = { "250": 0.72, "500": 0.88, "1000": 1.05 };
const FORMAT = { currency: "USD", maximumFractionDigits: 0, style: "currency" } as const;

interface PackPickerProps {
  image?: string;
  name?: string;
  packs?: Pack[];
}

export default function PackPicker({ image, name = "House blend", packs = PACKS }: PackPickerProps) {
  const [selected, setSelected] = useState(packs[1]?.id ?? packs[0].id);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const pack = packs.find((item) => item.id === selected) ?? packs[0];

  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-20 lg:grid-cols-2">
      <div className="bg-[#e6dbca] relative flex aspect-square items-center justify-center overflow-hidden rounded-[1.75rem]">
        {image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img alt="" className="absolute inset-0 size-full object-cover opacity-90" src={image} />
        )}
        <motion.div
          animate={{ scale: SCALE[selected] ?? 1 }}
          className="relative flex h-2/3 w-1/2 items-end justify-center rounded-t-[2.5rem] rounded-b-2xl bg-gradient-to-b from-sky-50 to-slate-200 shadow-[0_2px_4px_#0001,0_24px_44px_-14px_#12182652]"
          transition={{ damping: 18, stiffness: 220, type: "spring" }}
        >
          <span className="mb-8 text-center text-sm leading-tight font-bold tracking-tight text-slate-900">
            {name}
            <span className="block text-xs font-medium text-slate-600">{pack.label}</span>
          </span>
        </motion.div>
      </div>

      <div className="flex flex-col gap-7">
        <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.02] font-semibold tracking-[-0.055em] text-balance">{name}</h2>
        <div aria-label="Pack size" className="grid grid-cols-3 gap-3" role="radiogroup">
          {packs.map((item) => (
            <button
              aria-checked={selected === item.id}
              className={`relative cursor-pointer rounded-2xl border p-4 shadow-sm text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 ${
                selected === item.id ? "border-blue-600 bg-blue-600/10" : "bg-card hover:bg-accent"
              }`}
              key={item.id}
              onClick={() => {
                setSelected(item.id);
                setAdded(false);
              }}
              role="radio"
              type="button"
            >
              <span className="block text-lg font-semibold">{item.label}</span>
              <span className="text-muted-foreground text-xs">{item.tag}</span>
            </button>
          ))}
        </div>
        <div className="flex items-end justify-between">
          <Odometer className="text-5xl font-bold tracking-tight" format={FORMAT} value={pack.price * quantity} />
          <div className="flex items-center gap-1 rounded-full border p-1">
            <button
              aria-label="Fewer"
              className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 hover:bg-accent flex size-11 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              type="button"
            >
              <MinusIcon className="size-4" />
            </button>
            <span aria-live="polite" className="w-8 text-center font-mono text-sm tabular-nums">
              {quantity}
            </span>
            <button
              aria-label="More"
              className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 hover:bg-accent flex size-11 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              onClick={() => setQuantity((value) => Math.min(20, value + 1))}
              type="button"
            >
              <PlusIcon className="size-4" />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <DirectionalButton className="h-12 flex-1" onClick={() => setAdded(true)}>
            Add to cart
          </DirectionalButton>
          <p aria-live="polite" className="text-muted-foreground min-w-24 text-sm">
            {added ? `${quantity} added` : ""}
          </p>
        </div>
      </div>
    </section>
  );
}
