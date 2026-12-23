import type { ReactNode } from "react";
import { HeadContent, Outlet, Scripts, createRootRoute, useRouter } from "@tanstack/react-router";

import { useScrollOnTop } from "@/hooks/use-scroll-on-top";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import appCss from "@/index.css?url";
import NotFound from "@/pages/404";

const RootDocument = ({ children }: { children: ReactNode }) => (
  <html lang="en">
    <head>
      <HeadContent />
    </head>
    <body>
      {children}
      <Scripts />
    </body>
  </html>
);

const RootComponent = () => {
  useSmoothScroll();
  useScrollOnTop(useRouter());

  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
};

export const Route = createRootRoute({
  head: () => ({
    meta: [{ charSet: "utf-8" }, { name: "viewport", content: "width=device-width, initial-scale=1" }, { name: "theme-color", content: "#3a36d8" }],
    links: [
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
});
