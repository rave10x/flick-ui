"use client";

import { CheckIcon, PlusIcon, SearchIcon, SlidersHorizontalIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { DirectionalButton } from "@/components/ui/directional-button";
import { ElasticTabs } from "@/components/ui/elastic-tabs";
import { Odometer } from "@/components/ui/odometer";

export interface CatalogItem {
  category: string;
  id: string;
  image?: string;
  inStock?: boolean;
  name: string;
  price: number;
  protocols?: string[];
  sku: string;
  spec: string;
}

export interface CatalogGridProps {
  accentFillClassName?: string;
  accentIndicatorClassName?: string;
  accentTextClassName?: string;
  categories?: { label: string; value: string }[];
  currency?: string;
  items?: CatalogItem[];
  onAdd?: (item: CatalogItem) => void;
  onInspect?: (item: CatalogItem) => void;
  showSearch?: boolean;
  title?: string;
}

const DEFAULT_CATEGORIES = [
  { label: "All hardware", value: "all" },
  { label: "Compute", value: "compute" },
  { label: "Microcontrollers", value: "mcu" },
  { label: "Actuators", value: "actuators" },
  { label: "Sensors", value: "sensors" },
];

const DEFAULT_ITEMS: CatalogItem[] = [
  { category: "compute", id: "pi5-8g", inStock: true, name: "Raspberry Pi 5 — 8 GB", price: 80, sku: "RPI5-8G", spec: "Quad Cortex-A76 · PCIe 2.0" },
  { category: "mcu", id: "giga-r1", inStock: true, name: "Arduino GIGA R1 WiFi", price: 72, sku: "ABX00063", spec: "Dual-core STM32H7 · 76 GPIO" },
  { category: "actuators", id: "sts3215", inStock: true, name: "STS3215 Bus Servo", price: 24, sku: "ACT-3215", spec: "30 kg·cm · Magnetic encoder" },
  { category: "sensors", id: "tof-lidar", inStock: true, name: "360° ToF LiDAR Puck", price: 118, sku: "SNS-TOF12", spec: "12 m range · 4000 Hz sample" },
];

/** Filterable hardware catalog grid with elastic tabs, rolling prices, and tactile add-to-cart controls. */
export default function CatalogGrid({
  accentFillClassName = "bg-blue-600",
  accentIndicatorClassName = "bg-blue-600",
  accentTextClassName = "text-white",
  categories = DEFAULT_CATEGORIES,
  currency = "USD",
  items = DEFAULT_ITEMS,
  onAdd,
  onInspect,
  showSearch = false,
  title = "Bench inventory",
}: CatalogGridProps) {
  const [category, setCategory] = useState(categories[0]?.value ?? "all");
  const [query, setQuery] = useState("");
  const [recentlyAdded, setRecentlyAdded] = useState<string | null>(null);
  const reduceMotion = useReducedMotion() ?? false;

  const q = query.trim().toLowerCase();
  const visible = items.filter((item) => {
    const matchCategory = category === "all" || item.category === category;
    if (!matchCategory) return false;
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.sku.toLowerCase().includes(q) ||
      item.spec.toLowerCase().includes(q) ||
      (item.protocols ?? []).some((p) => p.toLowerCase().includes(q))
    );
  });
  const format = { currency, maximumFractionDigits: 0, style: "currency" } as const;

  const handleAdd = (item: CatalogItem) => {
    onAdd?.(item);
    setRecentlyAdded(item.id);
    window.setTimeout(() => {
      setRecentlyAdded((prev) => (prev === item.id ? null : prev));
    }, 1100);
  };

  return (
    <section className="mx-auto w-full max-w-[88rem] px-5 py-16 sm:px-6 lg:px-10">
      <div className="flex flex-col gap-5 border-b pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between lg:flex-col lg:items-start">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h2>
          {showSearch && (
            <label className="relative flex w-full items-center sm:w-72">
              <SearchIcon className="text-muted-foreground pointer-events-none absolute left-3 size-4" />
              <input
                aria-label="Filter hardware by SKU, board, or protocol"
                className="bg-card h-10 w-full rounded-xl border pr-3 pl-9 font-mono text-xs outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter SKU, I2C, CAN, Pi 5…"
                type="search"
                value={query}
              />
            </label>
          )}
        </div>
        <div className="max-w-full overflow-x-auto pb-1">
          <ElasticTabs
            className="border-b-0"
            defaultValue={category}
            indicatorClassName={accentIndicatorClassName}
            onValueChange={setCategory}
            tabs={categories}
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="bg-card mt-8 flex flex-col items-center justify-center gap-2 rounded-2xl border py-14 text-center">
          <p className="font-semibold">No matching hardware found</p>
          <p className="text-muted-foreground text-sm">Try another SKU, bus protocol, or reset the category filter.</p>
          <button
            className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 mt-2 cursor-pointer rounded-xl border px-4 py-2 text-xs font-semibold hover:bg-accent"
            onClick={() => {
              setQuery("");
              setCategory(categories[0]?.value ?? "all");
            }}
            type="button"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <motion.div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" layout={!reduceMotion}>
          <AnimatePresence mode="popLayout">
            {visible.map((item) => {
              const added = recentlyAdded === item.id;
              return (
                <motion.article
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-card group flex flex-col overflow-hidden rounded-2xl border shadow-sm motion-safe:transition-[translate,box-shadow] motion-safe:hover:-translate-y-1 hover:shadow-lg"
                  exit={{ opacity: 0, scale: 0.96 }}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
                  key={item.id}
                  layout={!reduceMotion}
                  transition={{ duration: 0.22 }}
                >
                  <div className="bg-muted/60 [background-image:radial-gradient(#64748b26_1px,transparent_1px)] [background-size:14px_14px] relative aspect-[4/3] overflow-hidden border-b">
                    {onInspect ? (
                      <button
                        aria-label={`Open datasheet and configure ${item.name}`}
                        className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 block size-full cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                        onClick={() => onInspect(item)}
                        type="button"
                      >
                        {item.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            alt={item.name}
                            className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            loading="lazy"
                            src={item.image}
                          />
                        ) : (
                          <div className="text-muted-foreground grid size-full place-items-center font-mono text-xs">
                            {item.sku}
                          </div>
                        )}
                      </button>
                    ) : item.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        alt={item.name}
                        className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        loading="lazy"
                        src={item.image}
                      />
                    ) : (
                      <div className="text-muted-foreground grid size-full place-items-center font-mono text-xs">
                        {item.sku}
                      </div>
                    )}
                    <span className="bg-background/90 text-foreground pointer-events-none absolute top-3 left-3 rounded-md border px-2 py-0.5 font-mono text-[11px] backdrop-blur-sm">
                      {item.sku}
                    </span>
                    {onInspect && (
                      <button
                        className="bg-background/90 text-foreground hover:bg-background absolute right-3 bottom-3 inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium backdrop-blur-sm transition-transform hover:-translate-y-0.5"
                        onClick={() => onInspect(item)}
                        type="button"
                      >
                        <SlidersHorizontalIcon className="size-3" />
                        Configure
                      </button>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-lg font-semibold tracking-tight text-balance">
                          {onInspect ? (
                            <button
                              className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 cursor-pointer text-left hover:underline"
                              onClick={() => onInspect(item)}
                              type="button"
                            >
                              {item.name}
                            </button>
                          ) : (
                            item.name
                          )}
                        </h3>
                        <p className="text-muted-foreground mt-1 font-mono text-xs">{item.spec}</p>
                      </div>
                      <Odometer className="shrink-0 font-mono text-xl font-semibold tracking-tight" format={format} value={item.price} />
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                      <span className="text-muted-foreground inline-flex items-center gap-1.5 font-mono text-xs">
                        <span className={`size-1.5 rounded-full ${item.inStock === false ? "bg-amber-500" : "bg-emerald-500"}`} />
                        {item.inStock === false ? "Backorder" : "In stock"}
                      </span>
                      <DirectionalButton
                        activeTextClassName={accentTextClassName}
                        className="h-10 rounded-xl px-4 text-xs"
                        fillClassName={accentFillClassName}
                        onClick={() => handleAdd(item)}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          {added ? <CheckIcon className="size-3.5" /> : <PlusIcon className="size-3.5" />}
                          {added ? "Added" : "Add to cart"}
                        </span>
                      </DirectionalButton>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
