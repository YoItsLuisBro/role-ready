import { BrutalButton } from "../../../components/ui/BrutalButton";
import { BrutalInput } from "../../../components/ui/BrutalInput";
import { useResumeStore } from "../../../hooks/useResumeStore";
import { BuilderItemCard } from "./BuilderItemCard";

export function EducationForm() {
  const { state, addEducationItem, removeEducationItem, updateEducationField } =
    useResumeStore();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] font-black uppercase tracking-[0.18em]">
          Schools
        </p>

        <BrutalButton
          className="px-3 py-2 text-[11px]"
          onClick={addEducationItem}
        >
          Add School
        </BrutalButton>
      </div>

      <div className="space-y-5">
        {state.resume.education.map((educationItem, index) => (
          <BuilderItemCard
            key={educationItem.id}
            title={`School ${index + 1}`}
            onRemove={() => removeEducationItem(educationItem.id)}
          >
            <BrutalInput
              label="School"
              value={educationItem.school}
              onChange={(event) =>
                updateEducationField(
                  educationItem.id,
                  "school",
                  event.target.value,
                )
              }
              placeholder="Western Governors University"
            />

            <BrutalInput
              label="Degree"
              value={educationItem.degree}
              onChange={(event) =>
                updateEducationField(
                  educationItem.id,
                  "degree",
                  event.target.value,
                )
              }
              placeholder="B.S."
            />

            <BrutalInput
              label="Field of Study"
              value={educationItem.fieldOfStudy}
              onChange={(event) =>
                updateEducationField(
                  educationItem.id,
                  "fieldOfStudy",
                  event.target.value,
                )
              }
              placeholder="Software Engineering"
            />

            <BrutalInput
              label="Location"
              value={educationItem.location}
              onChange={(event) =>
                updateEducationField(
                  educationItem.id,
                  "location",
                  event.target.value,
                )
              }
              placeholder="Remote"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <BrutalInput
                label="Start Date"
                value={educationItem.startDate}
                onChange={(event) =>
                  updateEducationField(
                    educationItem.id,
                    "startDate",
                    event.target.value,
                  )
                }
                placeholder="2024"
              />

              <BrutalInput
                label="End Date"
                value={educationItem.endDate}
                onChange={(event) =>
                  updateEducationField(
                    educationItem.id,
                    "endDate",
                    event.target.value,
                  )
                }
                placeholder="Present"
              />
            </div>
          </BuilderItemCard>
        ))}
      </div>
    </div>
  );
}
