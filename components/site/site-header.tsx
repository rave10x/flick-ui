"use client";

import { ArrowRightIcon, MenuIcon, XIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

import { SearchPalette } from "@/components/site/search-palette";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { cn } from "@/lib/utils";
import { DirectionalButton } from "@/registry/flick/directional-button";

const NAV = [
  { href: "/components/flik-stack", label: "Components", match: "/components" },
  { href: "/blocks", label: "Blocks", match: "/blocks" },
  { href: "/illustrations", label: "Illustrations", match: "/illustrations" },
  { href: "/templates", label: "Templates", match: "/templates" },
];

const NAV_SPRING = { damping: 32, mass: 0.65, stiffness: 420, type: "spring" } as const;

const Mark = () => (
  <motion.span
    className="relative inline-flex size-7 items-center justify-center rounded-lg shadow-[0_2px_8px_-2px_rgba(56,107,255,0.4)]"
    transition={NAV_SPRING}
    whileHover={{ scale: 1.04 }}
    whileTap={{ scale: 0.96 }}
  >
    <svg aria-hidden className="size-7" viewBox="0 0 24 24">
      <rect fill="#386BFF" height="24" rx="7" width="24" />
      <path d="M7 6h9M7 12h6M7 18h3" stroke="white" strokeLinecap="round" strokeWidth="2.2" />
    </svg>
  </motion.span>
);

export const SiteHeader = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [hovered, setHovered] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const activeNav = NAV.find((item) => pathname.startsWith(item.match))?.href ?? null;
  const pillTarget = hovered ?? activeNav;

  return (
    <header className="bg-background/85 sticky top-0 z-40 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6">
        <div className="flex min-w-0 items-center gap-6 lg:gap-8">
          <Link
            className="group flex shrink-0 items-center gap-2.5 text-base font-semibold tracking-tight sm:text-lg"
            href="/"
            onClick={() => setMenuOpen(false)}
          >
            <Mark />
            <span>Flick UI</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="bg-muted/45 relative hidden items-center gap-0.5 rounded-full border p-1 lg:flex"
            onPointerLeave={() => setHovered(null)}
          >
            {NAV.map((item) => {
              const isHighlighted = pillTarget === item.href;
              const isCurrent = activeNav === item.href;
              return (
                <Link
                  className={cn(
                    "relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                    isCurrent || isHighlighted
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                  href={item.href}
                  key={item.href}
                  onPointerEnter={() => setHovered(item.href)}
                >
                  {isHighlighted && (
                    <motion.span
                      className="bg-background absolute inset-0 -z-10 rounded-full border shadow-xs"
                      layoutId="site-header-nav-pill"
                      transition={NAV_SPRING}
                    />
                  )}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <SearchPalette />
          <ThemeToggle />

          <DirectionalButton
            activeTextClassName="text-white"
            className="bg-foreground text-background hidden h-9 rounded-full border-0 px-4 text-xs font-semibold sm:inline-flex"
            fillClassName="bg-[#386BFF]"
            onClick={() => router.push("/components/flik-stack")}
          >
            <span className="group/cta inline-flex items-center gap-1.5">
              Get started
              <ArrowRightIcon className="size-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
            </span>
          </DirectionalButton>

          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="bg-background hover:bg-accent inline-flex size-9 items-center justify-center rounded-lg border transition-colors lg:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            type="button"
          >
            {menuOpen ? <XIcon className="size-4" /> : <MenuIcon className="size-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            animate={{ height: "auto", opacity: 1 }}
            aria-label="Mobile navigation"
            className="bg-background/95 overflow-hidden border-t backdrop-blur-xl lg:hidden"
            exit={{ height: 0, opacity: 0 }}
            initial={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="flex flex-col gap-1.5 px-4 py-3">
              {NAV.map((item) => {
                const isCurrent = activeNav === item.href;
                return (
                  <Link
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      isCurrent
                        ? "bg-muted text-foreground border"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                    )}
                    href={item.href}
                    key={item.href}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{item.label}</span>
                    <ArrowRightIcon className="size-3.5 opacity-60" />
                  </Link>
                );
              })}

              <Link
                className="bg-foreground text-background mt-1 flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-opacity hover:opacity-90 sm:hidden"
                href="/components/flik-stack"
                onClick={() => setMenuOpen(false)}
              >
                <span>Get started</span>
                <ArrowRightIcon className="size-3.5" />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
