import { useRef } from "react";
import { Button } from "@cloudflare/kumo";

import { Avatar } from "@/components/shared/person";
import { Notification } from "@/components/ui/custom-toast";

import { getErrorMessage } from "@/lib/api/errors";
import { useAvatar, useMe, useRemoveAvatar, useUploadAvatar } from "@/queries/auth-queries";

const MAX_BYTES = 2 * 1024 * 1024;
const TYPES = ["image/png", "image/jpeg", "image/webp"];

export const AvatarPicker = () => {
  const { data: user } = useMe();
  const { data: avatar } = useAvatar();
  const upload = useUploadAvatar();
  const remove = useRemoveAvatar();
  const input = useRef<HTMLInputElement>(null);
  const isBusy = upload.isPending || remove.isPending;

  const handlePick = (file: File | undefined) => {
    // So picking the same file again still fires.
    if (input.current) input.current.value = "";
    if (!file) return;
    if (!TYPES.includes(file.type)) return Notification.error("Use a PNG, JPEG or WebP picture.");
    if (file.size > MAX_BYTES) return Notification.error("Use a picture of 2 MB or less.");
    upload.mutate(file, {
      onSuccess: () => Notification.success("Your picture is updated."),
      onError: (error) => Notification.error(getErrorMessage(error)),
    });
  };

  const handleRemove = () =>
    remove.mutate(undefined, {
      onSuccess: () => Notification.success("Your picture is removed."),
      onError: (error) => Notification.error(getErrorMessage(error)),
    });

  return (
    <div className="row flex-nowrap gap-3.5">
      <Avatar name={user?.name ?? ""} src={avatar} large />
      <input
        ref={input}
        type="file"
        accept={TYPES.join(",")}
        className="hidden"
        aria-label="Choose a picture"
        onChange={(event) => handlePick(event.target.files?.[0])}
      />
      <Button variant="secondary" size="sm" disabled={!user || isBusy} loading={upload.isPending} onClick={() => input.current?.click()}>
        Change picture
      </Button>
      {user?.hasAvatar && (
        <Button variant="ghost" size="sm" disabled={isBusy} loading={remove.isPending} onClick={handleRemove}>
          Remove
        </Button>
      )}
    </div>
  );
};
