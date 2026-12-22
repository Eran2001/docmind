import { useLocation } from "@tanstack/react-router";
import { Sidebar } from "@cloudflare/kumo";

import { SidebarUser } from "@/components/partials/user-profile";

import { SECTIONS, type NavItem } from "@/constant/sidebar-nav-links";
import { useMe } from "@/queries/auth-queries";

const NavButton = ({ item }: { item: NavItem }) => {
  const { pathname } = useLocation();
  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

  return (
    <Sidebar.MenuButton
      icon={<item.icon size={20} aria-hidden className={active ? "nav-icon nav-icon-active" : "nav-icon"} />}
      tooltip={item.label}
      href={item.href}
      active={active}
    >
      <span className="flex-1 truncate">{item.label}</span>
    </Sidebar.MenuButton>
  );
};

/** Collapsed, it shows icons only. Hovering it then opens it over the page. */
export const AppSidebar = () => {
  const { data: user } = useMe();
  const sections = SECTIONS.map((section) => ({
    ...section,
    items: section.items.filter((item) => !item.adminOnly || user?.role === "admin"),
  })).filter((section) => section.items.length > 0);

  return (
    <Sidebar contentClassName="side-content">
      <Sidebar.Content>
        {sections.map((section) => (
          <Sidebar.Group key={section.label || "main"}>
            {section.label && <Sidebar.GroupLabel>{section.label}</Sidebar.GroupLabel>}
            <Sidebar.Menu>
              {section.items.map((item) => (
                <NavButton key={item.href} item={item} />
              ))}
            </Sidebar.Menu>
          </Sidebar.Group>
        ))}
      </Sidebar.Content>
      <Sidebar.Footer className="h-auto flex-col items-stretch gap-1 py-2">
        <SidebarUser />
      </Sidebar.Footer>
    </Sidebar>
  );
};
