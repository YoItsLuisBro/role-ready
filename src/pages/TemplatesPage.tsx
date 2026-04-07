import { Link } from "react-router";

import { templates } from "../data/templates";
import { BrutalCard } from "../components/ui/BrutalCard";
import { BrutalButton } from "../components/ui/BrutalButton";

export function TemplatesPage() {
  return (
    <div className="space-y-6">
      <div className="border-4 border-black bg-(--color-panel) p-6 shadow-[8px_8px_0_0_#000]">
        <p className="text-xs font-black uppercase tracking-[0.2em]">
          Template Gallery
        </p>
        <h1 className="mt-3 text-4xl font-black uppercase tracking-tight md:text-5xl">
          Choose a layout, then tailor it.
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {templates.map((template) => (
          <BrutalCard
            key={template.id}
            title={template.name}
            eyebrow="Template"
            className="flex flex-col"
          >
            <div className="mb-4 h-56 border-4 border-black bg-[repeating-linear-gradient(0deg,#fff,#fff_24px,#000_24px,#000_26px)]" />

            <p className="mb-5 text-sm leading-7">{template.description}</p>

            <Link to="/builder" className="mt-auto">
              <BrutalButton className="w-full">Use Template</BrutalButton>
            </Link>
          </BrutalCard>
        ))}
      </div>
    </div>
  );
}
