import { useNavigate } from "@tanstack/react-router";

import type { Collection } from "@/types";

import * as Icon from "@/components/icons";
import { FolderArt } from "@/components/shared/folder-art";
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

/** A collection as a folder: sheets show above the flap when it holds documents. */
export const CollectionCard = ({ collection, canDelete, onDelete }: CollectionCardProps) => {
  const navigate = useNavigate();
  const actions: RowAction[] = canDelete ? [{ label: "Delete", icon: Icon.Trash2, danger: true, onSelect: () => onDelete(collection) }] : [];

  const handleOpen = () => navigate({ to: routes.collection(collection.resourceId) });

  return (
    <li className="folder-card" onClick={handleOpen} title={collection.description ?? undefined}>
      <span className="folder-card-menu">
        <RowMenu name={collection.name} actions={actions} />
      </span>
      <FolderArt filled={collection.documentCount > 0} />
      <button type="button" className="open-name folder-card-name" onClick={handleOpen}>
        {collection.name}
      </button>
      <p className="folder-card-meta">
        {documentsLabel(collection.documentCount)} · Updated {formatRelative(collection.updatedAt)}
      </p>
    </li>
  );
};
