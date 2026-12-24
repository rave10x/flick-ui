"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export interface MenuItem {
  id: string;
  name: string;
  note: string;
  price: number;
  src?: string;
}

const ITEMS: MenuItem[] = [
  { id: "bowl", name: "Harvest bowl", note: "Roasted squash, farro", price: 12 },
  { id: "toast", name: "Ricotta toast", note: "Honey, thyme", price: 9 },
  { id: "pasta", name: "Lemon pasta", note: "Basil, parmesan", price: 14 },
  { id: "tart", name: "Berry tart", note: "Vanilla cream", price: 7 },
];

const TONES = ["from-amber-400 to-orange-600", "from-emerald-400 to-teal-600", "from-rose-400 to-red-600", "from-sky-400 to-blue-600"];

type Tab = "menu" | "cart" | "done";

const money = (value: number) => `$${value.toFixed(2)}`;

/** A phone with a small food-ordering app that really works: add dishes, review the cart, place the order. */
export default function PhoneMockup({ items = ITEMS }: { items?: MenuItem[] }) {
  const [tab, setTab] = useState<Tab>("menu");
  const [cart, setCart] = useState<Record<string, number>>({});
  const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const total = items.reduce((sum, item) => sum + item.price * (cart[item.id] ?? 0), 0);
  const change = (id: string, by: number) => setCart((current) => ({ ...current, [id]: Math.max(0, (current[id] ?? 0) + by) }));

  const Thumb = ({ item, index }: { item: MenuItem; index: number }) =>
    item.src ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img alt="" className="size-14 shrink-0 rounded-2xl object-cover" draggable={false} loading="lazy" src={item.src} />
    ) : (
      <div className={`size-14 shrink-0 rounded-2xl bg-gradient-to-br ${TONES[index % TONES.length]}`} />
    );

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:28px_28px] bg-slate-50 px-6 py-16 text-slate-900 sm:py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
        <div className="flex flex-col items-start gap-4">
          <p className="font-mono text-xs tracking-[0.18em] text-orange-600 uppercase">Interactive mock-up</p>
          <h2 className="text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.052em] text-balance">
            Order lunch on a phone that actually works
          </h2>
          <p className="max-w-md text-lg text-pretty text-slate-600">Add a dish, open the cart, change the quantities and place the order. Every tap is wired up.</p>
        </div>

        <div className="mx-auto w-[280px]">
          <div className="relative h-[570px] overflow-hidden rounded-[46px] border-[10px] border-slate-900 bg-white shadow-[0_40px_80px_-30px_rgb(15_23_42/0.55)]">
            <div className="absolute top-2 left-1/2 z-20 h-6 w-20 -translate-x-1/2 rounded-full bg-slate-900" />
            <div className="flex items-center justify-between px-6 pt-3 text-[11px] font-semibold">
              <span>9:41</span>
              <svg aria-hidden className="h-2.5 w-4" fill="currentColor" viewBox="0 0 16 10">
                <rect height="4" rx="1" width="3" x="0" y="6" />
                <rect height="6" rx="1" width="3" x="4.4" y="4" />
                <rect height="8" rx="1" width="3" x="8.8" y="2" />
                <rect height="10" rx="1" width="3" x="13" y="0" />
              </svg>
            </div>

            <div className="relative h-[calc(100%-5.5rem)]">
              <AnimatePresence initial={false} mode="popLayout">
                {tab === "menu" && (
                  <motion.div animate={{ opacity: 1, x: 0 }} className="absolute inset-0 px-4 pt-5" exit={{ opacity: 0, x: -30 }} initial={{ opacity: 0, x: -30 }} key="menu">
                    <p className="text-xs text-slate-500">Good afternoon</p>
                    <h3 className="text-xl font-semibold tracking-tight">Today&apos;s menu</h3>
                    <ul className="mt-4 flex flex-col gap-3">
                      {items.map((item, index) => (
                        <li className="flex items-center gap-3" key={item.id}>
                          <Thumb index={index} item={item} />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold">{item.name}</p>
                            <p className="truncate text-xs text-slate-500">{item.note}</p>
                            <p className="text-xs font-medium">{money(item.price)}</p>
                          </div>
                          <motion.button
                            aria-label={`Add ${item.name}`}
                            className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full bg-slate-900 text-lg leading-none text-white"
                            onClick={() => change(item.id, 1)}
                            type="button"
                            whileTap={{ scale: 0.85 }}
                          >
                            +
                          </motion.button>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
                {tab === "cart" && (
                  <motion.div animate={{ opacity: 1, x: 0 }} className="absolute inset-0 flex flex-col px-4 pt-5" exit={{ opacity: 0, x: 30 }} initial={{ opacity: 0, x: 30 }} key="cart">
                    <h3 className="text-xl font-semibold tracking-tight">Your order</h3>
                    {count === 0 ? (
                      <p className="mt-10 text-center text-sm text-slate-500">Nothing here yet. Add a dish from the menu.</p>
                    ) : (
                      <ul className="mt-4 flex flex-col gap-3">
                        {items.filter((item) => cart[item.id]).map((item) => (
                          <motion.li animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3" initial={{ opacity: 0, y: 10 }} key={item.id}>
                            <Thumb index={items.indexOf(item)} item={item} />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-semibold">{item.name}</p>
                              <p className="text-xs text-slate-500">{money(item.price * cart[item.id])}</p>
                            </div>
                            <div className="flex items-center gap-2 rounded-full border px-1 py-0.5 text-sm">
                              <button aria-label="Remove one" className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 grid size-6 cursor-pointer place-items-center" onClick={() => change(item.id, -1)} type="button">−</button>
                              <span className="w-3 text-center tabular-nums">{cart[item.id]}</span>
                              <button aria-label="Add one" className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 grid size-6 cursor-pointer place-items-center" onClick={() => change(item.id, 1)} type="button">+</button>
                            </div>
                          </motion.li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-auto pb-3">
                      <div className="mb-3 flex justify-between text-sm">
                        <span className="text-slate-500">Total</span>
                        <span className="font-semibold tabular-nums">{money(total)}</span>
                      </div>
                      <motion.button
                        className="h-11 w-full cursor-pointer rounded-full bg-orange-600 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
                        disabled={count === 0}
                        onClick={() => setTab("done")}
                        type="button"
                        whileTap={{ scale: 0.97 }}
                      >
                        Place order
                      </motion.button>
                    </div>
                  </motion.div>
                )}
                {tab === "done" && (
                  <motion.div animate={{ opacity: 1 }} className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center" exit={{ opacity: 0 }} initial={{ opacity: 0 }} key="done">
                    <svg className="size-20" viewBox="0 0 80 80">
                      <motion.circle animate={{ pathLength: 1 }} cx="40" cy="40" fill="none" initial={{ pathLength: 0 }} r="34" stroke="#16a34a" strokeWidth="5" transition={{ duration: 0.7 }} />
                      <motion.path animate={{ pathLength: 1 }} d="M25 41 L36 52 L56 29" fill="none" initial={{ pathLength: 0 }} stroke="#16a34a" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6" transition={{ delay: 0.55, duration: 0.45 }} />
                    </svg>
                    <h3 className="text-xl font-semibold tracking-tight">Order placed</h3>
                    <p className="text-sm text-slate-500">Ready in about 12 minutes.</p>
                    <button className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 mt-2 cursor-pointer text-sm font-medium text-orange-600" onClick={() => { setCart({}); setTab("menu"); }} type="button">
                      Start a new order
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <nav className="absolute inset-x-0 bottom-0 flex justify-around border-t bg-white px-8 pt-2 pb-5 text-[11px] font-medium">
              {(["menu", "cart"] as const).map((id) => (
                <button className={`relative cursor-pointer px-3 py-1 capitalize ${tab === id ? "text-slate-900" : "text-slate-400"}`} key={id} onClick={() => setTab(id)} type="button">
                  {id}
                  {id === "cart" && count > 0 && (
                    <motion.span animate={{ scale: 1 }} className="absolute -top-1 -right-1 grid size-4 place-items-center rounded-full bg-orange-600 text-[9px] text-white" initial={{ scale: 0 }} key={count} transition={{ damping: 10, stiffness: 400, type: "spring" }}>
                      {count}
                    </motion.span>
                  )}
                  {tab === id && <motion.span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-slate-900" layoutId="phone-tab" />}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
