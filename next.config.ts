import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: ["ali.tail6c5083.ts.net", "*.tail6c5083.ts.net"],
  // Lets the dev server use Turbopack next to the webpack setup of the build.
  turbopack: {},
  webpack: (config, { isServer }) => {
    // Only allow fs module on server-side
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        os: false,
      };
    }

    return config;
  },
  output: "export",
  productionBrowserSourceMaps: true,
  serverExternalPackages: ["gray-matter"],
  distDir: "dist",
  images: {
    remotePatterns: [
      new URL("https://alialjaffer-website.s3.me-south-1.amazonaws.com/**/**"),
      new URL("https://assets.alialjaffer.com/**"),
      new URL(
        "https://alialjaffer-website-backup.s3.eu-north-1.amazonaws.com/**/**",
      ),
    ],
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
