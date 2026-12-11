import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Moon, MoreHorizontal, Sun, X } from "lucide-react";
import { site } from "../data";
import { GitHubIcon, LinkedInIcon, ease } from "./ui";

const PRIMARY = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
const SECONDARY = [
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
];

function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* storage unavailable */
    }
  }, [dark]);
  return { dark, toggle: () => setDark((d) => !d) };
}

/** Splits text into letters that can each fall when the menu closes. */
function Pieces({ text }: { text: string }) {
  return (
    <>
      {[...text].map((ch, i) => (
        <span key={i} data-piece className="inline-block origin-[50%_80%]">
          {ch === " " ? "\u00a0" : ch}
        </span>
      ))}
    </>
  );
}


/**
 * The name in the pill does one full turn every 3 seconds, and on hover or
 * keyboard focus: a quick start, then a smooth slow-down that lands upright.
 */
function SpinningName({ text, link }: { text: string; link: React.RefObject<HTMLAnchorElement | null> }) {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const t = el.current;
    const a = link.current;
    if (!t || !a) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    type Spin = { from: number; target: number; started: number; speed: number; fastFor: number; coastFor: number };
    let spin: Spin | null = null;
    let frame = 0;
    let timer = 0;
    let hovering = false;

    // Constant speed for `fastFor` ms, then a linear slow-down to zero at the target.
    const at = (now: number) => {
      if (!spin) return { angle: 0, speed: 0, done: true };
      const e = Math.max(0, now - spin.started);
      if (e < spin.fastFor) return { angle: spin.from + spin.speed * e, speed: spin.speed, done: false };
      const k = Math.min(1, (e - spin.fastFor) / spin.coastFor);
      const coast = (spin.speed * spin.coastFor) / 2;
      return { angle: spin.from + spin.speed * spin.fastFor + coast * (2 * k - k * k), speed: spin.speed * (1 - k), done: k === 1 };
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      spin = null;
      t.style.removeProperty("transform");
    };
    const tick = (now: number) => {
      const s = at(now);
      if (s.done) return stop();
      t.style.transform = `rotate(${s.angle}deg)`;
      frame = requestAnimationFrame(tick);
    };
    const run = (s: Spin) => {
      cancelAnimationFrame(frame);
      spin = s;
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (reduce.matches || document.hidden) return;
      const now = performance.now();
      const { angle } = at(now);
      let left = 360 - (((angle % 360) + 360) % 360);
      if (left < 180) left += 360;
      run({ from: angle, target: angle + left, started: now, speed: 1.05, fastFor: 120, coastFor: (2 * (left - 126)) / 1.05 });
    };
    const settle = () => {
      if (!spin) return;
      const now = performance.now();
      const s = at(now);
      if (s.done || s.speed <= 0) return stop();
      run({ from: s.angle, target: spin.target, started: now, speed: s.speed, fastFor: 0, coastFor: (2 * (spin.target - s.angle)) / s.speed });
    };
    const schedule = () => {
      clearInterval(timer);
      if (reduce.matches || document.hidden) {
        hovering = false;
        return stop();
      }
      if (!hovering && document.activeElement !== a) timer = window.setInterval(() => !spin && !hovering && start(), 3000);
    };
    const enter = (e: PointerEvent) => {
      if (e.pointerType === "touch" || hovering) return;
      hovering = true;
      clearInterval(timer);
      start();
    };
    const leave = () => {
      hovering = false;
      settle();
      schedule();
    };
    const focus = () => {
      clearInterval(timer);
      if (!hovering && a.matches(":focus-visible")) start();
    };
    const blur = () => {
      if (!hovering) settle();
      schedule();
    };
    a.addEventListener("pointerenter", enter);
    a.addEventListener("pointerleave", leave);
    a.addEventListener("focus", focus);
    a.addEventListener("blur", blur);
    reduce.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    schedule();
    return () => {
      clearInterval(timer);
      stop();
      a.removeEventListener("pointerenter", enter);
      a.removeEventListener("pointerleave", leave);
      a.removeEventListener("focus", focus);
      a.removeEventListener("blur", blur);
      reduce.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [link]);
  return (
    <span ref={el} className="inline-block origin-center">
      {text}
    </span>
  );
}

