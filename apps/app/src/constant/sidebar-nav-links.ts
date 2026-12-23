import type { ComponentType } from "react";

import * as Icon from "@/components/icons";
import { routes } from "@/config/routes";

export interface NavItem {
  label: string;
  /** Where it goes. The chat has no page of its own: it opens the collection you were last in. */
  href: string;
  icon: ComponentType<{ size?: number }>;
  /** Pages (by start of path) where this item shows as the current one. */
  match: (pathname: string) => boolean;
  /** Only people with the admin role see it. */
  adminOnly?: boolean;
}

const isChat = (pathname: string) => pathname.includes("/chat");

export const NAV_ITEMS: Omit<NavItem, "href">[] = [
  { label: "Collections", icon: Icon.Library, match: (pathname) => pathname.startsWith(routes.collections) && !isChat(pathname) },
  { label: "Chat", icon: Icon.MessageSquare, match: isChat },
  { label: "Evals", icon: Icon.FlaskConical, match: (pathname) => pathname.startsWith(routes.evals) },
  { label: "Usage", icon: Icon.ChartLine, match: (pathname) => pathname === routes.usage },
  { label: "Admin usage", icon: Icon.Shield, match: (pathname) => pathname === routes.adminUsage, adminOnly: true },
  { label: "Settings", icon: Icon.Settings, match: (pathname) => pathname === routes.settings },
];
