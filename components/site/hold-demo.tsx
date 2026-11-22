"use client";

import { HoldButton } from "@/registry/flick/hold-button";
import { toast } from "@/registry/flick/toast";

export const HoldDemo = () => (
  <div className="flex flex-col items-center gap-4">
    <HoldButton onComplete={() => toast.success("Order placed")}>
      Hold to confirm
    </HoldButton>
    <HoldButton destructive onComplete={() => toast.error("Project deleted")}>
      Hold to delete
    </HoldButton>
  </div>
);
