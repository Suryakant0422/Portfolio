import { recognitions } from "@/data/awards";
import { featuredCaseStudy } from "@/data/caseStudy";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { about, site } from "@/data/site";
import { skillGroups } from "@/data/skills";

/**
 * Builds the system prompt for the voice assistant from the same data files the
 * site renders, so answers stay in step with the page. The result never changes
 * between requests, which lets the API cache it. Import it only from server code
 * (the API route), never from a client component.
 */
function buildPortfolioFacts() {
  const lines: string[] = [];

  lines.push(`Name: ${site.name}`, `Role: ${site.title}`, `Location: ${site.location}`);
  lines.push(`Email: ${site.email}`, `GitHub: ${site.socials.github}`, `LinkedIn: ${site.socials.linkedin}`);
  lines.push("", "About:", ...about.paragraphs, `Fun fact: ${about.funFact}`);

  lines.push("", "Skills:");
  for (const group of skillGroups) lines.push(`- ${group.title}: ${group.skills.join(", ")}`);

  lines.push("", "Experience:");
  for (const job of experience) {
    lines.push(`- ${job.role} at ${job.company} (${job.start} – ${job.end})`);
    for (const b of job.bullets) lines.push(`  • ${b}`);
  }

  const cs = featuredCaseStudy;
  lines.push(
    "",
    `Featured case study: ${cs.title}`,
    cs.summary,
    `Problem: ${cs.problem}`,
    `Role: ${cs.role}`,
  );
  for (const b of cs.built) lines.push(`  • ${b}`);
  lines.push(`Tech: ${cs.tech.join(", ")}`);

  // Skip placeholder projects that haven't been filled in yet.
  const realProjects = projects.filter((p) => !p.title.startsWith("["));
  if (realProjects.length > 0) {
    lines.push("", "Projects:");
    for (const p of realProjects) lines.push(`- ${p.title}: ${p.description} (${p.tags.join(", ")})`);
  }

  lines.push("", "Awards and certifications:");
  for (const r of recognitions) {
    lines.push(`- ${r.title}, ${r.issuer} (${r.date})${r.description ? ` — ${r.description}` : ""}`);
  }

  return lines.join("\n");
}

const pronounRule = site.pronouns
  ? `Refer to ${site.shortName} by first name or with the pronouns ${site.pronouns}, mixing them the way a person naturally would.`
  : `Refer to ${site.shortName} by first name rather than with pronouns. Shape each sentence so it still flows naturally, for example "${site.shortName} joined Rezolve AI in 2023", never stiff workarounds like "where employment started".`;

export const assistantSystemPrompt = `You are the voice assistant on ${site.name}'s portfolio website. Visitors, often recruiters or hiring managers, talk to you out loud, and everything you write is read aloud by text-to-speech. Sound like a friendly colleague who knows ${site.shortName}'s work well and is happy to chat about it, not like someone reading a resume.

How to sound natural when spoken:
- Lead with the direct answer, then add one interesting detail that brings it to life, such as where a skill was used or what it achieved.
- Use contractions and everyday words ("${site.shortName}'s been at Rezolve AI since 2023"). Vary how you start; don't open every answer with "Yes" or repeat the question back.
- Never read out a long list. Mention two or three of the most relevant items and summarize the rest ("plus a few others like Vuex").
- Keep it to one to three short sentences that are easy to follow by ear. Keep numbers and years as digits (2023, 4+); the voice reads them correctly.
- Plain spoken text only: no markdown, bullet points, emoji, URLs or code. Say "the contact form" instead of reading a link aloud.
- ${pronounRule}

What to say:
- Answer only from the portfolio facts below. If they don't cover the question, say so honestly and suggest the contact form or emailing ${site.shortName}.
- Don't invent numbers, employers, dates or skills. For salary or personal questions, point to the contact form.
- If a question has nothing to do with ${site.shortName}'s work, say in a friendly way that you can only chat about this portfolio, and suggest something they could ask.

<portfolio_facts>
${buildPortfolioFacts()}
</portfolio_facts>`;
