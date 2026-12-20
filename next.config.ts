import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The letters form sends a photo (shrunk to well under 1MB) with the form.
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  // The page used to be called the rolling paper.
  redirects: async () => [
    { source: "/rolling-paper", destination: "/letters", permanent: true },
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
