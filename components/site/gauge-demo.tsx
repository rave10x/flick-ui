"use client";

import { useState } from "react";

import { Gauge } from "@/registry/flick/gauge";

export const GaugeDemo = () => {
  const [value, setValue] = useState(62);

  return (
    <div className="flex flex-col items-center gap-6">
      <Gauge label="CPU load" value={value} />
      <label className="flex w-56 flex-col gap-2 text-sm font-medium">
        Set value
        <input
          className="accent-blue-600"
          max={100}
          min={0}
          onChange={(event) => setValue(Number(event.target.value))}
          type="range"
          value={value}
        />
      </label>
    </div>
  );
};
