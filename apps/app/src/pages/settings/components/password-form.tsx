import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";

import { PasswordInput } from "@/components/shared/password-input";
import { Notification } from "@/components/ui/custom-toast";

import { changePasswordSchema, type ChangePasswordInput } from "@/schemas";
import { getErrorMessage } from "@/lib/api/errors";
import { useChangePassword } from "@/queries/auth-queries";

const EMPTY: ChangePasswordInput = { currentPassword: "", newPassword: "", confirmPassword: "" };

export const PasswordForm = () => {
  const change = useChangePassword();
  const [isShown, setShown] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    watch,
    formState: { errors },
  } = useForm<ChangePasswordInput>({ resolver: zodResolver(changePasswordSchema), defaultValues: EMPTY });
  const values = watch();
  const isIncomplete = !values.currentPassword || !values.newPassword || !values.confirmPassword;
  const toggle = () => setShown((value) => !value);

  const handleSave = handleSubmit(({ currentPassword, newPassword }) =>
    change.mutate(
      { currentPassword, newPassword },
      {
        onSuccess: () => {
          reset(EMPTY);
          Notification.success("Password updated. Other sessions have been signed out.");
        },
        onError: (error) => setError("currentPassword", { message: getErrorMessage(error) }),
      },
    ),
  );

  return (
    <form onSubmit={handleSave} noValidate className="set-form">
      <PasswordInput
        id="current-password"
        label="Current password"
        autoComplete="current-password"
        placeholder="Enter your current password"
        error={errors.currentPassword?.message}
        shown={isShown}
        onToggle={toggle}
        {...register("currentPassword")}
      />
      <div className="set-grid">
        <PasswordInput
          id="new-password"
          label="New password"
          autoComplete="new-password"
          placeholder="Enter your new password"
          error={errors.newPassword?.message}
          shown={isShown}
          onToggle={toggle}
          {...register("newPassword")}
        />
        <PasswordInput
          id="confirm-password"
          label="Confirm new password"
          autoComplete="new-password"
          placeholder="Confirm your new password"
          error={errors.confirmPassword?.message}
          shown={isShown}
          onToggle={toggle}
          {...register("confirmPassword")}
        />
      </div>
      <div className="set-actions">
        <span className="t-sub">At least 8 characters.</span>
        <Button type="submit" variant="primary" disabled={isIncomplete} loading={change.isPending}>
          Update password
        </Button>
      </div>
    </form>
  );
};
