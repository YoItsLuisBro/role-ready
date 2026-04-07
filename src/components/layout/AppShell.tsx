import { Outlet } from "react-router";

import { TopBar } from "./Topbar";

export function AppShell() {
  return (
    <div className="min-h-screen bg-(--color-bg) text-(--color-text)">
      <TopBar />

      <main className="mx-auto w-full max-w-7xl px-4 py-6 md:px-6 md:py-8">
        <Outlet />
      </main>
    </div>
  );
}
