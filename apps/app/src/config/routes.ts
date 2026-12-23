export const routes = {
  login: "/sign-in",
  register: "/register",
  demo: "/demo",
  collections: "/collections",
  collection: (id: string) => `/collections/${id}`,
  chat: (collectionId: string, conversationId?: string) =>
    conversationId ? `/collections/${collectionId}/chat/${conversationId}` : `/collections/${collectionId}/chat`,
  chatHome: "/chat",
  evals: "/evals",
  evalSet: (setId: string) => `/evals/${setId}`,
  usage: "/usage",
  settings: "/settings",
  adminUsage: "/admin/usage",
} as const;

export const AUTH_ROUTES: string[] = [routes.login, routes.register, routes.demo];

/** Pages that need a signed-in user. Anything else is open. */
export const isProtectedPath = (pathname: string): boolean => !AUTH_ROUTES.includes(pathname);
