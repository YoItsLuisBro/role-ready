import type { EducationItem } from "../../../types/resume";

type EducationPreviewProps = {
  items: EducationItem[];
};

export function EducationPreview({ items }: EducationPreviewProps) {
  const visibleItems = items.filter((item) => item.school || item.degree);

  if (visibleItems.length === 0) {
    return <p>Education items will render here.</p>;
  }

  return (
    <div className="space-y-5">
      {visibleItems.map((item) => (
        <div key={item.id}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-black uppercase">
              {[item.school, item.degree].filter(Boolean).join(" — ")}
            </p>

            <p className="text-[11px] font-black uppercase tracking-[0.12em]">
              {[item.startDate, item.endDate].filter(Boolean).join(" — ")}
            </p>
          </div>

          <p className="mt-1 text-xs font-bold uppercase tracking-widest">
            {[item.fieldOfStudy, item.location].filter(Boolean).join(" • ")}
          </p>
        </div>
      ))}
    </div>
  );
}
