import { BrutalButton } from "../../../components/ui/BrutalButton";
import { BrutalTextarea } from "../../../components/ui/BrutalTextarea";
import { useResumeStore } from "../../../hooks/useResumeStore";
import type { ResumeBullet } from "../../../types/resume";

type BulletListEditorProps = {
  experienceId: string;
  bullets: ResumeBullet[];
};

export function BulletListEditor({
  experienceId,
  bullets,
}: BulletListEditorProps) {
  const {
    addExperienceBullet,
    removeExperienceBullet,
    updateExperienceBullet,
  } = useResumeStore();

  return (
    <div className="space-y-4 border-t-[3px] border-black pt-4">
      <div className="flex items-center justify-between gap-3">
        <h5 className="text-sm font-black uppercase tracking-[0.12em]">
          Bullet Points
        </h5>

        <BrutalButton
          className="px-3 py-2 text-[11px]"
          onClick={() => addExperienceBullet(experienceId)}
        >
          Add Bullet
        </BrutalButton>
      </div>

      <div className="space-y-4">
        {bullets.map((bullet, index) => (
          <div
            key={bullet.id}
            className="space-y-3 border-[3px] border-black bg-(--color-paper) p-3"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] font-black uppercase tracking-[0.14em]">
                Bullet {index + 1}
              </p>

              <button
                type="button"
                onClick={() => removeExperienceBullet(experienceId, bullet.id)}
                className="border-[3px] border-black bg-white px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] shadow-[3px_3px_0_0_#000] transition-transform hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
              >
                Remove
              </button>
            </div>

            <BrutalTextarea
              label="Achievement"
              value={bullet.text}
              onChange={(event) =>
                updateExperienceBullet(
                  experienceId,
                  bullet.id,
                  event.target.value,
                )
              }
              placeholder="Describe an accomplishment, impact, or responsibility."
              className="min-h-24"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
