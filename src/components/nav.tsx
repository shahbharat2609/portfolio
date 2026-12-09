import { useEffect, useState } from "react";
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

/** Text that rolls up to reveal a copy of itself on hover. */
function RollText({ text }: { text: string }) {
  return (
    <span className="relative inline-block overflow-hidden align-bottom">
      <span className="block transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-full">
        {text}
      </span>
      <span aria-hidden="true" className="absolute inset-x-0 top-full block transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-full">
        {text}
      </span>
    </span>
  );
}

export function Nav() {
  const { dark, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = overflow;
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-[clamp(16px,1.56vw,30px)] z-50 flex justify-center px-4">
        <motion.nav
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease, delay: 0.2 }}
          aria-label="Main"
          className="flex h-[clamp(50px,3.125vw,60px)] w-[clamp(250px,16.7vw,320px)] items-center justify-between rounded-[clamp(14px,1.04vw,20px)] bg-ink py-2.5 pr-2.5 pl-4 text-paper"
        >
          <a href="#top" className="text-[clamp(19px,1.15vw,22px)] font-semibold tracking-[-0.04em]">
            {site.firstName}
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
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-label="Open menu"
              className="grid h-9 w-11 place-items-center rounded-lg bg-paper text-ink transition-transform active:scale-95"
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
              onClick={() => setOpen(false)}
            />
            <motion.aside
              key="panel"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-y-2.5 right-2.5 z-[61] flex w-[min(600px,calc(100%-20px))] flex-col rounded-[20px] bg-paper p-[clamp(24px,2.5vw,40px)] text-ink"
              initial={{ x: "105%" }}
              animate={{ x: 0 }}
              exit={{ x: "105%" }}
              transition={{ duration: 0.6, ease }}
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="group ml-auto inline-flex items-center gap-3 text-[18px] tracking-[-0.025em]"
                autoFocus
              >
                close
                <span className="grid size-11 place-items-center rounded-full bg-ink text-paper transition-transform group-hover:rotate-90">
                  <X className="size-5" />
                </span>
              </button>

              <div className="my-auto">
                <ul>
                  {PRIMARY.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.07 }}
                    >
                      <a
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="group block text-[clamp(52px,9svh,88px)] leading-[1.15] font-medium tracking-[-0.04em]"
                      >
                        <RollText text={link.label} />
                      </a>
                    </motion.li>
                  ))}
                </ul>
                <motion.ul
                  className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[15px]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  {SECONDARY.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} onClick={() => setOpen(false)} className="group inline-block">
                        <RollText text={link.label} />
                      </a>
                    </li>
                  ))}
                </motion.ul>
              </div>

              <div className="flex items-end justify-between gap-4">
                <a href={`mailto:${site.email}`} className="text-sm tracking-[-0.025em] hover:underline">
                  {site.email}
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
                      className="grid size-10 place-items-center rounded-full bg-ink text-paper transition-transform hover:-translate-y-0.5"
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
