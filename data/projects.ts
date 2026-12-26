/**
 * Projects shown in the "Projects" grid.
 *
 * To add a project:
 *   1. Put a screenshot in /public/images/projects/ (16:10 works best, e.g. 1280×800).
 *   2. Copy one of the objects below and fill in the fields.
 *   3. Leave `liveUrl` or `githubUrl` empty ("") to hide that button.
 *
 * The section (and its nav link) stays hidden until at least one project has a
 * real title, i.e. one that doesn't start with "[".
 */

export interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  liveUrl: string;
  githubUrl: string;
}

export const projects: Project[] = [
  {
    title: "[Project 1 name]",
    description: "[Project 1 description — what it does and the problem it solves, in one or two sentences.]",
    tags: ["React.js", "Node.js", "MongoDB"],
    image: "/images/projects/project-placeholder-1.svg",
    imageAlt: "Screenshot of Project 1",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/Suryakant0422",
  },
  {
    title: "[Project 2 name]",
    description: "[Project 2 description — what it does and the problem it solves, in one or two sentences.]",
    tags: ["Vue.js", "Express.js", "Tailwind CSS"],
    image: "/images/projects/project-placeholder-2.svg",
    imageAlt: "Screenshot of Project 2",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/Suryakant0422",
  },
];

/** True while a project still has the "[Project N name]" template text. */
export const isPlaceholder = (p: Project) => p.title.startsWith("[");

/** Projects with real content. The Projects section is hidden while this is empty. */
export const publishedProjects = projects.filter((p) => !isPlaceholder(p));
