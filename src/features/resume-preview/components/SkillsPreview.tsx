import type { SkillCategory } from "../../../types/resume";

type SkillsPreviewProps = {
  items: SkillCategory[];
};

export function SkillsPreview({ items }: SkillsPreviewProps) {
  const visibleItems = items.filter(
    (item) => item.title || item.skills.length > 0,
  );

  if (visibleItems.length === 0) {
    return <p>Skills will render here.</p>;
  }

  return (
    <div className="space-y-3">
      {visibleItems.map((item) => (
        <div key={item.id}>
          <p className="font-black uppercase">
            {item.title || "Skill Category"}
          </p>

          {item.skills.length > 0 ? (
            <p className="text-sm leading-7">{item.skills.join(" • ")}</p>
          ) : null}
        </div>
      ))}
    </div>
  );
}
