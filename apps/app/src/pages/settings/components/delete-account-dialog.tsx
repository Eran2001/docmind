import { useState, type FormEvent } from "react";
import { Input } from "@/components/ui/field";

import { FormDialog } from "@/components/shared/form-dialog";

import { useOverlay } from "@/hooks/use-overlay";

const CONFIRM_WORD = "DELETE";

interface DeleteAccountDialogProps {
  isDeleting: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

/** Asks for a typed word before the account goes. Mount it only while asking. */
export const DeleteAccountDialog = ({ isDeleting, onConfirm, onClose }: DeleteAccountDialogProps) => {
  const overlay = useOverlay(onClose);
  const [text, setText] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (text === CONFIRM_WORD) onConfirm();
  };

  return (
    <FormDialog
      overlay={overlay}
      title="Delete your account?"
      description="This can't be undone. All your conversations and feedback will be permanently deleted."
      submitLabel="Delete account"
      isSaving={isDeleting}
      danger
      onSubmit={handleSubmit}
    >
      <Input
        label={`Type ${CONFIRM_WORD} to confirm`}
        className="w-full"
        autoFocus
        autoComplete="off"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
    </FormDialog>
  );
};
