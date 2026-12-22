import { useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Notification } from "@/components/ui/custom-toast";

import { registerSchema, type RegisterInput } from "@/schemas";
import { getErrorMessage } from "@/lib/api/errors";
import { useRegister } from "@/queries/auth-queries";
import { showFieldErrors } from "@/utils/api-field-errors";
import { safeNext } from "@/utils/safe-next";

export const useRegisterForm = () => {
  const navigate = useNavigate();
  const registerAccount = useRegister();
  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  const handleSubmit = form.handleSubmit((values) =>
    registerAccount.mutate(values, {
      onSuccess: () => navigate({ to: safeNext(), replace: true }),
      onError: (error) => {
        if (!showFieldErrors(form, error)) Notification.error(getErrorMessage(error));
      },
    }),
  );

  return { register: form.register, errors: form.formState.errors, handleSubmit, isCreating: registerAccount.isPending };
};
