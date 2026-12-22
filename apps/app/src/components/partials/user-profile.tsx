import { Link, useLocation } from "@tanstack/react-router";
import { useSidebar } from "@cloudflare/kumo";

import { Avatar } from "@/components/shared/person";

import { routes } from "@/config/routes";
import { useAvatar, useMe } from "@/queries/auth-queries";

/** Who is signed in, at the foot of the sidebar. Opens settings. */
export const SidebarUser = () => {
  const { data: user } = useMe();
  const { data: avatar } = useAvatar();
  const { pathname } = useLocation();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const name = user?.name ?? "";

  return (
    <Link
      to={routes.settings}
      aria-current={pathname === routes.settings ? "page" : undefined}
      aria-label={collapsed ? "Settings" : undefined}
      className={collapsed ? "side-user side-user-collapsed" : "side-user"}
    >
      <Avatar name={name} src={avatar} />
      {!collapsed && (
        <span className="min-w-0">
          <span className="who-name truncate">{name}</span>
          <span className="who-meta truncate">{user?.email}</span>
        </span>
      )}
    </Link>
  );
};
