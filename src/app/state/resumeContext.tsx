import {
  createContext,
  type Dispatch,
  type PropsWithChildren,
  useContext,
  useMemo,
  useReducer,
} from "react";

import { createDefaultResume } from "../../data/defaultResume";
import { sampleResume } from "../../data/sampleResume";
import { createId } from "../../lib/helpers";
import type {
  EducationItem,
  ExperienceItem,
  ProjectItem,
  ResumeData,
  ResumeState,
  ResumeTemplate,
  SkillCategory,
} from "../../types/resume";

const STORAGE_KEY = "role-ready-resume-state";

type ResumeAction =
  | { type: "SET_RESUME"; payload: ResumeData }
  | {
      type: "UPDATE_PERSONAL_FIELD";
      payload: {
        field: keyof ResumeData["personal"];
        value: string;
      };
    }
  | { type: "UPDATE_SUMMARY"; payload: string }
  | {
      type: "UPDATE_EXPERIENCE_FIELD";
      payload: {
        id: string;
        field: keyof Omit<ExperienceItem, "id" | "bullets">;
        value: string | boolean;
      };
    }
  | { type: "ADD_EXPERIENCE_ITEM" }
  | {
      type: "REMOVE_EXPERIENCE_ITEM";
      payload: {
        id: string;
      };
    }
  | {
      type: "ADD_EXPERIENCE_BULLET";
      payload: {
        experienceId: string;
      };
    }
  | {
      type: "UPDATE_EXPERIENCE_BULLET";
      payload: {
        experienceId: string;
        bulletId: string;
        value: string;
      };
    }
  | {
      type: "REMOVE_EXPERIENCE_BULLET";
      payload: {
        experienceId: string;
        bulletId: string;
      };
    }
  | {
      type: "UPDATE_EDUCATION_FIELD";
      payload: {
        id: string;
        field: keyof Omit<EducationItem, "id">;
        value: string;
      };
    }
  | { type: "ADD_EDUCATION_ITEM" }
  | {
      type: "REMOVE_EDUCATION_ITEM";
      payload: {
        id: string;
      };
    }
  | {
      type: "UPDATE_PROJECT_FIELD";
      payload: {
        id: string;
        field: keyof Omit<ProjectItem, "id" | "technologies">;
        value: string;
      };
    }
  | {
      type: "UPDATE_PROJECT_TECHNOLOGIES";
      payload: {
        id: string;
        value: string[];
      };
    }
  | { type: "ADD_PROJECT_ITEM" }
  | {
      type: "REMOVE_PROJECT_ITEM";
      payload: {
        id: string;
      };
    }
  | {
      type: "UPDATE_SKILL_CATEGORY_FIELD";
      payload: {
        id: string;
        field: keyof Omit<SkillCategory, "id" | "skills">;
        value: string;
      };
    }
  | {
      type: "UPDATE_SKILL_CATEGORY_SKILLS";
      payload: {
        id: string;
        value: string[];
      };
    }
  | { type: "ADD_SKILL_CATEGORY" }
  | {
      type: "REMOVE_SKILL_CATEGORY";
      payload: {
        id: string;
      };
    }
  | { type: "LOAD_SAMPLE_RESUME" }
  | { type: "RESET_RESUME" }
  | { type: "SET_TEMPLATE"; payload: ResumeTemplate };

type ResumeContextValue = {
  state: ResumeState;
  dispatch: Dispatch<ResumeAction>;
};

const initialState: ResumeState = {
  selectedTemplate: "brutal-minimal",
  resume: createDefaultResume(),
  lastSavedAt: null,
};

function createEmptyBullet() {
  return {
    id: createId("bullet"),
    text: "",
  };
}

function createEmptyExperienceItem(): ExperienceItem {
  return {
    id: createId("exp"),
    jobTitle: "",
    company: "",
    location: "",
    startDate: "",
    endDate: "",
    current: false,
    bullets: [createEmptyBullet()],
  };
}

function createEmptyEducationItem(): EducationItem {
  return {
    id: createId("edu"),
    school: "",
    degree: "",
    fieldOfStudy: "",
    location: "",
    startDate: "",
    endDate: "",
  };
}

