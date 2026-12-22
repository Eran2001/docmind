import { routes } from "@/config/routes";

/** Where to go after signing in: the page the person came from, if it is one of ours. */
export const safeNext = (): string => {
  const next = new URLSearchParams(window.location.search).get("next");
  return next && next.startsWith("/") && !next.startsWith("//") ? next : routes.collections;
};
