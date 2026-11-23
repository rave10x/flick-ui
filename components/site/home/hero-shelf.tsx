"use client";

import { ArrowUpRightIcon } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import type { ReactNode } from "react";

import { blockPreviews } from "@/components/site/block-previews";
import { demos } from "@/components/site/demos";
import { SheenCard } from "@/registry/flick/sheen-card";

const RingGallery = blockPreviews["ring-gallery"];

const Tile = ({
  children,
  className = "",
  delay = 0,
  flush = false,
  href,
  name,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  flush?: boolean;
  href: string;
  name: string;
}) => (
  <motion.div
    animate={{ y: 0 }}
    className={`group bg-background hover:bg-muted/40 relative flex min-h-[200px] md:min-h-[300px] flex-col transition-colors ${className}`}
    initial={{ y: 14 }}
    transition={{ damping: 26, delay: 0.1 + delay, stiffness: 130, type: "spring" }}
  >
    <div className={`flex flex-1 items-center justify-center overflow-hidden bg-[radial-gradient(80%_70%_at_50%_0%,color-mix(in_oklab,var(--foreground)_5%,transparent),transparent)] ${flush ? "" : "p-5 md:p-8"}`}>{children}</div>
    <Link
      className="text-muted-foreground hover:text-foreground flex items-center justify-between border-t px-5 py-3 font-mono text-xs transition-colors"
      href={href}
    >
      {name}
      <ArrowUpRightIcon className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
    </Link>
  </motion.div>
);

export const HeroShelf = () => (
  <div className="mx-auto w-full max-w-[1080px] px-4 sm:px-6">
    <div className="bg-border overflow-hidden rounded-2xl border shadow-[0_40px_80px_-50px_rgb(15_23_42/0.35)]">
      <div className="grid gap-px md:grid-cols-6">
        <Tile className="md:hidden" href="/components/notification-stack" name="Notification stack">
          <div className="w-full max-w-xs">{demos["notification-stack"].node}</div>
        </Tile>
        <Tile className="max-md:hidden md:col-span-3" href="/components/foil-testimonial" name="Foil testimonial">
          <div className="w-full max-w-md md:scale-[0.92]">{demos["foil-testimonial"].node}</div>
        </Tile>
        <Tile className="md:col-span-3" delay={0.07} href="/components/bounce-cards" name="Bounce cards">
          <div className="max-md:[zoom:0.55] md:scale-[0.7]">{demos["bounce-cards"].node}</div>
        </Tile>
        <Tile className="max-md:hidden md:col-span-3" delay={0.14} href="/components/glare-hover" name="Glare hover">
          <div className="scale-[0.78]">{demos["glare-hover"].node}</div>
        </Tile>
        <Tile className="md:col-span-3" delay={0.21} href="/components/sheen-card" name="Sheen card">
          <div className="w-full max-w-[260px]">
            <SheenCard tone="obsidian">
              <div className="flex items-start justify-between">
                <span className="text-lg font-semibold tracking-tight">Flick</span>
                <span className="rounded-full border border-white/30 px-2.5 py-0.5 text-[10px] font-medium tracking-widest uppercase">Platinum</span>
              </div>
              <div>
                <p className="font-mono text-sm tracking-[0.16em] whitespace-nowrap">•••• •••• 4242</p>
                <p className="mt-1 text-sm text-white/70">Nora Lindqvist</p>
              </div>
            </SheenCard>
          </div>
        </Tile>
        <Tile className="md:col-span-6" delay={0.35} flush href="/blocks/ring-gallery" name="Block · Ring gallery">
          <div className="w-full max-md:[zoom:0.6]">
            <RingGallery />
          </div>
        </Tile>
      </div>
    </div>
  </div>
);
