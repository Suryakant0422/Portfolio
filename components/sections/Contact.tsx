import { Mail } from "lucide-react";
import { contact, hasProjects, site } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

const links = [
  { label: site.email, href: `mailto:${site.email}`, icon: Mail, external: false },
  { label: "LinkedIn", href: site.socials.linkedin, icon: LinkedInIcon, external: true },
  { label: "GitHub", href: site.socials.github, icon: GitHubIcon, external: true },
];

export function Contact() {
  return (
    <Section
      id="contact"
      index={hasProjects ? "07" : "06"}
      label="Contact"
      title={contact.heading}
      intro={contact.blurb}
    >
      <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
        <Reveal>
          <ul className="space-y-3">
            {links.map(({ label, href, icon: Icon, external }) => (
              <li key={href}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex items-center gap-3 break-all text-muted transition-colors hover:text-accent"
                >
                  <Icon className="size-[18px] shrink-0" aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.05}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
