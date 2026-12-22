import { useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Notification } from "@/components/ui/custom-toast";

import { loginSchema, type LoginInput } from "@/schemas";
import { getErrorMessage } from "@/lib/api/errors";
import { useLogin } from "@/queries/auth-queries";
import { showFieldErrors } from "@/utils/api-field-errors";
import { safeNext } from "@/utils/safe-next";

export const useSignIn = () => {
  const navigate = useNavigate();
  const login = useLogin();
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const handleSubmit = form.handleSubmit((values) =>
    login.mutate(values, {
      onSuccess: () => navigate({ to: safeNext(), replace: true }),
      onError: (error) => {
        if (!showFieldErrors(form, error)) Notification.error(getErrorMessage(error));
      },
    }),
  );

  return { register: form.register, errors: form.formState.errors, handleSubmit, isSigningIn: login.isPending };
};
