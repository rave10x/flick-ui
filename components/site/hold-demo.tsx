"use client";

import { HoldButton } from "@/registry/flick/hold-button";
import { HoldKineticButton } from "@/registry/flick/hold-kinetic-button";
import { HoldRadialButton } from "@/registry/flick/hold-radial-button";
import { toast } from "@/registry/flick/toast";

export const HoldDemo = () => (
  <div className="flex flex-wrap items-center justify-center gap-4">
    <HoldButton onComplete={() => toast.success("Order placed")}>
      Hold to confirm
    </HoldButton>
    <HoldButton destructive onComplete={() => toast.error("Project deleted")}>
      Hold to delete
    </HoldButton>
  </div>
);

export const HoldRadialDemo = () => (
  <div className="flex flex-wrap items-center justify-center gap-4">
    <HoldRadialButton onComplete={() => toast.success("Pulse deployed")}>
      Hold to deploy
    </HoldRadialButton>
    <HoldRadialButton destructive onComplete={() => toast.error("Access revoked")}>
      Revoke key
    </HoldRadialButton>
  </div>
);

export const HoldKineticDemo = () => (
  <div className="flex flex-wrap items-center justify-center gap-4">
    <HoldKineticButton onComplete={() => toast.success("Sequence armed")}>
      Hold to arm
    </HoldKineticButton>
    <HoldKineticButton destructive onComplete={() => toast.error("Cache purged")}>
      Purge cache
    </HoldKineticButton>
  </div>
);
