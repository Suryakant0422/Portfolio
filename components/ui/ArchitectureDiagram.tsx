/**
 * Placeholder architecture diagram for the case study, drawn with HTML/CSS
 * so it inherits the theme colours. Replace with a real diagram image later
 * if you like (put it in /public and use next/image).
 */

const roles = ["Admin", "Manager", "Agent"];
const integrations = ["DocuSign", "DocuSeal", "SurveyJS"];

function Node({ title, subtitle, accent = false }: { title: string; subtitle?: string; accent?: boolean }) {
  return (
    <div
      className={`rounded-lg border px-3 py-2 text-center ${
        accent ? "border-accent bg-accent-soft" : "border-border bg-background"
      }`}
    >
      <p className="text-sm font-medium">{title}</p>
      {subtitle && <p className="font-mono text-[11px] text-muted">{subtitle}</p>}
    </div>
  );
}

function Arrow() {
  return (
    <div aria-hidden="true" className="flex justify-center py-2 font-mono text-xs text-muted">
      ↓
    </div>
  );
}

export function ArchitectureDiagram({ caption }: { caption: string }) {
  return (
    <figure className="rounded-xl border border-border bg-surface p-5 sm:p-6">
      <div
        role="img"
        aria-label="Architecture: Admin, Manager and Agent users use a React web app, which talks to a Feathers.js API backed by MongoDB. The API integrates with DocuSign, DocuSeal and SurveyJS."
      >
        <div aria-hidden="true">
          <p className="mb-2 font-mono text-[11px] tracking-wider text-muted uppercase">Users</p>
          <div className="grid grid-cols-3 gap-2">
            {roles.map((r) => (
              <Node key={r} title={r} />
            ))}
          </div>
          <Arrow />
          <Node title="React web app" subtitle="Tailwind · DaisyUI · SurveyJS forms" accent />
          <Arrow />
          <Node title="Feathers.js API" subtitle="services · hooks · role-based access" accent />
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Arrow />
              <Node title="MongoDB" subtitle="agents · documents" />
            </div>
            <div>
              <Arrow />
              <div className="space-y-1.5 rounded-lg border border-dashed border-border p-2">
                {integrations.map((i) => (
                  <p key={i} className="text-center text-xs">
                    {i}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-xs text-muted">{caption}</figcaption>
    </figure>
  );
}
