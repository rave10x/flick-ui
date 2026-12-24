"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

import BookMockup from "./book-mockup";

type Status = "idle" | "sending" | "done";

const Stars = () => {
  const [hover, setHover] = useState(0);
  const [value, setValue] = useState(5);
  return (
    <div className="flex items-center gap-1" onPointerLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((star) => (
        <motion.button aria-label={`${star} stars`} className="cursor-pointer text-2xl leading-none" key={star} onClick={() => setValue(star)} onPointerEnter={() => setHover(star)} style={{ color: star <= (hover || value) ? "#e8c872" : "rgb(255 255 255 / 0.2)" }} type="button" whileHover={{ scale: 1.25, rotate: 8 }} whileTap={{ scale: 0.85 }}>
          ★
        </motion.button>
      ))}
      <span className="ml-2 text-sm text-white/50">4.8 · 2,140 readers</span>
    </div>
  );
};

/** An author page: the book you can open, a rating you can set, and a sign-up whose button goes idle, sending, done. */
export default function AuthorBookSection({ images }: { images?: string[] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const submit = () => {
    if (!email.includes("@") || status !== "idle") {
      return;
    }
    setStatus("sending");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setStatus("done");
      timer.current = setTimeout(() => {
        setStatus("idle");
        setEmail("");
      }, 2600);
    }, 1200);
  };

  return (
    <section className="[background-image:radial-gradient(ellipse_at_72%_40%,#bd84534d,transparent_70%)] overflow-hidden bg-[#2a2420] px-6 py-20 text-[#f7f0e1] sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_1fr] [&>*]:min-w-0">
        <div className="order-2 lg:order-1">
          <BookMockup bare images={images} />
        </div>

        <div className="order-1 lg:order-2">
          <p className="font-mono text-xs tracking-[0.18em] text-[#e8c872] uppercase">New · a travel diary</p>
          <h2 className="mt-4 font-serif text-[clamp(2.25rem,1.4rem+4vw,4rem)] leading-[1.02] text-balance">The Long Way Round</h2>
          <p className="mt-2 font-serif text-lg text-[#f7f0e1]/60 italic">by Mara Ellison</p>
          <div className="mt-4"><Stars /></div>
          <p className="mt-6 max-w-md text-[#f7f0e1]/70">Eleven months, nine borders and one notebook. A quiet, funny book about getting lost on purpose. Open the book and read the first pages.</p>

          <form className="mt-8 max-w-md" onSubmit={(event) => { event.preventDefault(); submit(); }}>
            <label className="text-sm text-[#f7f0e1]/60" htmlFor="book-email">Get the first chapter by email</label>
            <div className="mt-2 flex gap-2">
              <input className="h-12 min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-5 text-sm outline-none placeholder:text-white/30 focus:border-[#e8c872]" disabled={status !== "idle"} id="book-email" onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" type="email" value={email} />
              <motion.button animate={{ backgroundColor: status === "done" ? "#16a34a" : "#e8c872", color: status === "done" ? "#fff" : "#2a2420" }} className="relative h-12 w-32 cursor-pointer overflow-hidden rounded-full text-sm font-semibold" type="submit" whileTap={{ scale: 0.96 }}>
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.span animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-2" exit={{ opacity: 0, y: -14 }} initial={{ opacity: 0, y: 14 }} key={status}>
                    {status === "sending" && <motion.span animate={{ rotate: 360 }} className="size-4 rounded-full border-2 border-current border-t-transparent" transition={{ duration: 0.8, ease: "linear", repeat: Number.POSITIVE_INFINITY }} />}
                    {status === "idle" ? "Send me" : status === "sending" ? "Sending" : "You're in ✓"}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
