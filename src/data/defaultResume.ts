import type { ResumeData } from "../types/resume";
import { createId } from "../lib/helpers";

export function createDefaultResume(): ResumeData {
  return {
    personal: {
      fullName: "",
      targetRole: "",
      email: "",
      phone: "",
      location: "",
      website: "",
      linkedin: "",
      github: "",
    },
    summary: "",
    experience: [
      {
        id: createId("exp"),
        jobTitle: "",
        company: "",
        location: "",
        startDate: "",
        endDate: "",
        current: false,
        bullets: [
          {
            id: createId("bullet"),
            text: "",
          },
        ],
      },
    ],
    education: [
      {
        id: createId("edu"),
        school: "",
        degree: "",
        fieldOfStudy: "",
        location: "",
        startDate: "",
        endDate: "",
      },
    ],
    projects: [
      {
        id: createId("project"),
        name: "",
        role: "",
        description: "",
        technologies: [],
        link: "",
      },
    ],
    skills: [
      {
        id: createId("skillcat"),
        title: "",
        skills: [],
      },
    ],
    certifications: [],
    links: [],
  };
}

export const defaultResume = createDefaultResume();
