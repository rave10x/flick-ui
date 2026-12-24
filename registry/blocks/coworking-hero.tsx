"use client";

import {
  ArrowCounterClockwiseIcon,
  ArrowRightIcon,
  CalendarBlankIcon,
  CompassIcon,
  MoonIcon,
  SunIcon,
  XIcon,
} from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";
import { DirectionalButton } from "@/registry/flick/directional-button";
import { Odometer } from "@/registry/flick/odometer";
import { SplitText } from "@/registry/flick/split-text";

export interface SpaceZone {
  id: string;
  name: string;
  desc: string;
  priceAmount: number | null;
  priceSuffix: string;
  priceLabel: string;
  accent: string;
  area: [number, number, number, number];
  img: string;
}

export interface CoworkingHeroProps {
  brandName?: string;
  onSubmitBooking?: (payload: {
    space: string;
    name: string;
    phone: string;
    date: string;
  }) => void;
}

const SPACES: SpaceZone[] = [
  {
    accent: "#b7a6ff",
    area: [0, 0, 190, 170],
    desc: "Lockable room for 2 to 6 people",
    id: "cabin",
    img: "/demo/coworking-hero.jpg",
    name: "Private cabin",
    priceAmount: 14999,
    priceLabel: "₹14,999 / month",
    priceSuffix: " / month",
  },
  {
    accent: "#ff6f59",
    area: [220, 0, 200, 170],
    desc: "Screen, whiteboard and six chairs",
    id: "meeting",
    img: "/demo/hotel-01.jpg",
    name: "Meeting room",
    priceAmount: 499,
    priceLabel: "₹499 / hour",
    priceSuffix: " / hour",
  },
  {
    accent: "#ffc53d",
    area: [0, 195, 200, 125],
    desc: "Sit anywhere and start today",
    id: "hot-desk",
    img: "/demo/home-02.jpg",
    name: "Hot desks",
    priceAmount: 299,
    priceLabel: "₹299 / day",
    priceSuffix: " / day",
  },
  {
    accent: "#6fc7f2",
    area: [220, 195, 200, 125],
    desc: "Same seat every day, with a locker",
    id: "own-desk",
    img: "/demo/home-03.jpg",
    name: "Own desk",
    priceAmount: 4999,
    priceLabel: "₹4,999 / month",
    priceSuffix: " / month",
  },
  {
    accent: "#2fa872",
    area: [0, 345, 420, 75],
    desc: "Sofas and chai for a break",
    id: "lounge",
    img: "/demo/hotel-02.jpg",
    name: "Lounge",
    priceAmount: null,
    priceLabel: "Free for members",
    priceSuffix: "",
  },
];

const DARK_METAL = "#1e2238";
const WALNUT_TOP =
  "linear-gradient(135deg, #c98a55 0%, #b3733f 48%, #c78650 100%)";
const GLASS_WALL = "rgba(255, 255, 255, 0.34)";

interface BoxProps {
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  color: string;
  topBackground?: string;
  z?: number;
  isLamp?: boolean;
  isScreen?: boolean;
  isGlass?: boolean;
  night?: boolean;
}

