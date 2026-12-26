import { Award, BadgeCheck } from "lucide-react";
import { recognitions } from "@/data/awards";
import { hasProjects } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Awards() {
  return (
    <Section
      id="awards"
      index={hasProjects ? "06" : "05"}
      label="Recognition"
      title="Awards & certifications"
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {recognitions.map((item, i) => {
          const Icon = item.type === "award" ? Award : BadgeCheck;
          return (
            <li key={item.title}>
              <Reveal delay={i * 0.05} className="h-full">
                <article className="flex h-full gap-4 rounded-xl border border-border bg-surface p-6">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-xs tracking-wider text-muted uppercase">
                      {item.type === "award" ? "Award" : "Certification"}
                    </p>
                    <h3 className="mt-1 font-semibold">
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline-offset-4 hover:text-accent hover:underline"
                        >
                          {item.title}
                        </a>
                      ) : (
                        item.title
                      )}
                    </h3>
                    <p className="text-sm text-muted">
                      {item.issuer} · {item.date}
                    </p>
                    {item.description && <p className="mt-3 text-sm text-muted">{item.description}</p>}
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
