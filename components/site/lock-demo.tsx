"use client";

import { CombinationLock } from "@/registry/flick/combination-lock";
import { toast } from "@/registry/flick/toast";

export const LockDemo = () => (
  <div className="flex flex-col items-center gap-3">
    <CombinationLock
      code="2580"
      onUnlock={() => toast.success("Lock opened", { duration: 2500 })}
    />
    <p className="text-muted-foreground font-mono text-xs">Hint: 2 5 8 0</p>
  </div>
);
