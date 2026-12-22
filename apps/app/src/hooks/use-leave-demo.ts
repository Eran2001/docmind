import { useNavigate } from "@tanstack/react-router";

import { routes } from "@/config/routes";
import { useLogout } from "@/queries/auth-queries";

/** Ends the demo session (its data belongs to the sandbox) and opens sign-up or sign-in. */
export const useLeaveDemo = () => {
  const navigate = useNavigate();
  const logout = useLogout();

  return (to: "register" | "login") =>
    logout.mutate(undefined, {
      onSettled: () => navigate({ to: to === "register" ? routes.register : routes.login, search: {}, replace: true }),
    });
};
