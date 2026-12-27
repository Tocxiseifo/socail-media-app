import type { NextConfig } from "next";

// The browser talks to the API through this app's own origin so that the
// backend's auth cookies are first-party. Server Components read the same
// first-party cookies via next/headers.
const backendUrl = (
  process.env.API_BASE_URL ??
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  "http://localhost:3300"
).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  // Pin the workspace root: a stray package-lock.json in the user home
  // directory otherwise makes Turbopack infer the wrong root.
  turbopack: {
    root: import.meta.dirname,
  },
  async redirects() {
    return [
      // The home feed lives at "/". Keep old links from hitting a 404.
      { source: "/feed", destination: "/", permanent: true },
      { source: "/feeds", destination: "/", permanent: true },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
      {
        // Next strips the trailing slash before matching rewrites, but the
        // Socket.IO endpoint expects "/socket.io/".
        source: "/socket.io",
        destination: `${backendUrl}/socket.io/`,
      },
      {
        source: "/socket.io/:path*",
        destination: `${backendUrl}/socket.io/:path*`,
      },
    ];
  },
};

export default nextConfig;
