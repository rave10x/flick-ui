"use client";

import { useState } from "react";

import { CartQuantityStepper } from "@/registry/flick/cart-quantity-stepper";
import { Odometer } from "@/registry/flick/odometer";
import { ShippingProgressBar } from "@/registry/flick/shipping-progress-bar";
import { SlideToConfirm } from "@/registry/flick/slide-to-confirm";
import { toast } from "@/registry/flick/toast";

interface BagItem {
  id: string;
  image: string;
  price: number;
  qty: number;
  title: string;
  variant: string;
}

const INITIAL_ITEMS: BagItem[] = [
  {
    id: "kanso-anc",
    image: "/hero/stack-01.jpg",
    price: 115,
    qty: 1,
    title: "Kanso Studio ANC Headphones",
    variant: "Obsidian · One Size",
  },
  {
    id: "card-wallet",
    image: "/demo/travel-09.jpg",
    price: 75,
    qty: 1,
    title: "Bridle Slim Card Wallet",
    variant: "Chestnut · Standard",
  },
];

export default function CommerceCartDrawer() {
  const [items, setItems] = useState<BagItem[]>(INITIAL_ITEMS);
  const [promo, setPromo] = useState("");
  const [discountPct, setDiscountPct] = useState(0);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = Math.round((subtotal * discountPct) / 100);
  const total = Math.max(0, subtotal - discount);

  return (
    <div className="@container bg-card mx-auto w-full max-w-md space-y-5 rounded-2xl border p-4 shadow-sm @md:p-5">
      <div className="flex items-center justify-between border-b pb-3">
        <h3 className="text-base font-semibold tracking-tight">Shopping Bag</h3>
        <span className="text-muted-foreground font-mono text-xs tabular-nums">
          {items.reduce((s, i) => s + i.qty, 0)} items
        </span>
      </div>

      <ShippingProgressBar subtotal={total} threshold={150} />

      <div className="divide-y">
        {items.map((item) => (
          <div className="flex items-center gap-3 py-3.5" key={item.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={item.title}
              className="size-14 shrink-0 rounded-xl border object-cover"
              src={item.image}
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{item.title}</p>
              <p className="text-muted-foreground text-xs">{item.variant}</p>
              <p className="mt-0.5 font-mono text-xs tabular-nums">${item.price}</p>
            </div>
            <CartQuantityStepper
              min={1}
              onChange={(nextQty) =>
                setItems((prev) =>
                  prev.map((x) => (x.id === item.id ? { ...x, qty: nextQty } : x))
                )
              }
              onRemove={() =>
                setItems((prev) => prev.filter((x) => x.id !== item.id))
              }
              value={item.qty}
            />
          </div>
        ))}
      </div>

      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (promo.trim().toUpperCase() === "ATELIER15") {
            setDiscountPct(15);
            toast.success("15% studio discount applied");
          } else {
            toast.error("Try code ATELIER15");
          }
        }}
      >
        <input
          className="bg-background h-9 min-w-0 flex-1 rounded-lg border px-3 text-xs outline-none focus:ring-2 focus:ring-ring"
          onChange={(e) => setPromo(e.target.value)}
          placeholder="Promo code (ATELIER15)"
          value={promo}
        />
        <button
          className="hover:bg-accent h-9 shrink-0 cursor-pointer rounded-lg border px-3 text-xs font-medium"
          type="submit"
        >
          Apply
        </button>
      </form>

      <div className="flex items-baseline justify-between border-t pt-3">
        <span className="text-muted-foreground text-sm">Order total</span>
        <div className="flex items-baseline gap-0.5 font-mono text-xl font-semibold">
          <span>$</span>
          <Odometer value={total} />
        </div>
      </div>

      <SlideToConfirm
        label={`Slide to pay $${total}`}
        onConfirm={() => toast.success("Order confirmed")}
        successLabel="Order placed"
      />
    </div>
  );
}
