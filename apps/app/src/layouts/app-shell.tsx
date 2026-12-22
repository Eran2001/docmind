import { Suspense, useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { useLocation } from "@tanstack/react-router";
import { Sidebar } from "@cloudflare/kumo";

import { AppSidebar } from "@/components/partials/app-sidebar";
import { CollectionsPanel } from "@/components/partials/collections-panel";
import { TopBar } from "@/components/partials/top-bar";

import { useScreenSize } from "@/hooks/use-screen-size";
import { CrumbSlotContext } from "@/lib/crumb-slot";
import { useUIStore } from "@/stores/ui-store";

/* On a phone the sidebar is a drawer that starts closed. On a tablet it is the icon rail by itself,
   and opening it there is not remembered. On a desktop it follows the remembered choice. */
const useSidebarState = () => {
  const size = useScreenSize();
  const { pathname } = useLocation();
  const collapsed = useUIStore((state) => state.sidebarCollapsed);
  const setCollapsed = useUIStore((state) => state.setSidebarCollapsed);
  const [tabletOpen, setTabletOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Going to another page closes the phone drawer.
  useEffect(() => setDrawerOpen(false), [pathname]);

  // The drawer covers the whole screen; the rail and its hover panel stay inside their column.
  if (size === "phone") return { open: drawerOpen, onOpenChange: setDrawerOpen, contained: false };
  if (size === "tablet") return { open: tabletOpen, onOpenChange: setTabletOpen, contained: true };
  return { open: !collapsed, onOpenChange: (open: boolean) => setCollapsed(!open), contained: true };
};

/* The collections panel sits beside the list and a collection's page. The chat keeps its own columns. */
const hasPanel = (pathname: string) => /^\/collections(\/[^/]+)?$/.test(pathname);

export const AppShell = ({ children }: { children: ReactNode }) => {
  const sidebar = useSidebarState();
  const { pathname } = useLocation();
  const [crumbSlot, setCrumbSlot] = useState<HTMLElement | null>(null);

  return (
    <Sidebar.Provider
      open={sidebar.open}
      onOpenChange={sidebar.onOpenChange}
      peekable
      contained={sidebar.contained}
      mobileBreakpoint={768}
      style={{ "--sidebar-width": "14.75rem", "--sidebar-width-icon": "4rem" } as CSSProperties}
      className="app-frame"
    >
      <TopBar onCrumbSlot={setCrumbSlot} />
      <div className="app-columns">
        <div className="app-side">
          <AppSidebar />
        </div>
        <div className="app-split">
          {hasPanel(pathname) && <CollectionsPanel />}
          <div className="app-body">
            <CrumbSlotContext.Provider value={crumbSlot}>
              <Suspense fallback={null}>{children}</Suspense>
            </CrumbSlotContext.Provider>
          </div>
        </div>
      </div>
    </Sidebar.Provider>
  );
};
