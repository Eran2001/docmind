import type { ComponentType, MouseEvent } from "react";
import { DropdownMenu } from "@cloudflare/kumo";
import { Button } from "@/components/ui/button";


import * as Icon from "@/components/icons";

export interface RowAction {
  label: string;
  icon: ComponentType<{ size?: number }>;
  onSelect: () => void;
  danger?: boolean;
  disabled?: boolean;
}

/* A click inside the menu must not also open the row or card around it. */
const keepToItself = (event: MouseEvent) => event.stopPropagation();

/** The three dots at the end of a row. `name` says whose actions they are. */
export const RowMenu = ({ name, actions }: { name: string; actions: RowAction[] }) => {
  if (actions.length === 0) return null;
  // With nothing to choose, the dots themselves are off.
  const isOff = actions.every((action) => action.disabled);

  return (
    <span className="inline-flex" onClick={keepToItself}>
      <DropdownMenu>
        <DropdownMenu.Trigger
          render={
            <Button variant="ghost" size="sm" shape="square" disabled={isOff} aria-label={`Actions for ${name}`} icon={<Icon.MoreHorizontal size={16} />} />
          }
        />
        <DropdownMenu.Content align="end" className="min-w-44">
          {actions.map((action) => (
            <DropdownMenu.Item key={action.label} variant={action.danger ? "danger" : "default"} disabled={action.disabled} onClick={action.onSelect}>
              <action.icon size={16} aria-hidden />
              {action.label}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu>
    </span>
  );
};
