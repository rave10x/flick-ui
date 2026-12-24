"use client";

import { Check, Plus, X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { DirectionalButton } from "@/components/ui/directional-button";
import { Loupe } from "@/components/ui/loupe";
import { Odometer } from "@/components/ui/odometer";
import { useCart } from "./cart-context";
import type { ProductDetail } from "./site";

const CURRENCY = { currency: "USD", maximumFractionDigits: 0, style: "currency" } as const;

function ProductConfigurator({
  onClose,
  product,
}: {
  onClose: () => void;
  product: ProductDetail;
}) {
  const { addItem, setDrawerOpen } = useCart();
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? "");
  const [preSoldered, setPreSoldered] = useState(true);
  const [added, setAdded] = useState(false);

  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const unitPrice = (variant?.price ?? product.price) + (preSoldered ? 0 : 0);
  const configuredSku = `${product.sku}-${variant?.skuSuffix ?? "STD"}`;

  const handleAdd = () => {
    addItem({
      id: product.id,
      image: product.image,
      name: `${product.name} (${variant?.label ?? "Standard"})`,
      price: unitPrice,
      sku: configuredSku,
    });
    setAdded(true);
    window.setTimeout(() => {
      onClose();
      setDrawerOpen(true);
    }, 380);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <div className="min-w-0">
          <p className="font-mono text-xs text-spark-text">{configuredSku}</p>
          <h2 className="tr-display truncate text-xl">{product.name}</h2>
        </div>
        <button
          aria-label="Close datasheet"
          className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-border bg-surface text-foreground"
          onClick={onClose}
          type="button"
        >
          <X size={16} />
        </button>
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto p-5">
        {product.image && (
          <div>
            <Loupe
              alt={product.name}
              className="border-border bg-surface"
              size={140}
              src={product.image}
              zoom={2.4}
            />
            <p className="mt-2 font-mono text-[11px] text-muted-foreground">
              Move cursor over photo for 2.4× optical inspection · {product.stockCount} units tested in tray
            </p>
          </div>
        )}

        <p className="text-sm leading-relaxed text-muted-foreground">{product.summary}</p>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Configuration</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {product.variants.map((v) => {
              const selected = v.id === variant?.id;
              return (
                <button
                  aria-pressed={selected}
                  className={`cursor-pointer rounded-xl border p-3 text-left transition-colors ${
                    selected ? "border-spark bg-spark/10 text-foreground" : "border-border bg-surface/60 hover:bg-surface"
                  }`}
                  key={v.id}
                  onClick={() => {
                    setVariantId(v.id);
                    setAdded(false);
                  }}
                  type="button"
                >
                  <span className="block text-sm font-semibold">{v.label}</span>
                  <span className="mt-0.5 block font-mono text-xs text-muted-foreground">${v.price}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Header prep</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {[
              { id: true, label: "Pre-soldered pins" },
              { id: false, label: "Loose headers in bag" },
            ].map((opt) => (
              <button
                aria-pressed={preSoldered === opt.id}
                className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                  preSoldered === opt.id
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-surface/60 text-foreground hover:bg-surface"
                }`}
                key={String(opt.id)}
                onClick={() => setPreSoldered(opt.id)}
                type="button"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Electrical &amp; mechanical</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {product.specsTable.map((row) => (
              <div className="rounded-xl border border-border bg-surface/50 px-3 py-2.5" key={row.label}>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">{row.label}</p>
                <p className="mt-0.5 font-mono text-xs font-medium text-foreground">{row.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-border bg-surface/60 p-5">
        <div>
          <p className="font-mono text-[11px] text-muted-foreground">Configured price</p>
          <Odometer className="tr-display font-mono text-3xl" format={CURRENCY} value={unitPrice} />
        </div>
        <DirectionalButton
          activeTextClassName="text-spark-ink"
          className="h-12 flex-1 rounded-xl text-sm"
          fillClassName="bg-spark"
          onClick={handleAdd}
        >
          <span className="inline-flex items-center gap-2">
            {added ? <Check size={16} weight="bold" /> : <Plus size={16} weight="bold" />}
            {added ? "Added to bench" : "Add configured part"}
          </span>
        </DirectionalButton>
      </div>
    </div>
  );
}

export function ProductSheet() {
  const { activeProduct, setActiveProduct } = useCart();

  useEffect(() => {
    if (!activeProduct) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProduct(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeProduct, setActiveProduct]);

  return (
    <AnimatePresence>
      {activeProduct && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            animate={{ opacity: 1 }}
            aria-hidden="true"
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={() => setActiveProduct(null)}
          />
          <motion.aside
            animate={{ x: 0 }}
            aria-label={`${activeProduct.name} datasheet`}
            className="relative z-10 h-full w-full max-w-lg border-l border-border bg-card text-foreground shadow-2xl"
            exit={{ x: "100%" }}
            initial={{ x: "100%" }}
            role="dialog"
            transition={{ damping: 32, stiffness: 320, type: "spring" }}
          >
            <ProductConfigurator key={activeProduct.id} onClose={() => setActiveProduct(null)} product={activeProduct} />
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
