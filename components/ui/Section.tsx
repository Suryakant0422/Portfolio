import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionProps {
  id: string;
  /** Small mono label shown above the heading, e.g. "01". */
  index: string;
  /** Short label next to the index, e.g. "About". */
  label: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, index, label, title, intro, children, className = "" }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={`py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <header className="mb-12 max-w-2xl">
            <p className="mb-3 font-mono text-sm text-accent">
              <span aria-hidden="true">{index} / </span>
              {label}
            </p>
            <h2 id={headingId} className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {title}
            </h2>
            {intro && <p className="mt-4 text-lg text-pretty text-muted">{intro}</p>}
          </header>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
