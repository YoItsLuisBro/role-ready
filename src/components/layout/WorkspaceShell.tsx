import type { PropsWithChildren, ReactNode } from "react";

type WorkspaceShellProps = PropsWithChildren<{
  sidebar: ReactNode;
  preview: ReactNode;
  mobileView?: "editor" | "preview";
}>;

export function WorkspaceShell({
  sidebar,
  preview,
  mobileView = "editor",
}: WorkspaceShellProps) {
  return (
    <>
      <div className="grid gap-6 xl:hidden">
        {mobileView === "editor" ? (
          <section className="min-w-0">{sidebar}</section>
        ) : (
          <section className="min-w-0">{preview}</section>
        )}
      </div>

      <div className="hidden gap-6 xl:grid xl:grid-cols-[420px_minmax(0,1fr)] xl:items-start">
        <aside className="xl:sticky xl:top-28 xl:max-h-[calc(100vh-8rem)] xl:overflow-y-auto xl:pr-2">
          {sidebar}
        </aside>

        <section className="min-w-0">{preview}</section>
      </div>
    </>
  );
}
