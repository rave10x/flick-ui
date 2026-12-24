"use client";

import { GripVerticalIcon } from "lucide-react";
import { Reorder } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";

export interface ReorderItem {
  id: string;
  label: string;
  note?: string;
}

export interface ReorderListProps {
  className?: string;
  defaultItems: ReorderItem[];
  onChange?: (items: ReorderItem[]) => void;
}

/** A list you reorder by dragging. Focus a row and press Alt with the up or down arrow to move it. */
export const ReorderList = ({
  className,
  defaultItems,
  onChange,
}: ReorderListProps) => {
  const [items, setItems] = useState(defaultItems);

  const update = (next: ReorderItem[]) => {
    setItems(next);
    onChange?.(next);
  };

  const move = (index: number, offset: number) => {
    const target = index + offset;
    if (target < 0 || target >= items.length) {
      return;
    }
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    update(next);
  };

  return (
    <Reorder.Group
      axis="y"
      className={cn("flex w-full max-w-sm flex-col gap-2", className)}
      onReorder={update}
      values={items}
    >
      {items.map((item, index) => (
        <Reorder.Item
          className="relative flex cursor-grab items-center gap-3 rounded-xl border bg-card px-4 py-3 shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-2px_3px_rgb(0_0_0/0.06),0_2px_3px_rgb(15_23_42/0.09)] active:shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-blue-500 active:cursor-grabbing"
          key={item.id}
          onKeyDown={(event) => {
            if (event.altKey && event.key === "ArrowUp") {
              event.preventDefault();
              move(index, -1);
            } else if (event.altKey && event.key === "ArrowDown") {
              event.preventDefault();
              move(index, 1);
            }
          }}
          tabIndex={0}
          value={item}
          whileDrag={{
            boxShadow: "0 18px 32px -10px rgb(0 0 0 / 0.35)",
            scale: 1.03,
            zIndex: 10,
          }}
        >
          <GripVerticalIcon className="text-muted-foreground size-4 shrink-0" />
          <span className="min-w-0 flex-1 leading-snug">
            <span className="block truncate text-sm font-medium">{item.label}</span>
            {item.note && (
              <span className="text-muted-foreground block truncate text-xs">{item.note}</span>
            )}
          </span>
          <span className="text-muted-foreground font-mono text-xs tabular-nums">
            {index + 1}
          </span>
        </Reorder.Item>
      ))}
    </Reorder.Group>
  );
};
