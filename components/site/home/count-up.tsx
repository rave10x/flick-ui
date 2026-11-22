"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

export const CountUp = ({ to, suffix = "" }: { suffix?: string; to: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { margin: "-40px", once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) {
      return;
    }
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span className="tabular-nums" ref={ref}>
      {value}
      {suffix}
    </span>
  );
};
