"use client";

import { useState } from "react";
import { AudioLines, CreditCard } from "lucide-react";
import { Knob } from "@/registry/flick/knob";
import { SlideToConfirm } from "@/registry/flick/slide-to-confirm";

export function KnobDemo() {
  const [volume, setVolume] = useState(40);
  return (
    <div className="bg-card w-full max-w-xs rounded-[2rem] border p-5 shadow-[0_3px_0_var(--border),0_20px_35px_-16px_#15234840]">
      <div className="mb-5 flex items-center justify-between border-b pb-3">
        <span className="inline-flex items-center gap-2 text-sm font-semibold"><AudioLines className="size-4" /> Output</span>
        <span className="text-muted-foreground font-mono text-xs">Stereo</span>
      </div>
      <div className="flex items-center justify-evenly gap-3">
        {["L", "R"].map(channel => (
          <div key={channel} aria-hidden className={channel === "R" ? "order-last" : ""}>
            <div className="flex flex-col-reverse gap-[3px] rounded-md bg-zinc-950 p-1.5">
              {Array.from({length: 20}, (_, index) => (
                <span
                  key={index}
                  className="h-[3px] w-4 rounded-sm motion-safe:transition-colors"
                  style={{background: index * 5 >= volume ? "#32363e" : index > 17 ? "#ff6946" : index > 14 ? "#ffd260" : "#63e8b5"}}
                />
              ))}
            </div>
            <p className="text-muted-foreground mt-2 text-center font-mono text-xs">{channel}</p>
          </div>
        ))}
        <Knob label="Volume" onValueChange={setVolume} />
      </div>
    </div>
  );
}

export function PaymentDemo() {
  return (
    <div className="bg-card w-full max-w-sm rounded-[28px] border p-5 shadow-xl">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-muted-foreground text-xs font-medium">Demo payment</p>
          <p className="font-heading mt-1 text-3xl font-semibold tracking-tight">$48.00</p>
        </div>
        <span className="flex items-center gap-2 rounded-xl bg-blue-600 px-3 py-2.5 font-mono text-xs text-white shadow-sm">
          <CreditCard size={18} /> •• 0418
        </span>
      </div>
      <SlideToConfirm className="mt-5" successLabel="Demo complete" />
    </div>
  );
}
