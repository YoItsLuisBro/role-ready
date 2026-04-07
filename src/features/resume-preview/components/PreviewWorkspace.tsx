import { PreviewToolbar } from "./PreviewToolbar";
import { ResumePreview } from "./ResumePreview";
import type { ResumeData, ResumeTemplate } from "../../../types/resume";

type PreviewWorkspaceProps = {
  resume: ResumeData;
  template: ResumeTemplate;
  lastSavedAt: string | null;
};

export function PreviewWorkspace({
  resume,
  template,
  lastSavedAt,
}: PreviewWorkspaceProps) {
  return (
    <div className="space-y-4 pb-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-3 border-4 border-black bg-role-panel px-4 py-3 shadow-[6px_6px_0_0_#000]">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.18em]">
            Live Preview
          </p>
          <p className="text-sm font-bold">
            Resume updates instantly as you edit.
          </p>
        </div>

        <p className="text-[11px] font-black uppercase tracking-[0.14em] text-neutral-700">
          Last saved:{" "}
          {lastSavedAt ? new Date(lastSavedAt).toLocaleTimeString() : "Not yet"}
        </p>
      </div>

      <PreviewToolbar fullName={resume.personal.fullName} />

      <div className="resume-preview-shell border-4 border-black bg-[#d9d4ca] p-3 shadow-[8px_8px_0_0_#000] md:p-6 print:border-0 print:bg-white print:p-0 print:shadow-none">
        <div className="print-area" data-print-area="true">
          <ResumePreview resume={resume} template={template} />
        </div>
      </div>
    </div>
  );
}
