import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input, InputArea } from "@/components/ui/field";

import { FormDialog } from "@/components/shared/form-dialog";
import { Notification } from "@/components/ui/custom-toast";

import { useOverlay } from "@/hooks/use-overlay";
import { createCollectionSchema, type CreateCollectionInput } from "@/schemas";
import { getErrorMessage } from "@/lib/api/errors";
import { useCreateCollection } from "@/queries/collections-queries";

/** Mount it only while it is open. */
export const NewCollectionDialog = ({ onClose }: { onClose: () => void }) => {
  const overlay = useOverlay(onClose);
  const create = useCreateCollection();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateCollectionInput>({
    resolver: zodResolver(createCollectionSchema),
    defaultValues: { name: "", description: "" },
  });

  const handleSave = handleSubmit((values) =>
    create.mutate(values, {
      onSuccess: () => {
        Notification.success(`“${values.name.trim()}” is ready for documents.`);
        overlay.close();
      },
      onError: (error) => Notification.error(getErrorMessage(error)),
    }),
  );

  return (
    <FormDialog
      overlay={overlay}
      title="New collection"
      description="You can upload documents right after creating it."
      submitLabel="Create collection"
      isSaving={create.isPending}
      onSubmit={handleSave}
    >
      <div className="grid gap-4">
        <Input label="Name" className="w-full" placeholder="e.g. HR policies" maxLength={60} autoFocus error={errors.name?.message} {...register("name")} />
        <InputArea
          label="Description (optional)"
          className="w-full"
          rows={3}
          placeholder="What's in this collection, and who is it for?"
          error={errors.description?.message}
          {...register("description")}
        />
      </div>
    </FormDialog>
  );
};
