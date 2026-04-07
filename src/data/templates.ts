import type { ResumeTemplate } from "../types/resume";

export type TemplateMeta = {
  id: ResumeTemplate;
  name: string;
  description: string;
};

export const templates: TemplateMeta[] = [
  {
    id: "brutal-minimal",
    name: "Brutal Minimal",
    description: "High-contrast, sharp hierarchy, strong section breaks.",
  },
  {
    id: "editorial",
    name: "Editorial",
    description: "Balanced spacing, polished headings, portfolio-friendly.",
  },
  {
    id: "compact-professional",
    name: "Compact Professional",
    description: "Dense and efficient layout for one-page resumes.",
  },
];
