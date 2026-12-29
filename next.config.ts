import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "vitalindia.co",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
