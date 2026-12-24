"use client";

import { motion } from "motion/react";
import { useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

export interface FlowingMenuItem {
  href?: string;
  image?: string;
  text: string;
}

export interface FlowingMenuProps {
  className?: string;
  items: FlowingMenuItem[];
}

type Edge = "top" | "bottom";

const edgeOf = (event: ReactPointerEvent<HTMLElement>): Edge => {
  const rect = event.currentTarget.getBoundingClientRect();
  return event.clientY - rect.top < rect.height / 2 ? "top" : "bottom";
};

const Row = ({ item }: { item: FlowingMenuItem }) => {
  const [state, setState] = useState<{ edge: Edge; open: boolean }>({ edge: "top", open: false });
  const hidden = state.edge === "top" ? "-101%" : "101%";

  return (
    <div
      className="relative h-24 overflow-hidden border-t last:border-b md:h-28"
      onPointerEnter={(event) => setState({ edge: edgeOf(event), open: true })}
      onPointerLeave={(event) => setState({ edge: edgeOf(event), open: false })}
    >
      <a
        className="text-foreground hover:text-foreground/75 flex size-full items-center justify-center text-[clamp(1.6rem,4vw,2.25rem)] font-semibold tracking-[-0.045em] uppercase outline-none focus-visible:bg-accent md:text-5xl"
        href={item.href ?? "#"}
        onBlur={() => setState((current) => ({ ...current, open: false }))}
        onFocus={() => setState({ edge: "top", open: true })}
      >
        {item.text}
      </a>
      <motion.div
        animate={{ y: state.open ? "0%" : hidden }}
        aria-hidden="true"
        className="bg-foreground text-background pointer-events-none absolute inset-0 overflow-hidden"
        initial={{ y: "-101%" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          className="flex h-full w-max items-center"
          transition={{ duration: 14, ease: "linear", repeat: Infinity }}
        >
          {Array.from({ length: 2 }, (_, copy) => (
            <div className="flex shrink-0 items-center" key={copy}>
              {Array.from({ length: 5 }, (_, index) => (
                <span className="flex items-center" key={index}>
                  <span className="px-8 text-[clamp(1.6rem,4vw,2.25rem)] font-semibold tracking-[-0.045em] whitespace-nowrap uppercase md:text-5xl">
                    {item.text}
                  </span>
                  {item.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img alt="" className="mx-4 h-14 w-28 rounded-full object-cover md:h-16 md:w-32" src={item.image} />
                  )}
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

/** A full-width menu. Hover a row and a scrolling band of its name and photo slides in from the side you entered. */
export const FlowingMenu = ({ className, items }: FlowingMenuProps) => (
  <nav aria-label="Menu" className={`w-full ${className ?? ""}`}>
    {items.map((item) => (
      <Row item={item} key={item.text} />
    ))}
  </nav>
);
