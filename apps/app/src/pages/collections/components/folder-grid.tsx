import { useRef } from "react";

import type { Collection } from "@/types";

import { useMarquee } from "../use-marquee";
import { CollectionFolder } from "./collection-folder";

interface FolderGridProps {
  items: Collection[];
  openId: string | undefined;
  checkedIds: string[];
  canCheck: boolean;
  onOpen: (collection: Collection) => void;
  onCheck: (collection: Collection) => void;
  onPick: (ids: string[]) => void;
}

/** The folders. Drag a box over the empty space between them to pick several at once. */
export const FolderGrid = ({ items, openId, checkedIds, canCheck, onOpen, onCheck, onPick }: FolderGridProps) => {
  const field = useRef<HTMLDivElement>(null);
  const marquee = useMarquee(field, canCheck, onPick);

  return (
    <div className="fold-field" ref={field} data-dragging={marquee.box !== null} onPointerDown={marquee.handlePointerDown}>
      <div className="fold-grid">
        {items.map((collection, index) => (
          <CollectionFolder
            key={collection.resourceId}
            collection={collection}
            index={index}
            selected={collection.resourceId === openId}
            isChecked={checkedIds.includes(collection.resourceId)}
            canCheck={canCheck}
            onSelect={onOpen}
            onCheck={onCheck}
          />
        ))}
      </div>
      {marquee.box && <div className="marquee" style={marquee.box} aria-hidden />}
    </div>
  );
};
