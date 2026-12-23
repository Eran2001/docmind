import { useNavigate, useParams } from "@tanstack/react-router";

import * as Icon from "@/components/icons";
import { NewCollectionDialog } from "@/components/partials/new-collection-dialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { PageHeader, PageShell } from "@/components/shared/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";

import { routes } from "@/config/routes";

import { CollectionDocuments } from "./components/collection-documents";
import { CollectionFolder } from "./components/collection-folder";
import { useCollectionsPage } from "./use-collections-page";

const PLACEHOLDERS = [0, 1, 2, 3];

/** Your folders along the top, and the documents of the one you picked below them. */
const Collections = () => {
  const page = useCollectionsPage();
  const navigate = useNavigate();
  const { id } = useParams({ strict: false }) as { id?: string };
  const selected = page.items.find((collection) => collection.resourceId === id) ?? page.items[0];

  return (
    <PageShell isLoading={page.isLoading}>
      <PageHeader title="Collections">
        <div className="top-search">
          <Input type="search" aria-label="Find a collection" placeholder="Find a collection" value={page.query} onChange={(event) => page.setQuery(event.target.value)} />
        </div>
        {page.canChange && (
          <Button variant="primary" size="lg" icon={<Icon.Plus size={20} />} onClick={() => page.setCreating(true)}>
            New collection
          </Button>
        )}
      </PageHeader>

      {page.isLoading && (
        <div className="fold-grid" aria-hidden>
          {PLACEHOLDERS.map((index) => (
            <span key={index} className="fold">
              <span className="fold-sheet" />
              <span className="fold-sheet" />
              <span className="fold-sheet" />
              <span className="fold-front">
                <span className="fold-name">Loading collection</span>
                <span className="fold-meta">0 documents</span>
              </span>
            </span>
          ))}
        </div>
      )}

      {page.isError && (
        <div role="alert" className="pn docs-empty">
          <p className="t-sub">{page.errorMessage}</p>
          <Button variant="secondary" onClick={() => page.refetch()}>
            Try again
          </Button>
        </div>
      )}

      {page.items.length > 0 && (
        <div className="fold-grid">
          {page.items.map((collection, index) => (
            <CollectionFolder
              key={collection.resourceId}
              collection={collection}
              index={index}
              selected={collection.resourceId === selected?.resourceId}
              onSelect={(next) => navigate({ to: routes.collection(next.resourceId) })}
            />
          ))}
        </div>
      )}

      {!page.isLoading && !page.isError && page.items.length === 0 && (
        <p className="t-sub no-match">{page.isSearching ? `No collection matches “${page.query.trim()}”.` : "No collections yet. Create one, then drop in documents to start asking questions."}</p>
      )}

      {selected && <CollectionDocuments key={selected.resourceId} collection={selected} canDelete={page.canChange} onDeleteCollection={page.deletion.ask} />}

      {page.isCreating && <NewCollectionDialog onClose={() => page.setCreating(false)} />}

      {page.deletion.target && (
        <ConfirmDialog
          title="Delete collection?"
          description={`“${page.deletion.target.name}” and its ${page.deletion.target.documentCount === 1 ? "1 document" : `${page.deletion.target.documentCount} documents`} will be permanently deleted. This can't be undone.`}
          confirmLabel="Delete"
          onConfirm={page.handleDelete}
          onClose={page.deletion.cancel}
        />
      )}
    </PageShell>
  );
};

export default Collections;
