import { useEffect, useMemo, useRef } from "react";
import { CROWD, ME, Person, type Traits } from "./people";

// 15 line-art people (non-human ones removed) from floo.design's "Cold Email Crowd Hero" (21st.dev), in /public/crowd.
const ASPECT = 200 / 300; // figure width / height
const WALKERS = 26;
// Depth of the avatar standing still in the middle: people deeper than this pass behind, the rest in front.
const AVATAR_DEPTH = 0.86;

type Walker = {
  t: Traits;
  depth: number; // 0 = far back, 1 = front
  dir: 1 | -1;
  speed: number; // px per second at depth 1
  phase: number;
  x: number;
};

/** Small seeded random so the crowd layout is stable between renders. */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function makeWalkers(): Walker[] {
  const rand = rng(7);
  return Array.from({ length: WALKERS }, (_, i) => ({
    t: CROWD[i % CROWD.length],
    depth: rand(),
    dir: (rand() < 0.5 ? -1 : 1) as 1 | -1,
    speed: 55 + rand() * 65,
    phase: rand() * Math.PI * 2,
    x: rand(), // fraction of width, resolved once measured
  })).sort((a, b) => a.depth - b.depth); // far people first, so front ones paint on top
}

export function Crowd() {
  const boxRef = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLDivElement | null)[]>([]);
  const avatarRef = useRef<HTMLDivElement>(null);
  const walkers = useMemo(makeWalkers, []);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = box.clientWidth;
    let H = box.clientHeight;
    const state = walkers.map((w) => ({ ...w, px: w.x * W }));

    const size = (depth: number, scale = 1) => H * (0.55 + 0.45 * depth) * scale;
    const place = (time: number) => {
      const me = avatarRef.current;
      if (me) {
        const h = size(AVATAR_DEPTH) * 1.12;
        me.style.height = `${h}px`;
        me.style.bottom = `${-H * 0.14 + (1 - AVATAR_DEPTH) * H * 0.3}px`;
      }
      state.forEach((w, i) => {
        const el = nodes.current[i];
        if (!el) return;
        const h = size(w.depth, w.t.scale);
        const step = time * (5 + w.speed / 25) + w.phase;
        const bob = reduce ? 0 : -Math.abs(Math.sin(step)) * 4 * (0.5 + w.depth);
        const sway = reduce ? 0 : Math.sin(step) * 0.7;
        el.style.height = `${h}px`;
        el.style.width = `${h * ASPECT}px`;
        el.style.bottom = `${-H * 0.14 + (1 - w.depth) * H * 0.3}px`;
        el.style.transform = `translate3d(${w.px}px, ${bob}px, 0) rotate(${sway}deg)`;
      });
    };

    const resize = new ResizeObserver(() => {
      const ratio = box.clientWidth / (W || 1);
      W = box.clientWidth;
      H = box.clientHeight;
      state.forEach((w) => (w.px *= ratio));
      place(performance.now() / 1000);
    });
    resize.observe(box);
    place(0);
    if (reduce) return () => resize.disconnect();

    let visible = false;
    let raf = 0;
    let last = 0;
    const frame = (now: number) => {
      const t = now / 1000;
      const dt = Math.min(t - last, 0.05);
      last = t;
      state.forEach((w) => {
        const width = size(w.depth, w.t.scale) * ASPECT;
        // Far people move slower, like real parallax.
        w.px += w.dir * w.speed * (0.45 + 0.55 * w.depth) * dt;
        if (w.dir > 0 && w.px > W + 20) w.px = -width - 20;
        if (w.dir < 0 && w.px < -width - 20) w.px = W + 20;
      });
      place(t);
      if (visible) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) {
        last = performance.now() / 1000;
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(box);

    return () => {
      io.disconnect();
      resize.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [walkers]);

  return (
    <div ref={boxRef} aria-hidden="true" className="relative h-[clamp(15rem,30vw,26rem)] overflow-hidden">
      {walkers.map((w, i) => (
        <div
          key={i}
          ref={(el) => {
            nodes.current[i] = el;
          }}
          className="absolute left-0 origin-[50%_88%] will-change-transform"
          style={{ zIndex: Math.round(w.depth * 100) }}
        >
          <div
            className="size-full"
            style={{
              transform: w.dir < 0 ? "scaleX(-1)" : undefined,
              // Distant people read greyer but stay solid, so nobody is see-through.
              filter: `brightness(${0.72 + 0.28 * w.depth})`,
            }}
          >
            <Person t={w.t} className="size-full" />
          </div>
        </div>
      ))}
      <div
        ref={avatarRef}
        className="absolute left-1/2 aspect-[200/300] -translate-x-1/2"
        style={{ zIndex: Math.round(AVATAR_DEPTH * 100) }}
      >
        <Person t={ME} animated className="size-full" />
      </div>
    </div>
  );
}
