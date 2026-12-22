import { ACCESS_COOKIE, SESSION_MAX_AGE_SECONDS } from "@/config/constants";
import { isProtectedPath, routes } from "@/config/routes";
import { isExpired } from "@/lib/api/jwt";
import { clearUserData } from "@/lib/api/user-data";

/* The access token lives in a cookie. The JWT inside is short-lived (about 15 minutes); the long-lived
   refresh token is an httpOnly cookie set by the API, which JavaScript never sees. The cookie itself is kept
   for the refresh token's lifetime, so an expired JWT can still be renewed. */

const readStoredToken = (): string | null => {
  const entry = document.cookie.split("; ").find((cookie) => cookie.startsWith(`${ACCESS_COOKIE}=`));
  return entry ? decodeURIComponent(entry.slice(ACCESS_COOKIE.length + 1)) : null;
};

/** A usable access token, or null when there is none or it has expired. */
export const getAccessToken = (): string | null => {
  const token = readStoredToken();
  return token && !isExpired(token) ? token : null;
};

/** There is a stored session (maybe with an expired JWT) that a refresh could revive. */
export const hasStoredSession = (): boolean => readStoredToken() !== null;

export const setAccessToken = (token: string) => {
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${ACCESS_COOKIE}=${encodeURIComponent(token)}; path=/; max-age=${SESSION_MAX_AGE_SECONDS}; samesite=lax${secure}`;
};

export const clearSession = () => {
  document.cookie = `${ACCESS_COOKIE}=; path=/; max-age=0`;
};

/** The session is over (refresh refused, token invalid): forget it and go to sign-in, remembering where the person was. */
export const endSession = () => {
  clearSession();
  clearUserData();
  const { pathname, search } = window.location;
  if (!isProtectedPath(pathname)) return;
  // A full page load on purpose: it also wipes any in-memory state of the old session.
  window.location.href = `${routes.login}?next=${encodeURIComponent(pathname + search)}`;
};
