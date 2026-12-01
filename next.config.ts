import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve images as-is from the CDN: Vercel's Image Optimization free tier (5K
  // transformations) runs out fast with hundreds of post images × srcset widths.
  // Blog images are pre-sized webp (scripts/fb-download-images.mjs) instead.
  images: { unoptimized: true },
  experimental: {
    agentFeedback: true,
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
