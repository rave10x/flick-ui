"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";

export interface FanPerson {
  name: string;
  role?: string;
}

export interface AvatarFanProps {
  className?: string;
  people: FanPerson[];
  size?: number;
}

const TONES = [
  "bg-blue-600",
  "bg-sky-700",
  "bg-slate-700",
  "bg-teal-700",
  "bg-indigo-700",
  "bg-rose-700",
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/** Overlapping avatars that spread apart on hover, with a name tooltip. */
export const AvatarFan = ({ className, people, size = 44 }: AvatarFanProps) => {
  const [spread, setSpread] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  return (
    <div
      className={cn("flex items-center", className)}
      onPointerEnter={() => setSpread(true)}
      onPointerLeave={() => {
        setSpread(false);
        setActive(null);
      }}
    >
      {people.map((person, index) => (
        <motion.button
          animate={{
            marginLeft: index === 0 ? 0 : spread ? 8 : -size * 0.32,
            y: active === index ? -6 : 0,
            scale: active === index ? 1.1 : 1,
          }}
          aria-label={person.role ? `${person.name}, ${person.role}` : person.name}
          className={cn(
            "ring-background shadow-[inset_0_2px_3px_#fff4,0_4px_8px_-2px_#0003] relative flex shrink-0 cursor-pointer items-center justify-center rounded-full text-xs font-semibold text-white ring-2 outline-none focus-visible:ring-blue-400",
            TONES[index % TONES.length]
          )}
          initial={false}
          key={person.name}
          onBlur={() => setActive(null)}
          onFocus={() => {
            setSpread(true);
            setActive(index);
          }}
          onPointerEnter={() => setActive(index)}
          style={{ height: size, width: size, zIndex: active === index ? 10 : people.length - index }}
          transition={{ damping: 22, stiffness: 340, type: "spring" }}
          type="button"
        >
          {initials(person.name)}
          <AnimatePresence>
            {active === index && (
              <motion.span
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="bg-foreground text-background pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shadow-lg"
                exit={{ opacity: 0, scale: 0.9, y: 4 }}
                initial={{ opacity: 0, scale: 0.9, y: 4 }}
                transition={{ duration: 0.15 }}
              >
                {person.name}
                {person.role && (
                  <span className="text-background/60 ml-1.5 font-normal">
                    {person.role}
                  </span>
                )}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      ))}
    </div>
  );
};
