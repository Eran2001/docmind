import { createFileRoute } from "@tanstack/react-router";

import NotFound from "@/pages/404";

export const Route = createFileRoute("/404")({
  head: () => ({
    meta: [{ title: "Page not found | DocMind" }, { name: "robots", content: "noindex" }],
  }),
  component: NotFound,
});
