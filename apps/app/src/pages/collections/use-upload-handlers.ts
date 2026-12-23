import { Notification } from "@/components/ui/custom-toast";

import { UPLOAD_EXTENSIONS, UPLOAD_MAX_BYTES } from "@/config/constants";
import { normalizeError } from "@/lib/api/errors";
import { addUrlSchema } from "@/schemas";
import { useAddUrl, useUploadDocument } from "@/queries/documents-queries";
import { formatBytes } from "@/utils/format-bytes";

/** Checks files before they leave the browser, and says what the API said when it refuses one. */
export const useUploadHandlers = (collectionId: string) => {
  const upload = useUploadDocument(collectionId);
  const addUrl = useAddUrl(collectionId);

  const isAllowed = (file: File) => {
    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!(UPLOAD_EXTENSIONS as readonly string[]).includes(extension)) {
      Notification.error(`${file.name} isn't supported. Upload PDF, DOC, DOCX, TXT or MD.`);
      return false;
    }
    if (file.size > UPLOAD_MAX_BYTES) {
      Notification.error(`${file.name} is ${formatBytes(file.size)}. The limit is 20 MB.`);
      return false;
    }
    return true;
  };

  const uploadFiles = async (files: FileList | File[] | null) => {
    const allowed = Array.from(files ?? []).filter(isAllowed);
    await Promise.all(allowed.map((file) => upload.mutateAsync(file).catch((error: Error) => Notification.error(normalizeError(error).message))));
  };

  const submitUrl = async (raw: string): Promise<boolean> => {
    const parsed = addUrlSchema.safeParse({ url: raw });
    if (!parsed.success) {
      Notification.error("Enter a full URL starting with https://");
      return false;
    }
    try {
      await addUrl.mutateAsync(parsed.data.url);
      return true;
    } catch (error) {
      Notification.error(normalizeError(error as Error).message);
      return false;
    }
  };

  return { uploadFiles, isUploading: upload.isPending, submitUrl, isAddingUrl: addUrl.isPending };
};

export type UploadHandlers = ReturnType<typeof useUploadHandlers>;
