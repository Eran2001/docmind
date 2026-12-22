import { useNavigate } from "@tanstack/react-router";

import type { Collection } from "@/types";

import * as Icon from "@/components/icons";
import { RowMenu, type RowAction } from "@/components/shared/row-menu";

import { routes } from "@/config/routes";
import { formatRelative } from "@/utils/format-date";

interface CollectionCardProps {
  collection: Collection;
  /** Demo visitors can't delete collections. */
  canDelete: boolean;
  onDelete: (collection: Collection) => void;
}

const documentsLabel = (count: number) => (count === 1 ? "1 document" : `${count} documents`);

export const CollectionCard = ({ collection, canDelete, onDelete }: CollectionCardProps) => {
  const navigate = useNavigate();
  const actions: RowAction[] = canDelete ? [{ label: "Delete", icon: Icon.Trash2, danger: true, onSelect: () => onDelete(collection) }] : [];

  const handleOpen = () => navigate({ to: routes.collection(collection.resourceId) });

  return (
    <li className="panel panel-pad card-click" onClick={handleOpen}>
      <div className="flex items-start justify-between gap-2">
        <span className="kpi-icon" aria-hidden="true">
          <Icon.Folder size={14} />
        </span>
        <RowMenu name={collection.name} actions={actions} />
      </div>
      <div className="grid gap-1">
        <button type="button" className="open-name t-card" onClick={handleOpen}>
          {collection.name}
        </button>
        <p className="t-note line-clamp-2">{collection.description ?? "No description"}</p>
      </div>
      <div className="row t-small mt-auto">
        <Icon.FileText size={13} aria-hidden />
        <span>{documentsLabel(collection.documentCount)}</span>
        <span aria-hidden="true">·</span>
        <span>Updated {formatRelative(collection.updatedAt)}</span>
      </div>
    </li>
  );
};
