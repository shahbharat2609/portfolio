import { useEffect, useRef, useState } from "react";
import { site } from "../data";
import { PhotoFade } from "./ui";

type Box = { x: number; y: number; w: number; h: number };

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * A two-sided photo card that leaves the hero, stays on screen while it flips
 * 180° around its vertical axis, and settles into the intro section's portrait slot.
 * Desktop only, and off for reduced motion: there the two static portraits show instead.
 */
export function PortraitJourney() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!site.photo) return;
    const mq = matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    let start: Box | null = null;
    let end: Box | null = null;
    let raf = 0;
    let running = false;

    const measure = () => {
      const a = document.querySelector<HTMLElement>('[data-portrait="hero"]');
      const b = document.querySelector<HTMLElement>('[data-portrait="intro"]');
      if (!a || !b) return;
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      start = { x: ra.left, y: ra.top + scrollY, w: ra.width, h: ra.height };
      end = { x: rb.left, y: rb.top + scrollY, w: rb.width, h: rb.height };
    };

    /** Returns true while the card is still travelling (so the idle sway needs frames). */
    const render = (now: number): boolean => {
      const card = cardRef.current;
      if (!card || !start || !end) return false;
      const y = scrollY;
      // Scroll position at which the card lands: intro slot centred in the viewport.
      const yEnd = Math.max(1, end.y - (innerHeight - end.h) / 2);
      const p = Math.min(1, Math.max(0, y / yEnd));
      const e = easeInOut(p);

      const top = y <= yEnd ? lerp(start.y, end.y - yEnd, e) : end.y - y;
      const left = lerp(start.x, end.x, e);
      const w = lerp(start.w, end.w, e);
      const h = lerp(start.h, end.h, e);
      // Gentle idle sway that fades out as the card lands.
      const sway = Math.sin(now / 900) * 7 * (1 - e);
      const lift = Math.sin(Math.PI * e);

      card.style.top = `${top}px`;
      card.style.left = `${left}px`;
      card.style.width = `${w}px`;
      card.style.height = `${h}px`;
      card.style.borderRadius = `${lerp(9, 16, e)}px`;
      card.style.transform = `perspective(1400px) rotateY(${180 * e + sway}deg) rotateX(${lift * 4}deg) scale(${1 - lift * 0.06})`;
      card.style.visibility = top > innerHeight + 40 || top + h < -40 ? "hidden" : "visible";
      return p < 1;
    };

    const loop = (now: number) => {
      if (render(now) && running) raf = requestAnimationFrame(loop);
      else raf = 0;
    };
    const kick = () => {
      if (!running) return;
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const enable = () => {
      measure();
      if (!start || !end) return;
      running = true;
      kick();
      setActive(true);
      document.documentElement.classList.add("portrait-journey-on");
    };
    const disable = () => {
      running = false;
      cancelAnimationFrame(raf);
      raf = 0;
      setActive(false);
      document.documentElement.classList.remove("portrait-journey-on");
    };
    const sync = () => (mq.matches ? enable() : disable());

    // Wait for fonts so the hero layout (and the slot position) is final.
    document.fonts.ready.then(sync);
    const onResize = () => {
      if (!mq.matches) return;
      measure();
      kick();
    };
    addEventListener("scroll", kick, { passive: true });
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);
    mq.addEventListener("change", sync);

    return () => {
      disable();
      ro.disconnect();
      removeEventListener("scroll", kick);
      mq.removeEventListener("change", sync);
    };
  }, []);

  if (!site.photo) return null;

  return (
    <div
      ref={cardRef}
      aria-hidden="true"
      className="portrait-card pointer-events-none fixed z-[5] [transform-style:preserve-3d]"
      style={{ display: active ? "block" : "none" }}
    >
      <div className="absolute inset-0 overflow-hidden rounded-[inherit] shadow-[0_25px_60px_-30px_rgba(0,0,0,0.6)] [backface-visibility:hidden]">
        <img src={site.photo} alt="" className="size-full object-cover grayscale" />
        <PhotoFade />
      </div>
      <div className="absolute inset-0 overflow-hidden rounded-[inherit] shadow-[0_25px_60px_-30px_rgba(0,0,0,0.6)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
        <img src={site.photo} alt="" className="size-full object-cover grayscale" />
        <PhotoFade />
      </div>
    </div>
  );
}
