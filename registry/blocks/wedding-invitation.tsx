"use client";

import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface WeddingInvitationProps {
  images?: string[];
  names?: [string, string];
}

const NAVY = "#14213d";
const RED = "#e4572e";
const CREAM = "#f3ecdc";
const BLUE = "#1f4e9c";
const WEDDING = new Date(2027, 10, 20, 16, 0, 0);
const ALPHA = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:-";
const AIRMAIL = "repeating-linear-gradient(135deg, #d62828 0 14px, #f3ecdc 14px 24px, #1f4e9c 24px 38px, #f3ecdc 38px 48px)";

const LEGS = [
  {
    code: "LEG 1",
    day: "Fri 19 Nov",
    items: [
      ["6:00 pm", "Garden welcome", "Drinks on the lawn. Come as you are."],
      ["8:00 pm", "Supper under the trees", "Wood-fired dinner, long tables, no seating chart."],
    ],
    place: "The lawn",
    title: "Touchdown",
  },
  {
    code: "LEG 2",
    day: "Sat 20 Nov",
    items: [
      ["4:00 pm", "The ceremony", "Under the old fig tree. Please be seated by 3:45."],
      ["5:00 pm", "Golden hour toast", "Sparkling wine, small bites, endless photographs."],
      ["7:00 pm", "Reception", "Dinner, speeches, then the floor is yours."],
      ["11:30 pm", "Midnight chai", "Last song is a surprise. Do not leave early."],
    ],
    place: "The fig tree",
    title: "The wedding",
  },
  {
    code: "LEG 3",
    day: "Sun 21 Nov",
    items: [["10:30 am", "Farewell brunch", "Slow brunch, filter coffee, goodbyes with no rush."]],
    place: "The terrace",
    title: "Safe journey",
  },
];

const ADVISORIES = [
  { back: "Garden formal. Linen, silk and soft colours. Block heels or flats, because lawns swallow stilettos.", front: "Baggage allowance", hint: "Dress code" },
  { back: "Free parking at the villa. A shuttle leaves the Lakeview hotel every 30 minutes from 2:30 pm.", front: "Ground transport", hint: "Getting there" },
  { back: "The ceremony is adults only. Sunday brunch welcomes little passengers of every size.", front: "Small passengers", hint: "Children" },
  { back: "Your presence is the gift. If you insist, a honeymoon fund link appears after you check in.", front: "Duty free", hint: "Gifts" },
];

const hash = (text: string) => [...text.toUpperCase()].reduce((total, char) => (total * 31 + char.charCodeAt(0)) % 100003, 7);

/* ───────── split flap ───────── */

const Flap = ({ char, delay }: { char: string; delay: number }) => {
  const target = ALPHA.includes(char) ? char : " ";
  const [shown, setShown] = useState(" ");
  const current = useRef(" ");

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        if (current.current === target) {
          clearInterval(timer);
          return;
        }
        const next = ALPHA[(ALPHA.indexOf(current.current) + 1) % ALPHA.length];
        current.current = next;
        setShown(next);
      }, 38);
    }, delay);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [target, delay]);

  return (
    <span className="relative grid h-5 w-[0.7rem] place-items-center overflow-hidden rounded-[2px] font-mono text-[0.62rem] font-bold text-[#f3ecdc] sm:h-10 sm:w-7 sm:text-xl" style={{ background: "#1b1b1b" }}>
      <motion.span animate={{ rotateX: 0 }} initial={{ rotateX: -80 }} key={shown} transition={{ duration: 0.08 }}>{shown}</motion.span>
      <span aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-black/70" />
    </span>
  );
};

const FlapText = ({ text, base = 0 }: { base?: number; text: string }) => (
  <span aria-label={text} className="inline-flex gap-px sm:gap-[2px]">
    {text.split("").map((char, index) => (
      <Flap char={char} delay={base + index * 45} key={index} />
    ))}
  </span>
);

