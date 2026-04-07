import type { ExperienceItem } from "../../../types/resume";

type ExperiencePreviewProps = {
  items: ExperienceItem[];
};

export function ExperiencePreview({ items }: ExperiencePreviewProps) {
  const visibleItems = items.filter((item) => item.jobTitle || item.company);

  if (visibleItems.length === 0) {
    return <p>Experience items will render here.</p>;
  }

  return (
    <div className="space-y-5">
      {visibleItems.map((item) => (
        <div key={item.id}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-black uppercase">
              {[item.jobTitle, item.company].filter(Boolean).join(" — ")}
            </p>

            <p className="text-[11px] font-black uppercase tracking-[0.12em]">
              {[item.startDate, item.current ? "Present" : item.endDate]
                .filter(Boolean)
                .join(" — ")}
            </p>
          </div>

          {item.location ||
          item.bullets.some((bullet) => bullet.text.trim()) ? (
            <div className="mt-1 space-y-2">
              {item.location ? (
                <p className="text-xs font-bold uppercase tracking-widest">
                  {item.location}
                </p>
              ) : null}

              {item.bullets.some((bullet) => bullet.text.trim()) ? (
                <ul className="list-disc space-y-1 pl-5">
                  {item.bullets
                    .filter((bullet) => bullet.text.trim())
                    .map((bullet) => (
                      <li key={bullet.id}>{bullet.text}</li>
                    ))}
                </ul>
              ) : null}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}
