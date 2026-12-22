import type { LucideIcon } from "lucide-react";

import * as Icon from "@/components/icons";
import { routes } from "@/config/routes";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  /** Only people with the admin role see it. */
  adminOnly?: boolean;
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

export const SECTIONS: NavSection[] = [
  {
    label: "",
    items: [
      { label: "Collections", href: routes.collections, icon: Icon.Library },
      { label: "Evals", href: routes.evals, icon: Icon.FlaskConical },
    ],
  },
  {
    label: "Account",
    items: [
      { label: "Usage", href: routes.usage, icon: Icon.ChartLine },
      { label: "Admin usage", href: routes.adminUsage, icon: Icon.Shield, adminOnly: true },
      { label: "Settings", href: routes.settings, icon: Icon.Settings },
    ],
  },
];
