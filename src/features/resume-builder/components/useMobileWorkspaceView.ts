import { useState } from "react";

export type MobileWorkspaceView = "editor" | "preview";

export function useMobileWorkspaceView(
  defaultView: MobileWorkspaceView = "editor",
) {
  const [mobileView, setMobileView] =
    useState<MobileWorkspaceView>(defaultView);

  return {
    mobileView,
    setMobileView,
  };
}
