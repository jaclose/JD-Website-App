import type { NextConfig } from "next";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

// Global Next.js configuration for the site.
const nextConfig: NextConfig = {
  // Pin the workspace root to this project so Next does not pick up an
  // unrelated parent-directory lockfile when tracing output files.
  outputFileTracingRoot: dirname(fileURLToPath(import.meta.url)),
};

export default nextConfig;
