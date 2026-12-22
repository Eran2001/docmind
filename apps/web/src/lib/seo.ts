import { SITE } from "@/constant/site-data";

interface SeoInput {
  title: string;
  description: string;
  path: string;
}

const SITE_URL = import.meta.env.VITE_SITE_URL ?? "";

const shareImage = (url: string) => [
  { property: "og:image", content: url },
  { property: "og:image:width", content: "1200" },
  { property: "og:image:height", content: "630" },
  { property: "og:image:alt", content: "DocMind: ask your documents, check every answer." },
];

export const buildSeo = ({ title, description, path }: SeoInput) => {
  const meta = [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE.name },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { name: "twitter:card", content: SITE_URL ? "summary_large_image" : "summary" },
    // Sharing apps need the whole address of the picture.
    ...(SITE_URL ? shareImage(`${SITE_URL}/share.png`) : []),
  ];
  // A canonical address needs the real domain, so it is left out until one is set.
  const links = SITE_URL ? [{ rel: "canonical", href: `${SITE_URL}${path}` }] : [];

  return { meta, links };
};
