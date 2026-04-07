import type { ResumeData, ResumeTemplate } from "../../../types/resume";
import { BrutalMinimalTemplate } from "./templates/BrutalMinimalTemplate";
import { CompactProfessionalTemplate } from "./templates/CompactProfessionalTemplate";
import { EditorialTemplate } from "./templates/EditorialTemplate";

type ResumePreviewProps = {
  resume: ResumeData;
  template: ResumeTemplate;
};

export function ResumePreview({ resume, template }: ResumePreviewProps) {
  return (
    <div
      className="resume-page mx-auto w-full max-w-204 print:mx-0 print:max-w-none"
      data-resume-page="true"
    >
      {template === "editorial" ? (
        <EditorialTemplate resume={resume} />
      ) : template === "compact-professional" ? (
        <CompactProfessionalTemplate resume={resume} />
      ) : (
        <BrutalMinimalTemplate resume={resume} />
      )}
    </div>
  );
}
