import { useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { Button, Tooltip } from "@cloudflare/kumo";

import * as Icon from "@/components/icons";
import { CollectionTree } from "@/components/partials/collection-tree";
import { NewCollectionDialog } from "@/components/partials/new-collection-dialog";
import { PanelChats } from "@/components/partials/panel-chats";

import { useDebounced } from "@/hooks/use-debounced";
import { useDemo } from "@/queries/auth-queries";
import { useCollections } from "@/queries/collections-queries";

type Tab = "collections" | "chats";

const TABS: { id: Tab; label: string }[] = [
  { id: "collections", label: "Collections" },
  { id: "chats", label: "Chats" },
];

/** The collection a path is inside, if any: /collections/:id and below. */
const collectionIdOf = (pathname: string) => pathname.match(/^\/collections\/([^/]+)/)?.[1];

/** Beside the page on the collections screens: find a collection, jump between them, see the open one's chats. */
export const CollectionsPanel = () => {
  const { pathname } = useLocation();
  const activeId = collectionIdOf(pathname);
  const [tab, setTab] = useState<Tab>("collections");
  const [query, setQuery] = useState("");
  const [isCreating, setCreating] = useState(false);
  const isDemo = useDemo() !== null;
  const { data: items = [], isPending } = useCollections(useDebounced(query.trim()));
  const isSearching = query.trim() !== "";

  return (
    <aside className="side-panel" aria-label="Collections">
      <div className="side-panel-head">
        <h2 className="side-panel-title">Collections</h2>
        {!isDemo && (
          <Tooltip
            content="New collection"
            render={<Button variant="ghost" shape="square" size="sm" aria-label="New collection" icon={<Icon.Plus size={20} />} onClick={() => setCreating(true)} />}
          />
        )}
      </div>

      <label className="side-search">
        <Icon.Search size={20} aria-hidden />
        <input type="search" placeholder="Search…" aria-label="Search collections" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>

      <div className="seg" role="tablist" aria-label="Show">
        {TABS.map((item) => (
          <button key={item.id} type="button" role="tab" aria-selected={tab === item.id} className="seg-tab" onClick={() => setTab(item.id)}>
            {item.label}
          </button>
        ))}
      </div>

      <div className="side-panel-scroll" data-lenis-prevent>
        {tab === "chats" && <PanelChats collectionId={activeId} />}
        {tab === "collections" && !isPending && items.length === 0 && (
          <p className="panel-note">{isSearching ? `No collections match “${query.trim()}”.` : "No collections yet."}</p>
        )}
        {tab === "collections" && items.length > 0 && <CollectionTree items={items} activeId={activeId} />}
      </div>

      {isCreating && <NewCollectionDialog onClose={() => setCreating(false)} />}
    </aside>
  );
};
