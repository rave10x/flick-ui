"use client";

import { ArrowRight, ChevronRight, Command, Layers, LayoutTemplate, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import "./hero.css";

const photos = ["nature-04", "nature-16", "nature-17"];
const bars = [9, 16, 12, 23, 31, 18, 26, 15, 7, 13, 22, 34, 26, 19, 29, 15, 10, 21, 14, 8, 12, 6];

function PhotoStack() {
  const [front, setFront] = useState(0);
  return (
    <button className="flick-photos" aria-label="Next landscape" onClick={() => setFront((front + 1) % photos.length)}>
      {photos.map((photo, index) => (
        <span key={photo} data-depth={(index - front + photos.length) % photos.length}>
          <Image alt="" src={`/demo/${photo}.jpg`} fill sizes="160px" draggable={false} />
        </span>
      ))}
    </button>
  );
}

function Waveform() {
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(9);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setPosition(p => (p + 1) % (bars.length + 1)), 160);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <div className="flick-wave">
      <button aria-label={playing ? "Pause waveform animation" : "Play waveform animation"} onClick={() => setPlaying(!playing)}>
        {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
      </button>
      <label>
        {bars.map((height, i) => <span key={i} style={{ height, opacity: i < position ? 1 : 0.32 }} />)}
        <input type="range" min={0} max={bars.length} value={position} aria-label="Waveform position" onChange={event => setPosition(event.target.valueAsNumber)} />
      </label>
    </div>
  );
}

export function Hero({ count }: { count: number }) {
  const [active, setActive] = useState(true);

  return (
    <section className="flick-hero" data-active={active}>
      <div className="flick-stage">
        <a href="#playground" className="flick-badge">
          <Layers size={14} className="text-brand" /> {count} animated components <ChevronRight size={14} />
        </a>
        <h1>React UI that<br />feels <em>alive.
          <svg viewBox="0 0 220 22" fill="currentColor" aria-hidden="true">
            <path d="M2 17C51 0 162 -5 217 12Q222 16 214 16C144 5 76 9 4 21Q-2 21 2 17Z" />
          </svg>
        </em></h1>
        <p>Copy and paste tactile components, blocks, and templates built with React, Tailwind CSS, and Motion.</p>
        <div className="flick-actions">
          <Link href="/components/flik-stack">Browse components <ArrowRight size={17} /></Link>
          <Link href="/templates"><LayoutTemplate size={16} /> View templates</Link>
        </div>
        <div className="flick-toys">
          <PhotoStack />
          <button role="switch" aria-checked={active} aria-label="Animate floating controls" className="flick-toggle" onClick={() => setActive(!active)}>
            <span />
          </button>
          <Waveform />
          <button className="flick-keys" aria-label="Open search" onClick={() => window.dispatchEvent(new Event("flick:search"))}>
            <kbd><Command size={28} /></kbd><kbd>K</kbd>
          </button>
        </div>
      </div>
    </section>
  );
}
