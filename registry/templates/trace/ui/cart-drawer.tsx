"use client";

import { ArrowRight, CheckCircle, Minus, Plus, Tag, Trash, X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Odometer } from "@/components/ui/odometer";
import { SlideToConfirm } from "@/components/ui/slide-to-confirm";
import { useCart } from "./cart-context";
import { SITE } from "./site";

const CURRENCY = { currency: "USD", maximumFractionDigits: 0, style: "currency" } as const;

export function CartDrawer() {
  const { clear, drawerOpen, items, setDrawerOpen, setLastTrackingCode, setQty, subtotal } = useCart();
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");
  const [expressShipping, setExpressShipping] = useState(false);
  const [orderCode, setOrderCode] = useState<string | null>(null);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drawerOpen, setDrawerOpen]);

  const discount = promoApplied ? Math.round(subtotal * 0.15) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = items.length === 0 ? 0 : expressShipping ? 18 : afterDiscount >= 120 ? 0 : 12;
  const total = afterDiscount + shipping;

  const applyPromo = () => {
    if (promoInput.trim().toUpperCase() === SITE.promoCode) {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoApplied(false);
      setPromoError(`Use ${SITE.promoCode} for 15% academic/lab discount.`);
    }
  };

  const handleConfirm = () => {
    const code = `TRC-${Math.floor(1000 + Math.random() * 8999)}`;
    setOrderCode(code);
    setLastTrackingCode(code);
    window.setTimeout(() => {
      clear();
      setPromoApplied(false);
      setPromoInput("");
    }, 900);
  };

  const jumpToTracker = () => {
    setOrderCode(null);
    setDrawerOpen(false);
    document.getElementById("track")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            animate={{ opacity: 1 }}
            aria-hidden="true"
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={() => {
              setOrderCode(null);
              setDrawerOpen(false);
            }}
          />

          <motion.aside
            animate={{ x: 0 }}
            aria-label="Bench hardware cart"
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border bg-card text-foreground shadow-2xl"
            exit={{ x: "100%" }}
            initial={{ x: "100%" }}
            role="dialog"
            transition={{ damping: 32, stiffness: 320, type: "spring" }}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <h2 className="tr-display text-lg">Bench order</h2>
                <p className="font-mono text-xs text-muted-foreground">ESD-bagged · Ships before 16:00</p>
              </div>
              <button
                aria-label="Close bench order"
                className="grid size-9 cursor-pointer place-items-center rounded-xl border border-border bg-surface text-foreground"
                onClick={() => {
                  setOrderCode(null);
                  setDrawerOpen(false);
                }}
                type="button"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {orderCode ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                  <span className="grid size-12 place-items-center rounded-2xl bg-spark text-spark-ink">
                    <CheckCircle size={26} weight="bold" />
                  </span>
                  <p className="tr-display text-2xl">Pick ticket queued</p>
                  <p className="rounded-lg border border-border bg-surface px-3 py-1 font-mono text-sm font-semibold">
                    {orderCode}
                  </p>
                  <p className="max-w-xs text-sm text-muted-foreground">
                    Your parts list has been routed to the ESD packing bench. Watch the route live on our tracker below.
                  </p>
                  <div className="mt-2 flex flex-wrap justify-center gap-2">
                    <button
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-spark px-4 py-2 text-sm font-semibold text-spark-ink"
                      onClick={jumpToTracker}
                      type="button"
                    >
                      Track {orderCode}
                      <ArrowRight size={15} weight="bold" />
                    </button>
                    <button
                      className="cursor-pointer rounded-xl border border-border px-4 py-2 text-sm font-semibold hover:bg-surface"
                      onClick={() => {
                        setOrderCode(null);
                        setDrawerOpen(false);
                      }}
                      type="button"
                    >
                      Continue shopping
                    </button>
                  </div>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
                  <p className="font-semibold">Your bench tray is empty</p>
                  <p className="max-w-xs text-sm text-muted-foreground">
                    Add a Raspberry Pi, Arduino controller, or matched robot stack from the catalog.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <ul className="flex flex-col gap-3">
                    {items.map((line) => (
                      <li className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface/70 p-3.5" key={line.sku}>
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] text-muted-foreground">{line.sku}</p>
                          <p className="truncate text-sm font-semibold">{line.name}</p>
                          <p className="mt-0.5 font-mono text-xs text-spark-text">${line.price} each</p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <div className="flex items-center rounded-xl border border-border bg-card p-0.5">
                            <button
                              aria-label={`Decrease quantity of ${line.name}`}
                              className="grid size-7 cursor-pointer place-items-center rounded-lg hover:bg-surface"
                              onClick={() => setQty(line.sku, line.qty - 1)}
                              type="button"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="w-7 text-center font-mono text-xs tabular-nums">{line.qty}</span>
                            <button
                              aria-label={`Increase quantity of ${line.name}`}
                              className="grid size-7 cursor-pointer place-items-center rounded-lg hover:bg-surface"
                              onClick={() => setQty(line.sku, line.qty + 1)}
                              type="button"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <button
                            aria-label={`Remove ${line.name}`}
                            className="grid size-8 cursor-pointer place-items-center rounded-xl text-muted-foreground hover:bg-surface hover:text-foreground"
                            onClick={() => setQty(line.sku, 0)}
                            type="button"
                          >
                            <Trash size={15} />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-2 border-t border-border pt-4">
                    <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground" htmlFor="trace-promo">
                      Academic / lab code (try LAB15)
                    </label>
                    <div className="flex gap-2">
                      <input
                        className="h-10 min-w-0 flex-1 rounded-xl border border-border bg-surface/50 px-3 font-mono text-xs uppercase outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        id="trace-promo"
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="LAB15"
                        value={promoInput}
                      />
                      <button
                        className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 text-xs font-semibold hover:bg-card"
                        onClick={applyPromo}
                        type="button"
                      >
                        <Tag size={14} />
                        Apply
                      </button>
                    </div>
                    {promoError && <p className="font-mono text-xs text-red-600 dark:text-red-400">{promoError}</p>}
                    {promoApplied && <p className="font-mono text-xs text-spark-text">LAB15 applied (-15%)</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { express: false, label: "ESD Ground", note: afterDiscount >= 120 ? "Free" : "$12" },
                      { express: true, label: "Next-Day Air", note: "$18" },
                    ].map((opt) => (
                      <button
                        aria-pressed={expressShipping === opt.express}
                        className={`cursor-pointer rounded-xl border p-2.5 text-left transition-colors ${
                          expressShipping === opt.express ? "border-spark bg-spark/10" : "border-border bg-surface/50"
                        }`}
                        key={opt.label}
                        onClick={() => setExpressShipping(opt.express)}
                        type="button"
                      >
                        <span className="block text-xs font-semibold">{opt.label}</span>
                        <span className="block font-mono text-[11px] text-muted-foreground">{opt.note}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {items.length > 0 && !orderCode && (
              <div className="space-y-4 border-t border-border bg-surface/50 p-5">
                <div className="space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Parts subtotal</span>
                    <span>${subtotal}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-spark-text">
                      <span>Lab discount (LAB15)</span>
                      <span>-${discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-muted-foreground">
                    <span>ESD shipping</span>
                    <span>{shipping === 0 ? "Free" : `$${shipping}`}</span>
                  </div>
                </div>

                <div className="flex items-baseline justify-between border-t border-border pt-3">
                  <span className="text-sm font-medium">Total</span>
                  <Odometer className="tr-display font-mono text-3xl" format={CURRENCY} value={total} />
                </div>

                <SlideToConfirm
                  className="max-w-none border-border bg-card"
                  confirmFillClassName="bg-spark"
                  fillClassName="bg-spark"
                  handleClassName="bg-background text-foreground border border-border"
                  label="Slide to dispatch order"
                  onConfirm={handleConfirm}
                  successLabel="Order queued"
                />
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
