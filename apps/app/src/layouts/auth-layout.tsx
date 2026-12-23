import { Suspense } from "react";
import { Outlet } from "@tanstack/react-router";

import * as Icon from "@/components/icons";
import { BrandPanel } from "@/components/partials/brand-panel";
import { DocMindLogo } from "@/components/shared/docmind-logo";

import { env } from "@/config/env";
import { useThemeStore } from "@/stores/theme-store";

export default function AuthLayout() {
  const toggleTheme = useThemeStore((state) => state.toggle);

  return (
    <div className="auth">
      <div className="auth-side">
        <div className="auth-top">
          <a href={env.VITE_SITE_URL} className="brand" aria-label="DocMind website">
            <DocMindLogo />
            DocMind
          </a>
          <button type="button" className="icon-btn" aria-label="Switch between dark and light" onClick={toggleTheme}>
            <Icon.Contrast size={20} />
          </button>
        </div>
        <main className="auth-card">
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </main>
      </div>
      <BrandPanel />
    </div>
  );
}
