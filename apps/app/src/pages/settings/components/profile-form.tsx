import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";

import type { User } from "@/types";

import { Notification } from "@/components/ui/custom-toast";

import { updateProfileSchema, type UpdateProfileInput } from "@/schemas";
import { getErrorMessage } from "@/lib/api/errors";
import { useUpdateProfile } from "@/queries/auth-queries";

export const ProfileForm = ({ user }: { user: User | undefined }) => {
  const update = useUpdateProfile();
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm<UpdateProfileInput>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: { name: user?.name ?? "", email: user?.email ?? "" },
  });
  const email = watch("email");

  // Start again from what was saved, so "Save changes" switches off once it is saved.
  useEffect(() => {
    reset({ name: user?.name ?? "", email: user?.email ?? "" });
  }, [user?.name, user?.email, reset]);

  const handleSave = handleSubmit((values) =>
    update.mutate(values, {
      onSuccess: () => Notification.success("Your profile is saved."),
      onError: (error) => Notification.error(getErrorMessage(error)),
    }),
  );

  return (
    <form onSubmit={handleSave} noValidate className="set-form">
      <Input label="Full name" className="w-full" autoComplete="name" placeholder="Enter your full name" error={errors.name?.message} {...register("name")} />
      <div className="set-field">
        <Input
          label="Email"
          type="email"
          className="w-full"
          autoComplete="email"
          placeholder="Enter your email address"
          error={errors.email?.message}
          {...register("email")}
        />
        {!errors.email && user && email !== user.email && <span className="t-note">You'll sign in with the new address from now on.</span>}
      </div>
      <div className="set-actions">
        <Button type="submit" variant="primary" disabled={!isDirty} loading={update.isPending}>
          Save changes
        </Button>
      </div>
    </form>
  );
};
