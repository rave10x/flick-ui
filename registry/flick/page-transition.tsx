"use client";

import { motion, useReducedMotion } from "motion/react";
import * as React from "react";

export interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
  /** Vertical offset in pixels the page slides up from. */
  offset?: number;
}

/**
 * Fades and slides each page in on navigation.
 *
 * Use it in `app/template.tsx` (templates re-mount on every navigation,
 * layouts do not):
 *
 *   import { PageTransition } from "@/components/ui/page-transition";
 *   export default function Template({ children }: { children: React.ReactNode }) {
 *     return <PageTransition>{children}</PageTransition>;
 *   }
 */
export const PageTransition = ({
  children,
  className,
  offset = 12,
}: PageTransitionProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: offset }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};
