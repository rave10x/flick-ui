"use client";

import { CheckIcon, CpuIcon, LockKeyOpenIcon, RocketLaunchIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { DirectionalButton } from "@/registry/flick/directional-button";
import { SafetySwitch } from "@/registry/flick/safety-switch";
import { TumblerPin } from "@/registry/flick/tumbler-pin";

const STEPS = [
  {
    detail: "Choose your workspace cluster and runtime region.",
    icon: CpuIcon,
    id: "cluster",
    title: "Select Cluster",
  },
  {
    detail: "Dial your 4-digit hardware access PIN.",
    icon: LockKeyOpenIcon,
    id: "pin",
    title: "Set Access PIN",
  },
  {
    detail: "Lift the safety guard and arm production deploy.",
    icon: RocketLaunchIcon,
    id: "arm",
    title: "Arm & Launch",
  },
] as const;

/**
 * Circuit patch-bay onboarding wizard.
 * Completing each node animates a glowing trace wire into the next step.
 */
export default function PatchSteps() {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [cluster, setCluster] = useState("us-east-1");
  const [pin, setPin] = useState("4092");
  const [armed, setArmed] = useState(false);

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:18px_18px] mx-auto w-full max-w-2xl p-4 sm:p-6">
      <div className="bg-card rounded-[28px] border p-5 shadow-[0_16px_40px_-16px_#32527840] sm:p-7">
        {/* Patch-bay node rail with animated trace wires */}
        <div className="flex items-center justify-between gap-2">
          {STEPS.map((s, idx) => {
            const Icon = s.icon;
            const done = idx < step;
            const active = idx === step;
            return (
              <div className="flex flex-1 items-center last:flex-none" key={s.id}>
                <button
                  className={cn(
                    "relative flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border font-mono text-xs transition-colors",
                    done && "border-emerald-500/50 bg-emerald-500/15 text-emerald-400",
                    active && "border-blue-500 bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.45)]",
                    !done && !active && "border-border bg-muted/40 text-muted-foreground"
                  )}
                  onClick={() => idx <= step && setStep(idx)}
                  type="button"
                >
                  {done ? <CheckIcon className="size-4" weight="bold" /> : <Icon className="size-4" weight="bold" />}
                </button>

                {idx < STEPS.length - 1 && (
                  <div className="bg-border relative mx-2 h-0.5 flex-1 overflow-hidden rounded-full">
                    <motion.div
                      animate={{ width: idx < step ? "100%" : "0%" }}
                      className="h-full bg-gradient-to-r from-blue-500 to-emerald-400"
                      initial={false}
                      transition={{ duration: reduceMotion ? 0.01 : 0.4, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Active step body */}
        <div className="mt-7 min-h-[190px]">
          <AnimatePresence mode="wait">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              key={STEPS[step].id}
              transition={{ duration: 0.2 }}
            >
              <p className="font-mono text-[11px] uppercase tracking-widest text-blue-500">
                Node 0{step + 1} / 0{STEPS.length}
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-tight">{STEPS[step].title}</h3>
              <p className="text-muted-foreground mt-1 text-sm">{STEPS[step].detail}</p>

              <div className="mt-5">
                {step === 0 && (
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {["us-east-1", "eu-central-1", "ap-south-1"].map((region) => (
                      <button
                        className={cn(
                          "cursor-pointer rounded-xl border px-3.5 py-2.5 text-left font-mono text-xs transition-colors",
                          cluster === region
                            ? "border-blue-500 bg-blue-500/10 text-foreground"
                            : "bg-muted/40 text-muted-foreground hover:text-foreground"
                        )}
                        key={region}
                        onClick={() => setCluster(region)}
                        type="button"
                      >
                        {region}
                      </button>
                    ))}
                  </div>
                )}

                {step === 1 && (
                  <div className="flex flex-col items-start gap-2">
                    <TumblerPin onValueChange={setPin} value={pin} />
                    <span className="text-muted-foreground font-mono text-[11px]">
                      Scroll or drag digits vertically · Current: {pin}
                    </span>
                  </div>
                )}

                {step === 2 && (
                  <SafetySwitch
                    checked={armed}
                    label={`Deploy to ${cluster}`}
                    onCheckedChange={setArmed}
                  />
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer actions */}
        <div className="mt-6 flex items-center justify-between border-t pt-4">
          <button
            className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 text-muted-foreground hover:text-foreground cursor-pointer font-mono text-xs disabled:opacity-40"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            type="button"
          >
            ← Previous node
          </button>

          {step < STEPS.length - 1 ? (
            <DirectionalButton
              className="h-10 rounded-xl px-5 text-xs"
              onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
            >
              Patch next node →
            </DirectionalButton>
          ) : (
            <span className="font-mono text-xs text-emerald-400">
              {armed ? "System armed & ready" : "Lift guard above to arm"}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
