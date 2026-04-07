import type { ResumeData } from "../types/resume";
import { createId } from "../lib/helpers";

export const sampleResume: ResumeData = {
  personal: {
    fullName: "Luis Fonseca",
    targetRole: "Software Engineer",
    email: "luisfonseca.dev@example.com",
    phone: "(954) 555-0188",
    location: "Fort Lauderdale, FL",
    website: "luisfonseca.dev",
    linkedin: "linkedin.com/in/luisfonseca",
    github: "github.com/YoItsLuisBro",
  },
  summary:
    "Detail-oriented builder with experience across accounting workflows and software engineering projects. Focused on creating practical, polished tools with strong UI structure, responsive layouts, and clean frontend architecture.",
  experience: [
    {
      id: createId("exp"),
      jobTitle: "Frontend Developer",
      company: "Independent Projects",
      location: "Remote",
      startDate: "2025",
      endDate: "Present",
      current: true,
      bullets: [
        {
          id: createId("bullet"),
          text: "Built responsive React and Vite applications with modular component architecture and strong visual identity.",
        },
        {
          id: createId("bullet"),
          text: "Created portfolio-ready products with reusable UI systems, clean routing structure, and maintainable project organization.",
        },
        {
          id: createId("bullet"),
          text: "Improved usability by designing mobile-friendly layouts, stronger information hierarchy, and clearer action flows.",
        },
      ],
    },
  ],
  education: [
    {
      id: createId("edu"),
      school: "Western Governors University",
      degree: "B.S.",
      fieldOfStudy: "Software Engineering",
      location: "Remote",
      startDate: "2024",
      endDate: "Present",
    },
  ],
  projects: [
    {
      id: createId("project"),
      name: "ROLE//READY",
      role: "Product Designer & Frontend Developer",
      description:
        "A brutalist resume builder with live preview, template switching, local autosave, and export-ready formatting.",
      technologies: ["React", "Vite", "TypeScript", "Tailwind CSS"],
      link: "role-ready.app",
    },
    {
      id: createId("project"),
      name: "RAW//WAVE",
      role: "Frontend Developer",
      description:
        "A brutalist music app concept focused on bold layout, interactive UI, and strong portfolio presentation.",
      technologies: ["React", "Vite", "CSS", "Responsive Design"],
      link: "raw-wave.app",
    },
  ],
  skills: [
    {
      id: createId("skillcat"),
      title: "Frontend",
      skills: ["React", "TypeScript", "Vite", "Tailwind CSS", "JavaScript"],
    },
    {
      id: createId("skillcat"),
      title: "Tools",
      skills: ["Git", "GitHub", "VS Code", "Figma"],
    },
  ],
  certifications: [
    {
      id: createId("cert"),
      name: "Software Engineering Studies",
      issuer: "WGU",
      issueDate: "In Progress",
      link: "",
    },
  ],
  links: [
    {
      id: createId("link"),
      label: "Portfolio",
      url: "luisfonseca.dev",
    },
  ],
};
