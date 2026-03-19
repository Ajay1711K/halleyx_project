import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
} as any;

nextConfig.allowedDevOrigins = ['169.254.49.83', 'localhost'];

export default nextConfig;
