import { Route, Routes } from "react-router";

import { AppShell } from "../../components/layout/AppShell";
import { BuilderPage } from "../../pages/BuilderPage"
import { HomePage } from "../../pages/HomePage";
import { NotFoundPage } from "../../pages//NotFoundPage";
import { TemplatesPage } from "../../pages/TemplatesPage";

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="/builder" element={<BuilderPage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
