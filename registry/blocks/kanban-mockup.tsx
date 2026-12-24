"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

export interface Task {
  id: string;
  owner?: string;
  tag: string;
  title: string;
}

type ColumnId = "todo" | "doing" | "done";

const COLUMNS: { id: ColumnId; label: string; dot: string }[] = [
  { dot: "bg-slate-400", id: "todo", label: "To do" },
  { dot: "bg-amber-500", id: "doing", label: "In progress" },
  { dot: "bg-emerald-500", id: "done", label: "Done" },
];

const INITIAL: Record<ColumnId, Task[]> = {
  doing: [
    { id: "t3", tag: "Build", title: "Checkout flow" },
    { id: "t4", tag: "Design", title: "Empty states" },
  ],
  done: [{ id: "t5", tag: "Research", title: "Customer interviews" }],
  todo: [
    { id: "t1", tag: "Build", title: "Onboarding screens" },
    { id: "t2", tag: "Bug", title: "Fix date picker on Safari" },
    { id: "t6", tag: "Design", title: "Dark theme tokens" },
  ],
};

const TAGS: Record<string, string> = {
  Bug: "bg-rose-100 text-rose-700",
  Build: "bg-blue-100 text-blue-700",
  Design: "bg-violet-100 text-violet-700",
  Research: "bg-amber-100 text-amber-800",
};

/** A project board you can drag cards across. The column under the card lights up, and the card settles where you drop it. */
export default function KanbanMockup({ owners = [] }: { owners?: string[] }) {
  const [board, setBoard] = useState(INITIAL);
  const [over, setOver] = useState<ColumnId | null>(null);
  const columnRefs = useRef<Partial<Record<ColumnId, HTMLDivElement | null>>>({});
  const total = Object.values(board).flat().length;
  const percent = Math.round((board.done.length / total) * 100);

  const columnAt = (x: number, y: number): ColumnId | null => {
    for (const column of COLUMNS) {
      const rect = columnRefs.current[column.id]?.getBoundingClientRect();
      if (rect && x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
        return column.id;
      }
    }
    return null;
  };

  const drop = (task: Task, from: ColumnId, x: number, y: number) => {
    const target = columnAt(x, y);
    setOver(null);
    if (!target) {
      return;
    }
    const cards = columnRefs.current[target]?.querySelectorAll<HTMLElement>("[data-card]") ?? [];
    let index = 0;
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      if (card.dataset.card !== task.id && rect.top + rect.height / 2 < y) {
        index += 1;
      }
    });
    setBoard((current) => {
      const next = { ...current, [from]: current[from].filter((item) => item.id !== task.id) };
      const list = [...(from === target ? next[from] : current[target])];
      list.splice(Math.min(index, list.length), 0, task);
      return { ...next, [target]: list };
    });
  };

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:24px_24px] bg-slate-100 px-4 py-16 text-slate-900 sm:px-6 sm:py-24">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-violet-600 uppercase">Interactive mock-up</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">Move the work along</h2>
        <p className="mt-3 text-slate-500">Drag a card to another column.</p>
      </div>

      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_40px_80px_-50px_rgb(15_23_42/0.45)] sm:p-6">
        <div className="mb-4 flex items-center gap-4">
          <div>
            <p className="text-sm font-semibold">Sprint 12</p>
            <p className="text-xs text-slate-500">{board.done.length} of {total} done</p>
          </div>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
            <motion.div animate={{ width: `${percent}%` }} className="h-full rounded-full bg-emerald-500" transition={{ damping: 22, stiffness: 120, type: "spring" }} />
          </div>
          <span className="w-10 text-right text-sm font-semibold tabular-nums">{percent}%</span>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {COLUMNS.map((column) => (
            <div
              className={`min-h-[16rem] rounded-2xl p-2.5 transition-colors ${over === column.id ? "bg-violet-100 ring-2 ring-violet-400" : "bg-slate-100"}`}
              key={column.id}
              ref={(node) => {
                columnRefs.current[column.id] = node;
              }}
            >
              <div className="mb-2.5 flex items-center gap-2 px-1.5 text-xs font-semibold text-slate-600">
                <span className={`size-2 rounded-full ${column.dot}`} />
                {column.label}
                <span className="ml-auto rounded-full bg-white px-2 py-0.5 tabular-nums">{board[column.id].length}</span>
              </div>
              <div className="flex flex-col gap-2.5">
                <AnimatePresence initial={false}>
                  {board[column.id].map((task, taskIndex) => (
                    <motion.div
                      className="cursor-grab touch-none rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200 active:cursor-grabbing"
                      data-card={task.id}
                      drag
                      dragElastic={0.12}
                      dragMomentum={false}
                      dragSnapToOrigin
                      key={task.id}
                      layout
                      layoutId={task.id}
                      onDrag={(event) => setOver(columnAt((event as PointerEvent).clientX, (event as PointerEvent).clientY))}
                      onDragEnd={(event) => drop(task, column.id, (event as PointerEvent).clientX, (event as PointerEvent).clientY)}
                      transition={{ damping: 28, stiffness: 320, type: "spring" }}
                      whileDrag={{ boxShadow: "0 18px 30px -12px rgb(15 23 42 / 0.35)", rotate: 2.5, scale: 1.04, zIndex: 20 }}
                    >
                      <span className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${TAGS[task.tag] ?? "bg-slate-100 text-slate-600"}`}>{task.tag}</span>
                      <p className="mt-2 text-sm leading-snug font-medium">{task.title}</p>
                      <div className="mt-3 flex items-center justify-between">
                        {owners[taskIndex % Math.max(owners.length, 1)] ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img alt="" className="size-6 rounded-full object-cover" draggable={false} src={owners[(Number(task.id.slice(1)) - 1) % owners.length]} />
                        ) : (
                          <span className="size-6 rounded-full bg-gradient-to-br from-violet-400 to-indigo-600" />
                        )}
                        <span className="font-mono text-[11px] text-slate-400">{task.id.toUpperCase()}</span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
