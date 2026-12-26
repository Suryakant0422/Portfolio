import {
  ChartColumn,
  Database,
  Layers,
  FlaskConical,
  LayoutTemplate,
  Server,
  SlidersHorizontal,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { skillGroups, type SkillGroupIcon } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const icons: Record<SkillGroupIcon, LucideIcon> = {
  frontend: LayoutTemplate,
  state: Layers,
  ui: SlidersHorizontal,
  charts: ChartColumn,
  backend: Server,
  database: Database,
  testing: FlaskConical,
  devops: Wrench,
  ai: Sparkles,
};

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      label="Skills"
      title="Tools I use to ship"
      intro="The stack I work with every day, from the browser down to the database — and the AI tools that speed it all up."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.icon];
          return (
            <li key={group.title}>
              <Reveal delay={i * 0.05} className="h-full">
                <article className="h-full rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/60">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="inline-flex size-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                      <Icon className="size-[18px]" aria-hidden="true" />
                    </span>
                    <h3 className="font-semibold">{group.title}</h3>
                  </div>
                  <ul className="flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                    {group.skills.map((skill) => (
                      <li key={skill} className="rounded-md border border-border px-2.5 py-1 text-sm">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
