import { templates } from "../../../data/templates";
import { useResumeStore } from "../../../hooks/useResumeStore";

export function TemplateSwitcher() {
  const { state, setTemplate } = useResumeStore();

  return (
    <div className="grid gap-3">
      {templates.map((template) => {
        const isActive = state.selectedTemplate === template.id;

        return (
          <button
            key={template.id}
            type="button"
            onClick={() => setTemplate(template.id)}
            className={[
              "w-full border-4 border-black p-4 text-left transition-transform",
              isActive
                ? "translate-x-0.75 translate-y-0.75 bg-black text-white shadow-none"
                : "bg-white text-black shadow-[6px_6px_0_0_#000] hover:-translate-y-px",
            ].join(" ")}
          >
            <p className="text-sm font-black uppercase tracking-[0.12em]">
              {template.name}
            </p>
            <p className="mt-2 text-sm leading-6">{template.description}</p>
          </button>
        );
      })}
    </div>
  );
}
