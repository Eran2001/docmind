import { Notification } from "@/components/ui/custom-toast";

import type { DocumentDto } from "@/types";

import { useConfirmDelete } from "@/hooks/use-confirm-delete";
import { getErrorMessage } from "@/lib/api/errors";
import { useCollection } from "@/queries/collections-queries";
import { useDeleteDocument, useDocuments, useReprocessDocument } from "@/queries/documents-queries";

import { useUploadHandlers } from "./use-upload-handlers";

export const useCollectionDocuments = (collectionId: string) => {
  const collection = useCollection(collectionId);
  const documents = useDocuments(collectionId);
  const reprocess = useReprocessDocument(collectionId);
  const remove = useDeleteDocument(collectionId);
  const handlers = useUploadHandlers(collectionId);
  const deletion = useConfirmDelete<DocumentDto>();
  const docs = documents.data ?? [];

  const handleReprocess = (document: DocumentDto) =>
    reprocess.mutate(document.resourceId, {
      onSuccess: () => Notification.info(`${document.title} was added to the processing queue.`),
      onError: (error) => Notification.error(getErrorMessage(error)),
    });

  const handleDelete = async () => {
    const target = deletion.target;
    if (!target) return;
    await remove.mutateAsync(target.resourceId);
    Notification.success(`${target.title} and its ${target.chunkCount} chunks were removed.`);
    deletion.cancel();
  };

  const countOf = (status: DocumentDto["status"]) => docs.filter((document) => document.status === status).length;
  const summary = (["ready", "processing", "queued", "failed"] as const)
    .filter((status) => countOf(status) > 0)
    .map((status) => `${countOf(status)} ${status}`)
    .join(" · ");

  return {
    collection: collection.data,
    isMissing: collection.isError || (collection.isSuccess && !collection.data),
    collectionError: collection.isError ? getErrorMessage(collection.error) : "",
    documents: docs,
    isLoading: collection.isPending || documents.isPending,
    documentsError: documents.isError ? getErrorMessage(documents.error) : "",
    refetchDocuments: documents.refetch,
    expectedCount: collection.data?.documentCount,
    totals: {
      chunks: docs.reduce((sum, document) => sum + document.chunkCount, 0),
      pages: docs.reduce((sum, document) => sum + (document.pageCount ?? 0), 0),
    },
    summary,
    handlers,
    deletion,
    handleReprocess,
    handleDelete,
  };
};
