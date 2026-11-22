import Link from "next/link";

import { ThemeToggle } from "@/components/site/theme-toggle";

export const SiteHeader = () => (
  <header className="bg-background/80 sticky top-0 z-40 h-14 border-b backdrop-blur">
    <div className="mx-auto flex h-full max-w-[90rem] items-center justify-between px-6">
      <Link className="font-semibold tracking-tight" href="/">
        Flick UI
      </Link>
      <nav className="text-muted-foreground flex items-center gap-5 text-sm">
        <Link
          className="hover:text-foreground transition-colors"
          href="/components/blur-text"
        >
          Components
        </Link>
        <Link
          className="hover:text-foreground transition-colors"
          href="/blocks"
        >
          Blocks
        </Link>
        <ThemeToggle />
      </nav>
    </div>
  </header>
);
