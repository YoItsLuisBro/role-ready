import { Download, Printer } from "lucide-react";

import { BrutalButton } from "../../../components/ui/BrutalButton";
import { printResume } from "../../export-resume/utils/printResume";

type PreviewToolbarProps = {
  fullName: string;
};

export function PreviewToolbar({ fullName }: PreviewToolbarProps) {
  return (
    <div className="no-print flex flex-wrap items-center gap-3">
      <BrutalButton onClick={printResume}>
        <Printer className="mr-2 h-4 w-4" />
        Print Resume
      </BrutalButton>

      <BrutalButton
        variant="ghost"
        onClick={printResume}
        title={`Open the print dialog to save ${fullName || "your"} resume as a PDF`}
      >
        <Download className="mr-2 h-4 w-4" />
        Export PDF
      </BrutalButton>
    </div>
  );
}
