import { createFileRoute } from "@tanstack/react-router";

import { SITE } from "@/constant/site-data";
import { buildSeo } from "@/lib/seo";
import Home from "@/pages/home";

export const Route = createFileRoute("/")({
  head: () => buildSeo({ title: SITE.seoTitle, description: SITE.seoDescription, path: "/" }),
  component: Home,
});
