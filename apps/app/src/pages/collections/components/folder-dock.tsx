import * as Icon from "@/components/icons";
import { Button } from "@/components/ui/button";

import { UNDO_WINDOW_MS } from "../use-undoable-delete";

interface FolderDockProps {
  selectedCount: number;
  deletedCount: number;
  onDelete: () => void;
  onClear: () => void;
  onUndo: () => void;
}

const plural = (count: number) => (count === 1 ? "1 collection" : `${count} collections`);

/** Rises from the bottom: what to do with the ticked folders, then, for a few seconds after deleting them, the way to take it back. */
export const FolderDock = ({ selectedCount, deletedCount, onDelete, onClear, onUndo }: FolderDockProps) => {
  if (deletedCount > 0) {
    return (
      <div className="dock" role="status">
        <span className="dock-text">
          <b>{plural(deletedCount)}</b> deleted
        </span>
        <Button variant="secondary" size="sm" onClick={onUndo}>
          Undo
        </Button>
        <i key={deletedCount} className="dock-drain" style={{ animationDuration: `${UNDO_WINDOW_MS}ms` }} aria-hidden />
      </div>
    );
  }
  if (selectedCount === 0) return null;

  return (
    <div className="dock" role="region" aria-label="Selected collections">
      <span className="dock-text">
        <b>{selectedCount}</b> selected
      </span>
      <Button variant="destructive" size="sm" icon={<Icon.X size={16} />} onClick={onDelete}>
        Delete
      </Button>
      <Button variant="ghost" size="sm" onClick={onClear}>
        Clear
      </Button>
    </div>
  );
};
