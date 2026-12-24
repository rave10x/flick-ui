"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import type { MotionValue } from "motion/react";
import { Component, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import * as THREE from "three";

export interface TourChapter {
  text: string;
  title: string;
}

const CHAPTERS: TourChapter[] = [
  { text: "Pickup to drop, tracked on every kilometre of the road.", title: "Door to door by road" },
  { text: "Containers move through the port on a schedule, not on luck.", title: "Through the port" },
  { text: "When it has to be there tomorrow, it flies.", title: "Across the sky" },
  { text: "One network connects every route, so your cargo never waits for a handover.", title: "One connected network" },
];

const STAGE_X = [0, 40, 80, 120];
const CAMERA = [
  { look: [1.5, 1.2, 0], pos: [0, 4.5, 19] },
  { look: [40, 3.5, 0], pos: [40, 12.5, 30] },
  { look: [82, 5.5, 0], pos: [82, 6.5, 32] },
  { look: [120, 0, 0], pos: [120, 0.5, 13.5] },
] as const;
/** Scroll progress where the camera rests on each chapter. */
const CENTERS = [0.08, 0.36, 0.64, 0.92];
const HOLD = 0.06;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const windowOf = (p: number, from: number, to: number) => clamp((p - from) / (to - from));
const smooth = (t: number) => t * t * (3 - 2 * t);
const seeded = (i: number, salt: number) => ((i * salt * 9301 + 49_297) % 233_280) / 233_280;

const Mat = ({ color, emissive = "#000000", rough = 0.55 }: { color: string; emissive?: string; rough?: number }) => (
  <meshStandardMaterial color={color} emissive={emissive} flatShading metalness={0.15} roughness={rough} />
);

const Truck = ({ progress }: { progress: MotionValue<number> }) => {
  const group = useRef<THREE.Group>(null);
  const wheels = useRef<THREE.Group[]>([]);

  useFrame(() => {
    const x = -4 + 11 * smooth(windowOf(progress.get(), 0, 0.26));
    if (group.current) {
      group.current.position.x = STAGE_X[0] + x;
    }
    for (const wheel of wheels.current) {
      wheel.rotation.z = -x / 0.5;
    }
  });

  return (
    <group position={[0, 0, 0]} ref={group}>
      <mesh position={[-1.2, 1.75, 0]}>
        <boxGeometry args={[6, 2.5, 2.3]} />
        <Mat color="#e2e8f0" />
      </mesh>
      <mesh position={[-1.2, 1.75, 1.17]}>
        <boxGeometry args={[6, 0.35, 0.04]} />
        <Mat color="#2563eb" />
      </mesh>
      <mesh position={[2.7, 1.2, 0]}>
        <boxGeometry args={[1.9, 1.9, 2.2]} />
        <Mat color="#2563eb" />
      </mesh>
      <mesh position={[3.46, 1.55, 0]}>
        <boxGeometry args={[0.1, 0.9, 1.8]} />
        <Mat color="#bae6fd" emissive="#0c4a6e" rough={0.2} />
      </mesh>
      <mesh position={[3.66, 0.7, 0.75]}>
        <boxGeometry args={[0.1, 0.25, 0.4]} />
        <Mat color="#fef9c3" emissive="#fde68a" />
      </mesh>
      <mesh position={[3.66, 0.7, -0.75]}>
        <boxGeometry args={[0.1, 0.25, 0.4]} />
        <Mat color="#fef9c3" emissive="#fde68a" />
      </mesh>
      <mesh position={[0.2, 0.42, 0]}>
        <boxGeometry args={[8.6, 0.3, 1.8]} />
        <Mat color="#1e293b" />
      </mesh>
      {[-3.4, -2.3, 2.6].map((wx, index) =>
        [-1.1, 1.1].map((wz) => (
          <group
            key={`${wx}-${wz}`}
            position={[wx, 0.5, wz]}
            ref={(node) => {
              if (node) {
                wheels.current[index * 2 + (wz > 0 ? 1 : 0)] = node;
              }
            }}
          >
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.5, 0.5, 0.45, 18]} />
              <Mat color="#0f172a" rough={0.9} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.22, 0.22, 0.47, 10]} />
              <Mat color="#94a3b8" />
            </mesh>
          </group>
        ))
      )}
    </group>
  );
};

const Road = () => (
  <group position={[STAGE_X[0], 0, 0]}>
    <mesh position={[0, -0.05, 0]}>
      <boxGeometry args={[78, 0.1, 6]} />
      <Mat color="#1e293b" rough={0.95} />
    </mesh>
    {Array.from({ length: 19 }, (_, i) => (
      <mesh key={i} position={[-36 + i * 4, 0.02, 0]}>
        <boxGeometry args={[1.8, 0.04, 0.16]} />
        <Mat color="#e2e8f0" />
      </mesh>
    ))}
  </group>
);

