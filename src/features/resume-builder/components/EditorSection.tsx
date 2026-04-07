import { ChevronDown } from "lucide-react";
import type { PropsWithChildren } from "react";
import type { EditorSectionId } from "./useEditorSections";

type EditorSectionProps = PropsWithChildren<{
  id: EditorSectionId;
  title: string;
  eyebrow?: string;
  isOpen: boolean;
  onToggle: (id: EditorSectionId) => void;
}>;

export function EditorSection({
  id,
  title,
  eyebrow,
  isOpen,
  onToggle,
  children,
}: EditorSectionProps) {
  return (
    <section className="border-4 border-black bg-white shadow-[6px_6px_0_0_#000]">
      <button
        type="button"
        onClick={() => onToggle(id)}
        aria-expanded={isOpen}
        aria-controls={`${id}-content`}
        className={[
          "flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-transform",
          isOpen
            ? "bg-role-panel"
            : "bg-white hover:bg-role-paper",
        ].join(" ")}
      >
        <div className="min-w-0">
          {eyebrow ? (
            <p className="mb-1 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-700">
              {eyebrow}
            </p>
          ) : null}

          <h3 className="text-base font-black uppercase tracking-[0.08em] md:text-lg">
            {title}
          </h3>
        </div>

        <span
          className={[
            "flex h-10 w-10 shrink-0 items-center justify-center border-[3px] border-black bg-white shadow-[3px_3px_0_0_#000] transition-transform",
            isOpen ? "translate-x-0.5 translate-y-0.5 shadow-none" : "",
          ].join(" ")}
        >
          <ChevronDown
            className={`h-5 w-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
          />
        </span>
      </button>

      {isOpen ? (
        <div
          id={`${id}-content`}
          className="border-t-4 border-black px-4 py-5 md:px-5"
        >
          {children}
        </div>
      ) : null}
    </section>
  );
}
