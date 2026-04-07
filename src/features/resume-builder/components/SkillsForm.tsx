import { BrutalButton } from "../../../components/ui/BrutalButton";
import { BrutalInput } from "../../../components/ui/BrutalInput";
import { useResumeStore } from "../../../hooks/useResumeStore";
import { BuilderItemCard } from "./BuilderItemCard";
import { TagInputField } from "./TagInputField";

export function SkillsForm() {
  const {
    state,
    addSkillCategory,
    removeSkillCategory,
    updateSkillCategoryField,
    updateSkillCategorySkills,
  } = useResumeStore();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] font-black uppercase tracking-[0.18em]">
          Skill Groups
        </p>

        <BrutalButton
          className="px-3 py-2 text-[11px]"
          onClick={addSkillCategory}
        >
          Add Category
        </BrutalButton>
      </div>

      <div className="space-y-5">
        {state.resume.skills.map((skillCategory, index) => (
          <BuilderItemCard
            key={skillCategory.id}
            title={`Skill Group ${index + 1}`}
            onRemove={() => removeSkillCategory(skillCategory.id)}
          >
            <BrutalInput
              label="Category Title"
              value={skillCategory.title}
              onChange={(event) =>
                updateSkillCategoryField(
                  skillCategory.id,
                  "title",
                  event.target.value,
                )
              }
              placeholder="Frontend"
            />

            <TagInputField
              label="Skills"
              value={skillCategory.skills}
              onChange={(nextValue) =>
                updateSkillCategorySkills(skillCategory.id, nextValue)
              }
              placeholder="React, TypeScript, Tailwind CSS, Vite"
            />
          </BuilderItemCard>
        ))}
      </div>
    </div>
  );
}
