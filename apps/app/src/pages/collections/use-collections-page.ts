import { useState } from "react";

import type { Collection } from "@/types";

import { Notification } from "@/components/ui/custom-toast";

import { useConfirmDelete } from "@/hooks/use-confirm-delete";
import { useDebounced } from "@/hooks/use-debounced";
import { getErrorMessage } from "@/lib/api/errors";
import { useDemo } from "@/queries/auth-queries";
import { useCollections, useDeleteCollection } from "@/queries/collections-queries";

import { useBulkDelete } from "./use-bulk-delete";

export const useCollectionsPage = () => {
  const [query, setQuery] = useState("");
  // The API does the filtering (?search=); wait a moment after the last keystroke instead of asking on every letter.
  const search = useDebounced(query.trim());
  const collections = useCollections(search);
  const remove = useDeleteCollection();
  const isDemo = useDemo() !== null;
  const [isCreating, setCreating] = useState(false);
  const deletion = useConfirmDelete<Collection>();
  const bulk = useBulkDelete();

  const handleDelete = async () => {
    const target = deletion.target;
    if (!target) return;
    await remove.mutateAsync(target.resourceId);
    Notification.success(`“${target.name}” and its documents were removed.`);
    deletion.cancel();
  };

  return {
    query,
    setQuery,
    items: (collections.data ?? []).filter((collection) => !bulk.hidden.includes(collection.resourceId)),
    bulk,
    isLoading: collections.isPending,
    isError: collections.isError,
    errorMessage: collections.isError ? getErrorMessage(collections.error) : "",
    refetch: collections.refetch,
    isSearching: query.trim() !== "",
    canChange: !isDemo,
    isCreating,
    setCreating,
    deletion,
    handleDelete,
  };
};
