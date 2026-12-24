"use client";

import { useState } from "react";

import { DateStrip } from "@/components/ui/date-strip";
import { HoldButton } from "@/components/ui/hold-button";
import { TearTicket } from "@/components/ui/tear-ticket";

const START = "2026-12-04";
const format = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { day: "numeric", month: "long", weekday: "long" }).format(
    new Date(`${iso}T00:00:00`)
  );

export default function EventBooking() {
  const [date, setDate] = useState(START);
  const [booked, setBooked] = useState<string | null>(null);

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:26px_26px] mx-auto grid w-full max-w-5xl items-center gap-12 px-3 sm:px-6 py-20 lg:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-6">
        <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.02] font-semibold tracking-[-0.055em] text-balance">Pick a night</h2>
        <DateStrip days={14} onValueChange={(value) => { setDate(value); setBooked(null); }} start={START} />
        <div className="flex items-center gap-4">
          <HoldButton onComplete={() => setBooked(date)}>Hold to book</HoldButton>
          <p aria-live="polite" className="text-muted-foreground text-sm">
            {booked ? `Booked for ${format(booked)}` : "Hold for a second to confirm"}
          </p>
        </div>
      </div>
      <div className="flex min-w-0 justify-center">
        <TearTicket className="w-full max-w-sm" stub={<span className="text-xs font-semibold tracking-wide">ADMIT ONE</span>}>
          <p className="text-muted-foreground text-xs font-medium">{format(date)}</p>
          <p className="mt-1 text-lg font-semibold">Harbor Jazz Night</p>
          <p className="text-muted-foreground mt-1 text-sm">Gate B, doors at 19:30</p>
        </TearTicket>
      </div>
    </section>
  );
}
