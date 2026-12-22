import { Button } from "@cloudflare/kumo";

import * as Icon from "@/components/icons";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyList } from "@/components/shared/empty-list";
import { PageHeader, PageShell } from "@/components/shared/page-shell";
import { SearchBox } from "@/components/shared/search-box";

import { CollectionCard } from "./components/collection-card";
import { NewCollectionDialog } from "./components/new-collection-dialog";
import { useCollectionsPage } from "./use-collections-page";

const PLACEHOLDER_COUNT = 3;

const Collections = () => {
  const page = useCollectionsPage();
  const hasNoCollections = !page.isLoading && !page.isError && page.items.length === 0;

  return (
    <PageShell crumbs={[{ label: "Collections" }]} isLoading={page.isLoading}>
      <PageHeader title="Collections" description="Group related documents so answers only draw from the right sources.">
        {page.canChange && (
          <Button variant="primary" icon={<Icon.Plus size={16} />} onClick={() => page.setCreating(true)}>
            New collection
          </Button>
        )}
      </PageHeader>

      {(page.items.length > 0 || page.isSearching) && (
        <div className="row">
          <SearchBox label="Filter collections" placeholder="Filter collections" value={page.query} onChange={page.setQuery} />
        </div>
      )}

      {page.isLoading && (
        <ul className="card-grid" aria-hidden="true">
          {Array.from({ length: PLACEHOLDER_COUNT }, (_, index) => (
            <li key={index} className="panel panel-pad grid gap-3">
              <span className="kpi-icon" />
              <span className="t-card">Loading collection</span>
              <span className="t-note">Loading the collection description</span>
              <span className="t-small">0 documents · Updated just now</span>
            </li>
          ))}
        </ul>
      )}

      {page.isError && (
        <EmptyList title="Couldn't load collections" description={page.errorMessage} icon={<Icon.TriangleAlert size={20} className="t-danger" />}>
          <Button variant="secondary" onClick={() => page.refetch()}>
            Try again
          </Button>
        </EmptyList>
      )}

      {hasNoCollections && !page.isSearching && (
        <EmptyList
          title="No collections yet"
          description="Create a collection, then upload documents to start asking questions."
          icon={<Icon.FolderPlus size={20} />}
        >
          {page.canChange && (
            <Button variant="primary" icon={<Icon.Plus size={16} />} onClick={() => page.setCreating(true)}>
              New collection
            </Button>
          )}
        </EmptyList>
      )}

      {hasNoCollections && page.isSearching && <p className="t-sub py-8 text-center">No collections match “{page.query.trim()}”.</p>}

      {page.items.length > 0 && (
        <ul className="card-grid">
          {page.items.map((collection) => (
            <CollectionCard key={collection.resourceId} collection={collection} canDelete={page.canChange} onDelete={page.deletion.ask} />
          ))}
        </ul>
      )}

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
