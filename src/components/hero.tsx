import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { site } from "../data";
import { Portrait, ease } from "./ui";

/** Faint source-code wallpaper built from the site's own data. */
function CodeBackdrop() {
  const columns = useMemo(() => {
    const source = [
      `import { site } from "./data";`,
      ``,
      `export const ${site.firstName.toLowerCase()} = ${JSON.stringify(
        {
          name: site.name,
          role: site.role,
          current: site.current,
          skills: Object.fromEntries(site.skills.map((s) => [s.group, s.items])),
          projects: site.projects.map((p) => ({ name: p.name, stack: p.stack, status: "Shipped" })),
        },
        null,
        2,
      )};`,
      ``,
      `export default function Portfolio() {`,
      `  return (`,
      `    <main>`,
      `      <Hero title="Software Engineer" />`,
      `      <Stack groups={site.skills} />`,
      `      {site.projects.map((p) => <Folder key={p.name} {...p} />)}`,
      `      <Contact email="${site.email}" />`,
      `    </main>`,
      `  );`,
      `}`,
    ]
      .join("\n")
      .split("\n");
    const perCol = 60;
    return Array.from({ length: 5 }, (_, c) =>
      Array.from({ length: perCol }, (_, r) => source[(c * 31 + r) % source.length]),
    );
  }, []);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const RADIUS = 115;
    const LINE = 17.5;

    // Two pre-rendered layers: the dim wallpaper and a bright, bolder copy revealed under the cursor.
    const dim = document.createElement("canvas");
    const lit = document.createElement("canvas");
    const mask = document.createElement("canvas");
    let W = 0;
    let H = 0;
    let dpr = 1;

    const paint = (layer: HTMLCanvasElement, color: string, alpha: number, weight: number) => {
      layer.width = W * dpr;
      layer.height = H * dpr;
      const c = layer.getContext("2d")!;
      c.scale(dpr, dpr);
      c.font = `${weight} 13px "Space Grotesk", ui-sans-serif, sans-serif`;
      c.fillStyle = color;
      c.globalAlpha = alpha;
      c.textBaseline = "top";
      const cols = W < 768 ? 2 : 5;
      const colW = (W - 40) / cols;
      for (let ci = 0; ci < cols; ci++) {
        c.save();
        c.beginPath();
        c.rect(20 + ci * colW, 0, colW - 24, H);
        c.clip();
        columns[ci].forEach((line, r) => c.fillText(line, 20 + ci * colW, 12 + r * LINE));
        c.restore();
      }
    };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      mask.width = W * dpr;
      mask.height = H * dpr;
      const ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#141414";
      paint(dim, ink, 0.07, 500);
      paint(lit, ink, 0.72, 600);
    };

    // Smoothed pointer: the light glides after the cursor and fades out when it leaves.
    const target = { x: -999, y: -999, on: 0 };
    const pos = { x: -999, y: -999, on: 0 };
    let raf = 0;

    const draw = () => {
      pos.x += (target.x - pos.x) * 0.14;
      pos.y += (target.y - pos.y) * 0.14;
      pos.on += (target.on - pos.on) * 0.08;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(dim, 0, 0);

      if (pos.on > 0.01) {
        const m = mask.getContext("2d")!;
        m.setTransform(1, 0, 0, 1, 0, 0);
        m.globalCompositeOperation = "source-over";
        m.clearRect(0, 0, mask.width, mask.height);
        const g = m.createRadialGradient(pos.x * dpr, pos.y * dpr, 0, pos.x * dpr, pos.y * dpr, RADIUS * dpr);
        // Tight spot: words right under the cursor are clear, falling off quickly.
        g.addColorStop(0, `rgba(0,0,0,${pos.on})`);
        g.addColorStop(0.3, `rgba(0,0,0,${pos.on * 0.7})`);
        g.addColorStop(0.65, `rgba(0,0,0,${pos.on * 0.18})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        m.fillStyle = g;
        m.fillRect(0, 0, mask.width, mask.height);
        m.globalCompositeOperation = "source-in";
        m.drawImage(lit, 0, 0);
        ctx.drawImage(mask, 0, 0);
      }

      const settled =
        Math.abs(target.x - pos.x) < 0.3 && Math.abs(target.y - pos.y) < 0.3 && Math.abs(target.on - pos.on) < 0.005;
      raf = settled ? 0 : requestAnimationFrame(draw);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = canvas.getBoundingClientRect();
      const inside = e.clientY >= r.top && e.clientY <= r.bottom;
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      if (pos.on < 0.01) {
        pos.x = target.x;
        pos.y = target.y;
      }
      target.on = inside ? 1 : 0;
      kick();
    };
    const onLeave = () => {
      target.on = 0;
      kick();
    };

    const rebuild = () => {
      build();
      kick();
    };
    document.fonts.ready.then(rebuild);
    const ro = new ResizeObserver(rebuild);
    ro.observe(canvas);
    // Repaint in the other ink colour when the theme toggles.
    const mo = new MutationObserver(rebuild);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    if (!reduce) {
      addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [columns]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full [mask-image:linear-gradient(to_bottom,black_60%,transparent)]"
    />
  );
}

function useTyping(phrases: string[], reduce: boolean) {
  const [text, setText] = useState(reduce ? phrases[0] : "");
  useEffect(() => {
    if (reduce) return;
    let phrase = 0;
    let len = 0;
    let deleting = false;
    let timer: number;
    const tick = () => {
      const target = phrases[phrase];
      len += deleting ? -1 : 1;
      setText(target.slice(0, len));
      let delay = deleting ? 35 : 70;
      if (!deleting && len === target.length) {
        deleting = true;
        delay = 2200;
      } else if (deleting && len === 0) {
        deleting = false;
        phrase = (phrase + 1) % phrases.length;
        delay = 400;
      }
      timer = window.setTimeout(tick, delay);
    };
    timer = window.setTimeout(tick, 900);
    return () => clearTimeout(timer);
  }, [phrases, reduce]);
  return text;
}

/** Each letter flips up from below its baseline, one after another. */
function Letters({ text, delay, reduce }: { text: string; delay: number; reduce: boolean }) {
  return (
    <>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          className="inline-block [clip-path:inset(-40%_-30%_0_-30%)] [perspective:700px]"
        >
          <motion.span
            className="inline-block origin-[50%_100%]"
            initial={reduce ? false : { rotateX: -95, y: "35%", opacity: 0 }}
            animate={{ rotateX: 0, y: 0, opacity: 1 }}
            transition={{ duration: 0.95, ease, delay: delay + i * 0.05 }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </>
  );
}

const MARKS = {
  open: { w: 72, d: "M60 10 L14 52 L60 94" },
  close: { w: 117, d: "M10 98 L44 6 M70 10 L108 52 L70 94" },
};

/** The thick `<` and `/>` beside the headline, with a soft offset shadow. */
function CodeMark({ kind, delay, reduce }: { kind: keyof typeof MARKS; delay: number; reduce: boolean }) {
  const m = MARKS[kind];
  const side = kind === "open" ? "right-[calc(100%+0.1em)]" : "left-[calc(100%+0.1em)]";
  return (
    <motion.svg
      viewBox={`0 0 ${m.w} 104`}
      className={`absolute top-1/2 h-[clamp(40px,7vw,104px)] w-auto overflow-visible ${side}`}
      initial={reduce ? false : { y: "-110%", opacity: 0 }}
      animate={{ y: "-50%", opacity: 1 }}
      transition={{ duration: 1, ease, delay }}
      aria-hidden="true"
    >
      <path d={m.d} transform="translate(5 5)" fill="none" stroke="currentColor" strokeOpacity={0.22} strokeWidth={11} strokeLinecap="square" />
      <path d={m.d} fill="none" stroke="currentColor" strokeWidth={11} strokeLinecap="square" />
    </motion.svg>
  );
}

export function Hero() {
  const reduce = !!useReducedMotion();
  const typed = useTyping(site.taglines, reduce);

  return (
    <section
      id="top"
      className="relative h-svh min-h-[34rem] overflow-hidden [--img-h:calc(var(--img-w)*1.15)] [--img-w:clamp(150px,34svh,320px)]"
    >
      <CodeBackdrop />

      {/* Headline sits just above the portrait and overlaps its top edge by 28px. */}
      <h1
        aria-label="Software engineer"
        className="absolute inset-x-0 bottom-[calc(24px+var(--img-h)-28px)] z-10 text-center text-[min(12.1vw,20svh)] leading-[0.9] font-black tracking-[-0.035em] uppercase"
      >
        <span aria-hidden="true" className="relative inline-block whitespace-nowrap">
          <CodeMark kind="open" delay={0.1} reduce={reduce} />
          <Letters text="Software" delay={0.15} reduce={reduce} />
        </span>
        <br />
        <span aria-hidden="true" className="relative inline-block whitespace-nowrap">
          <Letters text="Engineer" delay={0.45} reduce={reduce} />
          <CodeMark kind="close" delay={0.9} reduce={reduce} />
        </span>
      </h1>

      {/* The portrait card flies from here to the intro section (see portrait-journey.tsx). */}
      <div className="absolute bottom-6 left-1/2 w-[var(--img-w)] -translate-x-1/2">
        <Portrait slot="hero" className="aspect-[20/23] w-full rounded-[9px]" />
      </div>

      <div className="wrap absolute inset-x-0 bottom-7 z-[6] flex items-end justify-between">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 1 }}
          className="text-[clamp(40px,6.8svh,68px)] leading-none font-semibold tracking-[-0.02em]"
        >
          ©{new Date().getFullYear()}
        </motion.p>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 1.1 }}
          className="pb-[5px] text-right text-[clamp(16px,1.25vw,24px)] leading-[1.3] font-medium tracking-[-0.01em] uppercase max-md:hidden"
          aria-label={site.taglines[0]}
        >
          <span aria-hidden="true">
            {"{{ /"}
            {typed}
            <span className="ml-px inline-block h-[1.05em] w-px translate-y-[0.15em] animate-pulse bg-ink" />
            {" }}"}
          </span>
        </motion.p>
      </div>
    </section>
  );
}
