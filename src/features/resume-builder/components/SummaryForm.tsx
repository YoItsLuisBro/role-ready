import { BrutalTextarea } from "../../../components/ui/BrutalTextarea";
import { useResumeStore } from "../../../hooks/useResumeStore";

export function SummaryForm() {
  const { state, updateSummary } = useResumeStore();

  return (
    <div className="space-y-4">
      <BrutalTextarea
        label="Professional Summary"
        value={state.resume.summary}
        onChange={(event) => updateSummary(event.target.value)}
        placeholder="Write a concise summary of your experience, strengths, and focus."
      />
    </div>
  );
}
