export interface Experience {
  company: string;
  role: string;
  start: string;
  end: string;
  /** Machine-readable dates for the <time> element (YYYY-MM). */
  startISO: string;
  endISO?: string;
  bullets: string[];
}

export const experience: Experience[] = [
  {
    company: "Rezolve AI",
    role: "Software Engineer",
    start: "Mar 2023",
    end: "Present",
    startISO: "2023-03",
    bullets: [
      "Build and maintain full stack features with React.js, Vue.js, Node.js, Feathers.js and MongoDB for enterprise clients.",
      "Integrate third-party services — DocuSign and DocuSeal e-signatures, SurveyJS dynamic forms — into multi-role business workflows.",
      "Ship AI-powered automations with n8n and LLM APIs; twice recognised with the Bravo Award.",
    ],
  },
  {
    company: "Careertech IT Solutions",
    role: "Web Developer Intern",
    start: "Nov 2022",
    end: "Feb 2023",
    startISO: "2022-11",
    endISO: "2023-02",
    bullets: [
      "Built responsive UI components with React.js and Tailwind CSS from design mockups.",
      "Connected frontends to Node.js and Express.js REST APIs and learned team workflows with Git and code reviews.",
    ],
  },
  {
    company: "International Automotive Components",
    role: "Production Engineer Trainee",
    start: "Aug 2021",
    end: "Aug 2022",
    startISO: "2021-08",
    endISO: "2022-08",
    bullets: [
      "Programmed and supported industrial robots on automotive production lines.",
      "Improved line processes through troubleshooting and root-cause analysis — the work that sparked my move into software.",
    ],
  },
];
