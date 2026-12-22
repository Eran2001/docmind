/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Where this site is served, for share cards and the canonical address. */
  readonly VITE_SITE_URL?: string;
  /** Where the product app is served. Every button here opens it. */
  readonly VITE_APP_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
