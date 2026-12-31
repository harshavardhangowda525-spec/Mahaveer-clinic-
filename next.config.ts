import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Every page is static. `out/` is served by Cloudflare as plain files.
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // scripts/build-images.mjs makes one WebP per photo for each of these widths.
    deviceSizes: [480, 828, 1280, 2000],
    imageSizes: [],
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
