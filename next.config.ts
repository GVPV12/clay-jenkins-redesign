import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cacheComponents and partialPrefetching (experimental, from the template) are
  // off: the page is fully static, and on Netlify they caused React error #418
  // (hydration mismatch) that a local production build did not show.
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [55, 60, 75],
  },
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
