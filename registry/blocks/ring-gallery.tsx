"use client";

import { animate, motion, useAnimationFrame, useMotionValue, useReducedMotion } from "motion/react";
import { useRef } from "react";

export interface RingPhoto {
  alt?: string;
  src?: string;
  title: string;
}

const PHOTOS: RingPhoto[] = [
  { title: "Cappadocia" },
  { title: "Over the wing" },
  { title: "Paris" },
  { title: "Kyoto" },
  { title: "Istanbul" },
  { title: "Agra" },
  { title: "Chicago" },
  { title: "The trail" },
];

const CARD = 220;
const TONES = ["from-blue-700 to-slate-900", "from-sky-700 to-slate-900", "from-teal-700 to-slate-900", "from-slate-600 to-slate-900"];

/** Photos around a 3D ring. Drag to spin it, release to let it coast. */
export default function RingGallery({ photos = PHOTOS }: { photos?: RingPhoto[] }) {
  const reduceMotion = useReducedMotion();
  const rotation = useMotionValue(0);
  const dragging = useRef(false);
  const step = 360 / photos.length;
  const radius = Math.round(CARD / 2 / Math.tan(Math.PI / photos.length)) + 24;

  useAnimationFrame((_, delta) => {
    if (!dragging.current && !reduceMotion) {
      rotation.set(rotation.get() - delta * 0.008);
    }
  });

  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#9a763e44,transparent_70%)] overflow-hidden bg-slate-950 py-20 text-white">
      <h2 className="mb-6 px-6 text-center text-[clamp(2.25rem,1.2rem+4vw,4.5rem)] leading-none font-bold tracking-[-0.05em]">
        Around the world
      </h2>
      <motion.div
        aria-label="Photo ring. Drag, or use the arrow keys."
        className="relative mx-auto flex h-[26rem] cursor-grab touch-pan-y items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-sky-400 active:cursor-grabbing"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            animate(rotation, rotation.get() + (event.key === "ArrowLeft" ? step : -step), {
              damping: 24,
              stiffness: 120,
              type: "spring",
            });
          }
        }}
        onPan={(_, info) => rotation.set(rotation.get() + info.delta.x * 0.35)}
        onPanEnd={(_, info) => {
          dragging.current = false;
          animate(rotation, rotation.get() + info.velocity.x * 0.08, { duration: 1.2, ease: "easeOut" });
        }}
        onPanStart={() => {
          dragging.current = true;
        }}
        role="group"
        style={{ perspective: 1400 }}
        tabIndex={0}
      >
        <motion.div className="relative" style={{ height: 300, rotateY: rotation, transformStyle: "preserve-3d", width: CARD }}>
          {photos.map((photo, index) => (
            <figure
              className="absolute inset-0 overflow-hidden rounded-2xl shadow-[0_2px_4px_#0001,0_24px_44px_-14px_#12182652] [backface-visibility:hidden]"
              key={photo.title}
              style={{ transform: `rotateY(${index * step}deg) translateZ(${radius}px)` }}
            >
              {photo.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt={photo.alt ?? photo.title} className="size-full object-cover" draggable={false} loading="lazy" src={photo.src} />
              ) : (
                <div className={`size-full bg-gradient-to-br ${TONES[index % TONES.length]}`} />
              )}
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-3 text-sm font-medium">
                {photo.title}
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
