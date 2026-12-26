import Image from "next/image";
import { Bot } from "lucide-react";
import { about, site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

export function About() {
  return (
    <Section id="about" index="01" label="About" title={about.heading}>
      <div className="grid gap-12 md:grid-cols-[1fr_1.6fr] md:gap-16">
        <Reveal>
          {about.photo.src ? (
            <Image
              src={about.photo.src}
              alt={about.photo.alt}
              width={1254}
              height={1254}
              sizes="(min-width: 768px) 384px, 100vw"
              className="aspect-[4/5] w-full max-w-sm rounded-2xl border border-border object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label={`Photo placeholder for ${site.name}`}
              className="relative flex aspect-[4/5] w-full max-w-sm items-center justify-center rounded-2xl border border-dashed border-border bg-surface text-muted"
            >
              <span className="font-mono text-5xl font-semibold tracking-tight" aria-hidden="true">
                {initials(site.name)}
              </span>
              <span className="absolute bottom-4 font-mono text-xs" aria-hidden="true">
                photo coming soon
              </span>
            </div>
          )}
        </Reveal>

        <div>
          <Reveal delay={0.05}>
            <div className="space-y-5 text-lg leading-relaxed text-pretty text-muted">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <aside className="mt-8 flex gap-3 rounded-r-lg border-l-2 border-accent bg-accent-soft p-4">
              <Bot className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
              <p className="text-sm">
                <span className="font-semibold">Fun fact:</span> {about.funFact}
              </p>
            </aside>
          </Reveal>

          <Reveal delay={0.15}>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-8">
              {about.highlights.map((h) => (
                <div key={h.label} className="flex flex-col-reverse gap-1">
                  <dt className="text-sm text-muted">{h.label}</dt>
                  <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">{h.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
