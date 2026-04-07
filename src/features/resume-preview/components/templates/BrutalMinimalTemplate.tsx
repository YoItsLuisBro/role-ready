import type { ResumeData } from "../../../../types/resume";
import { EducationPreview } from "../EducationPreview";
import { ExperiencePreview } from "../ExperiencePreview";
import { PreviewHeader } from "../PreviewHeader";
import { ProjectsPreview } from "../ProjectsPreview";
import { SkillsPreview } from "../SkillsPreview";
import { SummaryPreview } from "../SummaryPreview";
import {
  SectionWrapper,
  hasVisibleProjects,
  hasVisibleSkills,
} from "../shared";

type BrutalMinimalTemplateProps = {
  resume: ResumeData;
};

export function BrutalMinimalTemplate({ resume }: BrutalMinimalTemplateProps) {
  return (
    <div className="mx-auto w-full max-w-204 border-4 border-black bg-role-paper p-8 print:max-w-none print:border-0 print:px-0 print:pb-0 print:pt-0">
      <PreviewHeader personal={resume.personal} />

      <div className="mt-6 grid gap-6 print:mt-4 print:gap-4">
        <SectionWrapper title="Summary">
          <div className="text-sm leading-7">
            <SummaryPreview summary={resume.summary} />
          </div>
        </SectionWrapper>

        <SectionWrapper title="Experience">
          <div className="text-sm leading-7">
            <ExperiencePreview items={resume.experience} />
          </div>
        </SectionWrapper>

        <SectionWrapper title="Education">
          <div className="text-sm leading-7">
            <EducationPreview items={resume.education} />
          </div>
        </SectionWrapper>

        {hasVisibleProjects(resume.projects) ? (
          <SectionWrapper title="Projects">
            <div className="text-sm leading-7">
              <ProjectsPreview items={resume.projects} />
            </div>
          </SectionWrapper>
        ) : null}

        {hasVisibleSkills(resume.skills) ? (
          <SectionWrapper title="Skills">
            <div className="text-sm leading-7">
              <SkillsPreview items={resume.skills} />
            </div>
          </SectionWrapper>
        ) : null}
      </div>
    </div>
  );
}
