import type { ResumeData } from "../../../../types/resume";
import { EducationPreview } from "../EducationPreview";
import { ExperiencePreview } from "../ExperiencePreview";
import { ProjectsPreview } from "../ProjectsPreview";
import { SkillsPreview } from "../SkillsPreview";
import { SummaryPreview } from "../SummaryPreview";
import { hasVisibleProjects, hasVisibleSkills } from "../shared";

type EditorialTemplateProps = {
  resume: ResumeData;
};

export function EditorialTemplate({ resume }: EditorialTemplateProps) {
  const { personal } = resume;

  return (
    <div className="mx-auto w-full max-w-204 border border-neutral-300 bg-white p-10 text-neutral-900 shadow-sm print:max-w-none print:border-0 print:px-0 print:pb-0 print:pt-0 print:shadow-none">
      <div className="border-b border-neutral-300 pb-6">
        <h1 className="text-4xl font-black tracking-tight">
          {personal.fullName || "Your Name Here"}
        </h1>

        <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-neutral-600">
          {[
            personal.targetRole || "Target Role",
            personal.location || "Your Location",
          ].join(" • ")}
        </p>

        <p className="mt-4 text-sm text-neutral-700">
          {[
            personal.email,
            personal.phone,
            personal.website,
            personal.linkedin,
            personal.github,
          ]
            .filter(Boolean)
            .join(" • ") || "Email • Phone • Website"}
        </p>
      </div>

      <div className="mt-8 grid gap-8 print:mt-5 print:gap-5">
        <section>
          <h2 className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-neutral-500">
            Professional Summary
          </h2>
          <div className="text-sm leading-7 text-neutral-800">
            <SummaryPreview summary={resume.summary} />
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-neutral-500">
            Experience
          </h2>
          <div className="text-sm leading-7 text-neutral-800">
            <ExperiencePreview items={resume.experience} />
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-neutral-500">
            Education
          </h2>
          <div className="text-sm leading-7 text-neutral-800">
            <EducationPreview items={resume.education} />
          </div>
        </section>

        {hasVisibleProjects(resume.projects) ? (
          <section>
            <h2 className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-neutral-500">
              Projects
            </h2>
            <div className="text-sm leading-7 text-neutral-800">
              <ProjectsPreview items={resume.projects} />
            </div>
          </section>
        ) : null}

        {hasVisibleSkills(resume.skills) ? (
          <section>
            <h2 className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-neutral-500">
              Skills
            </h2>
            <div className="text-sm leading-7 text-neutral-800">
              <SkillsPreview items={resume.skills} />
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
