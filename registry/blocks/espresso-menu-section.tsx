"use client";

import { motion } from "motion/react";
import { useState } from "react";

import CoffeeCupMockup from "./coffee-cup-mockup";

const MENU = [
  { name: "Espresso", note: "Rich, short and bright", tag: "House" },
  { name: "Flat white", note: "Velvet milk, double shot", tag: "Favourite" },
  { name: "Cold brew", note: "Steeped for eighteen hours", tag: "Iced" },
  { name: "Cortado", note: "Equal parts milk and shot", tag: "Classic" },
];

/** A cafe section: a menu on one side, and on the other a cup you can build that changes level, colour and price as you go. */
export default function EspressoMenuSection() {
  const [active, setActive] = useState(1);
  return (
    <section className="[background-image:radial-gradient(ellipse_at_72%_40%,#cd87463b,transparent_70%)] overflow-hidden bg-[#f6efe6] px-6 py-20 text-[#3b2417] sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1fr] [&>*]:min-w-0">
        <div>
          <p className="font-mono text-xs tracking-[0.18em] text-amber-800 uppercase">Kiln Coffee · Since 2019</p>
          <h2 className="mt-4 font-serif text-[clamp(2.25rem,1.4rem+4vw,4rem)] leading-[1.02] text-balance">Made the way you like it</h2>
          <ul className="mt-8 divide-y divide-[#3b2417]/10 border-y border-[#3b2417]/10">
            {MENU.map((item, index) => (
              <li key={item.name}>
                <button className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 group relative flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left" onClick={() => setActive(index)} onPointerEnter={() => setActive(index)} type="button">
                  <motion.span animate={{ scaleX: active === index ? 1 : 0 }} className="absolute inset-y-0 -inset-x-3 origin-left rounded-xl bg-[#3b2417]/6" initial={false} transition={{ damping: 30, stiffness: 300, type: "spring" }} />
                  <span className="relative">
                    <span className="block font-serif text-2xl">{item.name}</span>
                    <span className="block text-sm text-[#3b2417]/55">{item.note}</span>
                  </span>
                  <span className="relative flex items-center gap-3">
                    <span className="rounded-full border border-[#3b2417]/20 px-2.5 py-0.5 text-xs">{item.tag}</span>
                    <motion.span animate={{ opacity: active === index ? 1 : 0, x: active === index ? 0 : -6 }}>→</motion.span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-[#3b2417]/60">Open daily, 7 am to 6 pm · Hartwell Street</p>
        </div>

        <CoffeeCupMockup bare />
      </div>
    </section>
  );
}