const CONTAINER_COLORS = ["#1d4ed8", "#0369a1", "#0f766e", "#64748b", "#0ea5e9", "#334155"];

const Port = ({ progress }: { progress: MotionValue<number> }) => {
  const carried = useRef<THREE.Mesh>(null);
  const trolley = useRef<THREE.Group>(null);
  const hook = useRef<THREE.Mesh>(null);

  useFrame(() => {
    const w = windowOf(progress.get(), 0.28, 0.5);
    // Local to the port group, which sits at STAGE_X[1].
    const x = -5 + 10 * smooth(w);
    const lift = 1.4 + 4.2 * Math.sin(Math.min(1, w) * Math.PI);
    if (trolley.current) {
      trolley.current.position.x = x;
    }
    if (carried.current) {
      carried.current.position.set(x, lift, 2);
    }
    if (hook.current) {
      const drop = 9 - (lift + 1.3);
      hook.current.scale.y = Math.max(0.1, drop);
      hook.current.position.set(x, 9 - drop / 2, 2);
    }
  });

  return (
    <group position={[STAGE_X[1], 0, 0]}>
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[32, 0.2, 16]} />
        <Mat color="#334155" rough={0.95} />
      </mesh>
      <mesh position={[0, -0.12, -12]}>
        <boxGeometry args={[60, 0.1, 12]} />
        <Mat color="#0c4a6e" rough={0.3} />
      </mesh>
      <mesh position={[2, 1.2, -9]}>
        <boxGeometry args={[22, 2.4, 5.2]} />
        <Mat color="#1e293b" />
      </mesh>
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={`deck-${i}`} position={[-6 + i * 3.1, 3, -9]}>
          <boxGeometry args={[2.8, 2.4, 2.4]} />
          <Mat color={CONTAINER_COLORS[i % CONTAINER_COLORS.length]} />
        </mesh>
      ))}
      {Array.from({ length: 12 }, (_, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const stack = 1 + Math.floor(seeded(i + 1, 7) * 3);
        return Array.from({ length: stack }, (_, level) => (
          <mesh key={`c-${i}-${level}`} position={[-9 + col * 3.2, 1.2 + level * 2.45, -3 + row * 2.8]}>
            <boxGeometry args={[3, 2.4, 2.6]} />
            <Mat color={CONTAINER_COLORS[(i + level) % CONTAINER_COLORS.length]} />
          </mesh>
        ));
      })}
      {[-9, 9].map((cx) =>
        [-1.8, 1.8].map((cz) => (
          <mesh key={`${cx}-${cz}`} position={[cx, 4.5, 2 + cz]}>
            <boxGeometry args={[0.4, 9, 0.4]} />
            <Mat color="#f59e0b" emissive="#7c2d12" />
          </mesh>
        ))
      )}
      <mesh position={[0, 9.2, 2]}>
        <boxGeometry args={[22, 0.6, 1.2]} />
        <Mat color="#f59e0b" emissive="#7c2d12" />
      </mesh>
      <group ref={trolley} position={[-5, 9, 2]}>
        <mesh>
          <boxGeometry args={[1.6, 0.8, 1.6]} />
          <Mat color="#1e293b" />
        </mesh>
      </group>
      <mesh ref={hook}>
        <boxGeometry args={[0.08, 1, 0.08]} />
        <Mat color="#cbd5e1" />
      </mesh>
      <mesh ref={carried}>
        <boxGeometry args={[3, 2.4, 2.6]} />
        <Mat color="#38bdf8" />
      </mesh>
    </group>
  );
};

