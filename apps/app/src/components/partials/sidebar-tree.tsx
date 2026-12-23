import { useState } from "react";
import { Link, useParams } from "@tanstack/react-router";

import type { Collection } from "@/types";

import * as Icon from "@/components/icons";

import { routes } from "@/config/routes";
import { useCollections } from "@/queries/collections-queries";
import { useDocuments } from "@/queries/documents-queries";

/** The documents of one open collection. Mounted only while it is open, so closed ones cost nothing. */
const TreeDocuments = ({ collectionId }: { collectionId: string }) => {
  const { data } = useDocuments(collectionId);
  return (
    <>
      {(data ?? []).map((document) => (
        <Link key={document.resourceId} to={routes.collection(collectionId)} title={document.title}>
          {document.title}
        </Link>
      ))}
    </>
  );
};

const TreeCollection = ({ collection, startOpen }: { collection: Collection; startOpen: boolean }) => {
  const [open, setOpen] = useState(startOpen);
  return (
    <details open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>
        <span className="tree-chevron">
          <Icon.ChevronRight size={16} />
        </span>
        <Icon.Folder size={20} />
        <span className="tree-name">{collection.name}</span>
      </summary>
      {open && <TreeDocuments collectionId={collection.resourceId} />}
    </details>
  );
};

/** Your collections with their documents, under the five places. */
export const SidebarTree = () => {
  const { id } = useParams({ strict: false }) as { id?: string };
  const collections = useCollections();
  const items = collections.data ?? [];

  return (
    <div className="tree">
      {items.map((collection) => (
        <TreeCollection key={collection.resourceId} collection={collection} startOpen={collection.resourceId === (id ?? items[0]?.resourceId)} />
      ))}
    </div>
  );
};
