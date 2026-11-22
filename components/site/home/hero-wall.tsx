"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import type { ReactNode } from "react";

export interface WallItem {
  href: string;
  image?: string;
  node?: ReactNode;
  tag: string;
  title: string;
}

const DOTS =
  "[background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_14%,transparent)_1px,transparent_1px)] [background-size:16px_16px]";

const Card = ({ item }: { item: WallItem }) => (
  <div className="bg-card/90 hover:border-blue-500/50 group rounded-2xl border p-2 shadow-sm backdrop-blur transition-colors">
    <div className={`bg-muted relative aspect-[16/10] overflow-hidden rounded-xl ${item.image ? "" : DOTS}`}>
      {item.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img alt="" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" height={655} loading="lazy" src={item.image} width={1176} />
      ) : (
        <div className="grid size-full place-items-center">{item.node}</div>
      )}
    </div>
    <div className="flex items-center justify-between gap-3 px-2 pt-2.5 pb-1">
      <Link className="truncate text-sm font-medium hover:underline" href={item.href}>
        {item.title}
      </Link>
      <span className="bg-muted text-muted-foreground shrink-0 rounded-md border px-2 py-0.5 text-[11px]">{item.tag}</span>
    </div>
  </div>
);

const Column = ({ items, direction, speed }: { direction: "up" | "down"; items: WallItem[]; speed: string }) => (
  <div className="overflow-hidden">
    <div className={`flex flex-col gap-4 ${direction === "up" ? "flick-col-up" : "flick-col-down"}`} style={{ animationDuration: speed }}>
      {[...items, ...items].map((item, index) => (
        <div aria-hidden={index >= items.length} key={`${item.title}-${index}`}>
          <Card item={item} />
        </div>
      ))}
    </div>
  </div>
);

export const HeroWall = ({ items }: { items: WallItem[] }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, -70]);
  const third = Math.ceil(items.length / 3);
  const cols = [items.slice(0, third), items.slice(third, third * 2), items.slice(third * 2)];

  return (
    <div className="relative h-full [mask-image:linear-gradient(to_right,transparent,black_14%),linear-gradient(to_bottom,transparent,black_12%,black_85%,transparent)] [mask-composite:intersect]">
      <motion.div className="absolute -top-16 left-[14%] w-[112%]" style={{ y }}>
        <div
          className="grid grid-cols-3 gap-4"
          style={{ transform: "perspective(1800px) rotateX(14deg) rotateY(-18deg) rotateZ(6deg)", transformOrigin: "40% 50%" }}
        >
          <Column direction="up" items={cols[0]} speed="70s" />
          <Column direction="down" items={cols[1]} speed="80s" />
          <Column direction="up" items={cols[2]} speed="64s" />
        </div>
      </motion.div>
    </div>
  );
};
