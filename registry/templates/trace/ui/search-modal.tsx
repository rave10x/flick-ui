"use client";

import { ArrowUpRight, MagnifyingGlass, X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useCart } from "./cart-context";
import { CATALOG } from "./site";

export function SearchModal() {
  const { searchOpen, setActiveProduct, setSearchOpen } = useCart();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen, setSearchOpen]);

  const q = query.trim().toLowerCase();
  const results = CATALOG.filter(
    (item) =>
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.sku.toLowerCase().includes(q) ||
      item.spec.toLowerCase().includes(q) ||
      (item.protocols ?? []).some((p) => p.toLowerCase().includes(q))
  );

  return (
    <AnimatePresence>
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24">
          <motion.div
            animate={{ opacity: 1 }}
            aria-hidden="true"
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
          />

          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            aria-label="Search hardware catalog"
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl"
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            role="dialog"
            transition={{ duration: 0.16 }}
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <MagnifyingGlass className="shrink-0 text-muted-foreground" size={18} />
              <input
                aria-label="Search SKU, board name, or interface protocol"
                autoFocus
                className="h-9 min-w-0 flex-1 bg-transparent font-mono text-sm outline-none placeholder:text-muted-foreground"
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type SKU, Pi 5, STM32, I2C, CAN, LiDAR…"
                value={query}
              />
              <button
                aria-label="Close search"
                className="grid size-8 cursor-pointer place-items-center rounded-lg border border-border bg-surface text-foreground"
                onClick={() => setSearchOpen(false)}
                type="button"
              >
                <X size={15} />
              </button>
            </div>

            <div className="max-h-[24rem] overflow-y-auto p-2">
              {results.length === 0 ? (
                <p className="py-10 text-center text-sm text-muted-foreground">No hardware matching &ldquo;{query}&rdquo;.</p>
              ) : (
                <ul className="flex flex-col gap-1">
                  {results.map((item) => (
                    <li key={item.id}>
                      <button
                        className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-surface"
                        onClick={() => {
                          setSearchOpen(false);
                          setActiveProduct(item);
                        }}
                        type="button"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          {item.image && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img alt="" className="size-11 shrink-0 rounded-lg border border-border object-cover" src={item.image} />
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[11px] text-spark-text">{item.sku}</span>
                              <span className="truncate text-sm font-semibold">{item.name}</span>
                            </div>
                            <p className="truncate font-mono text-xs text-muted-foreground">{item.spec}</p>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="font-mono text-sm font-semibold">${item.price}</span>
                          <ArrowUpRight className="text-muted-foreground" size={14} />
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
