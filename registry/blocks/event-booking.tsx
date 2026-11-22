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
    <section className="mx-auto grid w-full max-w-5xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
      <div className="flex flex-col gap-6">
        <h2 className="text-4xl font-bold tracking-tight text-balance">Pick a night</h2>
        <DateStrip days={14} onValueChange={(value) => { setDate(value); setBooked(null); }} start={START} />
        <div className="flex items-center gap-4">
          <HoldButton onComplete={() => setBooked(date)}>Hold to book</HoldButton>
          <p aria-live="polite" className="text-muted-foreground text-sm">
            {booked ? `Booked for ${format(booked)}` : "Hold for a second to confirm"}
          </p>
        </div>
      </div>
      <div className="flex justify-center">
        <TearTicket stub={<span className="text-xs font-semibold tracking-wide">ADMIT ONE</span>}>
          <p className="text-muted-foreground text-xs font-medium">{format(date)}</p>
          <p className="mt-1 text-lg font-semibold">Harbor Jazz Night</p>
          <p className="text-muted-foreground mt-1 text-sm">Gate B, doors at 19:30</p>
        </TearTicket>
      </div>
    </section>
  );
}
