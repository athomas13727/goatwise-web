import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Client-only quiz app; images live in /public
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
