"use client";

import { ArrowRightIcon, SearchIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import blockMeta from "@/registry/blocks/meta.json";
import meta from "@/registry/meta.json";
import templateMeta from "@/registry/templates/meta.json";

interface Item {
  group: string;
  href: string;
  label: string;
}

const ITEMS: Item[] = [
  ...templateMeta.map((item) => ({
    group: "Template",
    href: `/templates/${item.slug.replace("-template", "")}`,
    label: item.title.split(/\s[—-]\s/)[0],
  })),
  ...meta.map((item) => ({ group: item.category, href: `/components/${item.slug}`, label: item.title })),
  ...blockMeta.map((item) => ({ group: "Block", href: `/blocks/${item.slug}`, label: item.title })),
];

const Panel = ({ onClose }: { onClose: () => void }) => {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (q ? ITEMS.filter((item) => `${item.label} ${item.group}`.toLowerCase().includes(q)) : ITEMS).slice(0, 40);
  }, [query]);

  const go = (item?: Item) => {
    if (!item) {
      return;
    }
    onClose();
    router.push(item.href);
  };

  const onKey = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setIndex((n) => Math.min(results.length - 1, n + 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setIndex((n) => Math.max(0, n - 1));
    } else if (event.key === "Enter") {
      go(results[index]);
    } else if (event.key === "Escape") {
      onClose();
    }
  };

  return (
    <motion.div
      animate={{ opacity: 1, scale: 1, y: 0 }}
      aria-label="Search"
      aria-modal="true"
      className="bg-popover w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl"
      exit={{ opacity: 0, scale: 0.98, y: -8 }}
      initial={{ opacity: 0, scale: 0.97, y: -12 }}
      onKeyDown={onKey}
      onMouseDown={(event) => event.stopPropagation()}
      role="dialog"
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-center gap-3 border-b px-4">
        <SearchIcon className="text-muted-foreground size-4" />
        <input
          autoFocus
          className="placeholder:text-muted-foreground h-14 w-full bg-transparent text-[15px] outline-none"
          onChange={(event) => {
            setQuery(event.target.value);
            setIndex(0);
          }}
          placeholder="Search components, blocks and templates…"
          value={query}
        />
        <kbd className="text-muted-foreground rounded border px-1.5 py-0.5 font-mono text-[10px]">ESC</kbd>
      </div>
      <ul className="max-h-[22rem] overflow-y-auto p-2">
        {results.length === 0 && <li className="text-muted-foreground px-3 py-8 text-center text-sm">No results</li>}
        {results.map((item, n) => (
          <li key={item.href}>
            <button
              className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm ${n === index ? "bg-blue-600 text-white" : ""}`}
              onClick={() => go(item)}
              onMouseEnter={() => setIndex(n)}
              type="button"
            >
              {item.label}
              <span className={`flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase ${n === index ? "text-white/75" : "text-muted-foreground"}`}>
                {item.group}
                {n === index && <ArrowRightIcon className="size-3" />}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

export const SearchPalette = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    const show = () => setOpen(true);
    window.addEventListener("flick:search", show);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("flick:search", show);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      <button
        aria-label="Search"
        className="text-muted-foreground bg-muted/60 hover:bg-muted hover:text-foreground flex h-9 cursor-pointer items-center gap-2 rounded-lg border px-3 text-sm transition-colors"
        onClick={() => setOpen(true)}
        type="button"
      >
        <SearchIcon className="size-4" />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden rounded border px-1.5 font-mono text-[10px] sm:inline">⌘K</kbd>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] grid place-items-start justify-items-center bg-black/50 px-4 pt-[16vh] backdrop-blur-sm"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onMouseDown={() => setOpen(false)}
          >
            <Panel onClose={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
