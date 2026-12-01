import type { NextConfig } from "next";
import { fileURLToPath } from "node:url";

const nextConfig: NextConfig = {
  /* config options here */
  async redirects() {
    return [
      { source: '/era/antiquity', destination: '/era/first-cities', permanent: true },
      { source: '/era/early-medieval', destination: '/era/kingdoms-after-rome', permanent: true },
      { source: '/era/high-medieval', destination: '/era/crusades-kingdoms', permanent: true },
      { source: '/era/late-medieval', destination: '/era/crusades-kingdoms', permanent: true },
      { source: '/era/early-modern', destination: '/era/oceans-empires', permanent: true },
      { source: '/era/long-nineteenth', destination: '/era/revolutions-industry', permanent: true },
      { source: '/era/since-1945', destination: '/era/world-wars-modern', permanent: true },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    // Keep the project as the module root: a stray package-lock.json in the
    // home directory is otherwise picked up as the workspace root.
    root: fileURLToPath(new URL(".", import.meta.url)),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
