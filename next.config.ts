import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // In production, proxy API calls through the frontend's own domain so the
  // Express session cookies stay first-party (SameSite=Lax keeps working)
  // and the API's real URL is never exposed to browsers.
  // Set API_PROXY_TARGET to the deployed Express URL, e.g.
  // https://foodi-api.onrender.com (no trailing slash).
  async rewrites() {
    const target = process.env.API_PROXY_TARGET;
    if (!target) return [];
    return [
      { source: "/auth/:path*", destination: `${target}/auth/:path*` },
      { source: "/api/:path*", destination: `${target}/api/:path*` },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "**.supabase.co",
      },
    ],
  },
};

export default nextConfig;
