export type SkillGroupIcon =
  "frontend" | "state" | "ui" | "charts" | "backend" | "database" | "testing" | "devops" | "ai";

export interface SkillGroup {
  title: string;
  icon: SkillGroupIcon;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    icon: "frontend",
    skills: ["React.js", "Vue.js", "Next.js", "TypeScript", "Tailwind CSS", "DaisyUI"],
  },
  {
    title: "State & Data",
    icon: "state",
    skills: ["Redux", "Redux Toolkit", "RTK Query", "Zustand", "TanStack Query", "Pinia", "Vuex"],
  },
  {
    title: "UI & Forms",
    icon: "ui",
    skills: ["Material UI", "shadcn/ui", "React Hook Form", "Zod", "SurveyJS"],
  },
  {
    title: "Charts & 3D",
    icon: "charts",
    skills: ["Chart.js", "Recharts", "D3.js"],
  },
  {
    title: "Backend",
    icon: "backend",
    skills: ["Node.js", "Express.js", "Feathers.js", "REST APIs"],
  },
  {
    title: "Database",
    icon: "database",
    skills: ["MongoDB"],
  },
  {
    title: "Testing",
    icon: "testing",
    skills: ["Jest", "Playwright"],
  },
  {
    title: "DevOps & Tools",
    icon: "devops",
    skills: ["Git", "GitHub", "Jenkins", "Docker", "Jira", "Postman"],
  },
  {
    title: "AI",
    icon: "ai",
    skills: ["Claude", "Cursor", "GitHub Copilot", "n8n", "LLM API integration"],
  },
];
