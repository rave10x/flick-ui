"use client";

import { ArrowUpRightIcon, GlobeIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface CalloutLinkPreview {
  /** Short description shown under the title. */
  description?: string;
  /** Optional preview image URL. */
  image?: string;
  /** Optional status or metadata tag (e.g. "02 cabins open"). */
  tag?: string;
  /** Preview card title. */
  title: string;
  /** Display URL or path (falls back to href if omitted). */
  url?: string;
}

export interface CalloutLinkProps extends ComponentProps<"a"> {
  /** Show corner drafting brackets on hover/focus. */
  brackets?: boolean;
  /** Compact micro-tag shown in a floating callout badge on hover/focus. */
  callout?: ReactNode;
  /** Rich link preview card shown on hover/focus. */
  preview?: CalloutLinkPreview;
}

const formatDisplayUrl = (href: string) => {
  try {
    const parsed = new URL(href);
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return href;
  }
};

/**
 * Architectural redline hyperlink.
 * Draws corner drafting brackets and an edge-aware floating link preview card or callout tag on hover/focus.
 */
export const CalloutLink = ({
  brackets = true,
  callout,
  children,
  className,
  href = "#",
  preview,
  ...props
}: CalloutLinkProps) => {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [placeBelow, setPlaceBelow] = useState(false);
  const ref = useRef<HTMLAnchorElement>(null);

  const hasPopover = Boolean(preview || callout);

  const show = () => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setPlaceBelow(rect.top < (preview ? 240 : 72));
    }
    setOpen(true);
  };

  return (
    <a
      className={cn(
        "group relative inline-flex items-center gap-1 px-1.5 py-0.5 font-medium text-foreground transition-colors hover:text-blue-600 focus-visible:text-blue-600 focus-visible:outline-none",
        className
      )}
      href={href}
      onBlur={() => setOpen(false)}
      onFocus={show}
      onPointerEnter={show}
      onPointerLeave={() => setOpen(false)}
      ref={ref}
      {...props}
    >
      {brackets && (
        <span
          aria-hidden="true"
          className="font-mono text-xs text-blue-600 opacity-0 transition-all duration-200 -translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
        >
          [
        </span>
      )}

      <span className="relative">
        {children}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-blue-600/70 transition-transform duration-200 group-hover:scale-x-100 group-focus-visible:scale-x-100"
        />
      </span>

      <ArrowUpRightIcon className="size-3.5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600" />

      {brackets && (
        <span
          aria-hidden="true"
          className="font-mono text-xs text-blue-600 opacity-0 transition-all duration-200 translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
        >
          ]
        </span>
      )}

      <AnimatePresence>
        {open && hasPopover && (
          <motion.span
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className={cn(
              "bg-popover text-popover-foreground pointer-events-none absolute left-1/2 z-40 -translate-x-1/2 shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)]",
              preview
                ? "w-68 overflow-hidden rounded-2xl border text-left"
                : "whitespace-nowrap rounded-lg border px-2.5 py-1 font-mono text-[11px]",
              placeBelow ? "top-full mt-2.5" : "bottom-full mb-2.5"
            )}
            exit={{ opacity: 0, scale: 0.96, y: placeBelow ? -6 : 6 }}
            initial={
              reduceMotion
                ? false
                : { opacity: 0, scale: 0.96, y: placeBelow ? -6 : 6 }
            }
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {preview ? (
              <span className="block">
                {preview.image && (
                  <span className="relative block aspect-[16/9] w-full overflow-hidden border-b bg-muted">
                    <img
                      alt=""
                      className="h-full w-full object-cover"
                      src={preview.image}
                    />
                    {preview.tag && (
                      <span className="absolute top-2 right-2 rounded-md bg-background/90 px-2 py-0.5 font-mono text-[10px] font-medium text-foreground backdrop-blur-xs">
                        {preview.tag}
                      </span>
                    )}
                  </span>
                )}
                <span className="block p-3.5">
                  <span className="flex items-center justify-between gap-2 font-mono text-[10px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1 truncate">
                      <GlobeIcon className="size-3 shrink-0" />
                      <span className="truncate">
                        {preview.url ?? formatDisplayUrl(href)}
                      </span>
                    </span>
                    {!preview.image && preview.tag && (
                      <span className="shrink-0 rounded bg-accent px-1.5 py-0.5 text-[10px] text-accent-foreground">
                        {preview.tag}
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block text-sm font-semibold leading-snug text-foreground">
                    {preview.title}
                  </span>
                  {preview.description && (
                    <span className="mt-1 block line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {preview.description}
                    </span>
                  )}
                </span>
              </span>
            ) : (
              callout
            )}
          </motion.span>
        )}
      </AnimatePresence>
    </a>
  );
};
