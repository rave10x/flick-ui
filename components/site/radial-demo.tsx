"use client";

import { HeartIcon, PencilIcon, ShareIcon, Trash2Icon } from "lucide-react";

import { RadialMenu } from "@/registry/flick/radial-menu";
import { toast } from "@/registry/flick/toast";

const ITEMS = [
  { icon: <PencilIcon className="size-4" />, label: "Edit" },
  { icon: <ShareIcon className="size-4" />, label: "Share" },
  { icon: <HeartIcon className="size-4" />, label: "Save" },
  { icon: <Trash2Icon className="size-4" />, label: "Delete" },
].map((item) => ({
  ...item,
  onSelect: () => toast({ duration: 2000, title: `${item.label} selected` }),
}));

export const RadialDemo = () => (
  <div className="pt-24">
    <RadialMenu items={ITEMS} />
  </div>
);
