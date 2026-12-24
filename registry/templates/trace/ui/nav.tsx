"use client";

import { List, MagnifyingGlass, ShoppingBag, X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Odometer } from "@/components/ui/odometer";
import { useCart } from "./cart-context";
import { Container, Logo } from "./fx";
import { NAV } from "./site";
import { ThemeToggle } from "./theme-toggle";

export function Nav() {
  const { count, setDrawerOpen, setSearchOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearchOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-3 md:h-[72px]">
        <a aria-label="Trace Hardware home" className="shrink-0" href="#top">
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => (
            <a
              className="whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            aria-label="Search parts and SKUs"
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-border bg-card px-3 text-xs text-muted-foreground transition-colors hover:text-foreground"
            onClick={() => setSearchOpen(true)}
            type="button"
          >
            <MagnifyingGlass size={15} weight="bold" />
            <span className="hidden sm:inline">Search SKUs</span>
            <kbd className="hidden rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-foreground md:inline">
              ⌘K
            </kbd>
          </button>

          <ThemeToggle />

          <button
            aria-label={`Open bench cart (${count} items)`}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-foreground px-3.5 text-sm font-semibold text-background transition-transform hover:-translate-y-px active:scale-[0.98]"
            onClick={() => setDrawerOpen(true)}
            type="button"
          >
            <ShoppingBag size={17} weight="bold" />
            <span className="hidden sm:inline">Bench</span>
            <span className="inline-flex min-w-5 items-center justify-center rounded-md bg-spark px-1.5 py-0.5 font-mono text-xs text-spark-ink">
              <Odometer format={{ maximumFractionDigits: 0 }} value={count} />
            </span>
          </button>

          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="grid size-10 cursor-pointer place-items-center rounded-xl border border-border bg-card text-foreground lg:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            type="button"
          >
            {menuOpen ? <X size={18} /> : <List size={18} />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            animate={{ height: "auto", opacity: 1 }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
            exit={{ height: 0, opacity: 0 }}
            initial={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Container className="flex flex-col gap-1 py-4">
              {NAV.map((item) => (
                <a
                  className="rounded-xl px-3 py-2.5 text-base font-medium text-foreground transition-colors hover:bg-surface"
                  href={item.href}
                  key={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