const Board = () => {
  const STATUS = ["BOARDING", "ON TIME", "GATE OPEN"];
  const [status, setStatus] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setStatus((value) => (value + 1) % STATUS.length), 4200);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const rows = [
    ["16:00", "UDAIPUR", STATUS[status]],
    ["17:00", "TOAST", "LANDING"],
    ["19:00", "DINNER", "ON TIME"],
  ];
  return (
    <div className="mx-auto w-fit max-w-full rounded-[26px] shadow-[0_2px_4px_#0001,0_24px_44px_-14px_#12182652] p-3 sm:p-5" style={{ background: "#0f0f0f" }}>
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.25em] text-[#f2b134] uppercase sm:text-xs">
        <span>Departures</span>
        <span>IM 2027</span>
      </div>
      <div className="flex flex-col gap-1.5 sm:gap-2">
        {rows.map((row, index) => (
          <div className="flex items-center gap-1.5 sm:gap-4" key={index}>
            <FlapText base={index * 200} text={row[0]} />
            <FlapText base={index * 200 + 100} text={row[1].padEnd(7)} />
            <FlapText base={index * 200 + 200} text={row[2].padEnd(9)} />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ───────── countdown ───────── */

const Countdown = () => {
  const [left, setLeft] = useState(0);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, WEDDING.getTime() - Date.now()));
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);
  const parts = [
    ["Days", String(Math.floor(left / 86400000)).padStart(3, "0")],
    ["Hours", String(Math.floor(left / 3600000) % 24).padStart(2, "0")],
    ["Min", String(Math.floor(left / 60000) % 60).padStart(2, "0")],
    ["Sec", String(Math.floor(left / 1000) % 60).padStart(2, "0")],
  ];
  return (
    <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
      {parts.map(([label, value]) => (
        <div className="text-center" key={label}>
          <FlapText text={value} />
          <p className="mt-2 font-mono text-[10px] tracking-[0.25em] uppercase opacity-70">{label}</p>
        </div>
      ))}
    </div>
  );
};

/* ───────── boarding pass ───────── */

const Field = ({ children, label }: { children: React.ReactNode; label: string }) => (
  <div className="min-w-0">
    <p className="font-mono text-[9px] tracking-[0.2em] uppercase opacity-60">{label}</p>
    <div className="truncate text-base leading-tight font-bold uppercase sm:text-xl">{children}</div>
  </div>
);

const Barcode = ({ seed }: { seed: number }) => (
  <svg aria-hidden className="h-12 w-full" preserveAspectRatio="none" viewBox="0 0 200 40">
    {Array.from({ length: 50 }, (_, index) => {
      const width = Math.round((1 + Math.abs(Math.sin((index + 1) * (seed % 97 + 3))) * 3) * 10) / 10;
      return <rect fill={NAVY} height="40" key={index} width={width} x={index * 4} />;
    })}
  </svg>
);

const BoardingPass = ({ names }: { names: [string, string] }) => {
  const reduce = useReducedMotion();
  const [name, setName] = useState("");
  const [going, setGoing] = useState(true);
  const [seats, setSeats] = useState(1);
  const [meal, setMeal] = useState("Veg");
  const [torn, setTorn] = useState(false);
  const [nudge, setNudge] = useState(0);

  const clean = name.trim();
  const h = hash(clean || "guest");
  const seat = `${(h % 28) + 2}${"ABCDEF"[h % 6]}`;

  const tear = () => {
    if (clean.length < 2) {
      setNudge((value) => value + 1);
      return;
    }
    setTorn(true);
  };

  return (
    <div className="mx-auto max-w-4xl">
      <motion.div animate={{ x: nudge ? [0, -8, 8, -5, 5, 0] : 0 }} className="relative flex flex-col drop-shadow-[0_30px_30px_rgb(20_33_61/0.25)] md:flex-row" key={nudge} transition={{ duration: 0.4 }}>
        {/* main */}
        <div className="relative flex-1 overflow-hidden rounded-t-3xl bg-white md:rounded-l-3xl md:rounded-tr-none" style={{ color: NAVY }}>
          <div className="flex items-center justify-between px-6 py-3 font-mono text-[11px] tracking-[0.2em] text-white uppercase" style={{ background: RED }}>
            <span>IM Airways · Boarding pass</span>
            <span>Class: Family & friends</span>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-5 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-2 sm:gap-3">
              <div>
                <p className="font-mono text-[9px] tracking-[0.2em] uppercase opacity-60">From</p>
                <p className="text-[2rem] leading-none font-black tracking-[-0.052em] sm:text-7xl">HOME</p>
              </div>
              <div className="relative h-px min-w-0 flex-1" style={{ background: `repeating-linear-gradient(90deg, ${NAVY} 0 6px, transparent 6px 12px)` }}>
                <motion.svg animate={reduce ? undefined : { x: ["-60%", "60%"] }} className="absolute top-1/2 left-1/2 size-8 -translate-x-1/2 -translate-y-1/2 rotate-90" style={{ color: RED }} transition={{ duration: 3, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }} viewBox="0 0 24 24">
                  <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" fill="currentColor" />
                </motion.svg>
              </div>
              <div className="text-right">
                <p className="font-mono text-[9px] tracking-[0.2em] uppercase opacity-60">To · Udaipur</p>
                <p className="text-[2rem] leading-none font-black tracking-[-0.052em] sm:text-7xl" style={{ color: BLUE }}>UDR</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3">
              <div className="col-span-2 sm:col-span-3">
                <label className="font-mono text-[9px] tracking-[0.2em] uppercase opacity-60" htmlFor="pax">Passenger — type your name</label>
                <input
                  autoComplete="off"
                  className="w-full border-b-2 bg-transparent pb-1 text-2xl font-bold uppercase outline-none placeholder:opacity-25 sm:text-3xl"
                  id="pax"
                  maxLength={22}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your name here"
                  style={{ borderColor: nudge && clean.length < 2 ? RED : NAVY }}
                  value={name}
                />
                {nudge > 0 && clean.length < 2 && <p className="mt-1 text-xs" style={{ color: RED }}>Every passenger needs a name before check-in.</p>}
              </div>
              <Field label="Date">20 Nov 2027</Field>
              <Field label="Boarding">15:30</Field>
              <Field label="Gate">Fig tree</Field>
              <Field label="Seat">
                <motion.span animate={{ opacity: 1, y: 0 }} className="inline-block" initial={{ opacity: 0, y: 8 }} key={seat}>{seat}</motion.span>
              </Field>
              <Field label="Group">{(h % 3) + 1}</Field>
              <Field label="Flight">IM 2027</Field>
            </div>

            <div className="flex items-end justify-between gap-4 sm:gap-6">
              <div className="w-28 shrink-0 sm:w-64"><Barcode seed={h} /></div>
              <p className="max-w-[12rem] text-right text-xs leading-snug opacity-70">The wedding of {names[0]} & {names[1]}. Please arrive with an open heart and comfortable shoes.</p>
            </div>
          </div>

          <AnimatePresence>
            {torn && (
              <motion.div animate={{ opacity: 1, rotate: -9, scale: 1 }} className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-xl border-[5px] px-6 py-3 text-center font-black tracking-tight uppercase" initial={{ opacity: 0, rotate: -25, scale: 2.4 }} style={{ borderColor: going ? BLUE : RED, color: going ? BLUE : RED }} transition={{ damping: 12, stiffness: 220, type: "spring" }}>
                <p className="text-3xl sm:text-5xl">{going ? "Checked in" : "Regrets sent"}</p>
                <p className="font-mono text-[11px] tracking-[0.2em]">{going ? `${seats} seat${seats > 1 ? "s" : ""} · ${seat} · ${meal} menu` : "We will save you a photograph"}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* perforation */}
        <div aria-hidden className="relative z-10 hidden w-0 md:block">
          <span className="absolute -top-3 left-1/2 size-6 -translate-x-1/2 rounded-full" style={{ background: CREAM }} />
          <span className="absolute -bottom-3 left-1/2 size-6 -translate-x-1/2 rounded-full" style={{ background: CREAM }} />
          <span className="absolute inset-y-4 left-0 border-l-2 border-dashed" style={{ borderColor: `${NAVY}55` }} />
        </div>
        <div aria-hidden className="relative z-10 h-0 md:hidden">
          <span className="absolute top-0 -left-3 size-6 -translate-y-1/2 rounded-full" style={{ background: CREAM }} />
          <span className="absolute top-0 -right-3 size-6 -translate-y-1/2 rounded-full" style={{ background: CREAM }} />
        </div>

        {/* stub */}
        <motion.div
          animate={torn ? { opacity: 0, rotate: 24, x: 160, y: 180 } : { opacity: 1, rotate: 0, x: 0, y: 0 }}
          className="relative cursor-grab touch-none rounded-b-3xl bg-white p-6 active:cursor-grabbing md:w-72 md:rounded-r-3xl md:rounded-bl-none"
          drag={!torn}
          dragElastic={0.5}
          dragSnapToOrigin
          onDragEnd={(_, info) => {
            if (Math.hypot(info.offset.x, info.offset.y) > 110) {
              tear();
            }
          }}
          style={{ color: NAVY }}
          transition={torn ? { duration: 0.8, ease: "easeIn" } : { damping: 20, stiffness: 300, type: "spring" }}
        >
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase" style={{ color: RED }}>Check-in · RSVP by 1 Oct</p>
          <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl p-1" style={{ background: `${NAVY}12` }}>
            {[true, false].map((value) => (
              <button className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 relative cursor-pointer rounded-lg px-2 py-2 text-xs font-bold uppercase" key={String(value)} onClick={() => setGoing(value)} onPointerDown={(event) => event.stopPropagation()} style={{ color: going === value ? NAVY : `${NAVY}88` }} type="button">
                {going === value && <motion.span className="absolute inset-0 rounded-lg bg-white shadow" layoutId="pax-going" transition={{ damping: 30, stiffness: 400, type: "spring" }} />}
                <span className="relative">{value ? "Flying in" : "Can't fly"}</span>
              </button>
            ))}
          </div>

          <AnimatePresence initial={false}>
            {going && (
              <motion.div animate={{ height: "auto", opacity: 1 }} className="overflow-hidden" exit={{ height: 0, opacity: 0 }} initial={{ height: 0, opacity: 0 }}>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-60">Seats</span>
                  <div className="flex items-center gap-3" onPointerDown={(event) => event.stopPropagation()}>
                    <button aria-label="One fewer" className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 size-8 cursor-pointer rounded-full border-2 font-bold disabled:opacity-30" disabled={seats <= 1} onClick={() => setSeats((v) => v - 1)} style={{ borderColor: NAVY }} type="button">−</button>
                    <motion.span animate={{ scale: 1 }} className="w-5 text-center text-2xl font-black" initial={{ scale: 1.5 }} key={seats}>{seats}</motion.span>
                    <button aria-label="One more" className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 size-8 cursor-pointer rounded-full border-2 font-bold disabled:opacity-30" disabled={seats >= 4} onClick={() => setSeats((v) => v + 1)} style={{ borderColor: NAVY }} type="button">+</button>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5" onPointerDown={(event) => event.stopPropagation()}>
                  {["Veg", "Non-veg", "Vegan", "Jain"].map((item) => (
                    <button aria-pressed={meal === item} className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 cursor-pointer rounded-full border-2 px-3 py-1 text-xs font-bold uppercase" key={item} onClick={() => setMeal(item)} style={{ background: meal === item ? NAVY : "transparent", borderColor: NAVY, color: meal === item ? "#fff" : NAVY }} type="button">{item}</button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border-2 border-dashed px-3 py-3 text-xs font-bold uppercase" style={{ borderColor: `${NAVY}55` }}>
            <span>Tear off to check in</span>
            <motion.span animate={{ x: [0, 8, 0] }} style={{ color: RED }} transition={{ duration: 1.2, repeat: Number.POSITIVE_INFINITY }}>➜</motion.span>
          </div>
          <button className="mt-3 w-full cursor-pointer rounded-full py-2.5 text-xs font-bold tracking-wider text-white uppercase active:scale-[0.98]" onClick={tear} onPointerDown={(event) => event.stopPropagation()} style={{ background: NAVY }} type="button">Or just tap to check in</button>
        </motion.div>
      </motion.div>
      {torn && (
        <div className="mt-6 text-center">
          <button className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 cursor-pointer text-sm font-semibold underline underline-offset-4" onClick={() => setTorn(false)} type="button">Change my answer</button>
        </div>
      )}
    </div>
  );
};

/* ───────── flight path ───────── */

const P = [[40, 190], [250, -50], [560, 280], [760, 40]] as const;
const point = (t: number) => {
  const u = 1 - t;
  const x = u ** 3 * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t ** 3 * P[3][0];
  const y = u ** 3 * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t ** 3 * P[3][1];
  return [x, y] as const;
};
const angle = (t: number) => {
  const [x1, y1] = point(Math.max(0, t - 0.01));
  const [x2, y2] = point(Math.min(1, t + 0.01));
  return (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
};
const NODE_T = [0.04, 0.5, 0.96];

const FlightPath = () => {
  const [leg, setLeg] = useState(0);
  const t = useMotionValue(NODE_T[0]);
  const left = useTransform(t, (value) => `${(point(value)[0] / 800) * 100}%`);
  const top = useTransform(t, (value) => `${((point(value)[1] + 10) / 240) * 100}%`);
  const rotate = useTransform(t, (value) => angle(value));
  const trail = useTransform(t, (value) => value);

  useEffect(() => {
    const controls = animate(t, NODE_T[leg], { damping: 20, stiffness: 36, type: "spring" });
    return () => controls.stop();
  }, [leg, t]);

  const current = LEGS[leg];
  return (
    <div className="mx-auto max-w-4xl">
      <div className="relative aspect-[800/240] w-full">
        <svg aria-hidden className="absolute inset-0 size-full overflow-visible" viewBox="0 -10 800 240">
          <path d={`M${P[0][0]} ${P[0][1]} C ${P[1][0]} ${P[1][1]}, ${P[2][0]} ${P[2][1]}, ${P[3][0]} ${P[3][1]}`} fill="none" stroke={NAVY} strokeDasharray="3 9" strokeLinecap="round" strokeOpacity="0.35" strokeWidth="3" />
          <motion.path d={`M${P[0][0]} ${P[0][1]} C ${P[1][0]} ${P[1][1]}, ${P[2][0]} ${P[2][1]}, ${P[3][0]} ${P[3][1]}`} fill="none" stroke={RED} strokeLinecap="round" strokeWidth="4" style={{ pathLength: trail }} />
        </svg>
        {LEGS.map((item, index) => {
          const [x, y] = point(NODE_T[index]);
          return (
            <button
              aria-label={`${item.code}: ${item.title}`}
              aria-pressed={leg === index}
              className="absolute z-10 grid size-5 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full border-[3px] bg-white transition-transform hover:scale-125 sm:size-7"
              key={item.code}
              onClick={() => setLeg(index)}
              style={{ borderColor: leg >= index ? RED : NAVY, left: `${(x / 800) * 100}%`, top: `${((y + 10) / 240) * 100}%` }}
              type="button"
            />
          );
        })}
        {LEGS.map((item, index) => {
          const [x, y] = point(NODE_T[index]);
          return (
            <p className={`pointer-events-none absolute z-0 whitespace-nowrap ${index === 2 ? "-translate-x-[85%]" : "-translate-x-1/2"} font-mono text-[10px] tracking-[0.15em] uppercase sm:text-xs`} key={item.code} style={{ color: NAVY, left: `${(x / 800) * 100}%`, top: `${((y + 10) / 240) * 100 + (index === 1 ? -11 : 9)}%` }}>{item.day}</p>
          );
        })}
        <motion.svg aria-hidden className="pointer-events-none absolute z-20 size-8 -translate-x-1/2 -translate-y-1/2 sm:size-11" style={{ color: NAVY, left, rotate, top }} viewBox="0 0 24 24">
          <g transform="rotate(90 12 12)"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" fill="currentColor" /></g>
        </motion.svg>
      </div>

      <div className="mt-6 rounded-3xl bg-white p-6 sm:p-8" style={{ color: NAVY }}>
        <AnimatePresence mode="wait">
          <motion.div animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} initial={{ opacity: 0, y: 12 }} key={leg} transition={{ duration: 0.25 }}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-3xl font-black tracking-[-0.03em] uppercase sm:text-5xl">{current.title}</p>
              <p className="font-mono text-xs tracking-[0.2em] uppercase" style={{ color: RED }}>{current.code} · {current.day} · {current.place}</p>
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {current.items.map(([time, title, note]) => (
                <li className="rounded-2xl border-2 px-4 py-3" key={title} style={{ borderColor: `${NAVY}22` }}>
                  <p className="font-mono text-[11px] tracking-[0.2em] uppercase" style={{ color: BLUE }}>{time}</p>
                  <p className="text-lg font-bold uppercase">{title}</p>
                  <p className="text-sm opacity-70">{note}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ───────── advisories ───────── */

const Advisory = ({ item }: { item: (typeof ADVISORIES)[number] }) => {
  const [flipped, setFlipped] = useState(false);
  return (
    <button aria-pressed={flipped} className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 relative h-48 cursor-pointer text-left outline-none focus-visible:ring-4 focus-visible:ring-[#e4572e]/50" onClick={() => setFlipped((value) => !value)} style={{ perspective: 900 }} type="button">
      <motion.span animate={{ rotateY: flipped ? 180 : 0 }} className="absolute inset-0 block" style={{ transformStyle: "preserve-3d" }} transition={{ damping: 18, stiffness: 110, type: "spring" }}>
        <span className="absolute inset-0 flex flex-col justify-between rounded-2xl border-[3px] p-5 [backface-visibility:hidden]" style={{ background: CREAM, borderColor: NAVY, color: NAVY }}>
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: RED }}>{item.hint}</span>
          <span className="text-2xl leading-[0.95] font-black tracking-[-0.03em] uppercase">{item.front}</span>
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-60">Tap to read</span>
        </span>
        <span className="absolute inset-0 flex items-center rounded-2xl p-5 text-sm leading-relaxed [backface-visibility:hidden]" style={{ background: NAVY, color: CREAM, transform: "rotateY(180deg)" }}>{item.back}</span>
      </motion.span>
    </button>
  );
};

const Passport = ({ images }: { images: string[] }) => (
  <div className="mx-auto grid max-w-4xl grid-cols-3 gap-3 sm:gap-6">
    {images.slice(0, 3).map((src, index) => (
      <motion.div className="group relative aspect-[3/4] overflow-hidden rounded-xl border-[3px] bg-white p-2" initial={{ rotate: (index - 1) * 3 }} key={src} style={{ borderColor: NAVY }} whileHover={{ rotate: 0, y: -6 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="size-full rounded-md object-cover" draggable={false} src={src} />
        <motion.span animate={{ opacity: 1, rotate: [-30 + index * 20, -12 + index * 10], scale: [2, 1] }} className="absolute right-2 bottom-2 grid size-16 place-items-center rounded-full border-4 text-center font-mono text-[9px] leading-tight font-bold tracking-wider uppercase sm:size-20 sm:text-[10px]" initial={{ opacity: 0 }} style={{ borderColor: RED, color: RED }} transition={{ delay: 0.4 + index * 0.25, duration: 0.4 }} viewport={{ once: true }} whileInView={{ opacity: 0.9 }}>
          Seen<br />together<br />{`0${index + 1}/2027`}
        </motion.span>
      </motion.div>
    ))}
  </div>
);

const Title = ({ children, kicker }: { children: string; kicker: string }) => (
  <div className="mb-8 text-center">
    <p className="font-mono text-[11px] tracking-[0.25em] uppercase" style={{ color: RED }}>{kicker}</p>
    <h3 className="mt-2 text-[clamp(2.25rem,1.2rem_+_4vw,4.5rem)] leading-[0.92] font-black tracking-[-0.052em] uppercase">{children}</h3>
  </div>
);

/** A wedding invitation as a flight. A split-flap departures board, a boarding pass personalised with each guest's name (seat and barcode included), a stub you tear off to RSVP, a flight-path itinerary, flip-card travel advisories and passport stamps. */
export default function WeddingInvitation({ images = [], names = ["Ishaan", "Mira"] }: WeddingInvitationProps) {
  const reduce = useReducedMotion();
  return (
    <section className="p-2 sm:p-5" style={{ background: AIRMAIL }}>
      <div className="relative overflow-hidden rounded-[10px] px-4 py-12 sm:px-8 sm:py-16" style={{ background: CREAM, color: NAVY }}>
        <header className="relative text-center">
          {!reduce && (
            <motion.div animate={{ x: ["-30vw", "30vw"] }} aria-hidden className="pointer-events-none absolute top-2 left-1/2 flex items-center" transition={{ duration: 14, ease: "linear", repeat: Number.POSITIVE_INFINITY }}>
              <span className="h-[3px] w-40 rounded-full" style={{ background: "linear-gradient(90deg, transparent, #1f4e9c66)" }} />
              <svg className="size-8 rotate-90" style={{ color: NAVY }} viewBox="0 0 24 24"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" fill="currentColor" /></svg>
            </motion.div>
          )}
          <p className="pt-16 font-mono text-[11px] tracking-[0.3em] uppercase" style={{ color: RED }}>Now boarding · IM 2027</p>
          <h2 className="mt-4 leading-[0.85] font-black tracking-[-0.05em] uppercase" style={{ fontSize: "clamp(3rem, 12vw, 9rem)" }}>
            <motion.span animate={{ opacity: 1, y: 0 }} className="block" initial={{ opacity: 0, y: 50 }} transition={{ damping: 16, delay: 0.1, stiffness: 90, type: "spring" }}>{names[0]}</motion.span>
            <motion.span animate={{ opacity: 1, y: 0 }} className="block" initial={{ opacity: 0, y: 50 }} style={{ color: RED }} transition={{ damping: 16, delay: 0.25, stiffness: 90, type: "spring" }}>+ {names[1]}</motion.span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-lg font-medium">are getting married in Udaipur, and your seat is reserved. Type your name below to print your boarding pass.</p>
        </header>

        <div className="mt-12"><Board /></div>

        <div className="mt-20"><BoardingPass names={names} /></div>

        <div className="mt-24">
          <Title kicker="Your itinerary">Three days, one flight path</Title>
          <FlightPath />
        </div>

        <div className="mt-24">
          <Title kicker="Before you fly">Travel advisories</Title>
          <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ADVISORIES.map((item) => (
              <Advisory item={item} key={item.front} />
            ))}
          </div>
        </div>

        {images.length >= 3 && (
          <div className="mt-24">
            <Title kicker="Previous destinations">Our passport</Title>
            <Passport images={images} />
          </div>
        )}

        <footer className="mt-24 text-center">
          <Title kicker="Time to departure">See you on the runway</Title>
          <Countdown />
          <p className="mt-10 font-mono text-[11px] tracking-[0.25em] uppercase opacity-60">Thank you for flying with {names[0]} & {names[1]}</p>
        </footer>
      </div>
    </section>
  );
}
