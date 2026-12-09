import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { site } from "../data";
import { GitHubIcon, LinkedInIcon, Reveal } from "./ui";

const field =
  "w-full border-b border-line bg-transparent py-3 text-[1.05rem] outline-none placeholder:text-soft/70 transition-colors focus:border-ink";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `Hello from ${name || "your portfolio"}`;
    const body = `${message}\n\n${name}${from ? ` (${from})` : ""}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="wrap scroll-mt-24 pt-24 pb-36">
      <div className="grid gap-14 md:grid-cols-2 md:gap-10">
        <Reveal>
          <h2 className="text-[clamp(3.4rem,7vw,5rem)] leading-[0.95] font-bold tracking-[-0.045em]">
            Let’s talk.
          </h2>
          <p className="mt-8 max-w-[21rem] text-[1.05rem] leading-relaxed text-soft">
            Whether it’s a full-time role or a freelance project, my inbox is open.
          </p>
          <div className="mt-10 flex items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-2 text-[1.15rem] font-medium"
            >
              {site.email}
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              type="button"
              onClick={copy}
              aria-label="Copy email address"
              className="grid size-9 place-items-center rounded-md border border-line transition-colors hover:bg-chip"
            >
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            </button>
            <span role="status" className="text-xs text-soft">
              {copied ? "Copied" : ""}
            </span>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm">
            <a href={site.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:underline">
              <LinkedInIcon /> LinkedIn
            </a>
            <a href={site.links.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:underline">
              <GitHubIcon /> GitHub
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <form onSubmit={submit} className="grid gap-8 sm:grid-cols-2 sm:gap-x-5">
            <label className="text-xs font-semibold">
              Your name
              <input name="name" required autoComplete="name" placeholder="What should I call you?" className={`${field} mt-1 font-normal`} />
            </label>
            <label className="text-xs font-semibold">
              Email address
              <input name="email" type="email" autoComplete="email" placeholder="you@company.com" className={`${field} mt-1 font-normal`} />
            </label>
            <label className="text-xs font-semibold sm:col-span-2">
              What do you have in mind?
              <textarea
                name="message"
                required
                rows={4}
                placeholder="A little about your opportunity or project…"
                className={`${field} mt-1 resize-y font-normal`}
              />
            </label>
            <div>
              <button
                type="submit"
                className="group inline-flex items-center gap-8 rounded-md bg-ink px-5 py-3.5 text-sm font-medium text-paper transition-transform active:scale-[0.97]"
              >
                Create email draft
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
