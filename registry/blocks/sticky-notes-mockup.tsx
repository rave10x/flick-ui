"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

interface Sticky {
  color: string;
  id: number;
  rotate: number;
  text: string;
  x: number;
  y: number;
}

const COLORS = ["#fde68a", "#fbcfe8", "#bae6fd", "#bbf7d0", "#ddd6fe"];

const START: Sticky[] = [
  { color: COLORS[0], id: 1, rotate: -3, text: "Pick the typeface", x: 30, y: 30 },
  { color: COLORS[1], id: 2, rotate: 2.5, text: "Call the printer", x: 210, y: 50 },
  { color: COLORS[2], id: 3, rotate: -1.5, text: "Ship v2 on Friday", x: 60, y: 190 },
  { color: COLORS[3], id: 4, rotate: 3, text: "Water the plants", x: 250, y: 200 },
];

/** A board of sticky notes. Drag them, click one to rewrite it, add new ones in any colour, and drop a note on the bin to throw it away. */
export default function StickyNotesMockup() {
  const board = useRef<HTMLDivElement>(null);
  const bin = useRef<HTMLDivElement>(null);
  const [notes, setNotes] = useState(START);
  const [top, setTop] = useState(10);
  const [overBin, setOverBin] = useState(false);
  const [editing, setEditing] = useState<number | null>(null);
  const next = useRef(10);

  const raise = (id: number) => {
    setTop((value) => value + 1);
    setNotes((current) => current.map((note) => (note.id === id ? { ...note } : note)));
  };
  const hitsBin = (x: number, y: number) => {
    const rect = bin.current?.getBoundingClientRect();
    return !!rect && x > rect.left - 20 && x < rect.right + 20 && y > rect.top - 20 && y < rect.bottom + 20;
  };
  const add = (color: string) => {
    next.current += 1;
    setNotes((current) => [...current, { color, id: next.current, rotate: ((next.current * 29) % 8) - 4, text: "New idea", x: 120 + ((next.current * 41) % 120), y: 90 + ((next.current * 23) % 80) }]);
    setEditing(next.current);
  };

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:20px_20px] overflow-hidden bg-[#f1eee8] px-4 py-16 text-stone-900 sm:py-24">
      <div className="mx-auto mb-6 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-amber-700 uppercase">Interactive mock-up</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">Think out loud</h2>
        <p className="mt-2 text-sm text-stone-600">Drag, click to edit, add a colour, drop on the bin.</p>
      </div>

      <div className="relative mx-auto h-[440px] w-full max-w-[640px] overflow-hidden rounded-3xl border border-stone-300 bg-[#faf8f3] shadow-[inset_0_2px_12px_rgb(0_0_0/0.06)]" ref={board}>
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(rgb(0_0_0/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(0_0_0/0.04)_1px,transparent_1px)] [background-size:32px_32px]" />
        <AnimatePresence>
          {notes.map((note) => (
            <motion.div
              animate={{ opacity: 1, rotate: note.rotate, scale: 1 }}
              className="group absolute size-[150px] cursor-grab shadow-[0_14px_20px_-12px_rgb(41_37_36/0.55)] active:cursor-grabbing"
              drag
              dragConstraints={board}
              dragElastic={0.15}
              dragMomentum={false}
              exit={{ opacity: 0, rotate: 40, scale: 0.2, y: 120 }}
              initial={{ opacity: 0, rotate: 0, scale: 0.4 }}
              key={note.id}
              onDrag={(event) => setOverBin(hitsBin((event as PointerEvent).clientX, (event as PointerEvent).clientY))}
              onDragEnd={(event) => {
                setOverBin(false);
                if (hitsBin((event as PointerEvent).clientX, (event as PointerEvent).clientY)) {
                  setNotes((current) => current.filter((item) => item.id !== note.id));
                }
              }}
              onPointerDown={() => raise(note.id)}
              style={{ background: note.color, left: note.x, top: note.y, zIndex: top + note.id }}
              transition={{ damping: 16, stiffness: 260, type: "spring" }}
              whileDrag={{ boxShadow: "0 28px 34px -14px rgb(41 37 36 / 0.55)", rotate: 0, scale: 1.08 }}
              whileHover={{ y: -3 }}
            >
              <span className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 rotate-[-2deg] bg-white/50" />
              {editing === note.id ? (
                <textarea autoFocus className="size-full resize-none bg-transparent p-4 font-serif text-lg leading-snug italic outline-none" defaultValue={note.text} onBlur={(event) => { setNotes((current) => current.map((item) => (item.id === note.id ? { ...item, text: event.target.value } : item))); setEditing(null); }} />
              ) : (
                <button className="size-full cursor-[inherit] p-4 text-left font-serif text-lg leading-snug italic" onDoubleClick={() => setEditing(note.id)} onClick={() => setEditing(note.id)} type="button">{note.text}</button>
              )}
              <span className="absolute right-0 bottom-0 size-0 border-[0px] border-transparent transition-all duration-300 group-hover:border-[14px] group-hover:border-b-black/10 group-hover:border-r-[#faf8f3]" />
            </motion.div>
          ))}
        </AnimatePresence>

        <div className="absolute bottom-4 left-4 z-[9999] flex items-center gap-2 rounded-full bg-white px-3 py-2 shadow-lg ring-1 ring-black/5">
          <span className="text-xs font-medium text-stone-500">Add</span>
          {COLORS.map((color) => (
            <motion.button aria-label="Add a note" className="size-6 cursor-pointer rounded-full ring-1 ring-black/10" key={color} onClick={() => add(color)} style={{ background: color }} type="button" whileHover={{ scale: 1.25, y: -2 }} whileTap={{ scale: 0.85 }} />
          ))}
        </div>

        <motion.div animate={{ scale: overBin ? 1.18 : 1, backgroundColor: overBin ? "#fecaca" : "#ffffff" }} className="absolute right-4 bottom-4 z-[9999] grid size-14 place-items-center rounded-full shadow-lg ring-1 ring-black/5" ref={bin}>
          <svg className="size-6 text-stone-600" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24">
            <motion.g animate={{ rotate: overBin ? -22 : 0, y: overBin ? -2 : 0 }} style={{ originX: "5px", originY: "6px" }}><path d="M4 6h16" /><path d="M9 6V4h6v2" /></motion.g>
            <path d="M6 6l1 14h10l1-14M10 10v7M14 10v7" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
