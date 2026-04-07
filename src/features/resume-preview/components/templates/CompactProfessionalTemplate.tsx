import type { ResumeData } from "../../../../types/resume";
import { EducationPreview } from "../EducationPreview";
import { ExperiencePreview } from "../ExperiencePreview";
import { ProjectsPreview } from "../ProjectsPreview";
import { SkillsPreview } from "../SkillsPreview";
import { SummaryPreview } from "../SummaryPreview";
import { hasVisibleProjects, hasVisibleSkills } from "../shared";

type CompactProfessionalTemplateProps = {
  resume: ResumeData;
};

export function CompactProfessionalTemplate({
  resume,
}: CompactProfessionalTemplateProps) {
  const { personal } = resume;

  return (
    <div className="mx-auto w-full max-w-204 bg-white p-8 text-black print:max-w-none print:px-0 print:pb-0 print:pt-0">
      <div className="border-b-2 border-black pb-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black uppercase tracking-tight">
              {personal.fullName || "Your Name Here"}
            </h1>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em]">
              {[
                personal.targetRole || "Target Role",
                personal.location || "Your Location",
              ].join(" • ")}
            </p>
          </div>

          <div className="text-right text-xs leading-6">
            <p>{personal.email || "Email"}</p>
            <p>{personal.phone || "Phone"}</p>
            <p>{personal.website || "Website"}</p>
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-5 print:mt-4 print:gap-4">
        <section>
          <h2 className="mb-2 border-b border-black pb-1 text-sm font-black uppercase tracking-[0.16em]">
            Summary
          </h2>
          <div className="text-[13px] leading-6">
            <SummaryPreview summary={resume.summary} />
          </div>
        </section>

        <section>
          <h2 className="mb-2 border-b border-black pb-1 text-sm font-black uppercase tracking-[0.16em]">
            Experience
          </h2>
          <div className="text-[13px] leading-6">
            <ExperiencePreview items={resume.experience} />
          </div>
        </section>

        <section>
          <h2 className="mb-2 border-b border-black pb-1 text-sm font-black uppercase tracking-[0.16em]">
            Education
          </h2>
          <div className="text-[13px] leading-6">
            <EducationPreview items={resume.education} />
          </div>
        </section>

        {hasVisibleProjects(resume.projects) ? (
          <section>
            <h2 className="mb-2 border-b border-black pb-1 text-sm font-black uppercase tracking-[0.16em]">
              Projects
            </h2>
            <div className="text-[13px] leading-6">
              <ProjectsPreview items={resume.projects} />
            </div>
          </section>
        ) : null}

        {hasVisibleSkills(resume.skills) ? (
          <section>
            <h2 className="mb-2 border-b border-black pb-1 text-sm font-black uppercase tracking-[0.16em]">
              Skills
            </h2>
            <div className="text-[13px] leading-6">
              <SkillsPreview items={resume.skills} />
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
