"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import type { MotionValue } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import type { CollageItem } from "@/components/site/home/collage-art";

const STAGE_W = 1100;
const STAGE_H = 430;

const Card = ({
  canDrag,
  index,
  item,
  px,
  py,
  reduce,
}: {
  canDrag: boolean;
  index: number;
  item: CollageItem;
  px: MotionValue<number>;
  py: MotionValue<number>;
  reduce: boolean | null;
}) => {
  const { scrollY } = useScroll();
  const dragged = useRef(false);

  // A soft field around the cursor pushes cards away. Closer cards are pushed further.
  const push = (axis: "x" | "y") => {
    if (reduce) {
      return 0;
    }
    const dx = item.cx - px.get();
    const dy = item.cy - py.get();
    const d = Math.hypot(dx, dy) || 1;
    const falloff = Math.max(0, 1 - d / 300);
    const strength = falloff * falloff * (26 + item.depth * 40);
    return ((axis === "x" ? dx : dy) / d) * strength;
  };
  const fieldX = useSpring(useTransform(() => push("x")), { damping: 13, mass: 1, stiffness: 120 });
  const fieldY = useSpring(useTransform(() => push("y")), { damping: 13, mass: 1, stiffness: 120 });
  const parallax = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -(18 + item.depth * 70)]);
  const y = useTransform(() => fieldY.get() + parallax.get());

  // Dragging lifts the card and it leans into its own motion.
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const lean = useSpring(useTransform(useVelocity(dragX), [-1800, 1800], [-14, 14]), { damping: 20, stiffness: 200 });

  return (
    <motion.div
      animate={{ opacity: 1, scale: 1 }}
      className="absolute"
      initial={reduce ? false : { opacity: 0, scale: 0.9 }}
      style={{ height: item.h, left: item.cx - item.w / 2, rotate: item.rot, top: item.cy - item.h / 2, width: item.w, x: fieldX, y, zIndex: Math.round(item.depth * 10) }}
      transition={{ damping: 22, delay: 0.15 + index * 0.08, stiffness: 140, type: "spring" }}
    >
      <motion.div
        animate={reduce || item.depth < 0.5 ? undefined : { y: [0, -4, 0] }}
        className="size-full"
        transition={{ delay: index * 0.5, duration: 6 + index * 0.7, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }}
      >
        <motion.div
          className={`size-full ${canDrag ? "cursor-grab active:cursor-grabbing" : ""}`}
          drag={canDrag}
          dragElastic={0.22}
          dragSnapToOrigin
          dragTransition={{ bounceDamping: 16, bounceStiffness: 240 }}
          onDragStart={() => {
            dragged.current = true;
          }}
          onPointerDown={() => {
            dragged.current = false;
          }}
          style={{ rotate: lean, x: dragX, y: dragY }}
          whileDrag={{ scale: 1.05 }}
          whileHover={{ scale: 1.02 }}
        >
          <Link
            aria-label={item.label}
            className="block size-full"
            draggable={false}
            href={item.href}
            onClick={(event) => {
              if (dragged.current) {
                event.preventDefault();
                dragged.current = false;
              }
            }}
          >
            {item.node}
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export const HeroCollage = ({ items }: { items: CollageItem[] }) => {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const px = useMotionValue(-9999);
  const py = useMotionValue(-9999);

  useEffect(() => {
    const el = wrap.current;
    if (!el) {
      return;
    }
    const observer = new ResizeObserver(([entry]) => setScale(Math.max(0.46, Math.min(1, entry.contentRect.width / STAGE_W))));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative mx-auto w-full overflow-hidden" ref={wrap} style={{ height: STAGE_H * scale }}>
      <div
        className="absolute top-0 left-1/2 origin-top"
        onPointerLeave={() => {
          px.set(-9999);
          py.set(-9999);
        }}
        onPointerMove={(event) => {
          const rect = stage.current?.getBoundingClientRect();
          if (!rect) {
            return;
          }
          px.set((event.clientX - rect.left) / scale);
          py.set((event.clientY - rect.top) / scale);
        }}
        ref={stage}
        style={{ height: STAGE_H, transform: `translateX(-50%) scale(${scale})`, width: STAGE_W }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-[8%] top-[6%] bottom-0 rounded-[50%] [background:radial-gradient(closest-side,color-mix(in_oklab,var(--primary)_22%,transparent),transparent)]"
        />
        {items.map((item, index) => (
          <Card canDrag={scale > 0.62} index={index} item={item} key={item.id} px={px} py={py} reduce={reduce} />
        ))}
      </div>
    </div>
  );
};
