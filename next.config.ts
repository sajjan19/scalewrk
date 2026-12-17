import type { NextConfig } from "next";

// Every page on this site is static, so `next build` exports plain files to /out
// and Cloudflare serves them (see wrangler.jsonc). Static export means:
// - no image optimization: images are served as-is, so keep them small (city photos are 1600px wide)
// - no redirects here: they live in public/_redirects
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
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
