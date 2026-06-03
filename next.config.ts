import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  allowedDevOrigins: [
    "*",
    "192.168.70.17",
    "100.119.28.118",
    "192.168.2.195",
    "192.168.70.19",
  ],
};

export default nextConfig;
