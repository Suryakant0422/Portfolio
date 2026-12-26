export interface CaseStudy {
  title: string;
  summary: string;
  problem: string;
  role: string;
  built: string[];
  tech: string[];
  impact: { value: string; label: string }[];
  diagramCaption: string;
}

export const featuredCaseStudy: CaseStudy = {
  title: "Agent Onboarding Platform",
  summary:
    "A multi-role onboarding platform used across multiple market centers to bring new real estate agents from offer to active.",
  problem:
    "Onboarding new agents meant emails, PDFs and spreadsheets passed between admins, managers and agents. Paperwork got lost, signatures stalled, and nobody had a clear view of where each agent was in the process.",
  role: "Full stack engineer — I owned features end to end, from UI and API design to third-party integrations and end-to-end tests.",
  built: [
    "Role-based dashboards for Admins, Managers and Agents, each with its own permissions and views.",
    "E-signature flows with DocuSign and DocuSeal, including document templates and status tracking.",
    "Dynamic onboarding forms with SurveyJS, configurable per market center without code changes.",
    "Feathers.js services and hooks for real-time status updates and access control.",
    "Playwright end-to-end tests covering the critical onboarding paths.",
  ],
  tech: [
    "React.js",
    "Tailwind CSS",
    "DaisyUI",
    "Feathers.js",
    "MongoDB",
    "DocuSign",
    "DocuSeal",
    "SurveyJS",
    "Playwright",
  ],
  // TODO: replace with real numbers.
  impact: [
    { value: "[X]", label: "Market centers onboarded" },
    { value: "[X]%", label: "Faster time to onboard an agent" },
    { value: "[X]+", label: "Documents signed digitally" },
  ],
  diagramCaption: "Simplified architecture. Client names and production screenshots are left out on purpose.",
};
