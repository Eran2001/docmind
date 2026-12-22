/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** The API the app calls, such as http://localhost:4000/api/v1. */
  readonly VITE_API_URL?: string;
  /** The public website, for links back to it. */
  readonly VITE_SITE_URL?: string;
}
