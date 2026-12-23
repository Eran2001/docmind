import type { Collection } from "@/types";

interface CollectionFolderProps {
  collection: Collection;
  selected: boolean;
  /** Which of four sheet lengths the top sheet shows, so folders do not all look the same. */
  index: number;
  onSelect: (collection: Collection) => void;
}

const WIDTHS = ["70%", "84%", "58%", "76%"];

const meta = (count: number) => (count === 0 ? "Empty" : count === 1 ? "1 document" : `${count} documents`);

/** A collection as a folder with sheets sticking out. The selected one fills with blue and its top line turns yellow. */
export const CollectionFolder = ({ collection, selected, index, onSelect }: CollectionFolderProps) => (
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
);
