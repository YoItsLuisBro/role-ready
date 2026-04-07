import { useState } from "react";

export type EditorSectionId =
  | "template"
  | "personal"
  | "summary"
  | "experience"
  | "education"
  | "projects"
  | "skills"
  | "actions";

export function useEditorSections(
  defaultSection: EditorSectionId = "personal",
) {
  const [openSection, setOpenSection] = useState<EditorSectionId | null>(
    defaultSection,
  );

  function toggleSection(sectionId: EditorSectionId) {
    setOpenSection((current) => (current === sectionId ? null : sectionId));
  }

  return {
    openSection,
    toggleSection,
  };
}
