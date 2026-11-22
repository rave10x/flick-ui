"use client";

import { BellIcon, FlameIcon, GemIcon, HeartIcon, StarIcon, ZapIcon } from "lucide-react";

import { SlotReel } from "@/registry/flick/slot-reel";
import { toast } from "@/registry/flick/toast";

const SYMBOLS = [
  <StarIcon className="size-9 text-blue-500" key="star" />,
  <HeartIcon className="size-9 text-sky-500" key="heart" />,
  <ZapIcon className="size-9 text-blue-600" key="zap" />,
  <GemIcon className="size-9 text-teal-500" key="gem" />,
  <BellIcon className="size-9 text-sky-600" key="bell" />,
  <FlameIcon className="size-9 text-blue-400" key="flame" />,
];

export const SlotDemo = () => (
  <SlotReel
    onResult={(indices) => {
      if (indices.every((value) => value === indices[0])) {
        toast.success("Three of a kind", { duration: 2500 });
      }
    }}
    symbols={SYMBOLS}
  />
);
