import { QueryClient } from "@tanstack/react-query";

import { QUERY_STALE_TIME_MS } from "@/config/constants";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
      staleTime: QUERY_STALE_TIME_MS,
    },
  },
});
