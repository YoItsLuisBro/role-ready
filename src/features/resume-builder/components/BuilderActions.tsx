import { BrutalButton } from "../../../components/ui/BrutalButton";
import { useResumeStore } from "../../../hooks/useResumeStore";

export function BuilderActions() {
  const { loadSampleResume, resetResume } = useResumeStore();

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <BrutalButton className="w-full" onClick={loadSampleResume}>
        Load Sample
      </BrutalButton>

      <BrutalButton
        className="w-full"
        variant="secondary"
        onClick={resetResume}
      >
        Reset Resume
      </BrutalButton>
    </div>
  );
}