const Box3D = ({
  color,
  d,
  h,
  isGlass,
  isLamp,
  isScreen,
  night,
  topBackground,
  w,
  x,
  y,
  z = 0,
}: BoxProps) => {
  const faceColor = isLamp && night ? "#ffe9a3" : color;
  const lampShadow =
    isLamp && night ? "0 0 26px 8px rgba(255, 214, 90, 0.85)" : undefined;

  const sideStyle = (shade: string): CSSProperties => ({
    background: isGlass ? GLASS_WALL : faceColor,
    backdropFilter: isGlass ? "blur(3px)" : undefined,
    border: isGlass ? "1px solid rgba(255,255,255,0.45)" : undefined,
    boxShadow: lampShadow ?? `inset 0 0 0 99px ${shade}`,
  });

  return (
    <div
      className="pointer-events-none absolute [transform-style:preserve-3d]"
      style={{
        height: d,
        left: x,
        top: y,
        transform: `translateZ(${z}px)`,
        width: w,
      }}
    >
      {/* Top */}
      <i
        className="absolute inset-0 block"
        style={{
          background: topBackground ?? (isGlass ? GLASS_WALL : faceColor),
          border: isGlass ? "1px solid rgba(255,255,255,0.5)" : undefined,
          boxShadow: lampShadow,
          transform: `translateZ(${h}px)`,
        }}
      />
      {/* South */}
      <i
        className="absolute top-full left-0 block w-full origin-top [transform:rotateX(90deg)]"
        style={{
          ...sideStyle("rgba(0, 0, 20, 0.18)"),
          background: isScreen
            ? "linear-gradient(180deg, #38bdf8 0%, #1d4ed8 100%)"
            : sideStyle("rgba(0, 0, 20, 0.18)").background,
          height: h,
        }}
      />
      {/* North */}
      <i
        className="absolute top-0 left-0 block w-full origin-top [transform:rotateX(90deg)]"
        style={{
          ...sideStyle("rgba(0, 0, 20, 0.18)"),
          background: isScreen
            ? "linear-gradient(180deg, #38bdf8 0%, #1d4ed8 100%)"
            : sideStyle("rgba(0, 0, 20, 0.18)").background,
          height: h,
        }}
      />
      {/* East */}
      <i
        className="absolute top-0 left-full block h-full origin-left [transform:rotateY(-90deg)]"
        style={{ ...sideStyle("rgba(0, 0, 20, 0.34)"), width: h }}
      />
      {/* West */}
      <i
        className="absolute top-0 left-0 block h-full origin-left [transform:rotateY(-90deg)]"
        style={{ ...sideStyle("rgba(0, 0, 20, 0.34)"), width: h }}
      />
    </div>
  );
};

const Chair = ({ c = DARK_METAL, x, y }: { x: number; y: number; c?: string }) => (
  <>
    <Box3D color={c} d={18} h={5} w={18} x={x} y={y} z={10} />
    <Box3D color={DARK_METAL} d={6} h={10} w={6} x={x + 6} y={y + 6} />
  </>
);

const Desk = ({ d, w, x, y }: { x: number; y: number; w: number; d: number }) => (
  <>
    <Box3D
      color="#b3733f"
      d={d}
      h={4}
      topBackground={WALNUT_TOP}
      w={w}
      x={x}
      y={y}
      z={20}
    />
    <Box3D color={DARK_METAL} d={d - 8} h={20} w={4} x={x + 4} y={y + 4} />
    <Box3D color={DARK_METAL} d={d - 8} h={20} w={4} x={x + w - 8} y={y + 4} />
  </>
);

const Screen = ({ x, y }: { x: number; y: number }) => (
  <Box3D color="#11152f" d={3} h={17} isScreen w={26} x={x} y={y} z={27} />
);

const Plant = ({ x, y }: { x: number; y: number }) => (
  <>
    <Box3D color="#b86b4b" d={16} h={14} w={16} x={x} y={y} />
    <Box3D color="#2c7a5b" d={24} h={18} w={24} x={x - 4} y={y - 4} z={14} />
    <Box3D color="#46a37d" d={12} h={12} w={12} x={x + 2} y={y + 2} z={32} />
  </>
);

const Lamp = ({ night, x, y }: { x: number; y: number; night: boolean }) => (
  <>
    <Box3D color={DARK_METAL} d={3} h={44} w={3} x={x + 4} y={y + 4} />
    <Box3D color="#f8fafc" d={12} h={10} isLamp night={night} w={12} x={x} y={y} z={44} />
  </>
);

