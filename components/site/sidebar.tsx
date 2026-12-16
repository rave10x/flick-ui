"use client";

import { MenuIcon, XIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { groups } from "@/lib/registry";
import { cn } from "@/lib/utils";

const NavList = ({ onNavigate }: { onNavigate?: () => void }) => {
  const pathname = usePathname();
  const activeRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest" });
  }, [pathname]);

  return (
    <nav aria-label="Components" className="flex flex-col gap-6 pb-10">
      {groups.map((group) => (
        <div className="flex flex-col gap-1" key={group.name}>
          <h4 className="text-muted-foreground px-3 pb-1 text-xs font-semibold tracking-wider uppercase">
            {group.name}
          </h4>
          {group.items.map((item) => {
            const href = `/components/${item.slug}`;
            const active = pathname === href;
            return (
              <Link
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-lg px-3 py-1.5 text-sm transition-colors",
                  active
                    ? "text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                )}
                href={href}
                key={item.slug}
                onClick={onNavigate}
                ref={active ? activeRef : undefined}
              >
                {active && (
                  <motion.span
                    className="absolute inset-0 rounded-lg bg-blue-500/10"
                    layoutId="sidebar-active"
                    transition={{ damping: 34, stiffness: 400, type: "spring" }}
                  />
                )}
                {active && (
                  <span className="absolute top-1/2 left-0 h-4 w-0.5 -translate-y-1/2 rounded-full bg-blue-600" />
                )}
                <span className="relative">{item.title}</span>
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
};

export const Sidebar = () => (
  <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 overflow-y-auto border-r py-8 pr-4 pl-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:block">
    <NavList />
  </aside>
);

export const MobileNav = () => {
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
        Components
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            animate={{ height: "auto", opacity: 1 }}
            className="bg-background overflow-hidden border-b px-6"
            exit={{ height: 0, opacity: 0 }}
            initial={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="max-h-[60vh] overflow-y-auto pt-4">
              <NavList onNavigate={() => setOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
