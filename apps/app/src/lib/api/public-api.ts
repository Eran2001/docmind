import { createApiClient } from "@/lib/api/base";
import { normalizeError } from "@/lib/api/errors";

/** For calls that need no sign-in: register and sign-in. Sends no Authorization header. */
export const publicApi = createApiClient();

publicApi.interceptors.response.use(undefined, (error: Error) => {
  throw normalizeError(error);
});