const Air = ({ progress }: { progress: MotionValue<number> }) => {
  const plane = useRef<THREE.Group>(null);

  useFrame(() => {
    const w = smooth(windowOf(progress.get(), 0.58, 0.8));
    if (plane.current) {
      plane.current.position.set(-12 + 26 * w, 1.3 + 9 * w * w, 0);
      plane.current.rotation.z = 0.05 + 0.2 * Math.sin(w * Math.PI);
    }
  });

  return (
    <group position={[STAGE_X[2], 0, 0]}>
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[46, 0.2, 7]} />
        <Mat color="#1e293b" rough={0.95} />
      </mesh>
      {Array.from({ length: 11 }, (_, i) => (
        <mesh key={i} position={[-20 + i * 4, 0.02, 0]}>
          <boxGeometry args={[2, 0.04, 0.2]} />
          <Mat color="#e2e8f0" />
        </mesh>
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={`cloud-${i}`} position={[-16 + seeded(i + 1, 3) * 38, 9 + seeded(i + 1, 5) * 9, -10 - seeded(i + 1, 7) * 8]} scale={[2.2 + seeded(i + 1, 11) * 1.8, 0.7, 1.2]}>
          <sphereGeometry args={[1.5, 10, 8]} />
          <meshStandardMaterial color="#cbd5e1" opacity={0.28} transparent />
        </mesh>
      ))}
      <group ref={plane} position={[-12, 1.3, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.75, 0.75, 7, 14]} />
          <Mat color="#f1f5f9" />
        </mesh>
        <mesh position={[3.9, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.75, 1.4, 14]} />
          <Mat color="#2563eb" />
        </mesh>
        <mesh position={[0.2, 0, 0]}>
          <boxGeometry args={[1.6, 0.12, 9]} />
          <Mat color="#e2e8f0" />
        </mesh>
        <mesh position={[-3.2, 0.9, 0]}>
          <boxGeometry args={[1.2, 1.8, 0.14]} />
          <Mat color="#2563eb" />
        </mesh>
        <mesh position={[-3.1, 0.1, 0]}>
          <boxGeometry args={[1, 0.1, 3.4]} />
          <Mat color="#e2e8f0" />
        </mesh>
      </group>
    </group>
  );
};

const CITIES: [number, number][] = [
  [28.6, 77.2],
  [51.5, -0.1],
  [40.7, -74],
  [1.35, 103.8],
  [-33.9, 151.2],
  [35.7, 139.7],
];
const ARCS: [number, number][] = [[0, 1], [1, 2], [0, 3], [3, 4], [3, 5], [0, 5]];
const RADIUS = 3.2;

const toVector = ([lat, lon]: [number, number], radius: number) => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
};

const Globe = ({ progress }: { progress: MotionValue<number> }) => {
  const group = useRef<THREE.Group>(null);
  const arcs = useMemo(
    () =>
      ARCS.map(([from, to]) => {
        const a = toVector(CITIES[from], RADIUS);
        const b = toVector(CITIES[to], RADIUS);
        const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(RADIUS * 1.45);
        return new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, mid, b), 40, 0.022, 6);
      }),
    []
  );

  useFrame(() => {
    if (group.current) {
      group.current.rotation.y = 1.4 + progress.get() * Math.PI * 1.6;
    }
  });

  return (
    <group position={[STAGE_X[3], 0, 0]} ref={group}>
      <mesh>
        <sphereGeometry args={[RADIUS, 40, 28]} />
        <meshStandardMaterial color="#0b2447" emissive="#0a1d3d" roughness={0.8} />
      </mesh>
      <mesh>
        <sphereGeometry args={[RADIUS * 1.006, 28, 20]} />
        <meshBasicMaterial color="#3b82f6" opacity={0.3} transparent wireframe />
      </mesh>
      {CITIES.map((city, i) => (
        <mesh key={i} position={toVector(city, RADIUS)}>
          <sphereGeometry args={[0.09, 10, 8]} />
          <meshBasicMaterial color="#7dd3fc" />
        </mesh>
      ))}
      {arcs.map((geometry, i) => (
        <mesh geometry={geometry} key={i}>
          <meshBasicMaterial color="#7dd3fc" />
        </mesh>
      ))}
    </group>
  );
};

const Stars = () => {
  const positions = useMemo(() => {
    const array = new Float32Array(420 * 3);
    for (let i = 0; i < 420; i += 1) {
      array[i * 3] = -20 + seeded(i + 1, 3) * 170;
      array[i * 3 + 1] = -6 + seeded(i + 1, 5) * 40;
      array[i * 3 + 2] = -40 + seeded(i + 1, 7) * 24;
    }
    return array;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute args={[positions, 3]} attach="attributes-position" />
      </bufferGeometry>
      <pointsMaterial color="#bae6fd" opacity={0.7} size={0.12} sizeAttenuation transparent />
    </points>
  );
};

/** Where the camera is for a given scroll progress: rests on each chapter, flies in between. */
const frameFor = (p: number) => {
  let index = 0;
  while (index < CENTERS.length - 2 && p > CENTERS[index + 1]) {
    index += 1;
  }
  const start = CENTERS[index] + HOLD;
  const end = CENTERS[index + 1] - HOLD;
  return { blend: smooth(clamp((p - start) / (end - start))), index };
};

const Rig = ({ progress, instant }: { instant: boolean; progress: MotionValue<number> }) => {
  const look = useRef(new THREE.Vector3(...CAMERA[0].look));

  useFrame((state, delta) => {
    const { blend, index } = frameFor(progress.get());
    const a = CAMERA[index];
    const b = CAMERA[index + 1];
    const rate = instant ? 1000 : 4;
    const mix = (from: readonly number[], to: readonly number[], axis: number) => from[axis] + (to[axis] - from[axis]) * blend;
    state.camera.position.set(
      THREE.MathUtils.damp(state.camera.position.x, mix(a.pos, b.pos, 0), rate, delta),
      THREE.MathUtils.damp(state.camera.position.y, mix(a.pos, b.pos, 1), rate, delta),
      THREE.MathUtils.damp(state.camera.position.z, mix(a.pos, b.pos, 2), rate, delta)
    );
    look.current.set(
      THREE.MathUtils.damp(look.current.x, mix(a.look, b.look, 0), rate, delta),
      THREE.MathUtils.damp(look.current.y, mix(a.look, b.look, 1), rate, delta),
      THREE.MathUtils.damp(look.current.z, mix(a.look, b.look, 2), rate, delta)
    );
    state.camera.lookAt(look.current);
  });

  return null;
};

class GLBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_40%,#1d4ed8,transparent)]" />
    ) : (
      this.props.children
    );
  }
}

