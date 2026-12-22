import { useState } from "react";

import { getErrorMessage } from "@/lib/api/errors";
import { useDemo } from "@/queries/auth-queries";
import { useEvalSets } from "@/queries/evals-queries";

export const useEvalsPage = () => {
  const sets = useEvalSets();
  const isDemo = useDemo() !== null;
  const [isCreating, setCreating] = useState(false);
  const [query, setQuery] = useState("");
  const all = sets.data ?? [];
  const filter = query.trim().toLowerCase();
  const visible = all.filter((set) => !filter || [set.name, set.description ?? "", set.collectionName].some((text) => text.toLowerCase().includes(filter)));

  return {
    all,
    visible,
    query,
    setQuery,
    isLoading: sets.isPending,
    isError: sets.isError,
    errorMessage: sets.isError ? getErrorMessage(sets.error) : "",
    refetch: sets.refetch,
    // Demo visitors can look at the sample eval set, not create one.
    canCreate: !isDemo,
    isCreating,
    setCreating,
  };
};
