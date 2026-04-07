import { BuilderActions } from "./BuilderActions";
import { EducationForm } from "./EducationForm";
import { EditorSection } from "./EditorSection";
import { ExperienceForm } from "./ExperienceForm";
import { PersonalInfoForm } from "./PersonalInfoForm";
import { ProjectsForm } from "./ProjectsForm";
import { SkillsForm } from "./SkillsForm";
import { SummaryForm } from "./SummaryForm";
import { TemplateSwitcher } from "./TemplateSwitcher";
import { useEditorSections } from "./useEditorSections";

export function EditorStack() {
  const { openSection, toggleSection } = useEditorSections("personal");

  return (
    <div className="space-y-5">
      <EditorSection
        id="template"
        title="Template"
        eyebrow="Display"
        isOpen={openSection === "template"}
        onToggle={toggleSection}
      >
        <TemplateSwitcher />
      </EditorSection>

      <EditorSection
        id="personal"
        title="Personal Info"
        eyebrow="Profile"
        isOpen={openSection === "personal"}
        onToggle={toggleSection}
      >
        <PersonalInfoForm />
      </EditorSection>

      <EditorSection
        id="summary"
        title="Summary"
        eyebrow="Overview"
        isOpen={openSection === "summary"}
        onToggle={toggleSection}
      >
        <SummaryForm />
      </EditorSection>

      <EditorSection
        id="experience"
        title="Experience"
        eyebrow="Work History"
        isOpen={openSection === "experience"}
        onToggle={toggleSection}
      >
        <ExperienceForm />
      </EditorSection>

      <EditorSection
        id="education"
        title="Education"
        eyebrow="Academic"
        isOpen={openSection === "education"}
        onToggle={toggleSection}
      >
        <EducationForm />
      </EditorSection>

      <EditorSection
        id="projects"
        title="Projects"
        eyebrow="Portfolio"
        isOpen={openSection === "projects"}
        onToggle={toggleSection}
      >
        <ProjectsForm />
      </EditorSection>

      <EditorSection
        id="skills"
        title="Skills"
        eyebrow="Strengths"
        isOpen={openSection === "skills"}
        onToggle={toggleSection}
      >
        <SkillsForm />
      </EditorSection>

      <EditorSection
        id="actions"
        title="Actions"
        eyebrow="Utilities"
        isOpen={openSection === "actions"}
        onToggle={toggleSection}
      >
        <BuilderActions />
      </EditorSection>
    </div>
  );
}
