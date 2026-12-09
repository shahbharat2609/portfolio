import { motion } from "motion/react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { navLinks, site } from "../data";
import { ease } from "./ui";
import { Crowd } from "./crowd";

export function Footer() {
  return (
    <footer className="bg-black text-[#f2efe9]">
      <div className="wrap grid gap-10 pt-12 pb-10 md:grid-cols-[1fr_1.25fr_1fr]">
        <div>
          <p className="text-[1.6rem] font-semibold tracking-tight">{site.firstName}.</p>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            {site.role.split(" ").slice(0, -1).join(" ")}
            <br />
            {site.role.split(" ").slice(-1)}.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="text-sm text-white/60">Explore</p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm text-white/60">Get in touch</p>
          <a href={`mailto:${site.email}`} className="mt-5 inline-flex items-center gap-1.5 text-sm hover:underline">
            {site.email} <ArrowUpRight className="size-3.5" />
          </a>
          <p className="mt-5 text-[11px] text-white/50">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>

      <div className="wrap flex items-end justify-between gap-6 pb-7">
        <p className="text-[clamp(2rem,4vw,2.6rem)] font-medium tracking-tight">See you around.</p>
        <a href="#top" className="mb-2 inline-flex items-center gap-1.5 text-xs whitespace-nowrap hover:underline">
          Back to top <ArrowUp className="size-3.5" />
        </a>
      </div>

      {/* Walking crowd in front of a giant name */}
      <div className="relative overflow-hidden bg-[#8e8d8b]">
        <motion.p
          aria-hidden="true"
          initial={{ y: "30%", opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease }}
          className="pointer-events-none absolute inset-x-0 top-[0.06em] text-center text-[clamp(5rem,19vw,17rem)] leading-none font-bold tracking-[-0.06em] text-black/15 uppercase select-none"
        >
          {site.firstName}.
        </motion.p>
        <div className="relative z-10 pt-[6vw]">
          <Crowd />
        </div>
      </div>

      <p className="wrap py-5 text-[11px] text-white/60">Finally, some traffic on my website.</p>
    </footer>
  );
}