/**
 * A scroll-driven 3D tour. One WebGL scene stays pinned while the camera flies
 * from a truck, through a port and an airfield, to a globe of routes.
 * Needs three and @react-three/fiber.
 */
export default function Scroll3dTour({ chapters = CHAPTERS }: { chapters?: TourChapter[] }) {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { margin: "200px" });
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ offset: ["start start", "end end"], target: ref });
  const last = chapters.length - 1;

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const { blend, index } = frameFor(clamp(p));
    setActive(Math.min(last, index + (blend > 0.5 ? 1 : 0)));
  });

  const goTo = (index: number) => {
    const section = ref.current;
    if (!section) {
      return;
    }
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      behavior: reduceMotion ? "auto" : "smooth",
      top: top + CENTERS[index] * (section.offsetHeight - window.innerHeight),
    });
  };

  return (
    <section className="[background-image:radial-gradient(ellipse_at_50%_40%,#2855944a,transparent_70%)] relative bg-slate-950 text-white" ref={ref} style={{ height: `${chapters.length * 150}vh` }}>
      <div className="sticky top-(--flick-sticky-top,0px) h-[calc(100svh-var(--flick-sticky-top,0px))] overflow-hidden">
        <GLBoundary>
          <Canvas
            camera={{ fov: 42, position: [0, 4.5, 19] }}
            dpr={[1, 1.75]}
            frameloop={visible ? "always" : "never"}
            gl={{ antialias: true }}
          >
            <color args={["#0b1220"]} attach="background" />
            <fog args={["#0b1220", 45, 130]} attach="fog" />
            <ambientLight intensity={0.8} />
            <hemisphereLight args={["#bfdbfe", "#0f172a", 0.7]} />
            <directionalLight intensity={2.4} position={[14, 22, 10]} />
            <Stars />
            <Road />
            <Truck progress={scrollYProgress} />
            <Port progress={scrollYProgress} />
            <Air progress={scrollYProgress} />
            <Globe progress={scrollYProgress} />
            <Rig instant={Boolean(reduceMotion)} progress={scrollYProgress} />
          </Canvas>
        </GLBoundary>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30" />

        <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-[88rem] items-end justify-between gap-8 px-6 pb-10 md:px-10">
          <AnimatePresence mode="wait">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="max-w-xl"
              exit={{ opacity: 0, y: -14 }}
              initial={{ opacity: 0, y: 20 }}
              key={active}
              transition={{ duration: 0.35 }}
            >
              <h2 className="text-[clamp(2rem,1rem+4vw,4.75rem)] leading-none font-bold tracking-[-0.05em] text-balance">
                {chapters[active].title}
              </h2>
              <p className="mt-4 max-w-md text-lg text-white/80">{chapters[active].text}</p>
            </motion.div>
          </AnimatePresence>
          <ol aria-label="Tour chapters" className="flex shrink-0 flex-col gap-2">
            {chapters.map((chapter, index) => (
              <li key={chapter.title}>
                <button
                  aria-current={index === active}
                  aria-label={chapter.title}
                  className="motion-safe:active:scale-[0.97] focus-visible:outline-offset-4 group flex cursor-pointer items-center gap-3 py-1 outline-none"
                  onClick={() => goTo(index)}
                  type="button"
                >
                  <span className={`h-px transition-all duration-300 ${index === active ? "w-10 bg-sky-400" : "w-5 bg-white/40 group-hover:w-8"}`} />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
