"use client";

import { useState } from "react";

import { PropsTable, type PropDoc } from "@/components/site/props-table";
import { FlikSlider } from "@/registry/flick/flik-slider";

const SLIDER_PROPS: PropDoc[] = [
  {
    default: "—",
    description: "Controlled numeric value.",
    name: "value",
    type: "number",
  },
  {
    default: "min",
    description: "Initial value when used uncontrolled.",
    name: "defaultValue",
    type: "number",
  },
  {
    default: "—",
    description: "Callback fired whenever the slider value changes.",
    name: "onValueChange",
    type: "(value: number) => void",
  },
  {
    default: "0",
    description: "Minimum numeric value.",
    name: "min",
    type: "number",
  },
  {
    default: "100",
    description: "Maximum numeric value.",
    name: "max",
    type: "number",
  },
  {
    default: "1",
    description: "Step increment (supports decimal steps such as 0.1).",
    name: "step",
    type: "number",
  },
  {
    default: "—",
    description: "Accessible label displayed above the track with live value badge.",
    name: "label",
    type: "string",
  },
  {
    default: '""',
    description: 'Unit suffix appended to the value badge and drag tooltip (e.g. "px", "%").',
    name: "unit",
    type: "string",
  },
  {
    default: "false",
    description: "Show step notch ticks along the track when step count is 12 or fewer.",
    name: "showTicks",
    type: "boolean",
  },
  {
    default: "true",
    description: "Show the floating value tooltip above the thumb while dragging.",
    name: "showTooltip",
    type: "boolean",
  },
  {
    default: "false",
    description: "Disable pointer and keyboard interaction.",
    name: "disabled",
    type: "boolean",
  },
];

export const FlikSliderDemo = () => {
  const [perspective, setPerspective] = useState(1100);
  const [intensity, setIntensity] = useState(1.2);
  const [cards, setCards] = useState(4);

  return (
    <div className="bg-background/60 flex w-full max-w-md flex-col gap-6 rounded-2xl border p-6 shadow-xs">
      <FlikSlider
        label="Perspective depth"
        max={1800}
        min={600}
        onValueChange={setPerspective}
        step={50}
        unit="px"
        value={perspective}
      />
      <FlikSlider
        label="Rotation intensity"
        max={2}
        min={0}
        onValueChange={setIntensity}
        step={0.1}
        unit="x"
        value={intensity}
      />
      <FlikSlider
        label="Visible cards"
        max={6}
        min={1}
        onValueChange={setCards}
        showTicks
        step={1}
        value={cards}
      />
    </div>
  );
};

export const FlikSliderDocs = () => (
  <div className="flex flex-col gap-12 border-t pt-10">
    <section className="flex scroll-mt-24 flex-col gap-4" id="examples">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">States &amp; variants</h2>
        <p className="text-muted-foreground mt-1 text-sm">
          Supports discrete tick notches, decimal steps, unit badges, and disabled states.
        </p>
      </div>
      <div className="bg-card grid gap-6 rounded-2xl border p-6 sm:grid-cols-2">
        <FlikSlider defaultValue={64} label="Opacity" max={100} min={0} unit="%" />
        <FlikSlider defaultValue={3} label="Grid columns" max={6} min={1} showTicks step={1} />
        <FlikSlider defaultValue={0.8} label="Spring damping" max={2} min={0.2} step={0.1} unit="s" />
        <FlikSlider defaultValue={40} disabled label="Locked value" max={100} min={0} unit="%" />
      </div>
    </section>

    <PropsTable
      description="Props accepted by FlikSlider."
      props={SLIDER_PROPS}
    />
  </div>
);