const ZoneFurniture = ({ index, night }: { index: number; night: boolean }) => {
  switch (index) {
    case 0:
      return (
        <>
          <Box3D color="#e2e8f0" d={5} h={58} isGlass w={190} x={0} y={0} />
          <Box3D color="#e2e8f0" d={165} h={58} isGlass w={5} x={0} y={5} />
          <Desk d={48} w={100} x={45} y={45} />
          <Screen x={80} y={55} />
          <Chair c="#5b4ec7" x={86} y={102} />
          <Chair c="#5b4ec7" x={86} y={20} />
          <Plant x={160} y={135} />
          <Lamp night={night} x={20} y={25} />
        </>
      );
    case 1:
      return (
        <>
          <Box3D color="#e2e8f0" d={5} h={58} isGlass w={200} x={0} y={0} />
          <Box3D color="#e2e8f0" d={165} h={58} isGlass w={5} x={195} y={5} />
          <Box3D color="#11152f" d={4} h={36} isScreen w={80} x={60} y={7} z={18} />
          <Desk d={55} w={110} x={45} y={60} />
          {[55, 91, 127].map((cx) => (
            <span key={cx}>
              <Chair x={cx} y={36} />
              <Chair x={cx} y={121} />
            </span>
          ))}
          <Lamp night={night} x={15} y={140} />
        </>
      );
    case 2:
      return (
        <>
          <Desk d={40} w={160} x={20} y={45} />
          {[32, 82, 132].map((cx) => (
            <span key={cx}>
              <Screen x={cx + 5} y={52} />
              <Chair c="#e05a47" x={cx + 10} y={18} />
              <Chair c="#e05a47" x={cx + 10} y={94} />
            </span>
          ))}
        </>
      );
    case 3:
      return (
        <>
          {[18, 118].map((cx) => (
            <span key={cx}>
              <Desk d={40} w={70} x={cx} y={35} />
              <Screen x={cx + 22} y={42} />
              <Chair c="#2b45d4" x={cx + 26} y={85} />
              <Box3D color="#e05a47" d={9} h={10} w={9} x={cx + 48} y={48} z={24} />
            </span>
          ))}
          <Plant x={95} y={10} />
        </>
      );
    default:
      return (
        <>
          {[25, 150].map((cx) => (
            <span key={cx}>
              <Box3D color="#d95f4e" d={18} h={28} w={90} x={cx} y={15} />
              <Box3D color="#e87e6f" d={22} h={14} w={90} x={cx} y={33} />
            </span>
          ))}
          <Box3D color="#b3733f" d={26} h={14} topBackground={WALNUT_TOP} w={26} x={120} y={38} />
          <Box3D color="#b3733f" d={30} h={32} topBackground={WALNUT_TOP} w={100} x={300} y={20} />
          <Box3D color="#f8fafc" d={14} h={16} w={14} x={320} y={28} z={32} />
          <Plant x={268} y={45} />
          <Lamp night={night} x={8} y={50} />
        </>
      );
  }
};

/**
 * Interactive 3D Isometric Coworking Hero ("Nook & Desk").
 * Every 3D zone maps real workspace photography onto its architectural surface
 * and raises a framed 3D photo placard when selected.
 */
