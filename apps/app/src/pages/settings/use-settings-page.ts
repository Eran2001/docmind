import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";

import { Notification } from "@/components/ui/custom-toast";

import { routes } from "@/config/routes";
import { useLeaveDemo } from "@/hooks/use-leave-demo";
import { getErrorMessage } from "@/lib/api/errors";
import { useDeleteAccount, useMe } from "@/queries/auth-queries";

export const useSettingsPage = () => {
  const navigate = useNavigate();
  const me = useMe();
  const leaveDemo = useLeaveDemo();
  const remove = useDeleteAccount();
  const [isDeleting, setDeleting] = useState(false);

  const handleDelete = () =>
    remove.mutate(undefined, {
      onSuccess: () => navigate({ to: routes.login, search: {}, replace: true }),
      onError: (error) => Notification.error(getErrorMessage(error)),
    });

  return {
    user: me.data,
    isLoading: me.isPending,
    isDemo: !!me.data?.demo,
    isDeleting,
    setDeleting,
    isRemoving: remove.isPending,
    handleDelete,
    handleCreateAccount: () => leaveDemo("register"),
  };
};
