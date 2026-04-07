import type { ProjectItem } from "../../../types/resume";

type ProjectsPreviewProps = {
  items: ProjectItem[];
};

export function ProjectsPreview({ items }: ProjectsPreviewProps) {
  const visibleItems = items.filter(
    (item) =>
      item.name ||
      item.role ||
      item.description ||
      item.technologies.length > 0,
  );

  if (visibleItems.length === 0) {
    return <p>Projects will render here.</p>;
  }

  return (
    <div className="space-y-5">
      {visibleItems.map((item) => (
        <div key={item.id}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-black uppercase">
              {[item.name, item.role].filter(Boolean).join(" — ")}
            </p>

            {item.link ? (
              <p className="text-[11px] font-black uppercase tracking-[0.12em]">
                {item.link}
              </p>
            ) : null}
          </div>

          {item.description ? <p className="mt-1">{item.description}</p> : null}

          {item.technologies.length > 0 ? (
            <p className="mt-2 text-xs font-bold uppercase tracking-[0.08em]">
              {item.technologies.join(" • ")}
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}
