import { Notification } from "@/components/ui/custom-toast";

import { useDeleteCollection } from "@/queries/collections-queries";

import { useUndoableDelete } from "./use-undoable-delete";

/** Deletes several collections at once, after the few seconds in which it can still be undone. */
export const useBulkDelete = () => {
  const remove = useDeleteCollection();

  const send = async (ids: string[]) => {
    const results = await Promise.allSettled(ids.map((id) => remove.mutateAsync(id)));
    const failed = results.filter((result) => result.status === "rejected").length;
    if (failed > 0) Notification.error(failed === 1 ? "One collection could not be deleted." : `${failed} collections could not be deleted.`);
  };

  return useUndoableDelete(send);
};
