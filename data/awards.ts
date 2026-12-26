export interface Recognition {
  title: string;
  issuer: string;
  date: string;
  type: "award" | "certification";
  description?: string;
  url?: string;
}

export const recognitions: Recognition[] = [
  {
    title: "Bravo Award",
    issuer: "Rezolve AI",
    date: "June 2024 & June 2026",
    type: "award",
    description: "Recognised twice for impact and ownership on client delivery.",
  },
  {
    title: "Front-End Developer (React)",
    issuer: "HackerRank",
    date: "Certification",
    type: "certification",
    description: "Skills certification covering React fundamentals and front-end problem solving.",
    // url: "https://www.hackerrank.com/certificates/your-id",
  },
];
