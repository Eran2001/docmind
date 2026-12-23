import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Select } from "@cloudflare/kumo";
import { Input, InputArea } from "@/components/ui/field";

import { FormDialog } from "@/components/shared/form-dialog";
import { Notification } from "@/components/ui/custom-toast";

import { useOverlay } from "@/hooks/use-overlay";
import { createEvalSetSchema, type CreateEvalSetInput } from "@/schemas";
import { getErrorMessage } from "@/lib/api/errors";
import { useCollections } from "@/queries/collections-queries";
import { useCreateEvalSet } from "@/queries/evals-queries";

interface NewEvalSetDialogProps {
  onClose: () => void;
  onCreated: (id: string) => void;
}

/** Mount it only while it is open. */
export const NewEvalSetDialog = ({ onClose, onCreated }: NewEvalSetDialogProps) => {
  const overlay = useOverlay(onClose);
  const collections = useCollections();
  const create = useCreateEvalSet();
  const {
    register,
    control,
    handleSubmit,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<CreateEvalSetInput>({
    resolver: zodResolver(createEvalSetSchema),
    defaultValues: { name: "", collectionId: "", description: "" },
  });

  const firstCollection = collections.data?.[0]?.resourceId;
  useEffect(() => {
    if (firstCollection && !getValues("collectionId")) setValue("collectionId", firstCollection);
  }, [firstCollection, getValues, setValue]);

  const options = Object.fromEntries((collections.data ?? []).map((collection) => [collection.resourceId, collection.name]));

  const handleSave = handleSubmit((values) =>
    create.mutate(values, {
      onSuccess: (set) => {
        Notification.success(`Add questions to “${set.name}” to run your first eval.`);
        overlay.close(() => onCreated(set.id));
      },
      onError: (error) => Notification.error(getErrorMessage(error)),
    }),
  );

  return (
    <FormDialog
      overlay={overlay}
      title="New eval set"
      description="Add questions and expected answers after it's created."
      submitLabel="Create eval set"
      isSaving={create.isPending}
      onSubmit={handleSave}
    >
      <div className="grid gap-4">
        <Input label="Name" className="w-full" placeholder="e.g. Benefits FAQ" maxLength={100} autoFocus error={errors.name?.message} {...register("name")} />
        <div className="fill-field">
          <Controller
            name="collectionId"
            control={control}
            render={({ field, fieldState }) => (
              <Select
                label="Collection"
                className="w-full"
                placeholder="Choose a collection"
                value={field.value || null}
                onValueChange={(next) => field.onChange(String(next))}
                items={options}
                error={fieldState.error?.message}
              />
            )}
          />
        </div>
        <InputArea
          label="Description (optional)"
          className="w-full"
          rows={2}
          placeholder="What does this eval set cover?"
          error={errors.description?.message}
          {...register("description")}
        />
      </div>
    </FormDialog>
  );
};
