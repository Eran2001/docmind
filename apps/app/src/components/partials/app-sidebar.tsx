import { Link, useLocation, useParams } from "@tanstack/react-router";

import * as Icon from "@/components/icons";
import { AccountMenu } from "@/components/partials/account-menu";
import { DemoBanner } from "@/components/partials/demo-banner";
import { SidebarTree } from "@/components/partials/sidebar-tree";
import { DocMindLogo } from "@/components/shared/docmind-logo";

import { routes } from "@/config/routes";
import { NAV_ITEMS } from "@/constant/sidebar-nav-links";
import { useCollections } from "@/queries/collections-queries";
import { useMe } from "@/queries/auth-queries";
import { useThemeStore } from "@/stores/theme-store";

/** The chat page has no list of its own, so its link opens the collection you are in, or else the first one. With none, it opens a page that says what to create. */
const useChatTarget = () => {
  const { id } = useParams({ strict: false }) as { id?: string };
  const collections = useCollections();
  const first = collections.data?.[0]?.resourceId;
  const target = id ?? first;
  return target ? routes.chat(target) : routes.chatHome;
};

const ThemeButton = () => {
  const toggleTheme = useThemeStore((state) => state.toggle);
  return (
    <button type="button" className="icon-btn" aria-label="Switch between dark and light" onClick={toggleTheme}>
      <Icon.Contrast size={20} />
    </button>
  );
};

/** Desktop: the logo, five places, your collections, and who you are. Phone: the five places along the bottom. */
export const AppSidebar = () => {
  const { pathname } = useLocation();
  const { data: user } = useMe();
  const chatHref = useChatTarget();
  const hrefs: Record<string, string> = { Collections: routes.collections, Chat: chatHref, Evals: routes.evals, Usage: routes.usage, "Admin usage": routes.adminUsage, Settings: routes.settings };

  return (
    <div className="side">
      <Link to={routes.collections} className="brand">
        <DocMindLogo size={30} />
        DocMind
      </Link>
      <nav className="navs" aria-label="Main">
        {NAV_ITEMS.filter((item) => !item.adminOnly || user?.role === "admin").map((item) => (
          <Link key={item.label} to={hrefs[item.label]} activeOptions={{ exact: true }}
            data-current={item.match(pathname) ? "" : undefined}>
            <item.icon size={20} />
            {item.label}
          </Link>
        ))}
      </nav>
      <SidebarTree />
      <DemoBanner />
      <div className="acc">
        <AccountMenu name={user?.name ?? ""} />
        <ThemeButton />
      </div>
    </div>
  );
};
