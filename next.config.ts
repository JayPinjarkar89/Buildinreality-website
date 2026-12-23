import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true, // 👈 disable image optimization for static export
  },
  devIndicators: false,
};

export default nextConfig;
