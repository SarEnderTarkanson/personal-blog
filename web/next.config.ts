import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This is a monorepo with a root-level package-lock.json (for husky/
  // commitlint), which otherwise makes Turbopack misdetect the workspace
  // root as the repo root instead of this directory.
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
