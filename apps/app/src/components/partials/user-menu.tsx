import { useNavigate } from "@tanstack/react-router";
import { DropdownMenu } from "@cloudflare/kumo";

import * as Icon from "@/components/icons";
import { Avatar } from "@/components/shared/person";

import { routes } from "@/config/routes";
import { useAvatar, useLogout, useMe } from "@/queries/auth-queries";

export const UserMenu = () => {
  const { data: user } = useMe();
  const { data: avatar } = useAvatar();
  const logout = useLogout();
  const navigate = useNavigate();

  const handleSettings = () => navigate({ to: routes.settings });
  const handleLogout = () => logout.mutate(undefined, { onSettled: () => navigate({ to: routes.login, search: {} }) });

  return (
    <DropdownMenu>
      <DropdownMenu.Trigger
        render={
          <button type="button" aria-label="Account menu" className="person-button">
            <Avatar name={user?.name ?? ""} src={avatar} />
          </button>
        }
      />
      <DropdownMenu.Content align="end" className="w-60">
        <div className="px-2.5 py-1.5">
          <span className="who-name">{user?.name}</span>
          <span className="who-meta">{user?.email}</span>
        </div>
        <DropdownMenu.Separator />
        <DropdownMenu.Item onClick={handleSettings}>
          <Icon.Settings size={16} aria-hidden /> Settings
        </DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item variant="danger" onClick={handleLogout}>
          <Icon.LogOut size={16} aria-hidden /> Sign out
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
};
