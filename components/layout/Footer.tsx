import { site } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { CurrentYear } from "./CurrentYear";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
        <p>
          © <CurrentYear fallback={2026} /> {site.name}.
        </p>
        <ul className="flex items-center gap-2">
          <li>
            <a
              href={site.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex size-9 items-center justify-center hover:text-accent"
            >
              <GitHubIcon className="size-4" />
            </a>
          </li>
          <li>
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex size-9 items-center justify-center hover:text-accent"
            >
              <LinkedInIcon className="size-4" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