export default function CoworkingHero({
  brandName = "Nook & Desk",
  onSubmitBooking,
}: CoworkingHeroProps) {
  const reduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const [selectedIndex, setSelectedIndex] = useState(2);
  const [night, setNight] = useState(false);
  const [rz, setRz] = useState(-38);
  const [rx, setRx] = useState(56);
  const [scale, setScale] = useState(1);

  const [dialogTitle, setDialogTitle] = useState<string | null>(null);
  const [submittedMsg, setSubmittedMsg] = useState("");
  const [minDate, setMinDate] = useState("");

  const dragRef = useRef<{ active: boolean; lastX: number; moved: number }>({
    active: false,
    lastX: 0,
    moved: 0,
  });

  const activeSpace = SPACES[selectedIndex] ?? SPACES[0];

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const fit = () => {
      setScale(Math.min(el.clientWidth / 610, el.clientHeight / 470, 1.15));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const turn = useCallback((delta: number) => {
    setRz((prev) => Math.max(-80, Math.min(80, prev + delta)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = { active: true, lastX: e.clientX, moved: 0 };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.lastX;
      dragRef.current.lastX = e.clientX;
      dragRef.current.moved += Math.abs(dx);
      turn(dx * 0.35);
    } else if (e.pointerType === "mouse" && !reduceMotion) {
      setRx(56 + (e.clientY / window.innerHeight - 0.5) * 10);
    }
  };

  const stopDrag = () => {
    dragRef.current.active = false;
  };

  const openBooking = (title: string) => {
    setSubmittedMsg("");
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    setMinDate(now.toISOString().slice(0, 10));
    setDialogTitle(title);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = {
      date: String(formData.get("date") ?? ""),
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      space: dialogTitle ?? activeSpace.name,
    };
    onSubmitBooking?.(payload);
    setSubmittedMsg("Request received! Our floor host will text you shortly.");
  };

  return (
    <section
      aria-label="Interactive 3D Coworking Hero"
      className={cn(
        "relative isolate min-h-[100dvh] overflow-x-hidden text-[#f6f7fc] transition-colors duration-500",
        night ? "bg-[#0b0f26]" : "bg-[#1a2b7a]"
      )}
    >
      {/* Subtle studio overhead spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: night
            ? "radial-gradient(65% 55% at 68% 48%, rgba(255, 214, 90, 0.10) 0%, transparent 70%)"
            : "radial-gradient(65% 55% at 68% 48%, rgba(255, 255, 255, 0.14) 0%, transparent 70%)",
        }}
      />

      {/* Top Navigation */}
      <nav className="mx-auto flex w-[min(1280px,92%)] items-center justify-between gap-2 py-4">
        <div className="text-xl font-extrabold tracking-tight">{brandName}</div>

        <button
          aria-pressed={night}
          className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-white/15 ring-1 ring-inset ring-white/20 backdrop-blur-md px-4 text-sm font-semibold text-[#f6f7fc] motion-safe:transition-colors hover:bg-white/25 focus-visible:outline-3 focus-visible:outline-[#ffc53d] focus-visible:outline-offset-2"
          onClick={() => setNight((v) => !v)}
          type="button"
        >
          {night ? (
            <>
              <SunIcon className="size-4 text-[#ffc53d]" weight="fill" />
              <span>Show daytime</span>
            </>
          ) : (
            <>
              <MoonIcon className="size-4 text-[#ffc53d]" weight="fill" />
              <span>Show evening</span>
            </>
          )}
        </button>
      </nav>

      {/* Main Grid */}
      <main className="mx-auto grid w-[min(1280px,92%)] grid-cols-1 content-start gap-x-8 pb-8 lg:min-h-[calc(100dvh-76px)] lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:content-center">
        {/* Headline + Copy */}
        <div className="self-end text-center lg:col-start-1 lg:row-start-1 lg:text-left">
          <h1 className="text-[clamp(2.5rem,5.6vw,4.9rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-balance">
            <SplitText delay={22} text="Pick your seat before you visit" />
          </h1>
          <p className="mx-auto mt-4 max-w-[34ch] text-base leading-relaxed text-[#dfe3ff] sm:text-lg lg:mx-0">
            Turn our floor around, tap a space and see what your workday could look like.
          </p>
        </div>

        {/* 3D Isometric Stage */}
        <div
          aria-label="3D floor plan. Drag or use left and right arrow keys to rotate."
          className="relative h-[clamp(300px,82vw,520px)] cursor-grab touch-pan-y select-none [perspective:1500px] active:cursor-grabbing lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-[clamp(360px,68dvh,600px)]"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") turn(-12);
            if (e.key === "ArrowRight") turn(12);
          }}
          onPointerCancel={stopDrag}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDrag}
          ref={stageRef}
          tabIndex={0}
        >
          {/* Rotation HUD */}
          <div className="pointer-events-none absolute top-2 right-2 z-20 flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/30 px-3 py-1 font-mono text-[11px] text-white/90 backdrop-blur-xs">
              <CompassIcon className="size-3.5 text-[#ffc53d]" weight="bold" />
              <span>Drag to rotate · {Math.round(rz)}°</span>
            </span>
            {rz !== -38 && (
              <button
                aria-label="Reset 3D view"
                className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 pointer-events-auto inline-flex size-7 cursor-pointer items-center justify-center rounded-full bg-black/30 text-white/90 motion-safe:transition-colors hover:bg-black/50"
                onClick={(e) => {
                  e.stopPropagation();
                  setRz(-38);
                  setRx(56);
                }}
                type="button"
              >
                <ArrowCounterClockwiseIcon className="size-3.5" weight="bold" />
              </button>
            )}
          </div>

          {/* 3D World */}
          <div
            className="absolute top-[54%] left-1/2 -mt-[210px] -ml-[210px] h-[420px] w-[420px] [transform-style:preserve-3d] transition-transform duration-150 ease-out"
            style={{
              transform: `scale(${scale}) rotateX(${rx}deg) rotateZ(${rz}deg)`,
            }}
          >
            {/* Architectural Concrete/Travertine Floor Slab with real thickness */}
            <div
              className="absolute -inset-4 rounded-xl [transform:translateZ(-12px)]"
              style={{
                background: night
                  ? "linear-gradient(135deg, #2b325c 0%, #1d2242 100%)"
                  : "linear-gradient(135deg, #f0ede6 0%, #dad5c9 100%)",
                boxShadow: "0 28px 80px rgba(0, 0, 0, 0.45)",
              }}
            />

            {/* Interactive Photorealistic 3D Zones */}
            {SPACES.map((space, index) => {
              const [x, y, w, h] = space.area;
              const isSelected = index === selectedIndex;
              return (
                <div
                  className={cn(
                    "absolute [transform-style:preserve-3d] transition-transform duration-500 [transition-timing-function:cubic-bezier(.3,1.5,.5,1)]",
                    isSelected && "[transform:translateZ(30px)]"
                  )}
                  key={space.id}
                  onClick={() => {
                    if (dragRef.current.moved < 8) setSelectedIndex(index);
                  }}
                  style={{ height: h, left: x, top: y, width: w }}
                >
                  {/* Real photo mapped onto the 3D floor pad */}
                  <div
                    className={cn(
                      "group absolute inset-0 cursor-pointer overflow-hidden rounded-lg border transition-all duration-300",
                      isSelected
                        ? "border-white shadow-[0_18px_36px_rgba(0,0,0,0.45)]"
                        : "border-black/20 shadow-[0_6px_16px_rgba(0,0,0,0.22)]"
                    )}
                  >
                    <img
                      alt={space.name}
                      className={cn(
                        "h-full w-full object-cover transition-all duration-500",
                        night ? "brightness-75 contrast-110" : "brightness-95 contrast-105"
                      )}
                      draggable={false}
                      src={space.img}
                    />
                    <div
                      className="absolute inset-0 transition-opacity duration-300"
                      style={{
                        background: isSelected
                          ? `linear-gradient(180deg, ${space.accent}22 0%, rgba(10,14,35,0.45) 100%)`
                          : "rgba(10, 14, 35, 0.35)",
                      }}
                    />
                  </div>

                  {/* 3D Furniture & Volumetric Lamps */}
                  <ZoneFurniture index={index} night={night} />

                  {/* Upright 3D Photo Placard rising out of the active zone */}
                  {isSelected && (
                    <div
                      className="pointer-events-none absolute -top-3 left-1/2 w-36 -translate-x-1/2 origin-bottom overflow-hidden rounded-xl border-2 border-white bg-[#111638] shadow-[0_2px_4px_#0001,0_24px_44px_-14px_#12182652]"
                      style={{
                        transform: "translateZ(64px) rotateX(-74deg)",
                      }}
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          alt={space.name}
                          className="h-full w-full object-cover"
                          draggable={false}
                          src={space.img}
                        />
                      </div>
                      <div className="flex items-center justify-between px-2.5 py-1.5 text-[10px] font-bold text-white">
                        <span className="truncate">{space.name}</span>
                        <span
                          className="size-2 shrink-0 rounded-full"
                          style={{ backgroundColor: space.accent }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Primary CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-3 pt-5 lg:col-start-1 lg:row-start-2 lg:justify-start lg:self-start">
          <DirectionalButton
            activeTextClassName="text-[#111638]"
            className="min-h-[52px] rounded-[14px] border-0 bg-[#ffc53d] px-6 font-semibold text-[#111638] shadow-[0_5px_0_rgba(0,0,0,0.22)] active:translate-y-1 active:shadow-[0_1px_0_rgba(0,0,0,0.22)]"
            fillClassName="bg-[#ffe082]"
            onClick={() => openBooking("Get a day pass")}
          >
            Get a day pass
          </DirectionalButton>

          <DirectionalButton
            activeTextClassName="text-[#111638]"
            className="min-h-[52px] rounded-[14px] border-0 bg-[#f6f7fc] px-6 font-semibold text-[#111638] shadow-[0_5px_0_rgba(0,0,0,0.22)] active:translate-y-1 active:shadow-[0_1px_0_rgba(0,0,0,0.22)]"
            fillClassName="bg-[#dfe3ff]"
            onClick={() => openBooking("Book a free tour")}
          >
            Book a free tour
          </DirectionalButton>
        </div>

        {/* Bottom Picker: Space Chips + Live Preview Card */}
        <div className="mt-4 grid grid-cols-1 items-center gap-5 lg:col-span-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)]">
          {/* Chips */}
          <div
            aria-label="Choose a space"
            className="flex flex-wrap justify-center gap-2 lg:justify-start"
            role="group"
          >
            {SPACES.map((space, index) => {
              const active = index === selectedIndex;
              return (
                <button
                  aria-pressed={active}
                  className={cn(
                    "relative min-h-11 cursor-pointer rounded-full border-2 px-4 text-sm font-semibold transition-colors focus-visible:outline-3 focus-visible:outline-[#ffc53d]",
                    active
                      ? "border-[#f6f7fc] text-[#111638]"
                      : "border-white/35 text-[#f6f7fc] hover:border-white/70"
                  )}
                  key={space.id}
                  onClick={() => setSelectedIndex(index)}
                  type="button"
                >
                  {active && (
                    <motion.span
                      className="absolute inset-0 rounded-full bg-[#f6f7fc]"
                      layoutId="nook-chip-pill"
                      transition={
                        reduceMotion
                          ? { duration: 0.01 }
                          : { damping: 26, stiffness: 360, type: "spring" }
                      }
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="size-2.5 rounded-full"
                      style={{ backgroundColor: space.accent }}
                    />
                    <span>{space.name}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live Selected Space Card */}
          <div
            aria-live="polite"
            className="mx-auto flex w-full max-w-[460px] items-center gap-4 rounded-[24px] ring-4 ring-white/20 bg-[#f6f7fc] p-3 text-left text-[#111638] shadow-xl lg:mx-0 lg:max-w-none"
          >
            <div
              className="relative aspect-square w-[clamp(92px,26vw,132px)] shrink-0 overflow-hidden rounded-[14px]"
              style={{ backgroundColor: activeSpace.accent }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  alt={activeSpace.name}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full w-full object-cover"
                  exit={{ opacity: 0 }}
                  initial={reduceMotion ? false : { opacity: 0, scale: 1.05 }}
                  key={activeSpace.id}
                  src={activeSpace.img}
                  transition={{ duration: 0.25 }}
                />
              </AnimatePresence>
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-extrabold tracking-tight">{activeSpace.name}</h2>
              <p className="mt-0.5 text-sm text-[#4b5075]">{activeSpace.desc}</p>
              <div className="mt-1.5 flex items-baseline font-bold text-[#111638]">
                {activeSpace.priceAmount !== null ? (
                  <>
                    <span>₹</span>
                    <Odometer className="font-mono" value={activeSpace.priceAmount} />
                    <span className="text-sm font-semibold text-[#4b5075]">
                      {activeSpace.priceSuffix}
                    </span>
                  </>
                ) : (
                  <span>{activeSpace.priceLabel}</span>
                )}
              </div>
              <button
                className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 mt-2.5 inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-[10px] bg-[#111638] px-4 text-sm font-semibold text-[#f6f7fc] motion-safe:transition-colors hover:bg-[#1e265e]"
                onClick={() => openBooking(`Book: ${activeSpace.name}`)}
                type="button"
              >
                <span>Book this space</span>
                <ArrowRightIcon className="size-3.5" weight="bold" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Booking Modal */}
      <AnimatePresence>
        {dialogTitle && (
          <motion.div
            animate={{ opacity: 1 }}
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0e2d]/70 p-4 backdrop-blur-xs"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={() => setDialogTitle(null)}
            role="dialog"
          >
            <motion.div
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="w-full max-w-[420px] rounded-[22px] bg-[#f6f7fc] p-6 text-[#111638] shadow-[0_2px_4px_#0001,0_24px_44px_-14px_#12182652]"
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2">
                  <CalendarBlankIcon className="size-5 text-[#2b45d4]" weight="bold" />
                  <h2 className="text-2xl font-extrabold tracking-tight">{dialogTitle}</h2>
                </div>
                <button
                  aria-label="Close modal"
                  className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 cursor-pointer rounded-full p-1 text-[#4b5075] hover:bg-black/5"
                  onClick={() => setDialogTitle(null)}
                  type="button"
                >
                  <XIcon className="size-5" weight="bold" />
                </button>
              </div>

              <form className="mt-4 space-y-3.5" onSubmit={handleSubmit}>
                <label className="block text-sm font-semibold">
                  Name
                  <input
                    autoComplete="name"
                    className="mt-1 block min-h-12 w-full rounded-[10px] border-2 border-[#cfd3ea] bg-white px-3 text-base font-normal text-[#111638] outline-none focus:border-[#2b45d4]"
                    name="name"
                    required
                  />
                </label>

                <label className="block text-sm font-semibold">
                  Mobile number
                  <input
                    autoComplete="tel-national"
                    className="mt-1 block min-h-12 w-full rounded-[10px] border-2 border-[#cfd3ea] bg-white px-3 text-base font-normal text-[#111638] outline-none focus:border-[#2b45d4]"
                    inputMode="numeric"
                    maxLength={10}
                    name="phone"
                    pattern="[6-9][0-9]{9}"
                    required
                    title="10 digit mobile number"
                    type="tel"
                  />
                </label>

                <label className="block text-sm font-semibold">
                  Date
                  <input
                    className="mt-1 block min-h-12 w-full rounded-[10px] border-2 border-[#cfd3ea] bg-white px-3 text-base font-normal text-[#111638] outline-none focus:border-[#2b45d4]"
                    min={minDate}
                    name="date"
                    required
                    type="date"
                  />
                </label>

                <div className="flex gap-3 pt-2">
                  <button
                    className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 min-h-12 flex-1 cursor-pointer rounded-[14px] bg-[#e3e6f5] font-semibold text-[#111638]"
                    onClick={() => setDialogTitle(null)}
                    type="button"
                  >
                    Close
                  </button>
                  <button
                    className="min-h-12 flex-1 cursor-pointer rounded-[14px] bg-[#ffc53d] font-semibold text-[#111638] shadow-[0_4px_0_rgba(0,0,0,0.2)] active:translate-y-0.5"
                    type="submit"
                  >
                    Send request
                  </button>
                </div>

                {submittedMsg && (
                  <p className="pt-1 text-sm font-semibold text-[#2fa872]" role="status">
                    {submittedMsg}
                  </p>
                )}
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
