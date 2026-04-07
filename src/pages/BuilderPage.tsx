import { WorkspaceShell } from "../components/layout/WorkspaceShell";
import { BrutalCard } from "../components/ui/BrutalCard";
import { EditorStack } from "../features/resume-builder/components/EditorStack";
import { MobileWorkspaceToggle } from "../features/resume-builder/components/MobileWorkspaceToggle";
import { useMobileWorkspaceView } from "../features/resume-builder/components/useMobileWorkspaceView";
import { PreviewWorkspace } from "../features/resume-preview/components/PreviewWorkspace";
import { useResumeStore } from "../hooks/useResumeStore";

export function BuilderPage() {
  const { state } = useResumeStore();
  const { mobileView, setMobileView } = useMobileWorkspaceView("editor");

  const sidebar = (
    <BrutalCard title="Editor Panel" eyebrow="Resume Builder">
      <EditorStack />
    </BrutalCard>
  );

  const preview = (
    <PreviewWorkspace
      resume={state.resume}
      template={state.selectedTemplate}
      lastSavedAt={state.lastSavedAt}
    />
  );

  return (
    <div className="space-y-6">
      <div className="border-4 border-black bg-role-accent p-5 shadow-[8px_8px_0_0_#000] md:p-6">
        <p className="text-[11px] font-black uppercase tracking-[0.2em]">
          Builder Workspace
        </p>
        <h1 className="mt-2 text-3xl font-black uppercase tracking-tight md:text-4xl">
          Build, preview, and refine in one flow.
        </h1>
      </div>

      <MobileWorkspaceToggle activeView={mobileView} onChange={setMobileView} />

      <WorkspaceShell
        mobileView={mobileView}
        sidebar={sidebar}
        preview={preview}
      />
    </div>
  );
}
