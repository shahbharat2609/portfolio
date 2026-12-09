import { motion } from "motion/react";
import { site, type Experience } from "../data";
import { SectionHead, ease } from "./ui";

const BAND = 120;

export function ExperienceSection() {
  const items: Experience[] = site.experience;
  const n = items.length;
  const points = items.map((_, i) => ({
    x: ((i + 0.3) / n) * 1000,
    y: i % 2 === 0 ? 28 : 92,
  }));
  const d = points
    .map((p, i) => {
      if (i === 0) return `M ${p.x} ${p.y}`;
      const prev = points[i - 1];
      const dx = (p.x - prev.x) / 2;
      return `C ${prev.x + dx} ${prev.y}, ${p.x - dx} ${p.y}, ${p.x} ${p.y}`;
    })
    .join(" ");

  return (
    <section id="experience" className="wrap scroll-mt-24 py-24">
      <SectionHead
        title="Experience."
        note={
          <>
            Current work.
            <br />
            Back to the foundations.
          </>
        }
      />

      {/* wavy timeline (desktop) */}
      <div className="relative mt-14 max-md:hidden" style={{ height: BAND }}>
        <svg
          viewBox={`0 0 1000 ${BAND}`}
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="timeline-reveal">
              <motion.rect
                x={0}
                y={-20}
                height={BAND + 40}
                initial={{ width: 0 }}
                whileInView={{ width: 1000 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.8, ease }}
              />
            </clipPath>
          </defs>
          {/* Revealed left to right with a clip, so the line always reaches the last node. */}
          <path
            d={d}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.25}
            vectorEffect="non-scaling-stroke"
            clipPath="url(#timeline-reveal)"
          />
        </svg>
        {points.map((p, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className={`absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full ${
              i === 0 ? "size-8 bg-ink" : "size-7 border-[1.5px] border-ink bg-paper"
            }`}
            style={{ left: `${p.x / 10}%`, top: p.y }}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.3 + (i / n) * 1.4 }}
          >
            <span className={`size-2 rounded-full ${i === 0 ? "bg-paper" : "bg-ink"}`} />
          </motion.span>
        ))}
      </div>

      <ol
        className="mt-4 grid gap-10 max-md:mt-12 max-md:border-l max-md:border-line max-md:pl-6 md:gap-8"
        style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
      >
        {items.map((item, i) => (
          <motion.li
            key={`${item.role}-${i}`}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease, delay: 0.2 + i * 0.12 }}
            className={`relative max-md:col-span-full ${i % 2 ? "md:mt-16" : ""}`}
          >
              <span className="absolute top-1.5 -left-[1.85rem] size-2.5 rounded-full bg-ink md:hidden" />
              {item.badge && (
                <span className="mb-3 inline-block rounded-[3px] bg-ink px-2 py-1 text-[10px] font-medium text-paper">
                  {item.badge}
                </span>
              )}
              <p className="text-xs text-soft">{item.period}</p>
              <h3 className="mt-3 text-[1.55rem] leading-[1.08] font-medium tracking-tight">{item.role}</h3>
              <p className="mt-4 font-medium">{item.org}</p>
              {item.place && <p className="text-sm text-soft">{item.place}</p>}
              <p className="mt-4 max-w-[17rem] text-sm leading-relaxed text-soft">{item.detail}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
