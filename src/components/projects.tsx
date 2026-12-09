import { ArrowUpRight, FileText } from "lucide-react";
import { site, type Project } from "../data";
import { Reveal, SectionHead } from "./ui";
import { GitHubIcon } from "./ui";

function Folder({ project }: { project: Project }) {
  const Tag = project.href ? "a" : "div";
  return (
    <Tag
      {...(project.href ? { href: project.href, target: "_blank", rel: "noreferrer" } : {})}
      className="group block outline-none"
      tabIndex={project.href ? undefined : 0}
    >
      <div className="relative h-[11.5rem] [perspective:900px]">
        {/* back of folder with tab */}
        <div className="absolute top-0 left-[3%] h-10 w-[42%] rounded-t-[10px] bg-[var(--folder-back)]" />
        <div className="absolute inset-x-[3%] top-3 bottom-6 rounded-[10px] bg-[var(--folder-back)]" />

        {/* sheet peeking out */}
        <div className="absolute top-3 right-[11%] left-[12%] h-28 rounded-md bg-[var(--sheet)] p-3 shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-7 group-hover:-rotate-2 group-focus-visible:-translate-y-7">
          <FileText className="size-4 text-soft" />
          <p className="mt-2 line-clamp-3 text-[11px] leading-snug text-soft opacity-0 transition-opacity delay-100 duration-300 group-hover:opacity-100">
            {project.summary}
          </p>
        </div>

        {/* front panel */}
        <div className="absolute inset-x-0 top-14 bottom-0 origin-bottom transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:[transform:rotateX(-14deg)] group-focus-visible:[transform:rotateX(-14deg)]">
          <div className="absolute -top-3 left-0 h-5 w-[46%] rounded-t-[10px] bg-[var(--folder-front-a)]" />
          <div className="absolute inset-0 flex items-end justify-between gap-3 rounded-xl border border-white/50 bg-gradient-to-b from-[var(--folder-front-a)] to-[var(--folder-front-b)] p-5 shadow-[0_18px_30px_-18px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur dark:border-white/5">
            <h3 className="text-[1.45rem] leading-[1.05] font-semibold tracking-tight">{project.name}</h3>
            <span className="grid size-8 shrink-0 place-items-center rounded-md bg-ink text-paper transition-transform group-hover:scale-110">
              <ArrowUpRight className="size-4" />
            </span>
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 px-1 text-xs">
        <span className="text-soft">{project.tag}</span>
        <span className="flex items-center gap-1 font-medium">
          {project.href ? "View project" : "Client work"}
          {project.href && <ArrowUpRight className="size-3" />}
        </span>
      </div>
    </Tag>
  );
}

export function Projects() {
  return (
    <section id="projects" className="wrap scroll-mt-24 py-24">
      <SectionHead
        title={
          <>
            Featured
            <br />
            Projects
          </>
        }
        note={
          <a
            href={site.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-ink hover:underline"
          >
            <GitHubIcon className="size-3.5" /> GitHub <ArrowUpRight className="size-3.5" />
          </a>
        }
      />
      <Reveal>
        <p className="mt-10 max-w-[25rem] leading-relaxed text-soft">
          Client products I’ve built across AI, logistics and fintech. Hover a folder to peek inside.
        </p>
      </Reveal>
      <div className="mt-16 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {site.projects.map((project, i) => (
          <Reveal key={project.name} delay={i * 0.08}>
            <Folder project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
