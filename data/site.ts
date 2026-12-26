/**
 * Global site content: identity, links, navigation, hero and about copy.
 * Edit this file to change personal details — components read from here.
 */

import { publishedProjects } from "./projects";

export const site = {
  name: "Suryakant Lad",
  shortName: "Suryakant",
  // Optional, e.g. "he/him", "she/her" or "they/them". The voice assistant uses
  // these when set; otherwise it refers to you by name.
  pronouns: "he/him" as string | null,
  title: "Full Stack Engineer",
  stack: ["React", "Node.js", "Vue.js"],
  location: "Pune, India",
  email: "suryakantlad22@gmail.com",
  // Used for SEO, sitemap and OG tags. Set NEXT_PUBLIC_SITE_URL to your custom domain;
  // on Vercel it falls back to the project's production URL automatically.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  resumeUrl: "/resume.pdf",
  socials: {
    github: "https://github.com/Suryakant0422",
    linkedin: "https://www.linkedin.com/in/suryakant-lad-999b961ba/",
  },
  description:
    "Full Stack Engineer with 4 years of experience building web applications with React, Vue.js, Node.js and MongoDB — plus AI-powered automations with n8n.",
  keywords: [
    "Suryakant Lad",
    "Full Stack Engineer",
    "React developer",
    "Node.js developer",
    "Vue.js developer",
    "Feathers.js",
    "MongoDB",
    "Pune",
    "Portfolio",
  ],
} as const;

export const hasProjects = publishedProjects.length > 0;

const allNavigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

// The Projects link is hidden while there are no real projects to show.
export const navigation = allNavigation.filter((item) => item.href !== "#projects" || hasProjects);

export const hero = {
  greeting: "Hi, I'm",
  tagline:
    "I build reliable web products end to end — from clean, responsive interfaces to the APIs and workflows behind them.",
};

export const about = {
  heading: "From robot arms to React apps",
  paragraphs: [
    "My path into software wasn't a straight line. I trained as a mechanical engineer and spent my first year on an automotive production floor — and found that the parts of the job involving code were the ones I enjoyed most.",
    "That curiosity turned into a full career switch. Today I'm a Full Stack Software Engineer with 4 years of experience building web applications with React.js, Vue.js, Node.js, Express.js, Feathers.js and MongoDB.",
    "I work across the stack: responsive UIs, REST APIs, third-party integrations like DocuSign, DocuSeal e-signature and SurveyJS, and the enterprise workflows that tie them together. I also build AI-powered automations with n8n and use tools like Claude, Cursor and Copilot every day.",
  ],
  funFact:
    "I started as a mechanical engineer programming industrial robots — that's what got me into software.",
  highlights: [
    { value: "4+", label: "Years building for the web" },
    { value: "2×", label: "Bravo Award at Rezolve AI" },
    { value: "Pune", label: "Based in India" },
  ],
  photo: {
    // Set to null to show the initials placeholder instead.
    src: "/images/profile.png" as string | null,
    alt: "Portrait of Suryakant Lad",
  },
};

export const contact = {
  heading: "Let's build something",
  blurb:
    "Have a role, a project or just a question? Send a message and I'll get back to you within a couple of days.",
};

export const assistant = {
  greeting: "Hi! I can tell you all about Suryakant's work. Tap a question below, or ask your own.",
  // Clickable starter questions. Short commands like "Show projects" scroll the
  // page; anything else is answered by the AI.
  suggestions: [
    "Who is Suryakant?",
    "What's his tech stack?",
    "Tell me about his experience",
    "What's his biggest project?",
    "Show his skills",
    "How can I contact him?",
  ],
};
