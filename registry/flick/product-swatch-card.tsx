"use client";

import { CheckIcon, HeartIcon, SparklesIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";

export interface ProductSwatchColor {
  name: string;
  hex: string;
  image?: string;
}

export interface ProductSwatchCardProps {
  badge?: string;
  className?: string;
  colors?: ProductSwatchColor[];
  compareAtPrice?: number;
  currency?: string;
  image: string;
  onQuickAdd?: (color: string, size?: string) => void;
  onWishlistToggle?: (wished: boolean) => void;
  price: number;
  secondaryImage?: string;
  sizes?: string[];
  subtitle?: string;
  title: string;
}

/**
 * Editorial product card with iris-reveal colorway switching,
 * hover size micro-bar, wishlist spring pop, and receipt-stamp add confirmation.
 */
export const ProductSwatchCard = ({
  badge,
  className,
  colors = [],
  compareAtPrice,
  currency = "$",
  image,
  onQuickAdd,
  onWishlistToggle,
  price,
  secondaryImage,
  sizes = ["S", "M", "L", "XL"],
  subtitle,
  title,
}: ProductSwatchCardProps) => {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [selectedColor, setSelectedColor] = useState(colors[0]?.name ?? "Default");
  const [selectedSize, setSelectedSize] = useState(sizes[1] ?? sizes[0] ?? "M");
  const [wished, setWished] = useState(false);
  const [added, setAdded] = useState(false);
  const [irisKey, setIrisKey] = useState(0);

  const activeColorObj = colors.find((c) => c.name === selectedColor);
  const primarySrc = activeColorObj?.image ?? image;
  const swapSrc = secondaryImage ?? primarySrc;
  const hasDiscount = compareAtPrice !== undefined && compareAtPrice > price;

  const handleColorPick = (name: string) => {
    if (name === selectedColor) return;
    setSelectedColor(name);
    setIrisKey((k) => k + 1);
  };

  const handleAdd = (sizeOverride?: string) => {
    const chosenSize = sizeOverride ?? selectedSize;
    if (sizeOverride) setSelectedSize(sizeOverride);
    setAdded(true);
    onQuickAdd?.(selectedColor, chosenSize);
    window.setTimeout(() => setAdded(false), 1300);
  };

  return (
    <article
      className={cn(
        "bg-card group flex w-full max-w-[320px] flex-col gap-4 rounded-3xl border p-3 shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)] transition-colors hover:border-foreground/25",
        className
      )}
    >
      <div
        className="bg-muted relative aspect-square overflow-hidden rounded-2xl"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.img
            alt={title}
            animate={{
              clipPath: "circle(140% at 50% 85%)",
              opacity: 1,
            }}
            className={cn(
              "size-full object-cover transition-transform duration-500 ease-out",
              hovered && swapSrc !== primarySrc
                ? "scale-[1.03] opacity-0"
                : "group-hover:scale-[1.04]"
            )}
            initial={
              reduceMotion || irisKey === 0
                ? false
                : { clipPath: "circle(0% at 50% 85%)", opacity: 0.9 }
            }
            key={`${primarySrc}-${irisKey}`}
            src={primarySrc}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>

        {swapSrc !== primarySrc && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            alt={`${title} alternate view`}
            className={cn(
              "pointer-events-none absolute inset-0 size-full object-cover transition-all duration-500 ease-out",
              hovered ? "scale-[1.03] opacity-100" : "opacity-0"
            )}
            src={swapSrc}
          />
        )}

        {badge && (
          <span className="bg-background/85 text-foreground pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium backdrop-blur-xs">
            <SparklesIcon className="size-2.5 text-blue-500" />
            {badge}
          </span>
        )}

        {/* Wishlist Heart with spring burst */}
        <motion.button
          aria-label={wished ? "Remove from wishlist" : "Save to wishlist"}
          className="bg-background/80 shadow-sm hover:bg-background absolute top-3 right-3 inline-flex size-8 cursor-pointer items-center justify-center rounded-full border backdrop-blur-xs transition-colors"
          onClick={() => {
            const next = !wished;
            setWished(next);
            onWishlistToggle?.(next);
          }}
          type="button"
          whileTap={reduceMotion ? undefined : { scale: 0.8 }}
        >
          <motion.span
            animate={wished && !reduceMotion ? { scale: [1, 1.35, 1] } : { scale: 1 }}
            transition={{ duration: 0.28 }}
          >
            <HeartIcon
              className={cn(
                "size-4 transition-colors",
                wished ? "fill-red-500 text-red-500" : "text-foreground/80"
              )}
            />
          </motion.span>
        </motion.button>

        {/* Quick-Size Micro-Bar on Hover */}
        {sizes.length > 0 && (
          <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 translate-y-2 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
            <div className="bg-background/90 flex items-center justify-between gap-1 rounded-xl border p-1 shadow-lg backdrop-blur-md">
              {sizes.map((s) => (
                <button
                  className={cn(
                    "flex-1 cursor-pointer rounded-lg py-1 font-mono text-[10px] font-semibold transition-colors",
                    selectedSize === s
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                  key={s}
                  onClick={() => handleAdd(s)}
                  title={`Quick add size ${s}`}
                  type="button"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold tracking-tight">{title}</h3>
          {colors.length > 0 && (
            <div className="flex items-center gap-1.5">
              {colors.map((c) => (
                <button
                  aria-label={`Select ${c.name}`}
                  aria-pressed={selectedColor === c.name}
                  className={cn(
                    "size-5 cursor-pointer rounded-full border transition-transform hover:scale-110",
                    selectedColor === c.name && "ring-foreground ring-1 ring-offset-2"
                  )}
                  key={c.name}
                  onClick={() => handleColorPick(c.name)}
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                  type="button"
                />
              ))}
            </div>
          )}
        </div>

        {subtitle && (
          <p className="text-muted-foreground line-clamp-2 text-xs leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 pt-1">
        <div className="flex items-baseline gap-2 font-mono tabular-nums">
          <span className="text-lg font-semibold">
            {currency}
            {price.toFixed(2)}
          </span>
          {hasDiscount && (
            <span className="text-muted-foreground text-xs line-through">
              {currency}
              {compareAtPrice.toFixed(2)}
            </span>
          )}
        </div>

        <motion.button
          className={cn(
            "relative inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 overflow-hidden rounded-lg px-4 text-xs font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
            added
              ? "bg-emerald-600 text-white"
              : "bg-foreground text-background hover:opacity-90"
          )}
          onClick={() => handleAdd()}
          type="button"
          whileTap={reduceMotion ? undefined : { scale: 0.95 }}
        >
          <AnimatePresence initial={false} mode="wait">
            {added ? (
              <motion.span
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-1"
                exit={{ opacity: 0, y: -6 }}
                initial={{ opacity: 0, y: 6 }}
                key="added"
                transition={{ duration: 0.16 }}
              >
                <CheckIcon className="size-3.5 stroke-[2.5]" />
                Added · {selectedSize}
              </motion.span>
            ) : (
              <motion.span
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                initial={{ opacity: 0, y: 6 }}
                key="add"
                transition={{ duration: 0.16 }}
              >
                Add to Cart
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </article>
  );
};
