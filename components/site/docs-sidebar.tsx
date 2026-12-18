"use client";

import {
  BlocksIcon,
  ChevronRightIcon,
  ComponentIcon,
  MenuIcon,
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
  SearchIcon,
  XIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";

import { blockGroups, blocks, components, groups } from "@/lib/registry";
import { cn } from "@/lib/utils";

export type SidebarTab = "components" | "blocks";

const SLIDE_SPRING = { damping: 32, mass: 0.8, stiffness: 360, type: "spring" } as const;

interface SidebarEntry {
  href: string;
  slug: string;
  title: string;
}

interface SidebarGroup {
  anchorHref?: string;
  items: SidebarEntry[];
  name: string;
}

const componentGroups: SidebarGroup[] = groups.map((group) => ({
  items: group.items.map((item) => ({
    href: `/components/${item.slug}`,
    slug: item.slug,
    title: item.title,
  })),
  name: group.name,
}));

const arrangedBlockGroups: SidebarGroup[] = blockGroups.map((group) => ({
  anchorHref: `/blocks#${group.name.toLowerCase()}`,
  items: group.items.map((item) => ({
    href: `/blocks/${item.slug}`,
    slug: item.slug,
    title: item.title,
  })),
  name: group.name,
}));

const SidebarContent = ({
  idPrefix,
  onCollapse,
  onNavigate,
  tab,
  onTabChange,
}: {
  idPrefix: string;
  onCollapse?: () => void;
  onNavigate?: () => void;
  onTabChange: (tab: SidebarTab) => void;
  tab: SidebarTab;
}) => {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const activeRef = useRef<HTMLAnchorElement>(null);

  const visibleGroups = useMemo(() => {
    const source = tab === "components" ? componentGroups : arrangedBlockGroups;
    const text = query.trim().toLowerCase();
    if (!text) {
      return source;
    }
    return source
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            item.title.toLowerCase().includes(text) ||
            group.name.toLowerCase().includes(text)
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [query, tab]);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [pathname, tab]);

  const toggleGroup = (key: string) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isSearching = query.trim().length > 0;

  return (
    <div className="flex h-full flex-col">
      {/* Top bar: slidable Components | Blocks switcher + optional collapse button */}
      <div className="flex shrink-0 flex-col gap-3 border-b px-4 pt-4 pb-3.5">
        <div className="flex items-center gap-2">
          <div
            aria-label="Browse section"
            className="bg-muted/65 relative grid flex-1 grid-cols-2 rounded-xl border p-1"
            role="tablist"
          >
            {(
              [
                { count: components.length, id: "components", label: "Components" },
                { count: blocks.length, id: "blocks", label: "Blocks" },
              ] as const
            ).map((option) => {
              const selected = tab === option.id;
              return (
                <button
                  aria-selected={selected}
                  className={cn(
                    "relative z-10 flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-medium transition-colors",
                    selected
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                  key={option.id}
                  onClick={() => {
                    setQuery("");
                    onTabChange(option.id);
                  }}
                  role="tab"
                  type="button"
                >
                  {selected && (
                    <motion.span
                      className="bg-background absolute inset-0 -z-10 rounded-lg border shadow-xs"
                      layoutId={`${idPrefix}-tab-pill`}
                      transition={SLIDE_SPRING}
                    />
                  )}
                  <span>{option.label}</span>
                  <span className="text-muted-foreground font-mono text-[10px]">
                    {option.count}
                  </span>
                </button>
              );
            })}
          </div>

          {onCollapse && (
            <button
              aria-label="Slide sidebar closed"
              className="text-muted-foreground hover:text-foreground hover:bg-accent inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors"
              onClick={onCollapse}
              title="Collapse sidebar"
              type="button"
            >
              <PanelLeftCloseIcon className="size-4" />
            </button>
          )}
        </div>

        <label className="bg-muted/50 focus-within:ring-ring flex items-center gap-2 rounded-lg border px-2.5 py-1.5 focus-within:ring-2">
          <SearchIcon className="text-muted-foreground size-3.5 shrink-0" />
          <input
            aria-label={`Filter ${tab}`}
            className="w-full bg-transparent text-sm outline-none placeholder:text-xs"
            onChange={(event) => setQuery(event.target.value)}
            placeholder={tab === "components" ? "Filter components…" : "Filter blocks…"}
            value={query}
          />
          {query && (
            <button
              aria-label="Clear filter"
              className="text-muted-foreground hover:text-foreground cursor-pointer rounded p-0.5"
              onClick={() => setQuery("")}
              type="button"
            >
              <XIcon className="size-3.5" />
            </button>
          )}
        </label>
      </div>

      {/* Scrollable / slidable list */}
      <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-3 py-4 [scrollbar-color:color-mix(in_oklab,var(--foreground)_18%,transparent)_transparent] [scrollbar-width:thin]">
        <AnimatePresence initial={false} mode="wait">
          <motion.nav
            animate={{ opacity: 1, x: 0 }}
            aria-label={tab === "components" ? "Components" : "Blocks"}
            className="flex flex-col gap-4 pb-8"
            exit={{ opacity: 0, x: tab === "components" ? 14 : -14 }}
            initial={{ opacity: 0, x: tab === "components" ? -14 : 14 }}
            key={tab}
            transition={{ duration: 0.16, ease: "easeOut" }}
          >
            {visibleGroups.map((group) => {
              const groupKey = `${tab}:${group.name}`;
              const hasActiveItem = group.items.some((item) => pathname === item.href);
              const isOpen = isSearching || hasActiveItem || !collapsed[groupKey];

              return (
                <div className="flex flex-col gap-0.5" key={groupKey}>
                  <div className="flex items-center justify-between px-2 pb-1">
                    <button
                      aria-expanded={isOpen}
                      className="text-muted-foreground hover:text-foreground flex flex-1 cursor-pointer items-center gap-1.5 text-left text-[11px] font-semibold tracking-wider uppercase transition-colors"
                      onClick={() => toggleGroup(groupKey)}
                      type="button"
                    >
                      <ChevronRightIcon
                        className={cn(
                          "size-3 shrink-0 transition-transform duration-200",
                          isOpen && "rotate-90"
                        )}
                      />
                      <span className="truncate">{group.name}</span>
                    </button>
                    {group.anchorHref ? (
                      <Link
                        className="text-muted-foreground hover:text-foreground rounded px-1.5 py-0.5 font-mono text-[10px] transition-colors"
                        href={group.anchorHref}
                        onClick={onNavigate}
                        title={`View all ${group.name} blocks`}
                      >
                        {group.items.length}
                      </Link>
                    ) : (
                      <span className="text-muted-foreground px-1.5 font-mono text-[10px]">
                        {group.items.length}
                      </span>
                    )}
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        animate={{ height: "auto", opacity: 1 }}
                        className="flex flex-col gap-0.5 overflow-hidden"
                        exit={{ height: 0, opacity: 0 }}
                        initial={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                      >
                        {group.items.map((item) => {
                          const active = pathname === item.href;
                          return (
                            <Link
                              aria-current={active ? "page" : undefined}
                              className={cn(
                                "relative rounded-lg px-3 py-1.5 text-sm transition-colors",
                                active
                                  ? "text-foreground font-medium"
                                  : "text-muted-foreground hover:text-foreground hover:bg-accent/40"
                              )}
                              href={item.href}
                              key={item.slug}
                              onClick={onNavigate}
                              ref={active ? activeRef : undefined}
                            >
                              {active && (
                                <motion.span
                                  className="absolute inset-0 rounded-lg bg-blue-500/10"
                                  layoutId={`${idPrefix}-${tab}-active`}
                                  transition={SLIDE_SPRING}
                                />
                              )}
                              {active && (
                                <span className="absolute top-1/2 left-0 h-4 w-0.5 -translate-y-1/2 rounded-full bg-blue-600" />
                              )}
                              <span className="relative block truncate">{item.title}</span>
                            </Link>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            {visibleGroups.length === 0 && (
              <p className="text-muted-foreground px-3 py-4 text-sm">
                No {tab === "components" ? "component" : "block"} matches “{query}”.
              </p>
            )}
          </motion.nav>
        </AnimatePresence>
      </div>
    </div>
  );
};

const useRouteSyncedTab = (defaultTab: SidebarTab) => {
  const pathname = usePathname();
  const routeTab: SidebarTab = pathname.startsWith("/blocks")
    ? "blocks"
    : pathname.startsWith("/components")
      ? "components"
      : defaultTab;
  const [override, setOverride] = useState<{
    pathname: string;
    tab: SidebarTab;
  } | null>(null);

  const tab = override?.pathname === pathname ? override.tab : routeTab;
  const setTab = (nextTab: SidebarTab) => {
    setOverride({ pathname, tab: nextTab });
  };

  return [tab, setTab] as const;
};

export const DocsSidebar = ({ defaultTab }: { defaultTab: SidebarTab }) => {
  const idPrefix = useId();
  const [open, setOpen] = useState(true);
  const [tab, setTab] = useRouteSyncedTab(defaultTab);

  return (
    <div className="relative hidden shrink-0 lg:flex">
      <motion.aside
        animate={{ width: open ? 276 : 48 }}
        className="bg-background sticky top-16 h-[calc(100vh-4rem)] shrink-0 overflow-hidden border-r"
        initial={false}
        transition={SLIDE_SPRING}
      >
        {open ? (
          <motion.div
            animate={{ opacity: 1, x: 0 }}
            className="h-full w-[276px]"
            initial={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.18 }}
          >
            <SidebarContent
              idPrefix={`${idPrefix}-desktop`}
              onCollapse={() => setOpen(false)}
              onTabChange={setTab}
              tab={tab}
            />
          </motion.div>
        ) : (
          <div className="flex h-full w-12 flex-col items-center gap-2 py-4">
            <button
              aria-label="Slide sidebar open"
              className="text-muted-foreground hover:text-foreground hover:bg-accent inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border transition-colors"
              onClick={() => setOpen(true)}
              title="Open sidebar"
              type="button"
            >
              <PanelLeftOpenIcon className="size-4" />
            </button>
            <button
              aria-label="Open components in sidebar"
              className={cn(
                "inline-flex size-8 cursor-pointer items-center justify-center rounded-lg transition-colors",
                tab === "components"
                  ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              )}
              onClick={() => {
                setTab("components");
                setOpen(true);
              }}
              title="Components"
              type="button"
            >
              <ComponentIcon className="size-4" />
            </button>
            <button
              aria-label="Open blocks in sidebar"
              className={cn(
                "inline-flex size-8 cursor-pointer items-center justify-center rounded-lg transition-colors",
                tab === "blocks"
                  ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              )}
              onClick={() => {
                setTab("blocks");
                setOpen(true);
              }}
              title="Blocks"
              type="button"
            >
              <BlocksIcon className="size-4" />
            </button>
          </div>
        )}
      </motion.aside>
    </div>
  );
};

export const DocsMobileNav = ({ defaultTab }: { defaultTab: SidebarTab }) => {
  const pathname = usePathname();
  const idPrefix = useId();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useRouteSyncedTab(defaultTab);

  useEffect(() => {
    if (!open) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const currentLabel = useMemo(() => {
    const compMatch = components.find((item) => pathname === `/components/${item.slug}`);
    if (compMatch) {
      return compMatch.title;
    }
    const blockMatch = blocks.find((item) => pathname === `/blocks/${item.slug}`);
    if (blockMatch) {
      return blockMatch.title;
    }
    return defaultTab === "blocks" ? "All blocks" : "Components";
  }, [defaultTab, pathname]);

  return (
    <div className="lg:hidden">
      <button
        aria-expanded={open}
        className="bg-background/95 sticky top-16 z-30 flex w-full cursor-pointer items-center justify-between gap-2 border-b px-5 py-3 text-sm font-medium backdrop-blur-md"
        onClick={() => setOpen(true)}
        type="button"
      >
        <span className="flex min-w-0 items-center gap-2">
          <MenuIcon className="size-4 shrink-0" />
          <span className="text-muted-foreground shrink-0">
            {defaultTab === "blocks" ? "Blocks" : "Components"}
          </span>
          <span className="text-muted-foreground">/</span>
          <span className="truncate">{currentLabel}</span>
        </span>
        <span className="text-muted-foreground shrink-0 font-mono text-[11px]">
          Browse
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex">
            <motion.div
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              transition={{ duration: 0.2 }}
            />
            <motion.aside
              animate={{ x: 0 }}
              aria-label="Mobile navigation drawer"
              className="bg-background relative z-10 flex h-full w-[min(86vw,320px)] flex-col border-r shadow-2xl"
              drag="x"
              dragConstraints={{ left: -320, right: 0 }}
              dragDirectionLock
              dragElastic={{ left: 0.08, right: 0 }}
              exit={{ x: "-100%" }}
              initial={{ x: "-100%" }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70 || info.velocity.x < -300) {
                  setOpen(false);
                }
              }}
              transition={SLIDE_SPRING}
            >
              <div className="flex items-center justify-between border-b px-4 py-3">
                <span className="text-sm font-semibold tracking-tight">
                  Flick UI Index
                </span>
                <button
                  aria-label="Close sidebar"
                  className="text-muted-foreground hover:text-foreground hover:bg-accent inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border transition-colors"
                  onClick={() => setOpen(false)}
                  type="button"
                >
                  <XIcon className="size-4" />
                </button>
              </div>
              <div className="min-h-0 flex-1">
                <SidebarContent
                  idPrefix={`${idPrefix}-mobile`}
                  onNavigate={() => setOpen(false)}
                  onTabChange={setTab}
                  tab={tab}
                />
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
