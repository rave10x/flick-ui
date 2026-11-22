"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export interface FloatingInputProps
  extends Omit<React.ComponentProps<"input">, "placeholder"> {
  label: string;
}

export const FloatingInput = ({
  className,
  id,
  label,
  ...props
}: FloatingInputProps) => {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  return (
    <div className={cn("group relative w-full", className)}>
      <input
        className="peer bg-background border-input h-14 w-full rounded-xl border px-4 pt-5 pb-1 text-sm outline-none transition-colors placeholder-transparent focus:border-transparent"
        id={inputId}
        placeholder=" "
        {...props}
      />
      <label
        className="text-muted-foreground pointer-events-none absolute left-4 top-4 origin-left text-sm transition-all duration-200 ease-out peer-focus:top-2 peer-focus:scale-75 peer-focus:text-foreground peer-not-placeholder-shown:top-2 peer-not-placeholder-shown:scale-75"
        htmlFor={inputId}
      >
        {label}
      </label>
      <span
        aria-hidden="true"
        className="ring-foreground pointer-events-none absolute inset-0 rounded-xl ring-2 ring-offset-0 opacity-0 scale-[0.98] transition-all duration-200 ease-out peer-focus:scale-100 peer-focus:opacity-100"
      />
    </div>
  );
};
