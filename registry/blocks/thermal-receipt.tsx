"use client";

import { ReceiptIcon, ScissorsIcon } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { Odometer } from "@/registry/flick/odometer";

const LINE_ITEMS = [
  { label: "Studio Day Pass × 2", price: 58 },
  { label: "Private Meeting Pod (2h)", price: 44 },
  { label: "Espresso & Pour-Over", price: 12 },
  { label: "Locker Key Deposit", price: 15 },
];

/**
 * Interactive thermal receipt summary.
 * Prints line items downward and ends with a perforated tear-off stub.
 */
export default function ThermalReceipt() {
  const reduceMotion = useReducedMotion();
  const [torn, setTorn] = useState(false);
  const [printKey, setPrintKey] = useState(0);

  const total = LINE_ITEMS.reduce((acc, item) => acc + item.price, 0);

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:15px_15px] mx-auto flex w-full max-w-sm flex-col items-center px-4 py-12">
      <div className="w-full overflow-hidden rounded-t-md border border-b-0 bg-[#faf9f5] p-6 text-[#18181b] shadow-[0_2px_3px_#3326111c,0_18px_30px_-10px_#33261136]">
        <div className="flex items-center justify-between border-b border-dashed border-zinc-300 pb-4">
          <div className="flex items-center gap-2">
            <ReceiptIcon className="size-5 text-blue-600" weight="bold" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest">
              Flick Studio · #0492
            </span>
          </div>
          <button
            className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 cursor-pointer font-mono text-[11px] text-blue-600 hover:underline"
            onClick={() => {
              setTorn(false);
              setPrintKey((k) => k + 1);
            }}
            type="button"
          >
            Reprint
          </button>
        </div>

        <div className="mt-4 space-y-2.5" key={printKey}>
          {LINE_ITEMS.map((item, idx) => (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between font-mono text-xs"
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              key={item.label}
              transition={{ delay: idx * 0.08, duration: 0.25 }}
            >
              <span className="text-zinc-600">{item.label}</span>
              <span className="font-semibold tabular-nums">${item.price}.00</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 flex items-baseline justify-between border-t border-dashed border-zinc-300 pt-4">
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
            Total due
          </span>
          <div className="flex items-baseline font-mono text-2xl font-bold">
            <span>$</span>
            <Odometer value={total} />
            <span className="text-sm text-zinc-500">.00</span>
          </div>
        </div>
      </div>

      {/* Perforated tear-off stub */}
      <motion.button
        animate={
          torn
            ? { opacity: 0.35, rotate: -4, y: 26 }
            : { opacity: 1, rotate: 0, y: 0 }
        }
        className={cn(
          "flex w-full cursor-pointer items-center justify-center gap-2 rounded-b-2xl border border-t-2 border-dashed border-zinc-300 bg-[#f2f0e8] px-5 py-3.5 font-mono text-xs font-semibold text-zinc-800 shadow-md motion-safe:transition-colors hover:bg-[#e8e5da]",
          torn && "pointer-events-none"
        )}
        onClick={() => setTorn(true)}
        transition={
          reduceMotion
            ? { duration: 0.01 }
            : { damping: 18, stiffness: 220, type: "spring" }
        }
        type="button"
      >
        <ScissorsIcon className="size-4 text-blue-600" weight="bold" />
        <span>{torn ? "Receipt detached · Paid" : "Click to tear & confirm"}</span>
      </motion.button>
    </section>
  );
}
