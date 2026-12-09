import type { ReactNode } from "react";
import { motion } from "motion/react";
import { site } from "../data";

export const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ title, note }: { title: ReactNode; note: ReactNode }) {
  return (
    <Reveal className="flex items-end justify-between gap-8">
      <h2 className="text-[clamp(3rem,7vw,4.6rem)] leading-[0.98] font-medium tracking-[-0.035em]">
        {title}
      </h2>
      <p className="mb-3 max-w-[11rem] text-right text-[0.95rem] leading-snug text-soft max-sm:hidden">
        {note}
      </p>
    </Reveal>
  );
}

/** Renders text with **bold** segments. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-semibold">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** Fades the photo's dark top into the page colour so the headline above stays readable. */
export function PhotoFade() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--paper)_85%,transparent)_0%,color-mix(in_oklab,var(--paper)_40%,transparent)_6%,color-mix(in_oklab,var(--paper)_10%,transparent)_12%,transparent_18%)]"
    />
  );
}

export function Portrait({ className = "", slot }: { className?: string; slot?: "hero" | "intro" }) {
  if (site.photo) {
    return (
      <div data-portrait={slot} className={`relative overflow-hidden ${className}`}>
        <img src={site.photo} alt={`Portrait of ${site.name}`} className="size-full object-cover grayscale" />
        <PhotoFade />
      </div>
    );
  }
  return (
    <div
      data-portrait={slot}
      role="img"
      aria-label="Portrait placeholder"
      className={`relative flex items-end overflow-hidden bg-gradient-to-br from-[#d9d6d1] via-[#b9b6b1] to-[#8d8a86] dark:from-[#3a3834] dark:via-[#2a2825] dark:to-[#1a1917] ${className}`}
    >
      <span className="absolute inset-0 grid place-items-center text-[5rem] font-bold tracking-tighter text-white/40 select-none">
        BS
      </span>
      <span className="relative m-3 rounded bg-black/70 px-2 py-1 font-mono text-[10px] text-white/80">
        your photo here
      </span>
    </div>
  );
}

export function LinkedInIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function GitHubIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.3v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3" />
    </svg>
  );
}