function createEmptyProjectItem(): ProjectItem {
  return {
    id: createId("project"),
    name: "",
    role: "",
    description: "",
    technologies: [],
    link: "",
  };
}

function createEmptySkillCategory(): SkillCategory {
  return {
    id: createId("skillcat"),
    title: "",
    skills: [],
  };
}

function saveState(nextState: ResumeState): ResumeState {
  const savedAt = new Date().toISOString();
  const stateToPersist = {
    ...nextState,
    lastSavedAt: savedAt,
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToPersist));
  } catch {
    // Ignore storage write failures.
  }

  return stateToPersist;
}

function resumeReducer(state: ResumeState, action: ResumeAction): ResumeState {
  switch (action.type) {
    case "SET_RESUME":
      return saveState({
        ...state,
        resume: action.payload,
      });

    case "UPDATE_PERSONAL_FIELD":
      return saveState({
        ...state,
        resume: {
          ...state.resume,
          personal: {
            ...state.resume.personal,
            [action.payload.field]: action.payload.value,
          },
        },
      });

    case "UPDATE_SUMMARY":
      return saveState({
        ...state,
        resume: {
          ...state.resume,
          summary: action.payload,
        },
      });

    case "UPDATE_EXPERIENCE_FIELD":
      return saveState({
        ...state,
        resume: {
          ...state.resume,
          experience: state.resume.experience.map((item) =>
            item.id === action.payload.id
              ? {
                  ...item,
                  [action.payload.field]: action.payload.value,
                }
              : item,
          ),
        },
      });

    case "ADD_EXPERIENCE_ITEM":
      return saveState({
        ...state,
        resume: {
          ...state.resume,
          experience: [...state.resume.experience, createEmptyExperienceItem()],
        },
      });

    case "REMOVE_EXPERIENCE_ITEM": {
      const nextExperience = state.resume.experience.filter(
        (item) => item.id !== action.payload.id,
      );

      return saveState({
        ...state,
        resume: {
          ...state.resume,
          experience:
            nextExperience.length > 0
              ? nextExperience
              : [createEmptyExperienceItem()],
        },
      });
    }

    case "ADD_EXPERIENCE_BULLET":
      return saveState({
        ...state,
        resume: {
          ...state.resume,
          experience: state.resume.experience.map((item) =>
            item.id === action.payload.experienceId
              ? {
                  ...item,
                  bullets: [...item.bullets, createEmptyBullet()],
                }
              : item,
          ),
        },
      });

    case "UPDATE_EXPERIENCE_BULLET":
      return saveState({
        ...state,
        resume: {
          ...state.resume,
          experience: state.resume.experience.map((item) =>
            item.id === action.payload.experienceId
              ? {
                  ...item,
                  bullets: item.bullets.map((bullet) =>
                    bullet.id === action.payload.bulletId
                      ? { ...bullet, text: action.payload.value }
                      : bullet,
                  ),
                }
              : item,
          ),
        },
      });

    case "REMOVE_EXPERIENCE_BULLET":
      return saveState({
        ...state,
        resume: {
          ...state.resume,
          experience: state.resume.experience.map((item) => {
            if (item.id !== action.payload.experienceId) {
              return item;
            }

            const nextBullets = item.bullets.filter(
              (bullet) => bullet.id !== action.payload.bulletId,
            );

            return {
              ...item,
              bullets:
                nextBullets.length > 0 ? nextBullets : [createEmptyBullet()],
            };
          }),
        },
      });

    case "UPDATE_EDUCATION_FIELD":
      return saveState({
        ...state,
        resume: {
          ...state.resume,
          education: state.resume.education.map((item) =>
            item.id === action.payload.id
              ? {
                  ...item,
                  [action.payload.field]: action.payload.value,
                }
              : item,
          ),
        },
      });

    case "ADD_EDUCATION_ITEM":
      return saveState({
        ...state,
        resume: {
          ...state.resume,
          education: [...state.resume.education, createEmptyEducationItem()],
        },
      });

    case "REMOVE_EDUCATION_ITEM": {
      const nextEducation = state.resume.education.filter(
        (item) => item.id !== action.payload.id,
      );

      return saveState({
        ...state,
        resume: {
          ...state.resume,
          education:
            nextEducation.length > 0
              ? nextEducation
              : [createEmptyEducationItem()],
        },
      });
    }

    case "UPDATE_PROJECT_FIELD":
      return saveState({
        ...state,
        resume: {
          ...state.resume,
          projects: state.resume.projects.map((item) =>
            item.id === action.payload.id
              ? {
                  ...item,
                  [action.payload.field]: action.payload.value,
                }
              : item,
          ),
        },
      });

    case "UPDATE_PROJECT_TECHNOLOGIES":
      return saveState({
        ...state,
        resume: {
          ...state.resume,
          projects: state.resume.projects.map((item) =>
            item.id === action.payload.id
              ? {
                  ...item,
                  technologies: action.payload.value,
                }
              : item,
          ),
        },
      });

    case "ADD_PROJECT_ITEM":
      return saveState({
        ...state,
        resume: {
          ...state.resume,
          projects: [...state.resume.projects, createEmptyProjectItem()],
        },
      });

    case "REMOVE_PROJECT_ITEM": {
      const nextProjects = state.resume.projects.filter(
        (item) => item.id !== action.payload.id,
      );

      return saveState({
        ...state,
        resume: {
          ...state.resume,
          projects:
            nextProjects.length > 0 ? nextProjects : [createEmptyProjectItem()],
        },
      });
    }

    case "UPDATE_SKILL_CATEGORY_FIELD":
      return saveState({
        ...state,
        resume: {
          ...state.resume,
          skills: state.resume.skills.map((item) =>
            item.id === action.payload.id
              ? {
                  ...item,
                  [action.payload.field]: action.payload.value,
                }
              : item,
          ),
        },
      });

    case "UPDATE_SKILL_CATEGORY_SKILLS":
      return saveState({
        ...state,
        resume: {
          ...state.resume,
          skills: state.resume.skills.map((item) =>
            item.id === action.payload.id
              ? {
                  ...item,
                  skills: action.payload.value,
                }
              : item,
          ),
        },
      });

    case "ADD_SKILL_CATEGORY":
      return saveState({
        ...state,
        resume: {
          ...state.resume,
          skills: [...state.resume.skills, createEmptySkillCategory()],
        },
      });

    case "REMOVE_SKILL_CATEGORY": {
      const nextSkills = state.resume.skills.filter(
        (item) => item.id !== action.payload.id,
      );

      return saveState({
        ...state,
        resume: {
          ...state.resume,
          skills:
            nextSkills.length > 0 ? nextSkills : [createEmptySkillCategory()],
        },
      });
    }

    case "LOAD_SAMPLE_RESUME":
      return saveState({
        ...state,
        resume: sampleResume,
      });

    case "RESET_RESUME":
      return saveState({
        ...state,
        resume: createDefaultResume(),
      });

    case "SET_TEMPLATE":
      return saveState({
        ...state,
        selectedTemplate: action.payload,
      });

    default:
      return state;
  }
}

function loadStoredState(): ResumeState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return initialState;
    }

    const parsed = JSON.parse(raw) as ResumeState;

    return {
      selectedTemplate: parsed.selectedTemplate ?? "brutal-minimal",
      resume: parsed.resume ?? createDefaultResume(),
      lastSavedAt: parsed.lastSavedAt ?? null,
    };
  } catch {
    return initialState;
  }
}

const ResumeContext = createContext<ResumeContextValue | null>(null);

export function ResumeProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(
    resumeReducer,
    initialState,
    loadStoredState,
  );

  const value = useMemo(
    () => ({
      state,
      dispatch,
    }),
    [state],
  );

  return (
    <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useResumeContext() {
  const context = useContext(ResumeContext);

  if (!context) {
    throw new Error("useResumeContext must be used within a ResumeProvider.");
  }

  return context;
}
