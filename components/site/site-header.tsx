import Link from "next/link";

import { SearchPalette } from "@/components/site/search-palette";
import { ThemeToggle } from "@/components/site/theme-toggle";

const NAV = [
  { href: "/components/blur-text", label: "Components" },
  { href: "/blocks", label: "Blocks" },
  { href: "/templates", label: "Templates", isNew: true },
];

const Mark = () => (
  <svg aria-hidden className="size-6" viewBox="0 0 24 24">
    <rect fill="#2563eb" height="24" rx="7" width="24" />
    <path d="M7 6h9M7 12h6M7 18h3" stroke="white" strokeLinecap="round" strokeWidth="2.2" />
  </svg>
);

export const SiteHeader = () => (
  <header className="bg-background/75 sticky top-0 z-40 h-16 border-b backdrop-blur-xl">
    <div className="mx-auto flex h-full max-w-[90rem] items-center justify-between gap-6 px-6">
      <div className="flex items-center gap-10">
        <Link className="flex items-center gap-2.5 text-lg font-semibold tracking-tight" href="/">
          <Mark />
          Flick UI
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              className="text-muted-foreground hover:text-foreground group relative flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
              href={item.href}
              key={item.href}
            >
              {item.label}
              {item.isNew && (
                <span className="rounded border border-blue-500/70 bg-blue-500/10 px-1 text-[10px] leading-4 font-semibold text-blue-600 dark:text-blue-400">
                  new
                </span>
              )}
              <span className="absolute inset-x-3 bottom-1 h-px origin-left scale-x-0 bg-blue-500 transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-2">
        <SearchPalette />
        <ThemeToggle />
        <Link
          className="hidden h-9 items-center rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_6px_16px_-6px_rgb(37_99_235/0.6)] transition-colors hover:bg-blue-500 sm:inline-flex"
          href="/components/slide-to-confirm"
        >
          Get started
        </Link>
      </div>
    </div>
  </header>
);
