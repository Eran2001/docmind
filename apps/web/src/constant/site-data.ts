const APP_URL = (import.meta.env.VITE_APP_URL ?? "http://localhost:5180").replace(/\/$/, "");

export const SITE = {
  name: "DocMind",
  seoTitle: "DocMind: ask your documents, check every answer",
  seoDescription:
    "Upload handbooks, contracts and papers, then ask in plain language. DocMind answers only from your files and cites the exact page and passage behind every claim.",
  copyright: "© 2026 DocMind. All rights reserved.",
} as const;

/** Every button on this site opens the product app. This site makes no calls of its own. */
export const APP_LINKS = {
  demo: `${APP_URL}/demo`,
  register: `${APP_URL}/register`,
  login: `${APP_URL}/sign-in`,
} as const;

export const NAV_LINKS = [
  { label: "How it works", href: "#how" },
  { label: "Search", href: "#search" },
  { label: "Evals", href: "#evals" },
  { label: "Built with", href: "#stack" },
  { label: "FAQ", href: "#faq" },
] as const;
