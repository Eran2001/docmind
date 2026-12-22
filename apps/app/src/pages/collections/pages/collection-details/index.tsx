import { useRef } from "react";
import { useParams } from "@tanstack/react-router";
import { Button, LinkButton } from "@cloudflare/kumo";

import * as Icon from "@/components/icons";
import { CollectionSwitcher } from "@/components/partials/collection-switcher";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyList } from "@/components/shared/empty-list";
import { PageHeader, PageShell } from "@/components/shared/page-shell";

import { PLACEHOLDER_DOCUMENTS } from "@/constant/collection-details-data";
import { routes } from "@/config/routes";

import { DocumentsTable } from "./components/documents-table";
import { AddUrlForm, Dropzone } from "./components/upload-controls";
import { useCollectionDetails } from "./use-collection-details";

const CollectionDetails = () => {
  const { id } = useParams({ strict: false }) as { id: string };
  const page = useCollectionDetails(id);
  const fileInput = useRef<HTMLInputElement>(null);

  if (page.isMissing) {
    return (
      <PageShell crumbs={[{ label: "Collections", to: routes.collections }, { label: "Not found" }]} isLoading={false}>
        <EmptyList
          title={page.collectionError ? "Couldn't load this collection" : "Collection not found"}
          description={page.collectionError || "It may have been deleted, or you don't have access to it."}
          icon={<Icon.TriangleAlert size={20} />}
        >
          <LinkButton variant="primary" href={routes.collections}>
            Back to collections
          </LinkButton>
        </EmptyList>
      </PageShell>
    );
  }

  const rows = page.isLoading ? PLACEHOLDER_DOCUMENTS : page.documents;

  return (
    <PageShell crumbs={[{ label: "Collections", to: routes.collections }, { label: page.collection?.name ?? "…" }]} isLoading={page.isLoading}>
      <PageHeader
        title={page.collection?.name ?? "Loading the collection"}
        description={page.collection?.description ?? (page.isLoading ? "Loading the collection description" : "No description")}
        backTo={routes.collections}
        titleEnd={<CollectionSwitcher currentId={id} />}
      >
        <LinkButton variant="primary" href={routes.chat(id)} icon={<Icon.MessageSquare size={16} />}>
          Open chat
        </LinkButton>
      </PageHeader>

      <dl className="facts">
        <div>
          <dt className="fact-label">Documents</dt>
          <dd className="fact-value">{page.documents.length}</dd>
        </div>
        <div>
          <dt className="fact-label">Chunks</dt>
          <dd className="fact-value">{page.totals.chunks.toLocaleString()}</dd>
        </div>
        <div>
          <dt className="fact-label">Pages</dt>
          <dd className="fact-value">{page.totals.pages}</dd>
        </div>
      </dl>

      <section className="grid gap-3" aria-label="Add documents">
        <Dropzone handlers={page.handlers} inputRef={fileInput} />
        <AddUrlForm handlers={page.handlers} />
      </section>

      <section className="panel panel-column">
        <div className="panel-head">
          <h2 className="t-block">Documents</h2>
          {page.summary && <span className="t-note ml-auto">{page.summary}</span>}
        </div>
        {page.documentsError ? (
          <div role="alert" className="state">
            <h3 className="t-section">Couldn't load documents</h3>
            <p className="state-text">{page.documentsError}</p>
            <Button variant="secondary" onClick={() => page.refetchDocuments()}>
              Try again
            </Button>
          </div>
        ) : rows.length === 0 ? (
          <div className="state">
            <span className="state-icon">
              <Icon.FileText size={20} />
            </span>
            <h3 className="t-section">No documents yet</h3>
            <p className="state-text">Upload files or add a web page. Documents are split into passages and indexed automatically.</p>
            <Button variant="primary" icon={<Icon.Upload size={16} />} onClick={() => fileInput.current?.click()}>
              Upload documents
            </Button>
          </div>
        ) : (
          <DocumentsTable documents={rows} onReprocess={page.handleReprocess} onDelete={page.deletion.ask} />
        )}
      </section>

      {page.deletion.target && (
        <ConfirmDialog
          title="Delete document?"
          description={`${page.deletion.target.title} and its ${page.deletion.target.chunkCount} chunks will be permanently removed.`}
          confirmLabel="Delete"
          onConfirm={page.handleDelete}
          onClose={page.deletion.cancel}
        />
      )}
    </PageShell>
  );
};

export default CollectionDetails;
