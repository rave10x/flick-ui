"use client";

import * as React from "react";

import { Odometer } from "@/registry/flick/odometer";

const FORMAT = { currency: "USD", style: "currency" } as const;

export const OdometerDemo = ({ controls = true }: { controls?: boolean }) => {
  const [value, setValue] = React.useState(12_480.5);

  return (
    <div className="flex flex-col items-center gap-5">
      <Odometer className="text-5xl font-semibold tracking-tight" format={FORMAT} value={value} />
      {controls && (
        <div className="flex gap-2">
          <button
            className="bg-card hover:bg-accent h-9 cursor-pointer rounded-lg border px-3.5 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500"
            onClick={() => setValue((current) => current + 250)}
            type="button"
          >
            Add $250
          </button>
          <button
            className="bg-card hover:bg-accent h-9 cursor-pointer rounded-lg border px-3.5 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-blue-500"
            onClick={() => setValue(Math.round(Math.random() * 9_999_900) / 100)}
            type="button"
          >
            Randomize
          </button>
        </div>
      )}
    </div>
  );
};
