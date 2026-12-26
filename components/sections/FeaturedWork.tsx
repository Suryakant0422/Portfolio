import type { ReactNode } from "react";
import { featuredCaseStudy as cs } from "@/data/caseStudy";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { TagList } from "@/components/ui/Tag";

// Impact figures still showing template text like "[X]" are hidden until filled in.
const impact = cs.impact.filter((m) => !m.value.includes("["));

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="mb-2 font-mono text-xs tracking-wider text-accent uppercase">{label}</h3>
      {children}
    </div>
  );
}

export function FeaturedWork() {
  return (
    <Section id="work" index="04" label="Featured work" title={cs.title} intro={cs.summary}>
      <Reveal>
        <div className="grid gap-10 rounded-2xl border border-border p-6 sm:p-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-8">
            <Block label="Problem">
              <p className="text-pretty text-muted">{cs.problem}</p>
            </Block>
            <Block label="My role">
              <p className="text-pretty text-muted">{cs.role}</p>
            </Block>
            <Block label="What I built">
              <ul className="space-y-2 text-muted">
                {cs.built.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="font-mono text-sm text-accent">
                      ▹
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Block>
            <Block label="Tech">
              <TagList items={cs.tech} label="Technologies used" />
            </Block>
          </div>

          <div className="space-y-8">
            <ArchitectureDiagram caption={cs.diagramCaption} />
            {impact.length > 0 && (
              <Block label="Impact">
                <dl className="grid grid-cols-3 gap-3">
                  {impact.map((m) => (
                    <div
                      key={m.label}
                      className="flex flex-col-reverse gap-1 rounded-lg border border-border p-3"
                    >
                      <dt className="text-xs text-muted">{m.label}</dt>
                      <dd className="text-xl font-semibold">{m.value}</dd>
                    </div>
                  ))}
                </dl>
              </Block>
            )}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
