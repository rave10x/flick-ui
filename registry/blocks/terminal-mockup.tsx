"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface Line {
  id: number;
  kind: "cmd" | "ok" | "out" | "progress";
  text: string;
}

const SUGGESTIONS = ["npx flick add slide-to-confirm", "ls components", "help"];

const OUTPUT: Record<string, string[]> = {
  help: ["Commands:", "  npx flick add <name>   add a component", "  ls components          list what is installed", "  clear                  clean the screen"],
};

const Progress = () => (
  <span className="flex items-center gap-3">
    <span className="h-1.5 w-40 overflow-hidden rounded-full bg-white/15">
      <motion.span animate={{ width: "100%" }} className="block h-full rounded-full bg-emerald-400" initial={{ width: "0%" }} transition={{ duration: 1.1, ease: "easeInOut" }} />
    </span>
    <span className="text-white/50">fetching registry</span>
  </span>
);

/** A terminal you can type into. It runs a small set of commands with typed-out input, a progress bar and tidy output. */
export default function TerminalMockup() {
  const [lines, setLines] = useState<Line[]>([{ id: 0, kind: "out", text: "Flick CLI 1.0 · type help to begin" }]);
  const [typing, setTyping] = useState("");
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState("");
  const [installed, setInstalled] = useState<string[]>(["button", "toast"]);
  const body = useRef<HTMLDivElement>(null);
  const next = useRef(1);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [lines, typing]);

  const push = (kind: Line["kind"], text: string) => setLines((current) => [...current, { id: next.current++, kind, text }]);

  const respond = (command: string) => {
    const add = command.match(/^npx flick add ([\w-]+)$/);
    if (command === "clear") {
      setLines([]);
      setBusy(false);
    } else if (add) {
      push("progress", "");
      later(() => {
        push("ok", `Added ${add[1]}.tsx to components/ui`);
        setInstalled((current) => (current.includes(add[1]) ? current : [...current, add[1]]));
      }, 1300);
      later(() => {
        push("out", "Installed motion");
        setBusy(false);
      }, 1700);
    } else if (command === "ls components") {
      later(() => {
        push("out", installed.map((name) => `${name}.tsx`).join("   "));
        setBusy(false);
      }, 250);
    } else if (OUTPUT[command]) {
      OUTPUT[command].forEach((text, index) => later(() => push("out", text), 120 * (index + 1)));
      later(() => setBusy(false), 120 * OUTPUT[command].length + 100);
    } else {
      later(() => {
        push("out", `command not found: ${command}`);
        setBusy(false);
      }, 250);
    }
  };

  const run = (raw: string) => {
    const command = raw.trim();
    if (!command || busy) {
      return;
    }
    setBusy(true);
    setDraft("");
    let index = 0;
    const type = () => {
      index += 1;
      setTyping(command.slice(0, index));
      if (index < command.length) {
        later(type, 28);
      } else {
        later(() => {
          setTyping("");
          push("cmd", command);
          respond(command);
        }, 220);
      }
    };
    type();
  };

  return (
    <section className="[background-image:linear-gradient(#ffffff12_1px,transparent_1px),linear-gradient(90deg,#ffffff12_1px,transparent_1px)] [background-size:28px_28px] bg-slate-950 px-4 py-16 text-white sm:px-6 sm:py-24">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-emerald-300 uppercase">Interactive mock-up</p>
        <h2 className="mt-3 text-[clamp(2rem,1.2rem+3.5vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.052em]">Try the command line</h2>
      </div>

      <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          {["bg-red-400", "bg-amber-400", "bg-emerald-400"].map((color) => (
            <span className={`size-3 rounded-full ${color}`} key={color} />
          ))}
          <span className="mx-auto font-mono text-xs text-white/40">~/my-app</span>
        </div>
        <div className="h-72 space-y-1 overflow-y-auto p-4 font-mono text-[13px] leading-relaxed" ref={body}>
          <AnimatePresence initial={false}>
            {lines.map((line) => (
              <motion.div animate={{ opacity: 1, x: 0 }} initial={{ opacity: 0, x: -6 }} key={line.id} transition={{ duration: 0.18 }}>
                {line.kind === "cmd" && (
                  <p>
                    <span className="text-emerald-400">❯</span> {line.text}
                  </p>
                )}
                {line.kind === "ok" && <p className="text-emerald-400">✓ {line.text}</p>}
                {line.kind === "out" && <p className="whitespace-pre-wrap text-white/65">{line.text}</p>}
                {line.kind === "progress" && <Progress />}
              </motion.div>
            ))}
          </AnimatePresence>
          <p>
            <span className="text-emerald-400">❯</span> {typing}
            <motion.span animate={{ opacity: [1, 0, 1] }} className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-white/80" transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }} />
          </p>
        </div>
        <form
          className="flex items-center gap-2 border-t border-white/10 px-4 py-3 font-mono text-sm"
          onSubmit={(event) => {
            event.preventDefault();
            run(draft);
          }}
        >
          <span className="text-emerald-400">❯</span>
          <input aria-label="Command" className="flex-1 bg-transparent outline-none placeholder:text-white/30" disabled={busy} onChange={(event) => setDraft(event.target.value)} placeholder="type a command, then press enter" value={draft} />
        </form>
        <div className="flex flex-wrap gap-2 border-t border-white/10 px-4 py-3">
          {SUGGESTIONS.map((command) => (
            <button className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 cursor-pointer rounded-md border border-white/15 px-2.5 py-1 font-mono text-xs text-white/70 motion-safe:transition-colors hover:bg-white/10 disabled:opacity-40" disabled={busy} key={command} onClick={() => run(command)} type="button">
              {command}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
