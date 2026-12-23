import { DropdownMenu } from "@cloudflare/kumo";
import { useNavigate } from "@tanstack/react-router";

import * as Icon from "@/components/icons";

import { routes } from "@/config/routes";
import { useLogout } from "@/queries/auth-queries";

/** Your name at the foot of the sidebar. It opens the two things you do with an account: see your profile, and leave. */
export const AccountMenu = ({ name }: { name: string }) => {
  const navigate = useNavigate();
  const logout = useLogout();

  const handleProfile = () => navigate({ to: routes.settings });
  const handleLogout = () => logout.mutate(undefined, { onSettled: () => navigate({ to: routes.login, search: {}, replace: true }) });

  return (
    <DropdownMenu>
      <DropdownMenu.Trigger render={<button type="button" className="acc-name acc-trigger" aria-label={`Account menu for ${name}`} />}>
        <span className="acc-text">{name}</span>
        <Icon.ChevronUp size={16} aria-hidden />
      </DropdownMenu.Trigger>
      <DropdownMenu.Content side="top" align="start" className="min-w-48">
        <DropdownMenu.Item onClick={handleProfile}>
          <Icon.User size={16} aria-hidden />
          Profile
        </DropdownMenu.Item>
        <DropdownMenu.Item variant="danger" onClick={handleLogout}>
          <Icon.LogOut size={16} aria-hidden />
          Log out
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
};
