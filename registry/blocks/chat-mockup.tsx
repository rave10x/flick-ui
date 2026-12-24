"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface Message {
  from: "bot" | "you";
  id: number;
  text: string;
}

const REPLIES: Record<string, string> = {
  "Book a table": "Happy to. We have 7:30 pm and 8:45 pm free tonight. Which suits you?",
  "See the menu": "Tonight: charred leeks, lemon pasta and a burnt honey tart. Everything is made in-house.",
  "Opening hours": "We are open Tuesday to Sunday, 12 noon until 11 pm. The kitchen closes at 10.",
};

const CHIPS = Object.keys(REPLIES);

/** A support chat that answers. Tap a suggestion or type your own: you see the typing dots, then the reply. */
export default function ChatMockup({ avatar }: { avatar?: string }) {
  const [messages, setMessages] = useState<Message[]>([{ from: "bot", id: 0, text: "Hi, I am Olive. What can I help with?" }]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const next = useRef(1);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    list.current?.scrollTo({ behavior: "smooth", top: list.current.scrollHeight });
  }, [messages, typing]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean || typing) {
      return;
    }
    setMessages((current) => [...current, { from: "you", id: next.current++, text: clean }]);
    setDraft("");
    setTyping(true);
    timer.current = setTimeout(() => {
      setTyping(false);
      setMessages((current) => [...current, { from: "bot", id: next.current++, text: REPLIES[clean] ?? "Thanks for asking. I will pass that to the team and they will reply within the hour." }]);
    }, 1300);
  };

  return (
    <section className="[background-image:radial-gradient(#34312b17_0.9px,transparent_1px)] [background-size:16px_16px] bg-emerald-50 px-4 py-16 text-slate-900 sm:py-24">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-emerald-700 uppercase">Interactive mock-up</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">Say hello to Olive</h2>
      </div>

      <div className="mx-auto flex h-[30rem] w-full max-w-sm flex-col overflow-hidden rounded-3xl border border-emerald-900/10 bg-white shadow-[0_40px_80px_-40px_rgb(6_78_59/0.5)]">
        <header className="flex items-center gap-3 border-b px-4 py-3">
          <div className="relative size-10 shrink-0">
            {avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt="" className="size-full rounded-full object-cover" draggable={false} src={avatar} />
            ) : (
              <div className="size-full rounded-full bg-gradient-to-br from-emerald-400 to-teal-700" />
            )}
            <span className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-white bg-emerald-500" />
          </div>
          <div>
            <p className="text-sm leading-tight font-semibold">Olive</p>
            <p className="text-xs text-emerald-600">Online now</p>
          </div>
        </header>

        <div className="flex-1 space-y-2.5 overflow-y-auto px-4 py-4" ref={list}>
          <AnimatePresence initial={false}>
            {messages.map((message) => (
              <motion.div
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className={`flex ${message.from === "you" ? "justify-end" : "justify-start"}`}
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                key={message.id}
                transition={{ damping: 22, stiffness: 320, type: "spring" }}
              >
                <p className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-snug ${message.from === "you" ? "rounded-br-md bg-emerald-600 text-white" : "rounded-bl-md bg-slate-100"}`}>
                  {message.text}
                </p>
              </motion.div>
            ))}
            {typing && (
              <motion.div animate={{ opacity: 1, y: 0 }} className="flex" exit={{ opacity: 0 }} initial={{ opacity: 0, y: 8 }} key="typing">
                <span className="flex gap-1 rounded-2xl rounded-bl-md bg-slate-100 px-4 py-3">
                  {[0, 1, 2].map((dot) => (
                    <motion.span animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }} className="size-1.5 rounded-full bg-slate-400" key={dot} transition={{ delay: dot * 0.15, duration: 0.9, repeat: Number.POSITIVE_INFINITY }} />
                  ))}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex gap-2 overflow-x-auto px-4 pb-2">
          {CHIPS.map((chip) => (
            <button className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 shrink-0 cursor-pointer rounded-full border border-emerald-200 px-3 py-1 text-xs font-medium text-emerald-800 motion-safe:transition-colors hover:bg-emerald-50 disabled:opacity-40" disabled={typing} key={chip} onClick={() => send(chip)} type="button">
              {chip}
            </button>
          ))}
        </div>
        <form
          className="flex items-center gap-2 border-t px-3 py-3"
          onSubmit={(event) => {
            event.preventDefault();
            send(draft);
          }}
        >
          <input aria-label="Message" className="h-10 flex-1 rounded-full bg-slate-100 px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-emerald-500" onChange={(event) => setDraft(event.target.value)} placeholder="Write a message" value={draft} />
          <motion.button aria-label="Send" className="grid size-10 cursor-pointer place-items-center rounded-full bg-emerald-600 text-white disabled:opacity-40" disabled={!draft.trim() || typing} type="submit" whileTap={{ scale: 0.9 }}>
            <svg className="size-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </motion.button>
        </form>
      </div>
    </section>
  );
}
