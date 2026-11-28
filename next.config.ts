import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** www.yeleepark.com always lands on yeleepark.com, path and query kept. */
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.yeleepark.com" }],
        destination: "https://yeleepark.com/:path*",
        permanent: true,
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
