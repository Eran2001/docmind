import { createRootRoute, createRoute, createRouter, lazyRouteComponent, Outlet, redirect } from "@tanstack/react-router";

import AuthLayout from "@/layouts/auth-layout";
import DefaultLayout from "@/layouts/default-layout";

import { CrashPage } from "@/components/shared/crash-page";
import { routes } from "@/config/routes";
import { redirectIfSignedIn, requireAdmin, requireSession } from "@/lib/route-guards";
import { signInSearchSchema } from "@/schemas";

/* AUTH */
const Login = lazyRouteComponent(() => import("./pages/auth/login"));
const Register = lazyRouteComponent(() => import("./pages/auth/register"));
const Demo = lazyRouteComponent(() => import("./pages/auth/demo"));

/* DEFAULT */
const Collections = lazyRouteComponent(() => import("./pages/collections"));
const CollectionDetails = lazyRouteComponent(() => import("./pages/collections"));
const CollectionChat = lazyRouteComponent(() => import("./pages/collections/pages/collection-chat"));
const ChatHome = lazyRouteComponent(() => import("./pages/chat"));
const Evals = lazyRouteComponent(() => import("./pages/evals"));
const EvalDetails = lazyRouteComponent(() => import("./pages/evals/pages/eval-details"));
const Usage = lazyRouteComponent(() => import("./pages/usage"));
const AdminUsage = lazyRouteComponent(() => import("./pages/usage/pages/admin-usage"));
const Settings = lazyRouteComponent(() => import("./pages/settings"));

/* ERROR */
const NotFound = lazyRouteComponent(() => import("./pages/404"));

/* ROOT */
const rootRoute = createRootRoute({
  component: Outlet,
  notFoundComponent: NotFound,
});

/* AUTH */
const authRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "auth",
  component: AuthLayout,
});

const loginRoute = createRoute({
  getParentRoute: () => authRoute,
  path: routes.login,
  validateSearch: signInSearchSchema,
  beforeLoad: redirectIfSignedIn,
  component: Login,
});
const registerRoute = createRoute({
  getParentRoute: () => authRoute,
  path: routes.register,
  beforeLoad: redirectIfSignedIn,
  component: Register,
});
const demoRoute = createRoute({
  getParentRoute: () => authRoute,
  path: routes.demo,
  component: Demo,
});

/* DEFAULT */
const shellRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "shell",
  beforeLoad: requireSession,
  component: DefaultLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => shellRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: routes.collections });
  },
});
const collectionsRoute = createRoute({
  getParentRoute: () => shellRoute,
  path: routes.collections,
  component: Collections,
});
const collectionDetailsRoute = createRoute({
  getParentRoute: () => shellRoute,
  path: "/collections/$id",
  component: CollectionDetails,
});
const collectionChatRoute = createRoute({
  getParentRoute: () => shellRoute,
  path: "/collections/$id/chat/{-$conversationId}",
  component: CollectionChat,
});
const chatHomeRoute = createRoute({
  getParentRoute: () => shellRoute,
  path: routes.chatHome,
  component: ChatHome,
});
const evalsRoute = createRoute({
  getParentRoute: () => shellRoute,
  path: routes.evals,
  component: Evals,
});
const evalDetailsRoute = createRoute({
  getParentRoute: () => shellRoute,
  path: "/evals/$setId",
  component: EvalDetails,
});
const usageRoute = createRoute({
  getParentRoute: () => shellRoute,
  path: routes.usage,
  component: Usage,
});
const adminUsageRoute = createRoute({
  getParentRoute: () => shellRoute,
  path: routes.adminUsage,
  beforeLoad: requireAdmin,
  component: AdminUsage,
});
const settingsRoute = createRoute({
  getParentRoute: () => shellRoute,
  path: routes.settings,
  component: Settings,
});

const routeTree = rootRoute.addChildren([
  authRoute.addChildren([loginRoute, registerRoute, demoRoute]),
  shellRoute.addChildren([
    indexRoute,
    collectionsRoute,
    collectionDetailsRoute,
    collectionChatRoute,
    chatHomeRoute,
    evalsRoute,
    evalDetailsRoute,
    usageRoute,
    adminUsageRoute,
    settingsRoute,
  ]),
]);

export const router = createRouter({
  routeTree,
  // A wrong address always gets the full-screen page, never one inside the app frame.
  notFoundMode: "root",
  defaultErrorComponent: CrashPage,
  // A cross-fade between pages. Not for filters and tabs, which only change the end of the address.
  // Not on the first load either: there is no earlier page to fade from.
  defaultViewTransition: { types: ({ fromLocation, pathChanged }) => (fromLocation && pathChanged ? ["page"] : false) },
  // Starts fetching a page's code as soon as its link is pointed at.
  defaultPreload: "intent",
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
