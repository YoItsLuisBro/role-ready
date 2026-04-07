import type { MobileWorkspaceView } from "./useMobileWorkspaceView";

type MobileWorkspaceToggleProps = {
  activeView: MobileWorkspaceView;
  onChange: (view: MobileWorkspaceView) => void;
};

export function MobileWorkspaceToggle({
  activeView,
  onChange,
}: MobileWorkspaceToggleProps) {
  return (
    <div className="sticky top-22 z-40 xl:hidden">
      <div className="border-4 border-black bg-role-panel p-2 shadow-[6px_6px_0_0_#000]">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onChange("editor")}
            className={[
              "border-[3px] border-black px-4 py-3 text-xs font-black uppercase tracking-[0.14em] transition-transform",
              activeView === "editor"
                ? "bg-black text-white! shadow-[3px_3px_0_0_#000]"
                : "bg-white text-black! shadow-[4px_4px_0_0_#000]",
            ].join(" ")}
          >
            Edit
          </button>

          <button
            type="button"
            onClick={() => onChange("preview")}
            className={[
              "border-[3px] border-black px-4 py-3 text-xs font-black uppercase tracking-[0.14em] transition-transform",
              activeView === "preview"
                ? "bg-black text-white! shadow-[3px_3px_0_0_#000]"
                : "bg-white text-black! shadow-[4px_4px_0_0_#000]",
            ].join(" ")}
          >
            Preview
          </button>
        </div>
      </div>
    </div>
  );
}
