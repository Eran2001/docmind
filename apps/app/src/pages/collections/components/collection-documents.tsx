import { useRef } from "react";

import type { Collection } from "@/types";

import * as Icon from "@/components/icons";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { RowMenu } from "@/components/shared/row-menu";
import { Button, LinkButton } from "@/components/ui/button";

import { routes } from "@/config/routes";

import { useCollectionDocuments } from "../use-collection-documents";
import { DocumentsTable } from "./documents-table";
import { AddUrlForm, EmptyDrop, FileInput, useDropTarget } from "./upload-controls";

interface CollectionDocumentsProps {
  collection: Collection;
  /** Demo visitors can't delete collections. */
  canDelete: boolean;
  onDeleteCollection: (collection: Collection) => void;
}

/** The selected collection: its documents, the way to add more, and the way into its chat. */
export const CollectionDocuments = ({ collection, canDelete, onDeleteCollection }: CollectionDocumentsProps) => {
  const id = collection.resourceId;
  const page = useCollectionDocuments(id);
  const fileInput = useRef<HTMLInputElement>(null);
  const drop = useDropTarget(page.handlers);
  const browse = () => fileInput.current?.click();
  const hasDocuments = page.documents.length > 0;

  return (
    <section className="pn docs-panel" data-over={drop.isOver} aria-label={`${collection.name} documents`} {...drop.props}>
      <div className="docs-head">
        <h2>{collection.name}</h2>
        <Button variant="secondary" icon={<Icon.Upload size={20} />} loading={page.handlers.isUploading} onClick={browse}>
          Upload
        </Button>
        {hasDocuments && (
          <LinkButton variant="primary" href={routes.chat(id)} icon={<Icon.MessageSquare size={20} />}>
            Ask this collection
          </LinkButton>
        )}
        {canDelete && <RowMenu name={collection.name} actions={[{ label: "Delete collection", icon: Icon.Trash2, danger: true, onSelect: () => onDeleteCollection(collection) }]} />}
      </div>
      <FileInput handlers={page.handlers} inputRef={fileInput} />

      {page.documentsError ? (
        <div role="alert" className="docs-empty">
          <p className="t-sub">{page.documentsError}</p>
          <Button variant="secondary" onClick={() => page.refetchDocuments()}>
            Try again
          </Button>
        </div>
      ) : hasDocuments ? (
        <>
          <DocumentsTable documents={page.documents} onReprocess={page.handleReprocess} onDelete={page.deletion.ask} />
          <AddUrlForm handlers={page.handlers} />
        </>
      ) : (
        <>
          <EmptyDrop onBrowse={browse} isUploading={page.handlers.isUploading} />
          <AddUrlForm handlers={page.handlers} />
        </>
      )}

      {page.deletion.target && (
        <ConfirmDialog
          title="Delete document?"
          description={`${page.deletion.target.title} and its ${page.deletion.target.chunkCount} chunks will be permanently removed.`}
          confirmLabel="Delete"
          onConfirm={page.handleDelete}
          onClose={page.deletion.cancel}
        />
      )}
    </section>
  );
};
