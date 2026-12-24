"use client";

import { createLayout } from "animejs";
import { useEffect, useRef, useState } from "react";
import type { AutoLayout } from "animejs";

export interface FilterPhoto {
  category: string;
  src: string;
  title: string;
}

export interface FilterGalleryProps {
  className?: string;
  photos: FilterPhoto[];
}

/** A photo grid with filter chips. When you filter, the remaining photos glide to their new places. */
export const FilterGallery = ({ className, photos }: FilterGalleryProps) => {
  const root = useRef<HTMLUListElement>(null);
  const layout = useRef<AutoLayout | null>(null);
  const [active, setActive] = useState("All");
  const categories = ["All", ...Array.from(new Set(photos.map((photo) => photo.category)))];

  useEffect(() => {
    const node = root.current;
    if (!node) {
      return;
    }
    layout.current = createLayout(node, {
      children: "[data-item]",
      duration: 650,
      ease: "outExpo",
      enterFrom: { opacity: 0, scale: 0.6 },
      leaveTo: { opacity: 0, scale: 0.6 },
    });
    return () => {
      layout.current?.revert();
    };
  }, []);

  const filter = (category: string) => {
    setActive(category);
    const node = root.current;
    if (!node || !layout.current) {
      return;
    }
    layout.current.update(() => {
      for (const item of node.querySelectorAll<HTMLElement>("[data-item]")) {
        const show = category === "All" || item.dataset.category === category;
        item.style.display = show ? "" : "none";
      }
    });
  };

  return (
    <div className={`w-full max-w-4xl ${className ?? ""}`}>
      <div className="mb-5 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            aria-pressed={active === category}
            className={`h-9 cursor-pointer rounded-full border px-4 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500 ${
              active === category ? "border-blue-600 bg-blue-600 text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-2px_3px_rgb(0_0_0/0.06),0_2px_3px_rgb(15_23_42/0.09)]" : "bg-card text-muted-foreground hover:text-foreground"
            }`}
            key={category}
            onClick={() => filter(category)}
            type="button"
          >
            {category}
          </button>
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4" ref={root}>
        {photos.map((photo) => (
          <li className="group relative aspect-square overflow-hidden rounded-2xl shadow-md" data-category={photo.category} data-item key={photo.src}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={photo.title} className="size-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" src={photo.src} />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent p-3 text-sm font-medium text-white">
              {photo.title}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
