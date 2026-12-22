import { redirect } from "@tanstack/react-router";

import type { User } from "@/types";

import { queryKeys } from "@/config/query-keys";
import { routes } from "@/config/routes";
import { ApiError } from "@/lib/api/errors";
import { hasStoredSession } from "@/lib/api/session";
import { queryClient } from "@/lib/query-client";
import { authService } from "@/services/auth-service";

const toSignIn = () => {
  const { pathname, search } = window.location;
  return redirect({ to: routes.login, search: { next: pathname + search } });
};

/* The user is read before the first signed-in page opens, so the shell never draws without one. */
export const requireSession = async () => {
  if (!hasStoredSession()) throw toSignIn();
  try {
    await queryClient.ensureQueryData({ queryKey: queryKeys.auth.me, queryFn: authService.me });
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) throw toSignIn();
    throw error;
  }
};

/** Signed-in people have no use for the sign-in pages. */
export const redirectIfSignedIn = () => {
  if (hasStoredSession()) throw redirect({ to: routes.collections });
};

export const requireAdmin = () => {
  if (queryClient.getQueryData<User>(queryKeys.auth.me)?.role !== "admin") throw redirect({ to: routes.collections });
};
