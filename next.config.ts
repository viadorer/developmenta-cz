import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.s3.eu-central-1.amazonaws.com" },
      { protocol: "https", hostname: "*.cdn.imgeng.in" },
      { protocol: "https", hostname: "wx8567ig.cdn.imgeng.in" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "*.r2.dev" },
      { protocol: "https", hostname: "pub-73649d5be63240648a58ace4d4c57318.r2.dev" },
      { protocol: "https", hostname: "nemovizor-prod-uploads.s3.eu-central-1.amazonaws.com" },
    ],
  },
  typedRoutes: false,
};

export default nextConfig;
