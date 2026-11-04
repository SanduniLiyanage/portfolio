import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static: the site has no server state, so it can be served and cached anywhere.
  images: {
    formats: ["image/avif", "image/webp"],
    // 75 for screenshots, 90 for photos.
    qualities: [75, 90],
  },
  poweredByHeader: false,
};

export default nextConfig;
