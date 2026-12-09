import { ArrowUpRight } from "lucide-react";
import { site } from "../data";
import { Portrait, Reveal, Rich } from "./ui";

export function Intro() {
  return (
    <section id="about" className="wrap scroll-mt-24 pt-32 pb-28 md:pt-[min(48vh,30rem)]">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto_1fr] md:gap-10">
        <Reveal>
          <h2 className="text-[clamp(3.2rem,6.5vw,4.6rem)] leading-[0.95] font-bold tracking-[-0.04em]">
            Hi, I’m
            <br />
            {site.firstName}.
          </h2>
          <p className="mt-8 text-[1.6rem] leading-[1.15] font-semibold tracking-tight">
            {site.role.split(" ").slice(0, -1).join(" ")}
            <br />
            {site.role.split(" ").slice(-1)}.
          </p>
          <div className="mt-7 max-w-[17rem] border-t border-line pt-6 text-[0.95rem]">
            <p className="text-xs text-soft">Currently at</p>
            <p className="mt-2 font-semibold">{site.current.company}</p>
            <p>{site.current.title}</p>
            <p className="text-soft">{site.city}</p>
          </div>
        </Reveal>

        <div className="max-md:order-first">
          <Portrait slot="intro" className="aspect-[20/23] w-full rounded-2xl md:w-[19rem]" />
        </div>

        <Reveal delay={0.2}>
          <p className="text-[clamp(1.3rem,2vw,1.55rem)] leading-[1.35] tracking-tight">
            <Rich text={site.pitch} />
          </p>
          <a
            href="#projects"
            className="group mt-7 inline-flex items-center gap-3 rounded-md bg-ink px-4 py-3 text-sm font-medium text-paper transition-transform active:scale-[0.97]"
          >
            Explore projects
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
