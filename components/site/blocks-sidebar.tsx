"use client";

import { MenuIcon, SearchIcon, XIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

import { blocks } from "@/lib/registry";
import { cn } from "@/lib/utils";

const GROUPS = ["Objects", "Mockups", "Motion", "Anime", "Creative", "Editorial", "Cinematic", "Sections"];

const NavList = ({ onNavigate }: { onNavigate?: () => void }) => {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const activeRef = useRef<HTMLAnchorElement>(null);

  const groups = useMemo(() => {
    const text = query.trim().toLowerCase();
    return GROUPS.map((name) => ({
      items: blocks.filter((block) => block.group === name && (!text || block.title.toLowerCase().includes(text))),
      name,
    })).filter((group) => group.items.length > 0);
  }, [query]);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "center" });
  }, [pathname]);

  return (
    <nav aria-label="Blocks" className="flex flex-col gap-5 pb-10">
      <label className="bg-muted/60 focus-within:ring-ring flex items-center gap-2 rounded-lg border px-3 py-2 focus-within:ring-2">
        <SearchIcon className="text-muted-foreground size-4" />
        <input
          aria-label="Filter blocks"
          className="w-full bg-transparent text-sm outline-none"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter blocks"
          value={query}
        />
      </label>
      {groups.map((group) => (
        <div className="flex flex-col gap-0.5" key={group.name}>
          <Link
            className="text-muted-foreground hover:text-foreground flex items-center justify-between px-3 pb-1 text-xs font-semibold tracking-wider uppercase transition-colors"
            href={`/blocks#${group.name.toLowerCase()}`}
            onClick={onNavigate}
          >
            {group.name}
            <span className="font-mono font-normal">{group.items.length}</span>
          </Link>
          {group.items.map((item) => {
            const href = `/blocks/${item.slug}`;
            const active = pathname === href;
            return (
              <Link
                aria-current={active ? "page" : undefined}
                className={cn("relative rounded-lg px-3 py-1.5 text-sm transition-colors", active ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground")}
                href={href}
                key={item.slug}
                onClick={onNavigate}
                ref={active ? activeRef : undefined}
              >
                {active && <motion.span className="absolute inset-0 rounded-lg bg-blue-500/10" layoutId="blocks-sidebar-active" transition={{ damping: 34, stiffness: 400, type: "spring" }} />}
                {active && <span className="absolute top-1/2 left-0 h-4 w-0.5 -translate-y-1/2 rounded-full bg-blue-600" />}
                <span className="relative">{item.title}</span>
              </Link>
            );
          })}
        </div>
      ))}
      {groups.length === 0 && <p className="text-muted-foreground px-3 text-sm">No block matches “{query}”.</p>}
    </nav>
  );
};

export const BlocksSidebar = () => (
  <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto border-r py-6 pr-4 pl-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:block">
    <NavList />
  </aside>
);

export const BlocksMobileNav = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button
        aria-expanded={open}
        className="bg-background sticky top-16 z-30 flex w-full cursor-pointer items-center gap-2 border-b px-6 py-3 text-sm font-medium"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        {open ? <XIcon className="size-4" /> : <MenuIcon className="size-4" />}
        All blocks
      </button>
      <AnimatePresence>
        {open && (
          <motion.div animate={{ height: "auto", opacity: 1 }} className="bg-background overflow-hidden border-b px-6" exit={{ height: 0, opacity: 0 }} initial={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }}>
            <div className="max-h-[60vh] overflow-y-auto pt-4">
              <NavList onNavigate={() => setOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
