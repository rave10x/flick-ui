"use client";

import { motion } from "motion/react";
import { useState } from "react";

const EW = 340;
const EH = 220;
const LW = 292;
const LH = 360;

/** A sealed invitation. Click the wax seal: the flap opens in 3D and the letter slides out and stands up. */
export default function EnvelopeMockup({ image }: { image?: string }) {
  const [open, setOpen] = useState(false);
  const total = EH + 330;

  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#e5a67648,transparent_70%)] overflow-hidden bg-[#f3ece3] px-4 py-16 text-[#4a3a30] sm:py-24">
      <div className="mx-auto mb-6 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-rose-700 uppercase">Interactive mock-up</p>
        <h2 className="mt-3 font-serif text-[clamp(2.2rem,1.3rem+4vw,4rem)] leading-[1.05]">You are invited</h2>
        <p className="mt-2 text-sm text-[#4a3a30]/60">{open ? "Click the envelope to close it." : "Click the seal to open."}</p>
      </div>

      <motion.div animate={{ height: open ? total + 20 : EH + 40 }} className="mx-auto overflow-hidden" initial={false} style={{ maxWidth: EW + 40, perspective: 1600 }} transition={{ damping: 26, stiffness: 120, type: "spring" }}>
        <div className="flex h-full items-end justify-center">
        <button aria-label={open ? "Close the envelope" : "Open the envelope"} className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 relative block cursor-pointer outline-none" onClick={() => setOpen((value) => !value)} style={{ height: total, margin: "0 auto", width: EW }} type="button">
          <div className="absolute inset-x-0 bottom-0 overflow-hidden" style={{ height: total }}>
            <motion.div
              animate={{ y: open ? 0 : 345 }}
              className="absolute left-1/2 z-20 -ml-[146px] overflow-hidden rounded-md bg-[#fffdf8] text-left shadow-[0_10px_30px_-10px_rgb(74_58_48/0.5)]"
              style={{ height: LH, top: 20, width: LW }}
              transition={{ damping: 22, delay: open ? 0.45 : 0, stiffness: 90, type: "spring" }}
            >
              {image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt="" className="h-36 w-full object-cover" draggable={false} src={image} />
              ) : (
                <div className="h-36 bg-gradient-to-br from-rose-300 to-orange-300" />
              )}
              <div className="p-6 text-center">
                <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-rose-700">Together with their families</p>
                <p className="mt-3 font-serif text-3xl leading-tight">Nora &amp; Julian</p>
                <p className="mt-2 font-serif text-sm italic">invite you to celebrate</p>
                <span className="mx-auto my-4 block h-px w-10 bg-rose-300" />
                <p className="font-serif text-sm">Saturday, 14 June</p>
                <p className="font-serif text-sm">at four in the afternoon</p>
                <p className="mt-2 text-xs text-[#4a3a30]/60">The Orangery, Hartwell Park</p>
              </div>
            </motion.div>

            <div className="absolute inset-x-0 bottom-0 z-10 bg-[#d9c7b4]" style={{ height: EH }} />
            <div className="absolute inset-x-0 bottom-0 z-30" style={{ height: EH }}>
              <div className="absolute inset-0 bg-[#e8d8c4]" style={{ clipPath: "polygon(0 0, 50% 55%, 0 100%)" }} />
              <div className="absolute inset-0 bg-[#e3d1bb]" style={{ clipPath: "polygon(100% 0, 50% 55%, 100% 100%)" }} />
              <div className="absolute inset-0 bg-[#efe0cd]" style={{ clipPath: "polygon(0 100%, 50% 45%, 100% 100%)" }} />
            </div>

            <motion.div
              animate={{ rotateX: open ? 180 : 0, zIndex: open ? 5 : 40 }}
              className="absolute inset-x-0"
              style={{ bottom: EH - 4, height: 0, transformOrigin: "top center", transformStyle: "preserve-3d" }}
              transition={{ rotateX: { duration: 0.8, ease: [0.645, 0.045, 0.355, 1] }, zIndex: { delay: 0.4, duration: 0 } }}
            >
              <div className="absolute inset-x-0 top-0 bg-[#d6c2aa] [backface-visibility:hidden]" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", height: 128 }} />
              <div className="absolute inset-x-0 top-0 bg-[#c9b49b] [backface-visibility:hidden]" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", height: 128, transform: "rotateX(180deg)" }} />
              <motion.span
                animate={{ opacity: open ? 0 : 1, scale: open ? 1.4 : 1 }}
                className="absolute top-[88px] left-1/2 grid size-12 -translate-x-1/2 place-items-center rounded-full bg-gradient-to-br from-rose-600 to-rose-800 font-serif text-lg text-rose-100 shadow-lg [backface-visibility:hidden]"
              >
                N
              </motion.span>
            </motion.div>
          </div>
        </button>
        </div>
      </motion.div>
    </section>
  );
}
