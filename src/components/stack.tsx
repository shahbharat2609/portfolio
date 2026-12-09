import { motion } from "motion/react";
import { site } from "../data";
import { Reveal, SectionHead, ease } from "./ui";

export function Stack() {
  return (
    <section id="skills" className="wrap scroll-mt-24 py-24">
      <SectionHead title="Tech Stack" note="The tools behind my work." />
      <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
        {site.skills.map((group, i) => (
          <Reveal key={group.group} delay={i * 0.1} className={["", "md:mt-13", "md:mt-26"][i]}>
            <motion.div
              className="h-0.5 origin-left bg-ink"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease, delay: 0.2 + i * 0.12 }}
            />
            <h3 className="mt-7 max-w-[14rem] text-[2rem] leading-[1.08] font-medium tracking-tight">
              {group.group}
            </h3>
            <p className="mt-4 max-w-[14rem] text-[0.8rem] leading-relaxed text-soft">{group.note}</p>
            <ul className="mt-6 flex flex-wrap gap-1.5">
              {group.items.map((item) => {
                const featured = group.featured.includes(item);
                return (
                  <li
                    key={item}
                    className={`rounded-[3px] border px-3 py-2 text-[0.95rem] transition-transform duration-200 hover:-translate-y-0.5 ${
                      featured
                        ? "border-ink bg-ink text-paper"
                        : "border-chip-line bg-chip text-ink"
                    }`}
                  >
                    {item}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