export function Nav() {
  const { dark, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const panelRef = useRef<HTMLElement>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const wordmark = useRef<HTMLAnchorElement>(null);

  /**
   * Closing, as on the reference site: every letter drops out through the bottom
   * of the panel (which clips it), then the empty panel shrinks into the menu button.
   */
  const close = useCallback(
    (then?: () => void) => {
      if (closing) return;
      const panel = panelRef.current;
      const finish = () => {
        setOpen(false);
        setClosing(false);
        if (then) setTimeout(then, 60);
      };
      if (!panel || matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
      setClosing(true);
      const box = panel.getBoundingClientRect();
      let longest = 0;
      panel.querySelectorAll<HTMLElement>("[data-piece]").forEach((el) => {
        const r = el.getBoundingClientRect();
        // Far enough to leave the panel completely.
        const drop = box.bottom - r.top + 40 + Math.random() * 120;
        const delay = 220 + Math.random() * 260;
        const duration = 520 + Math.random() * 260;
        const spin = (Math.random() < 0.5 ? -1 : 1) * (10 + Math.random() * 50);
        const drift = (Math.random() - 0.5) * 30;
        el.animate(
          [
            { transform: "translate(0,0) rotate(0deg)" },
            { transform: `translate(${drift}px,${drop}px) rotate(${spin}deg)` },
          ],
          { duration, delay, easing: "cubic-bezier(.5,0,.95,.55)", fill: "forwards" },
        );
        longest = Math.max(longest, delay + duration);
      });

      // Then the empty panel collapses into the menu button.
      const t = triggerRef.current?.getBoundingClientRect();
      const shrink = 420;
      const collapse = t
        ? `translate(${t.left - box.left}px,${t.top - box.top}px) scale(${t.width / box.width},${t.height / box.height})`
        : "scale(0.9)";
      panel.animate(
        [
          { transform: "translate(0,0) scale(1)", opacity: 1 },
          { transform: collapse, opacity: 0 },
        ],
        { duration: shrink, delay: longest - 40, easing: "cubic-bezier(.65,0,.35,1)", fill: "forwards" },
      );
      setTimeout(finish, longest - 40 + shrink);
    },
    [closing],
  );

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    close(() => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }));
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = overflow;
    };
  }, [open, close]);

  return (
    <>
      <header className="fixed inset-x-0 top-[clamp(16px,1.56vw,30px)] z-50 flex justify-center px-4">
        <motion.nav
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease, delay: 0.2 }}
          aria-label="Main"
          className="flex h-[clamp(50px,3.125vw,60px)] w-[clamp(250px,16.7vw,320px)] items-center justify-between rounded-[clamp(14px,1.04vw,20px)] bg-[#141414] py-2.5 pr-2.5 pl-4 text-[#f8f7f4] dark:ring-1 dark:ring-white/10"
        >
          <a href="#top" ref={wordmark} className="text-[clamp(19px,1.15vw,22px)] font-semibold tracking-[-0.04em]">
            <SpinningName text={site.firstName} link={wordmark} />
          </a>
          <div className="flex items-center gap-[9px]">
            <button
              type="button"
              onClick={toggle}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              className="grid h-10 w-8 place-items-center rounded-lg transition-transform hover:-rotate-12"
            >
              {dark ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
            </button>
            <button
              type="button"
              ref={triggerRef}
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-label="Open menu"
              className="grid h-9 w-11 place-items-center rounded-lg bg-[#f8f7f4] text-[#141414] transition-transform active:scale-95"
            >
              <MoreHorizontal className="size-5" />
            </button>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="scrim"
              className="fixed inset-0 z-[60] bg-black/35 backdrop-blur-[6px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => close()}
            />
            <motion.aside
              key="panel"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              ref={panelRef}
              style={{ transformOrigin: "top left" }}
              className={`fixed inset-y-[clamp(10px,1.25vw,24px)] right-[clamp(10px,1.25vw,24px)] z-[61] flex w-[min(680px,calc(100%-20px))] flex-col overflow-hidden rounded-[24px] bg-[#fafafa] p-[clamp(24px,2.5vw,40px)] text-[#111] ${closing ? "menu-closing pointer-events-none" : ""}`}
              initial={{ x: "105%" }}
              animate={{ x: 0 }}
              exit={{ opacity: 0, transition: { duration: 0 } }}
              transition={{ duration: 0.6, ease }}
            >
              <button
                type="button"
                onClick={() => close()}
                className="group ml-auto inline-flex items-center gap-3 text-[18px] tracking-[-0.025em]"
                autoFocus
              >
                <span aria-hidden="true">
                  <Pieces text="close" />
                </span>
                <span className="sr-only">Close menu</span>
                <span data-piece className="grid size-11 place-items-center rounded-full bg-[#111] text-[#fafafa] transition-transform group-hover:rotate-90">
                  <X className="size-5" />
                </span>
              </button>

              <div className="my-auto">
                <ul>
                  {PRIMARY.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={go(link.href)}
                        aria-label={link.label}
                        className="block text-[clamp(52px,9svh,88px)] leading-[1.15] font-medium tracking-[-0.04em] hover:text-[#555]"
                      >
                        <span aria-hidden="true">
                          <Pieces text={link.label} />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
                <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
                  {SECONDARY.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={go(link.href)}
                        aria-label={link.label}
                        className="inline-flex min-h-11 items-center underline-offset-[5px] hover:underline"
                      >
                        <span aria-hidden="true">
                          <Pieces text={link.label} />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-end justify-between gap-4">
                <a href={`mailto:${site.email}`} aria-label={site.email} className="text-sm tracking-[-0.025em] hover:underline">
                  <Pieces text={site.email} />
                </a>
                <div className="flex gap-2">
                  {[
                    { href: site.links.github, label: "GitHub", icon: <GitHubIcon className="size-4" /> },
                    { href: site.links.linkedin, label: "LinkedIn", icon: <LinkedInIcon className="size-4" /> },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      data-piece
                      className="grid size-10 place-items-center rounded-full bg-[#111] text-[#fafafa] transition-transform hover:-translate-y-0.5"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
