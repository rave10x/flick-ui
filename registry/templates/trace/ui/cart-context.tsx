"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { CATALOG, type ProductDetail } from "./site";

export interface CartLine {
  id: string;
  image?: string;
  name: string;
  price: number;
  qty: number;
  sku: string;
}

interface CartContextValue {
  activeProduct: ProductDetail | null;
  addItem: (item: Omit<CartLine, "qty">) => void;
  clear: () => void;
  count: number;
  drawerOpen: boolean;
  items: CartLine[];
  lastTrackingCode: string | undefined;
  openProductById: (id: string) => void;
  searchOpen: boolean;
  setActiveProduct: (product: ProductDetail | null) => void;
  setDrawerOpen: (open: boolean) => void;
  setLastTrackingCode: (code: string) => void;
  setQty: (id: string, qty: number) => void;
  setSearchOpen: (open: boolean) => void;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

const INITIAL_ITEMS: CartLine[] = [
  {
    id: "pi5-8g",
    name: "Raspberry Pi 5 (8 GB RAM)",
    price: 84,
    qty: 1,
    sku: "RPI5-8G",
  },
];

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>(INITIAL_ITEMS);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<ProductDetail | null>(null);
  const [lastTrackingCode, setLastTrackingCode] = useState<string | undefined>(undefined);

  const addItem = useCallback((item: Omit<CartLine, "qty">) => {
    setItems((prev) => {
      const existing = prev.find((line) => line.sku === item.sku);
      if (existing) {
        return prev.map((line) =>
          line.sku === item.sku ? { ...line, qty: Math.min(25, line.qty + 1) } : line
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  }, []);

  const setQty = useCallback((sku: string, qty: number) => {
    setItems((prev) =>
      qty <= 0 ? prev.filter((line) => line.sku !== sku) : prev.map((line) => (line.sku === sku ? { ...line, qty } : line))
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const openProductById = useCallback((id: string) => {
    const match = CATALOG.find((p) => p.id === id);
    if (match) setActiveProduct(match);
  }, []);

  const value = useMemo(() => {
    const count = items.reduce((sum, line) => sum + line.qty, 0);
    const subtotal = items.reduce((sum, line) => sum + line.price * line.qty, 0);
    return {
      activeProduct,
      addItem,
      clear,
      count,
      drawerOpen,
      items,
      lastTrackingCode,
      openProductById,
      searchOpen,
      setActiveProduct,
      setDrawerOpen,
      setLastTrackingCode,
      setQty,
      setSearchOpen,
      subtotal,
    };
  }, [activeProduct, addItem, clear, drawerOpen, items, lastTrackingCode, openProductById, searchOpen, setQty]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
