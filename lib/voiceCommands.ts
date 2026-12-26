/**
 * Matches what a visitor says to the voice assistant against simple, local
 * commands (jump to a section, switch theme, open the resume). Anything that
 * doesn't match is sent to /api/assistant as a question.
 */

export type VoiceCommand =
  | { type: "navigate"; target: string; reply: string }
  | { type: "theme"; theme: "dark" | "light"; reply: string }
  | { type: "resume"; reply: string }
  | { type: "stop" }
  | { type: "help"; reply: string };

const sections: { target: string; words: string[]; reply: string }[] = [
  { target: "top", words: ["top", "home", "start", "beginning"], reply: "Back to the top." },
  {
    target: "about",
    words: ["about", "introduction", "bio"],
    reply: "Here's a bit about Suryakant.",
  },
  {
    target: "skills",
    words: ["skill", "stack", "tech", "tools", "technolog"],
    reply: "Here are the skills.",
  },
  {
    target: "experience",
    words: ["experience", "work history", "career", "jobs"],
    reply: "Here's the work experience.",
  },
  {
    target: "work",
    words: ["featured", "case study", "onboarding platform"],
    reply: "Here's the featured case study.",
  },
  { target: "projects", words: ["project", "portfolio pieces"], reply: "Here are the projects." },
  {
    target: "awards",
    words: ["award", "certificat", "recognition", "achievement"],
    reply: "Here are the awards and certifications.",
  },
  {
    target: "contact",
    words: ["contact", "email", "message", "hire", "reach"],
    reply: "Here's how to get in touch.",
  },
];

const navVerbs = /\b(go to|show me|show|open|take me|jump to|scroll to|navigate to)\b/;

export const helpText =
  "Say things like: show projects, go to skills, contact, dark mode, or open resume. You can also ask me anything about Suryakant.";

export function matchCommand(raw: string): VoiceCommand | null {
  const text = raw
    .toLowerCase()
    .trim()
    .replace(/[.?!,]/g, "");
  if (!text) return null;

  if (/^(stop|cancel|be quiet|shut up|never mind|nevermind)$/.test(text)) return { type: "stop" };
  if (/\b(help|what can you do|commands)\b/.test(text)) return { type: "help", reply: helpText };
  if (/\b(dark mode|dark theme|night mode)\b/.test(text)) {
    return { type: "theme", theme: "dark", reply: "Switched to dark mode." };
  }
  if (/\b(light mode|light theme|day mode)\b/.test(text)) {
    return { type: "theme", theme: "light", reply: "Switched to light mode." };
  }
  if (/\b(resume|cv|curriculum vitae)\b/.test(text) && !/\?|^(what|does|is|how)/.test(raw.toLowerCase())) {
    return { type: "resume", reply: "Opening the resume." };
  }

  // Short phrases ("projects") or explicit navigation ("show me the projects").
  // Longer questions ("what projects has Suryakant built?") go to the AI instead.
  const isShort = text.split(/\s+/).length <= 3;
  if (!isShort && !navVerbs.test(text)) return null;

  for (const section of sections) {
    if (section.words.some((w) => text.includes(w))) {
      return { type: "navigate", target: section.target, reply: section.reply };
    }
  }
  return null;
}
