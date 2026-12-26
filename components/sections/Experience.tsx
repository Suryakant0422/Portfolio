import { experience } from "@/data/experience";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Experience() {
  return (
    <Section id="experience" index="03" label="Experience" title="Where I've worked">
      <ol className="relative ml-2 border-l border-border">
        {experience.map((job, i) => (
          <li key={`${job.company}-${job.startISO}`} className="relative pb-12 pl-8 last:pb-0 sm:pl-10">
            <span
              aria-hidden="true"
              className={`absolute top-1.5 -left-[7px] size-3.5 rounded-full border-2 ${
                i === 0 ? "border-accent bg-accent" : "border-border bg-background"
              }`}
            />
            <Reveal delay={i * 0.05}>
              <p className="font-mono text-sm text-muted">
                <time dateTime={job.startISO}>{job.start}</time> –{" "}
                {job.endISO ? <time dateTime={job.endISO}>{job.end}</time> : job.end}
              </p>
              <h3 className="mt-1 text-xl font-semibold">
                {job.role} <span className="text-accent">@ {job.company}</span>
              </h3>
              <ul className="mt-4 max-w-2xl space-y-2 text-muted">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.15rem] font-mono text-sm text-accent">
                      ▹
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
