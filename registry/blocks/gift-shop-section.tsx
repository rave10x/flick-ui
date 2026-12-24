"use client";

import { motion } from "motion/react";
import { useState } from "react";

import GiftBoxMockup from "./gift-box-mockup";

const INK = "#2b1b17";
const RED = "#d9381e";

const WRAPS = [
  { label: "Petite", note: "up to three things", price: 19 },
  { label: "Classic", note: "up to six things", price: 39 },
  { label: "Grand", note: "up to twelve things", price: 79 },
];

const RIBBON = "HAND-WRAPPED IN RECYCLED PAPER  ✦  A HANDWRITTEN CARD IN EVERY BOX  ✦  DELIVERED IN TWO DAYS  ✦  ";

/**
 * An editorial catalogue page. A poster-size word runs the full width, the present sits on top of it, prices read like a ledger
 * with a hand-drawn ring around your choice, and a tag swings from the corner when something goes in the basket.
 */
export default function GiftShopSection({ image }: { image?: string }) {
  const [wrap, setWrap] = useState(1);
  const [basket, setBasket] = useState(0);
  const [swing, setSwing] = useState(0);

  return (
    <section className="[background-image:radial-gradient(ellipse_at_72%_40%,#f684483b,transparent_70%)] relative overflow-hidden bg-[#f2e9de] px-5 pt-6 pb-16 sm:px-8" style={{ color: INK }}>
      {/* a ribbon of small print running down the right edge */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-3 hidden w-5 overflow-hidden font-mono text-[10px] tracking-[0.25em] lg:block">
        <motion.div animate={{ y: ["0%", "-50%"] }} className="[writing-mode:vertical-rl]" transition={{ duration: 40, ease: "linear", repeat: Number.POSITIVE_INFINITY }}>
          {RIBBON.repeat(8)}
        </motion.div>
      </div>

      {/* the basket tag */}
      <div className="absolute top-0 right-10 z-20 origin-top" aria-live="polite">
        <motion.div animate={{ rotate: swing ? [14, -10, 6, -3, 0] : 0 }} className="origin-top" key={swing} transition={{ duration: 1.4, ease: "easeOut" }}>
          <span className="mx-auto block h-9 w-px" style={{ background: INK }} />
          <div className="flex h-14 w-16 items-center justify-center text-white [clip-path:polygon(50%_0,100%_18%,100%_100%,0_100%,0_18%)]" style={{ background: RED }}>
            <span className="mt-2 text-center font-mono text-[10px] leading-tight tracking-widest uppercase">Basket<br />
              <span className="font-serif text-xl tracking-normal normal-case">{basket}</span>
            </span>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto max-w-[1360px]">
        <div className="flex items-center justify-between border-b pb-3 font-mono text-[11px] tracking-[0.2em] uppercase" style={{ borderColor: `${INK}55` }}>
          <span>The gift catalogue · N° 7</span>
          <span className="hidden sm:inline">Winter edition</span>
          <span className="mr-16">Free wrapping</span>
        </div>

        <h2 className="mt-6 font-serif text-[clamp(5.5rem,24vw,21rem)] leading-[0.78] tracking-[-0.05em]">
          <span className="block overflow-hidden pb-[0.05em]">
            <motion.span animate={{ y: 0 }} className="inline-block" initial={{ y: "100%" }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
              Un
              <span className="italic [-webkit-text-stroke:2px_#2b1b17] text-transparent">wrap</span>
            </motion.span>
          </span>
        </h2>

        <div className="relative z-10 mt-8 grid gap-10 lg:grid-cols-12 lg:items-start [&>*]:min-w-0">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase opacity-70">(i) Pick a size</p>
            <ul className="mt-3 border-t" style={{ borderColor: `${INK}55` }}>
              {WRAPS.map((item, index) => {
                const active = index === wrap;
                return (
                  <li className="border-b" key={item.label} style={{ borderColor: `${INK}55` }}>
                    <button className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 relative flex w-full cursor-pointer items-baseline gap-3 py-4 text-left" onClick={() => setWrap(index)} type="button">
                      {active && (
                        <svg aria-hidden className="pointer-events-none absolute -inset-x-3 -inset-y-1 h-[calc(100%+8px)] w-[calc(100%+24px)]" fill="none" preserveAspectRatio="none" viewBox="0 0 300 70">
                          <motion.path animate={{ pathLength: 1 }} d="M12 38 C 8 12, 120 4, 190 6 C 270 8, 298 22, 292 40 C 286 60, 170 68, 90 64 C 30 60, 4 54, 10 34" initial={{ pathLength: 0 }} key={wrap} stroke={RED} strokeLinecap="round" strokeWidth="2.4" transition={{ duration: 0.7, ease: "easeOut" }} />
                        </svg>
                      )}
                      <span className="relative font-serif text-[2rem] leading-none italic">{item.label}</span>
                      <span className="relative flex-1 translate-y-[-4px] border-b border-dotted" style={{ borderColor: `${INK}66` }} />
                      <span className="relative font-mono text-xs opacity-60">{item.note}</span>
                      <span className="relative w-14 text-right font-serif text-3xl tabular-nums">${item.price}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <p className="mt-8 font-mono text-[11px] tracking-[0.2em] uppercase opacity-70">(ii) Send it</p>
            <button
              className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 group mt-3 flex cursor-pointer items-center gap-3 text-left font-serif text-[2rem] leading-tight italic"
              onClick={() => {
                setBasket((value) => value + 1);
                setSwing((value) => value + 1);
              }}
              type="button"
            >
              <span className="relative">
                Add the {WRAPS[wrap].label.toLowerCase()} to my basket
                <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" style={{ background: RED }} />
              </span>
              <motion.span className="font-sans not-italic" style={{ color: RED }} transition={{ duration: 0.2 }} whileHover={{ x: 6 }}>→</motion.span>
            </button>
            <p className="mt-2 font-mono text-[11px] tracking-[0.15em] uppercase opacity-60">Arrives in two days · ships worldwide</p>
          </div>

          <div className="relative lg:col-span-6 lg:col-start-7 lg:-mt-[min(14rem,15vw)] lg:pr-8">
            <GiftBoxMockup bare image={image} />
            <p className="mt-1 text-center font-mono text-[11px] tracking-[0.2em] uppercase opacity-70">Fig. 2 — Open me ↑</p>
          </div>
        </div>
      </div>
    </section>
  );
}
