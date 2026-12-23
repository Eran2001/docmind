import { useNavigate, useParams } from "@tanstack/react-router";

import * as Icon from "@/components/icons";
import { NewCollectionDialog } from "@/components/partials/new-collection-dialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyList } from "@/components/shared/empty-list";
import { PageHeader, PageShell } from "@/components/shared/page-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";

import { routes } from "@/config/routes";

import { CollectionDocuments } from "./components/collection-documents";
import { FolderDock } from "./components/folder-dock";
import { FolderGrid } from "./components/folder-grid";
import { useCollectionsPage } from "./use-collections-page";
import { useFolderSelection } from "./use-folder-selection";

const PLACEHOLDERS = [0, 1, 2, 3];

/** Your folders along the top, and the documents of the one you picked below them. */
const Collections = () => {
  const page = useCollectionsPage();
  const selection = useFolderSelection();
  const navigate = useNavigate();
  const { id } = useParams({ strict: false }) as { id?: string };
  const selected = page.items.find((collection) => collection.resourceId === id) ?? page.items[0];

  const handleDeleteChecked = () => {
    page.bulk.start(selection.ids);
    selection.handleClear();
  };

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
        <FolderGrid
          items={page.items}
          openId={selected?.resourceId}
          checkedIds={selection.ids}
          canCheck={page.canChange}
          onOpen={(next) => navigate({ to: routes.collection(next.resourceId) })}
          onCheck={(next) => selection.handleToggle(next.resourceId)}
          onPick={selection.setIds}
        />
      )}

      {!page.isLoading && !page.isError && page.items.length === 0 && page.isSearching && (
        <p className="t-sub no-match">No collection matches “{page.query.trim()}”.</p>
      )}

      {!page.isLoading && !page.isError && page.items.length === 0 && !page.isSearching && (
        <EmptyList title="No collections yet" description="Create one, then drop in documents to start asking questions." icon={<Icon.Library size={20} />}>
          {page.canChange && (
            <Button variant="primary" icon={<Icon.Plus size={16} />} onClick={() => page.setCreating(true)}>
              New collection
            </Button>
          )}
        </EmptyList>
      )}

      {selected && <CollectionDocuments key={selected.resourceId} collection={selected} canDelete={page.canChange} onDeleteCollection={page.deletion.ask} />}

      <FolderDock selectedCount={selection.ids.length} deletedCount={page.bulk.waiting.length} onDelete={handleDeleteChecked} onClear={selection.handleClear} onUndo={page.bulk.undo} />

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
