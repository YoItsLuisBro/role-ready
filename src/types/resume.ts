export type ResumeLink = {
  id: string;
  label: string;
  url: string;
};

export type ResumeBullet = {
  id: string;
  text: string;
};

export type ExperienceItem = {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: ResumeBullet[];
};

export type EducationItem = {
  id: string;
  school: string;
  degree: string;
  fieldOfStudy: string;
  location: string;
  startDate: string;
  endDate: string;
};

export type ProjectItem = {
  id: string;
  name: string;
  role: string;
  description: string;
  technologies: string[];
  link: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  skills: string[];
};

export type CertificationItem = {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  link: string;
};

export type ResumePersonalInfo = {
  fullName: string;
  targetRole: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github: string;
};

export type ResumeData = {
  personal: ResumePersonalInfo;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  skills: SkillCategory[];
  certifications: CertificationItem[];
  links: ResumeLink[];
};

export type ResumeTemplate =
  | "brutal-minimal"
  | "editorial"
  | "compact-professional";

export type ResumeState = {
  selectedTemplate: ResumeTemplate;
  resume: ResumeData;
  lastSavedAt: string | null;
};
