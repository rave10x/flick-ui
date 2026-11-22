"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { ACCENTS, setAccent, setMode } from "@/lib/folio-theme";
import { NAV, SITE } from "./site";

type Cmd = { id: string; label: string; hint: string; run: () => void };

export function usePaletteShortcut(open: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); open(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
}

function Panel({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);

  const cmds = useMemo<Cmd[]>(() => [
    ...NAV.map((n) => ({ id: n.href, label: `Go to ${n.label}`, hint: "Section", run: () => document.querySelector(n.href)?.scrollIntoView({ behavior: "smooth" }) })),
    { id: "mail", label: `Copy email (${SITE.email})`, hint: "Action", run: () => { navigator.clipboard?.writeText(SITE.email).catch(() => {}); } },
    { id: "dark", label: "Switch to dark mode", hint: "Theme", run: () => setMode(true) },
    { id: "light", label: "Switch to light mode", hint: "Theme", run: () => setMode(false) },
    ...ACCENTS.map((a) => ({ id: `a-${a.id}`, label: `Accent: ${a.label}`, hint: "Theme", run: () => setAccent(a.id) })),
    ...SITE.links.map((l) => ({ id: l.label, label: `Open ${l.label}`, hint: "Link", run: () => window.open(l.href, "_blank", "noreferrer") })),
  ], []);

  const list = cmds.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));
  const run = (c?: Cmd) => { if (!c) return; onClose(); setTimeout(c.run, 120); };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setI((n) => Math.min(list.length - 1, n + 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setI((n) => Math.max(0, n - 1)); }
    if (e.key === "Enter") run(list[i]);
    if (e.key === "Escape") onClose();
  };

  return (
    <motion.div role="dialog" aria-modal="true" aria-label="Command palette" onMouseDown={(e) => e.stopPropagation()} onKeyDown={onKey}
      initial={{ opacity: 0, y: -12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }} transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-soft)]">
      <input autoFocus value={q} onChange={(e) => { setQ(e.target.value); setI(0); }} placeholder="Type a command or search…" className="w-full border-b border-border bg-transparent px-5 py-4 text-[15px] outline-none placeholder:text-muted-foreground" />
      <ul className="max-h-80 overflow-y-auto p-2">
        {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted-foreground">No results</li>}
        {list.map((c, n) => (
          <li key={c.id}>
            <button type="button" onMouseEnter={() => setI(n)} onClick={() => run(c)} className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm ${n === i ? "bg-pulse text-pulse-ink" : ""}`}>
              {c.label}
              <span className={`pf-mono text-[10px] uppercase tracking-widest ${n === i ? "opacity-70" : "text-muted-foreground"}`}>{c.hint}</span>
            </button>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function Palette({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[100] grid place-items-start justify-items-center bg-black/50 px-4 pt-[18vh] backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
          <Panel onClose={onClose} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
