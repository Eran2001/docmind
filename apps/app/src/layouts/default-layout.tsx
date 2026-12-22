import { Outlet } from "@tanstack/react-router";

import { DemoLimitDialog } from "@/components/partials/demo-limit-dialog";

import { AppShell } from "@/layouts/app-shell";

export default function DefaultLayout() {
  return (
    <>
      <AppShell>
        <Outlet />
      </AppShell>
      <DemoLimitDialog />
    </>
  );
}
