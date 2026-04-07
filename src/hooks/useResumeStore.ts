import type {
  EducationItem,
  ExperienceItem,
  ProjectItem,
  ResumeTemplate,
  SkillCategory,
} from "../types/resume";
import { useResumeContext } from "../app/state/resumeContext";

export function useResumeStore() {
  const { state, dispatch } = useResumeContext();

  return {
    state,
    setTemplate(template: ResumeTemplate) {
      dispatch({ type: "SET_TEMPLATE", payload: template });
    },
    loadSampleResume() {
      dispatch({ type: "LOAD_SAMPLE_RESUME" });
    },
    resetResume() {
      dispatch({ type: "RESET_RESUME" });
    },
    updatePersonalField(
      field: keyof typeof state.resume.personal,
      value: string,
    ) {
      dispatch({
        type: "UPDATE_PERSONAL_FIELD",
        payload: { field, value },
      });
    },
    updateSummary(value: string) {
      dispatch({
        type: "UPDATE_SUMMARY",
        payload: value,
      });
    },
    updateExperienceField(
      id: string,
      field: keyof Omit<ExperienceItem, "id" | "bullets">,
      value: string | boolean,
    ) {
      dispatch({
        type: "UPDATE_EXPERIENCE_FIELD",
        payload: { id, field, value },
      });
    },
    addExperienceItem() {
      dispatch({ type: "ADD_EXPERIENCE_ITEM" });
    },
    removeExperienceItem(id: string) {
      dispatch({
        type: "REMOVE_EXPERIENCE_ITEM",
        payload: { id },
      });
    },
    addExperienceBullet(experienceId: string) {
      dispatch({
        type: "ADD_EXPERIENCE_BULLET",
        payload: { experienceId },
      });
    },
    updateExperienceBullet(
      experienceId: string,
      bulletId: string,
      value: string,
    ) {
      dispatch({
        type: "UPDATE_EXPERIENCE_BULLET",
        payload: { experienceId, bulletId, value },
      });
    },
    removeExperienceBullet(experienceId: string, bulletId: string) {
      dispatch({
        type: "REMOVE_EXPERIENCE_BULLET",
        payload: { experienceId, bulletId },
      });
    },
    updateEducationField(
      id: string,
      field: keyof Omit<EducationItem, "id">,
      value: string,
    ) {
      dispatch({
        type: "UPDATE_EDUCATION_FIELD",
        payload: { id, field, value },
      });
    },
    addEducationItem() {
      dispatch({ type: "ADD_EDUCATION_ITEM" });
    },
    removeEducationItem(id: string) {
      dispatch({
        type: "REMOVE_EDUCATION_ITEM",
        payload: { id },
      });
    },
    updateProjectField(
      id: string,
      field: keyof Omit<ProjectItem, "id" | "technologies">,
      value: string,
    ) {
      dispatch({
        type: "UPDATE_PROJECT_FIELD",
        payload: { id, field, value },
      });
    },
    updateProjectTechnologies(id: string, value: string[]) {
      dispatch({
        type: "UPDATE_PROJECT_TECHNOLOGIES",
        payload: { id, value },
      });
    },
    addProjectItem() {
      dispatch({ type: "ADD_PROJECT_ITEM" });
    },
    removeProjectItem(id: string) {
      dispatch({
        type: "REMOVE_PROJECT_ITEM",
        payload: { id },
      });
    },
    updateSkillCategoryField(
      id: string,
      field: keyof Omit<SkillCategory, "id" | "skills">,
      value: string,
    ) {
      dispatch({
        type: "UPDATE_SKILL_CATEGORY_FIELD",
        payload: { id, field, value },
      });
    },
    updateSkillCategorySkills(id: string, value: string[]) {
      dispatch({
        type: "UPDATE_SKILL_CATEGORY_SKILLS",
        payload: { id, value },
      });
    },
    addSkillCategory() {
      dispatch({ type: "ADD_SKILL_CATEGORY" });
    },
    removeSkillCategory(id: string) {
      dispatch({
        type: "REMOVE_SKILL_CATEGORY",
        payload: { id },
      });
    },
  };
}
