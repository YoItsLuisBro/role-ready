import { BrutalButton } from "../../../components/ui/BrutalButton";
import { BrutalCheckbox } from "../../../components/ui/BrutalCheckbox";
import { BrutalInput } from "../../../components/ui/BrutalInput";
import { useResumeStore } from "../../../hooks/useResumeStore";
import { BuilderItemCard } from "./BuilderItemCard";
import { BulletListEditor } from "./BulletListEditor";

export function ExperienceForm() {
  const {
    state,
    addExperienceItem,
    removeExperienceItem,
    updateExperienceField,
  } = useResumeStore();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] font-black uppercase tracking-[0.18em]">
          Roles
        </p>

        <BrutalButton
          className="px-3 py-2 text-[11px]"
          onClick={addExperienceItem}
        >
          Add Role
        </BrutalButton>
      </div>

      <div className="space-y-5">
        {state.resume.experience.map((experienceItem, index) => (
          <BuilderItemCard
            key={experienceItem.id}
            title={`Role ${index + 1}`}
            onRemove={() => removeExperienceItem(experienceItem.id)}
          >
            <BrutalInput
              label="Job Title"
              value={experienceItem.jobTitle}
              onChange={(event) =>
                updateExperienceField(
                  experienceItem.id,
                  "jobTitle",
                  event.target.value,
                )
              }
              placeholder="Frontend Developer"
            />

            <BrutalInput
              label="Company"
              value={experienceItem.company}
              onChange={(event) =>
                updateExperienceField(
                  experienceItem.id,
                  "company",
                  event.target.value,
                )
              }
              placeholder="Company Name"
            />

            <BrutalInput
              label="Location"
              value={experienceItem.location}
              onChange={(event) =>
                updateExperienceField(
                  experienceItem.id,
                  "location",
                  event.target.value,
                )
              }
              placeholder="Remote"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <BrutalInput
                label="Start Date"
                value={experienceItem.startDate}
                onChange={(event) =>
                  updateExperienceField(
                    experienceItem.id,
                    "startDate",
                    event.target.value,
                  )
                }
                placeholder="2024"
              />

              <BrutalInput
                label="End Date"
                value={experienceItem.endDate}
                onChange={(event) =>
                  updateExperienceField(
                    experienceItem.id,
                    "endDate",
                    event.target.value,
                  )
                }
                placeholder="Present"
              />
            </div>

            <BrutalCheckbox
              label="Current Role"
              checked={experienceItem.current}
              onChange={(event) =>
                updateExperienceField(
                  experienceItem.id,
                  "current",
                  event.target.checked,
                )
              }
            />

            <BulletListEditor
              experienceId={experienceItem.id}
              bullets={experienceItem.bullets}
            />
          </BuilderItemCard>
        ))}
      </div>
    </div>
  );
}
