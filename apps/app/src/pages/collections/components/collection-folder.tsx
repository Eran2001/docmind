import * as Icon from "@/components/icons";

import type { Collection } from "@/types";

interface CollectionFolderProps {
  collection: Collection;
  /** The one whose documents are open below. */
  selected: boolean;
  /** Ticked for a bulk action. */
  isChecked: boolean;
  /** False in the demo, where nothing can be deleted. */
  canCheck: boolean;
  /** Which of four sheet lengths the top sheet shows, so folders do not all look the same. */
  index: number;
  onSelect: (collection: Collection) => void;
  onCheck: (collection: Collection) => void;
}

const WIDTHS = ["70%", "84%", "58%", "76%"];

const meta = (count: number) => (count === 0 ? "Empty" : count === 1 ? "1 document" : `${count} documents`);

/** A collection as a folder with sheets sticking out. The open one fills with blue and its top line turns yellow; a ticked one gets a ring and a check. */
export const CollectionFolder = ({ collection, selected, isChecked, canCheck, index, onSelect, onCheck }: CollectionFolderProps) => (
  <div className="fold-wrap" data-folder-id={collection.resourceId} data-checked={isChecked}>
    <button type="button" className="fold" aria-pressed={selected} onClick={() => onSelect(collection)} title={collection.description ?? undefined}>
      <span className="fold-sheet" />
      <span className="fold-sheet" />
      <span className="fold-sheet fold-sheet-lines">
        <i className="paper-bar" style={{ width: "44%" }} />
        <i className="paper-bar" style={{ width: "92%" }} />
        <i className="paper-bar fold-mark" style={{ width: WIDTHS[index % WIDTHS.length] }} />
      </span>
      <span className="fold-front">
        <span className="fold-name">{collection.name}</span>
        <span className="fold-meta">{meta(collection.documentCount)}</span>
      </span>
    </button>
    {canCheck && (
      <button type="button" className="fold-check" aria-pressed={isChecked} aria-label={`Select ${collection.name}`} onClick={() => onCheck(collection)}>
        <Icon.Check size={16} />
      </button>
    )}
  </div>
);
