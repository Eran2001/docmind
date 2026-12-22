// Static hosts serve a root 404.html for any address that does not exist.
import { copyFileSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = resolve(dirname(fileURLToPath(import.meta.url)), "../dist/client");
const prerendered = resolve(outDir, "404/index.html");

if (!existsSync(prerendered)) {
  console.error("[404] dist/client/404/index.html is missing: /404 was not prerendered.");
  process.exit(1);
}

copyFileSync(prerendered, resolve(outDir, "404.html"));
console.log("[404] wrote dist/client/404.html");
