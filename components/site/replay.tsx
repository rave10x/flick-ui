"use client";

import { RotateCcwIcon } from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";

export const Replay = ({ children }: { children: ReactNode }) => {
  const [round, setRound] = useState(0);

  return (
    <div className="flex flex-col items-center gap-6">
      <div key={round}>{children}</div>
      <button
        className="bg-card hover:bg-accent inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg border px-3.5 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500"
        onClick={() => setRound((value) => value + 1)}
        type="button"
      >
        <RotateCcwIcon className="size-4" />
        Replay
      </button>
    </div>
  );
};
