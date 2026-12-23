import { Suspense, type ReactNode } from "react";

import { AppSidebar } from "@/components/partials/app-sidebar";

/** The sidebar on the left (along the bottom on a phone) and the page beside it. */
export const AppShell = ({ children }: { children: ReactNode }) => (
  <div className="shell">
    <AppSidebar />
    <div className="app-body">
      <Suspense fallback={null}>{children}</Suspense>
    </div>
  </div>
);
