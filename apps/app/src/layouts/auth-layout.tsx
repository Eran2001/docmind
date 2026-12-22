import { Suspense } from "react";
import { Outlet } from "@tanstack/react-router";
import { Button } from "@cloudflare/kumo";

import * as Icon from "@/components/icons";
import { BrandPanel } from "@/components/partials/brand-panel";
import { DocMindLogo } from "@/components/shared/docmind-logo";

import { env } from "@/config/env";
import { useThemeStore } from "@/stores/theme-store";

export default function AuthLayout() {
  const isDark = useThemeStore((state) => state.isDark);
  const toggleTheme = useThemeStore((state) => state.toggle);

  return (
    <div className="auth">
      <div className="auth-side">
        {/* The logo row, the form and the line under it share one width. */}
        <div className="auth-column flex items-center justify-between gap-3">
          <a href={env.VITE_SITE_URL} className="row" aria-label="DocMind website">
            <DocMindLogo />
            <span className="t-section">DocMind</span>
          </a>
          <Button
            variant="ghost"
            shape="square"
            aria-label="Toggle theme"
            onClick={toggleTheme}
            icon={isDark ? <Icon.Sun size={16} /> : <Icon.Moon size={16} />}
          />
        </div>
        <main className="auth-column auth-card">
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </main>
        <p className="auth-column t-small text-center">© 2026 DocMind. All rights reserved.</p>
      </div>
      <BrandPanel />
    </div>
  );
}
