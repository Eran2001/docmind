import { useNavigate } from "@tanstack/react-router";
import { Button, DropdownMenu } from "@cloudflare/kumo";

import * as Icon from "@/components/icons";

import { routes } from "@/config/routes";
import { useCollections } from "@/queries/collections-queries";

/** A chevron beside a collection's name that jumps to another collection. */
export const CollectionSwitcher = ({ currentId }: { currentId: string }) => {
  const navigate = useNavigate();
  const { data: items = [] } = useCollections();

  return (
    <DropdownMenu>
      <DropdownMenu.Trigger render={<Button variant="ghost" shape="square" size="sm" aria-label="Switch collection" icon={<Icon.ChevronDown size={20} />} />} />
      <DropdownMenu.Content align="start" className="w-64">
        {items.map((collection) => (
          <DropdownMenu.Item key={collection.resourceId} onClick={() => navigate({ to: routes.collection(collection.resourceId) })}>
            {collection.resourceId === currentId ? <Icon.Check size={16} aria-hidden /> : <Icon.Folder size={16} aria-hidden />}
            <span className="truncate">{collection.name}</span>
          </DropdownMenu.Item>
        ))}
      </DropdownMenu.Content>
    </DropdownMenu>
  );
};
