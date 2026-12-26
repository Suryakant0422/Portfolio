import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { publishedProjects } from "@/data/projects";
import { site } from "@/data/site";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/Tag";

export function Projects() {
  return (
    <Section
      id="projects"
      index="05"
      label="Projects"
      title="Things I've built"
      intro="Side projects and experiments. More on my GitHub."
    >
      <ul className="grid gap-6 md:grid-cols-2">
        {publishedProjects.map((project, i) => (
          <li key={project.title}>
            <Reveal delay={i * 0.05} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface">
                <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-background">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(min-width: 768px) 480px, 100vw"
                    unoptimized={project.image.endsWith(".svg")}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <p className="mt-2 flex-1 text-pretty text-muted">{project.description}</p>
                  <div className="mt-5">
                    <TagList items={project.tags} label={`${project.title} technologies`} />
                  </div>
                  {(project.liveUrl || project.githubUrl) && (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {project.liveUrl && (
                        <ButtonLink
                          href={project.liveUrl}
                          external
                          className="px-4 py-2"
                          aria-label={`Live demo of ${project.title} (opens in a new tab)`}
                        >
                          <ExternalLink className="size-4" aria-hidden="true" />
                          Live Demo
                        </ButtonLink>
                      )}
                      {project.githubUrl && (
                        <ButtonLink
                          href={project.githubUrl}
                          external
                          variant="secondary"
                          className="px-4 py-2"
                          aria-label={`Source code of ${project.title} on GitHub (opens in a new tab)`}
                        >
                          <GitHubIcon className="size-4" />
                          GitHub
                        </ButtonLink>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal>
        <p className="mt-10 text-center">
          <ButtonLink href={site.socials.github} external variant="ghost">
            See more on GitHub →
          </ButtonLink>
        </p>
      </Reveal>
    </Section>
  );
}
