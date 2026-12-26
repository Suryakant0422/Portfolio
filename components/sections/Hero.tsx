import { ArrowRight, Download, MapPin } from "lucide-react";
import { hero, hasProjects, site } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden="true" />

      <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 pt-20 pb-24 sm:px-8 sm:pt-28 sm:pb-32 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 font-mono text-sm text-muted">
            <MapPin className="size-4 text-accent" aria-hidden="true" />
            {site.location}
          </p>

          <h1 id="hero-heading" className="text-4xl font-semibold tracking-tight sm:text-6xl">
            <span className="block text-lg font-normal text-muted sm:text-xl">{hero.greeting}</span>
            {site.name}
          </h1>

          <p className="mt-4 text-xl font-medium sm:text-2xl">
            {site.title}
            <span className="mt-1 block font-mono text-base font-normal text-muted sm:mt-0 sm:inline sm:text-lg">
              <span className="hidden sm:inline"> · </span>
              {site.stack.join(" · ")}
            </span>
          </p>

          <p className="mt-6 max-w-xl text-lg text-pretty text-muted">{hero.tagline}</p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href={hasProjects ? "#projects" : "#work"}>
              {hasProjects ? "View Projects" : "View My Work"}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={site.resumeUrl} variant="secondary" download>
              <Download className="size-4" aria-hidden="true" />
              Download Resume
            </ButtonLink>

            <div className="ml-1 flex items-center gap-1">
              <a
                href={site.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:text-accent"
              >
                <GitHubIcon className="size-5" />
              </a>
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:text-accent"
              >
                <LinkedInIcon className="size-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Decorative "terminal" card — hidden from screen readers, desktop only. */}
        <div
          aria-hidden="true"
          className="hidden rounded-xl border border-border bg-surface font-mono text-sm shadow-sm lg:block"
        >
          <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-accent" />
          </div>
          <div className="space-y-1.5 p-5 leading-relaxed">
            <p>
              <span className="text-accent">$</span> whoami
            </p>
            <p className="text-muted">full-stack engineer</p>
            <p className="pt-2">
              <span className="text-accent">$</span> cat history.log
            </p>
            <p className="text-muted">2021 robots.program()</p>
            <p className="text-muted">2022 web.learn()</p>
            <p className="text-muted">2023 rezolve.ship()</p>
            <p className="pt-2">
              <span className="text-accent">$</span>{" "}
              <span className="inline-block h-4 w-2 bg-accent align-middle" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
