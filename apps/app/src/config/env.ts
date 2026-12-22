import { z } from "zod";

const schema = z.object({
  VITE_API_URL: z.url().default("http://localhost:4000/api/v1"),
  // Where the public website lives, for the "Back to the website" links.
  VITE_SITE_URL: z.url().default("http://localhost:5181"),
});

export const env = schema.parse({
  VITE_API_URL: import.meta.env.VITE_API_URL || undefined,
  VITE_SITE_URL: import.meta.env.VITE_SITE_URL || undefined,
});
