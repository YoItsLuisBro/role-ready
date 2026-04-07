import { BrutalButton } from "../../../components/ui/BrutalButton";
import { BrutalInput } from "../../../components/ui/BrutalInput";
import { BrutalTextarea } from "../../../components/ui/BrutalTextarea";
import { useResumeStore } from "../../../hooks/useResumeStore";
import { BuilderItemCard } from "./BuilderItemCard";
import { TagInputField } from "./TagInputField";

export function ProjectsForm() {
  const {
    state,
    addProjectItem,
    removeProjectItem,
    updateProjectField,
    updateProjectTechnologies,
  } = useResumeStore();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] font-black uppercase tracking-[0.18em]">
          Projects
        </p>

        <BrutalButton
          className="px-3 py-2 text-[11px]"
          onClick={addProjectItem}
        >
          Add Project
        </BrutalButton>
      </div>

      <div className="space-y-5">
        {state.resume.projects.map((projectItem, index) => (
          <BuilderItemCard
            key={projectItem.id}
            title={`Project ${index + 1}`}
            onRemove={() => removeProjectItem(projectItem.id)}
          >
            <BrutalInput
              label="Project Name"
              value={projectItem.name}
              onChange={(event) =>
                updateProjectField(projectItem.id, "name", event.target.value)
              }
              placeholder="ROLE//READY"
            />

            <BrutalInput
              label="Your Role"
              value={projectItem.role}
              onChange={(event) =>
                updateProjectField(projectItem.id, "role", event.target.value)
              }
              placeholder="Frontend Developer"
            />

            <BrutalInput
              label="Project Link"
              value={projectItem.link}
              onChange={(event) =>
                updateProjectField(projectItem.id, "link", event.target.value)
              }
              placeholder="role-ready.app"
            />

            <BrutalTextarea
              label="Description"
              value={projectItem.description}
              onChange={(event) =>
                updateProjectField(
                  projectItem.id,
                  "description",
                  event.target.value,
                )
              }
              placeholder="Describe the project, what it does, and why it matters."
            />

            <TagInputField
              label="Technologies"
              value={projectItem.technologies}
              onChange={(nextValue) =>
                updateProjectTechnologies(projectItem.id, nextValue)
              }
              placeholder="React, Vite, TypeScript, Tailwind CSS"
            />
          </BuilderItemCard>
        ))}
      </div>
    </div>
  );
}
