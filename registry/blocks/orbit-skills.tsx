"use client";

import { motion, useAnimationFrame, useMotionValue, useTransform } from "motion/react";
import { useRef, useState } from "react";

export interface Planet {
  label: string;
  src?: string;
}

interface Ring {
  duration: number;
  planets: Planet[];
  radius: number;
}

const RINGS: Ring[] = [
  { duration: 28, planets: [{ label: "Kyoto" }, { label: "Paris" }], radius: 96 },
  { duration: 44, planets: [{ label: "Agra" }, { label: "Istanbul" }, { label: "Chicago" }], radius: 156 },
  { duration: 64, planets: [{ label: "Cappadocia" }, { label: "The trail" }, { label: "Over the wing" }, { label: "Golden hour" }], radius: 216 },
];

const TONES = ["from-blue-500 to-indigo-700", "from-teal-500 to-emerald-700", "from-amber-500 to-orange-700", "from-rose-500 to-pink-700"];

const OrbitRing = ({ ring, ringIndex, onHover }: { ring: Ring; ringIndex: number; onHover: (label: string | null) => void }) => {
  const rotation = useMotionValue(ringIndex * 40);
  const upright = useTransform(rotation, (value) => -value);
  const paused = useRef(false);
  const rate = useRef(1);
  const size = ring.radius * 2;

  useAnimationFrame((_, delta) => {
    rate.current += ((paused.current ? 0 : 1) - rate.current) * 0.1;
    const direction = ringIndex % 2 ? -1 : 1;
    rotation.set(rotation.get() + direction * (360 / ring.duration) * rate.current * (delta / 1000));
  });

  return (
    <motion.div className="absolute top-1/2 left-1/2" style={{ height: size, marginLeft: -ring.radius, marginTop: -ring.radius, rotate: rotation, width: size }}>
      {ring.planets.map((planet, index) => {
        const angle = (index / ring.planets.length) * Math.PI * 2;
        return (
          <div className="absolute" key={planet.label} style={{ left: Math.round(ring.radius + Math.cos(angle) * ring.radius - 28), top: Math.round(ring.radius + Math.sin(angle) * ring.radius - 28) }}>
            <motion.button
              aria-label={planet.label}
              className="size-14 cursor-pointer overflow-hidden rounded-full border-2 border-white/80 shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              onBlur={() => { paused.current = false; onHover(null); }}
              onFocus={() => { paused.current = true; onHover(planet.label); }}
              onPointerEnter={() => { paused.current = true; onHover(planet.label); }}
              onPointerLeave={() => { paused.current = false; onHover(null); }}
              style={{ rotate: upright }}
              type="button"
              whileHover={{ scale: 1.25 }}
            >
              {planet.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt="" className="size-full object-cover" draggable={false} loading="lazy" src={planet.src} />
              ) : (
                <div className={`size-full bg-gradient-to-br ${TONES[(ringIndex + index) % TONES.length]}`} />
              )}
            </motion.button>
          </div>
        );
      })}
    </motion.div>
  );
};

/** Photos orbiting a centre on three rings. Point at one and its ring slows to a stop so you can read it. */
export default function OrbitSkills({ centre, rings = RINGS }: { centre?: string; rings?: Ring[] }) {
  const [label, setLabel] = useState<string | null>(null);
  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#285ddd4a,transparent_70%)] overflow-hidden bg-slate-950 px-4 py-16 text-white sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">A small world of places</h2>
        <p className="mt-3 h-6 text-sky-300">{label ?? "Point at a planet"}</p>
      </div>
      <div className="mx-auto mt-6 flex justify-center">
        <div className="relative origin-top max-sm:scale-[0.72]" style={{ height: 460, width: 460 }}>
          <svg aria-hidden className="absolute inset-0 size-full" viewBox="-230 -230 460 460">
            {rings.map((ring) => (
              <circle cx={0} cy={0} fill="none" key={ring.radius} r={ring.radius} stroke="rgb(255 255 255 / 0.18)" strokeDasharray="3 7" />
            ))}
          </svg>
          <motion.div animate={{ scale: [1, 1.06, 1] }} className="absolute top-1/2 left-1/2 -mt-12 -ml-12 size-24 overflow-hidden rounded-full border-4 border-sky-400/60 shadow-[0_0_60px_rgb(56_189_248/0.45)]" transition={{ duration: 4, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }}>
            {centre ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt="" className="size-full object-cover" draggable={false} src={centre} />
            ) : (
              <div className="size-full bg-gradient-to-br from-sky-400 to-blue-700" />
            )}
          </motion.div>
          {rings.map((ring, index) => (
            <OrbitRing key={ring.radius} onHover={setLabel} ring={ring} ringIndex={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
