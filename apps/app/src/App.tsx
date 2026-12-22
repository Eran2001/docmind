import { RouterProvider } from "@tanstack/react-router";
import { QueryClientProvider } from "@tanstack/react-query";
import { LinkProvider, Toasty, TooltipProvider } from "@cloudflare/kumo";

import { toastManager } from "@/components/ui/custom-toast";

import { useScrollOnTop } from "@/hooks/use-scroll-on-top";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { KumoRouterLink } from "@/lib/kumo-link";
import { queryClient } from "@/lib/query-client";

import { router } from "./router";

export default function App() {
  useSmoothScroll();
  useScrollOnTop(router);

  return (
    <QueryClientProvider client={queryClient}>
      <LinkProvider component={KumoRouterLink}>
        <TooltipProvider>
          <Toasty toastManager={toastManager}>
            <RouterProvider router={router} />
          </Toasty>
        </TooltipProvider>
      </LinkProvider>
    </QueryClientProvider>
  );
}
