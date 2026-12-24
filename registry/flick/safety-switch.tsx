"use client";

import { ShieldAlertIcon, ShieldCheckIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

export interface SafetySwitchProps extends Omit<ComponentProps<"div">, "onChange"> {
  /** Auto-close the hinged guard after this many ms if left idle. */
  autoCloseMs?: number;
  /** Controlled active state. */
  checked?: boolean;
  /** Uncontrolled default state. */
  defaultChecked?: boolean;
  /** Label next to the guarded switch. */
  label?: string;
  /** Fired when the guarded switch is toggled. */
  onCheckedChange?: (checked: boolean) => void;
}

/**
 * Two-stage physical guarded toggle.
 * First tap flips open the hinged safety cover; second tap toggles the armed switch.
 */
export const SafetySwitch = ({
  autoCloseMs = 4500,
  checked,
  className,
  defaultChecked = false,
  label = "Production deploy",
  onCheckedChange,
  ...props
}: SafetySwitchProps) => {
  const reduceMotion = useReducedMotion();
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const [guardOpen, setGuardOpen] = useState(false);
  const timerRef = useRef<number | null>(null);

  const isChecked = checked ?? internalChecked;

  const scheduleClose = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setGuardOpen(false);
    }, autoCloseMs);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const toggleSwitch = () => {
    if (!guardOpen) {
      setGuardOpen(true);
      scheduleClose();
      return;
    }
    const next = !isChecked;
    if (checked === undefined) setInternalChecked(next);
    onCheckedChange?.(next);
    scheduleClose();
  };

  return (
    <div
      className={cn(
        "bg-card inline-flex items-center gap-4 rounded-2xl border px-5 py-4 shadow-[0_1px_2px_rgb(15_23_42/0.08),0_12px_26px_-12px_rgb(15_23_42/0.24)]",
        className
      )}
      {...props}
    >
      <div className="flex flex-col">
        <span className="text-foreground text-sm font-medium">{label}</span>
        <span className="text-muted-foreground font-mono text-[11px] uppercase tracking-wider">
          {!guardOpen ? "Guard locked" : isChecked ? "Armed · Active" : "Armed · Ready"}
        </span>
      </div>

      <div className="relative h-11 w-20 [perspective:420px]">
        {/* Underlying physical switch */}
        <button
          aria-checked={isChecked}
          aria-label={guardOpen ? `${label} switch` : `Unlock ${label} guard`}
          className={cn(
            "relative flex h-full w-full cursor-pointer items-center rounded-xl border p-1 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
            isChecked
              ? "border-blue-600/50 bg-blue-600/15"
              : "border-border bg-muted shadow-[inset_0_2px_5px_rgb(15_23_42/0.12),0_1px_0_rgb(255_255_255/0.25)]"
          )}
          onClick={toggleSwitch}
          role="switch"
          type="button"
        >
          <motion.span
            animate={{ x: isChecked ? 36 : 0 }}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-lg shadow-[inset_0_1px_0_rgb(255_255_255/0.35),inset_0_-2px_3px_rgb(0_0_0/0.06),0_2px_3px_rgb(15_23_42/0.09)] transition-colors",
              isChecked ? "bg-blue-600 text-white" : "bg-background text-muted-foreground border"
            )}
            transition={
              reduceMotion
                ? { duration: 0.01 }
                : { damping: 20, mass: 0.6, stiffness: 320, type: "spring" }
            }
          >
            {isChecked ? (
              <ShieldCheckIcon className="size-4" />
            ) : (
              <ShieldAlertIcon className="size-4" />
            )}
          </motion.span>
        </button>

        {/* Hinged translucent polycarbonate safety cover */}
        <motion.button
          animate={{
            opacity: guardOpen ? 0.3 : 1,
            rotateX: guardOpen ? 76 : 0,
          }}
          aria-hidden={guardOpen}
          className={cn(
            "absolute inset-0 flex origin-top cursor-pointer items-center justify-center rounded-xl border border-amber-500/45 bg-amber-500/15 backdrop-blur-[2px] outline-none focus-visible:ring-2 focus-visible:ring-ring",
            guardOpen && "pointer-events-none"
          )}
          onClick={() => {
            setGuardOpen(true);
            scheduleClose();
          }}
          style={{ transformStyle: "preserve-3d" }}
          tabIndex={guardOpen ? -1 : 0}
          transition={
            reduceMotion
              ? { duration: 0.01 }
              : { damping: 18, mass: 0.7, stiffness: 260, type: "spring" }
          }
          type="button"
        >
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-300">
            Lift
          </span>
        </motion.button>
      </div>
    </div>
  );
};
