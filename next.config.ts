import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/589digital",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  devIndicators: false,
};

export default nextConfig;
